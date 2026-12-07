/**
 * Upcoming dates, read from the course-run modules in `src/data/runs/`.
 *
 * Each JSON file there is one bookable run of a course (dates, capacity, tickets and the Stripe
 * Payment Links that take payment). Create new ones with the `new-course` Claude skill
 * (.claude/skills/new-course) or by hand; see src/data/runs/README.md for the format.
 *
 * Places left:
 * - With STRIPE_API_KEY set (a read-only restricted key, GitHub secret in the deploy workflow),
 *   every build reads how many people have paid through each ticket's Payment Link. The workflow
 *   rebuilds hourly, so counts stay fresh; the optional Worker in /worker makes them live.
 * - Without a key (local dev) places show as "Places available".
 * - If the key is set but Stripe can't be reached, the build fails on purpose: the previous
 *   deploy stays live rather than being replaced by wrong counts.
 *
 * Every page reads dates through `getUpcomingEvents()`. Past dates are filtered at build
 * time and again in the browser (HidePastEvents), so a stale date can never show.
 */
import { booking, venue } from '../config';
import { courses, type CourseSlug } from './courses';

/* ---------- The module format (one JSON file per run) ---------- */

export type RunStatus = 'draft' | 'on-sale' | 'closed' | 'cancelled';

export interface RunTicket {
  /** Short id, unique within the run, e.g. "full" or "deposit". */
  id: string;
  name: string;
  /** Price in pence, e.g. 8000 = £80. */
  price: number;
  description?: string;
  /** No longer sold (e.g. replaced by a new price), but its bookings still count. */
  retired?: boolean;
  /** Filled in by scripts/stripe-course.mjs when the ticket goes on sale. */
  stripe?: { productId?: string; priceId?: string; paymentLinkId?: string; url?: string };
}

export interface CourseRun {
  /** Matches the file name, e.g. "2027-01-level-1". Used in the page URL /book/<id>. */
  id: string;
  course: CourseSlug;
  /** draft = hidden; on-sale = bookable; closed = shown, booking closed; cancelled = hidden. */
  status: RunStatus;
  /** Total places across all tickets. */
  capacity: number;
  /** Places taken outside Stripe (cash, bank transfer, complimentary). */
  bookedOffline?: number;
  /** When full, offer "Join waiting list" (goes to the enquiry form). */
  waitingList?: boolean;
  /** Optional title override; defaults to the course's full name. */
  title?: string;
  /** Optional line shown on the event page, e.g. "Sundays from 10 January 2027". */
  note?: string;
  /** Defaults to the main venue. */
  location?: { name: string; address?: string };
  /** Each class, in UK local time ("2027-01-10T10:30"). */
  sessions: { start: string; end: string }[];
  tickets: RunTicket[];
}

/* ---------- What pages use ---------- */

export interface CourseEvent {
  /** The run id, e.g. "2027-01-level-1". */
  id: string;
  tag: CourseSlug;
  title: string;
  status: RunStatus;
  /** ISO start of the first session (UTC). */
  start: string;
  /** ISO end of the first session. */
  end?: string;
  /** Number of sessions in the run (1 for a one-day course). */
  sessions: number;
  /** Every session, ISO (UTC). */
  dates: { start: string; end: string }[];
  location: string;
  address: string;
  price: string;
  /** Total places, or null when no limit is set. */
  capacity: number | null;
  /** Places still free, or null when unknown (no Stripe key at build). */
  placesLeft: number | null;
  waitingList: boolean;
  note?: string;
  tickets: (RunTicket & { priceText: string; bookUrl?: string })[];
  /** Site path of the event page. Wrap with url() when rendering. */
  bookingUrl: string;
  /** True when at least one ticket has a live Stripe link. */
  onSale: boolean;
}

// Build-time only (Node). Declared here so the site doesn't need @types/node.
declare const process: { env: Record<string, string | undefined> };

const stripeKey = process.env.STRIPE_API_KEY?.trim();
const stripeApi = (process.env.STRIPE_API_BASE ?? 'https://api.stripe.com').replace(/\/$/, '');

/** Where place counts came from. Only 'live' shows the "Places update live" note. */
export const eventsSource: 'static' | 'live' = stripeKey ? 'live' : 'static';

/* ---------- Load and check the modules ---------- */

const files = import.meta.glob<CourseRun>('./runs/*.json', { eager: true, import: 'default' });

/** "2027-01-10T10:30" in UK local time → ISO UTC, handling GMT/BST. */
export function londonToIso(local: string): string {
  const guess = new Date(`${local.length === 16 ? local + ':00' : local}Z`);
  if (Number.isNaN(guess.getTime())) throw new Error(`Bad date "${local}"`);
  const offset = (d: Date) => {
    const name = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/London', timeZoneName: 'shortOffset' })
      .formatToParts(d)
      .find((p) => p.type === 'timeZoneName')?.value;
    const m = name?.match(/GMT([+-]\d+)(?::(\d+))?/);
    return m ? Number(m[1]) * 60 + Math.sign(Number(m[1])) * Number(m[2] ?? 0) : 0;
  };
  return new Date(guess.getTime() - offset(guess) * 60_000).toISOString();
}

function check(run: CourseRun, file: string): CourseRun {
  const fail = (msg: string) => {
    throw new Error(`[runs] ${file}: ${msg}`);
  };
  const name = file.replace(/^.*\//, '').replace(/\.json$/, '');
  if (run.id !== name) fail(`"id" must match the file name ("${name}")`);
  if (!/^[a-z0-9-]+$/.test(run.id) || run.id === 'confirmed') fail('"id" must be lower-case letters, digits and dashes');
  if (!courses.some((c) => c.tag === run.course)) fail(`unknown course "${run.course}" (use ${courses.map((c) => c.tag).join(', ')})`);
  if (!['draft', 'on-sale', 'closed', 'cancelled'].includes(run.status)) fail(`unknown status "${run.status}"`);
  if (!(run.capacity > 0)) fail('"capacity" must be a positive number');
  if (!run.sessions?.length) fail('needs at least one session');
  run.sessions.forEach((s, i) => {
    if (londonToIso(s.end) <= londonToIso(s.start)) fail(`session ${i + 1} ends before it starts`);
    if (i && londonToIso(s.start) <= londonToIso(run.sessions[i - 1].start)) fail(`session ${i + 1} is not after session ${i}`);
  });
  if (!run.tickets?.some((t) => !t.retired)) fail('needs at least one ticket that is not retired');
  const ids = new Set<string>();
  run.tickets.forEach((t) => {
    if (!t.id || ids.has(t.id)) fail(`ticket ids must be unique ("${t.id}")`);
    ids.add(t.id);
    if (!Number.isInteger(t.price) || t.price < 0) fail(`ticket "${t.id}" price must be whole pence`);
  });
  return run;
}

export const runs: CourseRun[] = Object.entries(files).map(([file, run]) => check(run, file));

/* ---------- Stripe: how many people have paid ---------- */

async function paidCount(paymentLinkId: string): Promise<number> {
  const res = await fetch(`${stripeApi}/v1/payment_links/${paymentLinkId}`, {
    headers: { Authorization: `Bearer ${stripeKey}` },
  });
  if (!res.ok) throw new Error(`Stripe API ${res.status} ${res.statusText} for payment link ${paymentLinkId}`);
  const link = (await res.json()) as { restrictions?: { completed_sessions?: { count?: number } } | null };
  return link.restrictions?.completed_sessions?.count ?? 0;
}

async function takenPlaces(run: CourseRun): Promise<number | null> {
  if (!stripeKey) return null;
  let taken = run.bookedOffline ?? 0;
  for (const t of run.tickets) if (t.stripe?.paymentLinkId) taken += await paidCount(t.stripe.paymentLinkId);
  return taken;
}

/* ---------- Turn runs into events ---------- */

export const money = (pence: number) =>
  new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP', minimumFractionDigits: pence % 100 ? 2 : 0 }).format(
    pence / 100,
  );

async function toEvent(run: CourseRun): Promise<CourseEvent> {
  const course = courses.find((c) => c.tag === run.course)!;
  const dates = run.sessions.map((s) => ({ start: londonToIso(s.start), end: londonToIso(s.end) }));
  const taken = await takenPlaces(run);
  const tickets = run.tickets.filter((t) => !t.retired).map((t) => ({ ...t, priceText: money(t.price), bookUrl: run.status === 'on-sale' ? t.stripe?.url : undefined }));
  const cheapest = Math.min(...tickets.map((t) => t.price));
  // The site's confirmed price wording when there is one, else the run's own ticket prices.
  const price = !course.price.includes('[')
    ? course.price
    : (tickets.length > 1 ? 'From ' : '') + money(cheapest);
  return {
    id: run.id,
    tag: run.course,
    title: run.title ?? course.fullName,
    status: run.status,
    start: dates[0].start,
    end: dates[0].end,
    sessions: dates.length,
    dates,
    location: run.location?.name ?? venue.name,
    address: run.location?.address ?? venue.shortAddress,
    price,
    capacity: run.capacity,
    placesLeft: taken == null ? null : Math.max(0, run.capacity - taken),
    waitingList: !!run.waitingList,
    note: run.note,
    tickets,
    bookingUrl: `/book/${run.id}`,
    onSale: tickets.some((t) => t.bookUrl),
  };
}

const visible = runs.filter((r) => r.status === 'on-sale' || r.status === 'closed');
const allEvents: CourseEvent[] = await Promise.all(visible.map(toEvent));
if (stripeKey) console.info(`[runs] ${allEvents.length} runs, place counts from Stripe`);

/* ---------- Used by pages ---------- */

/** Every visible run, past ones included (event pages stay up so old links don't 404). */
export const getAllEvents = (): CourseEvent[] => allEvents;

export function getUpcomingEvents(options: { tag?: CourseSlug; limit?: number } = {}): CourseEvent[] {
  const now = Date.now();
  const events = allEvents
    .filter((e) => new Date(e.start).getTime() >= now)
    .filter((e) => !options.tag || e.tag === options.tag)
    .sort((a, b) => new Date(a.start).getTime() - new Date(b.start).getTime());
  return options.limit ? events.slice(0, options.limit) : events;
}

/** The next bookable date for a course, used by "Book" buttons across the site. */
export function nextBookingUrl(tag: CourseSlug): string {
  return getUpcomingEvents({ tag, limit: 1 })[0]?.bookingUrl ?? `/book?course=${tag}`;
}

const fmt = (iso: string, opts: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/London', ...opts }).format(new Date(iso));

export const dateParts = (iso: string) => ({
  day: fmt(iso, { day: 'numeric' }),
  weekday: fmt(iso, { weekday: 'short' }),
  weekdayLong: fmt(iso, { weekday: 'long' }),
  month: fmt(iso, { month: 'short' }),
  monthYear: fmt(iso, { month: 'long', year: 'numeric' }),
  time: fmt(iso, { hour: '2-digit', minute: '2-digit', hour12: false }),
  long: fmt(iso, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).replace(',', ''),
  short: fmt(iso, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }).replace(',', ''),
});

/** "Sundays 10:30–11:30 · 10 weeks" or "Saturday 10:00–14:00". */
export function scheduleText(e: CourseEvent): string {
  const s = dateParts(e.start);
  const time = e.end ? `${s.time}–${dateParts(e.end).time}` : s.time;
  return e.sessions > 1 ? `${s.weekdayLong}s ${time} · ${e.sessions} weeks` : `${s.weekdayLong} ${time}`;
}

/** Short, human availability line. */
export function placesText(e: CourseEvent): string {
  if (e.status === 'closed') return 'Booking closed';
  if (!e.onSale) return 'Booking opens soon';
  if (e.placesLeft == null) return 'Places available';
  if (e.placesLeft === 0) return e.waitingList ? 'Fully booked · waiting list open' : 'Fully booked';
  if (e.placesLeft === 1) return 'Last place left';
  if (e.placesLeft <= booking.lowPlaces) return `Only ${e.placesLeft} places left`;
  return `${e.placesLeft} of ${e.capacity} places left`;
}
