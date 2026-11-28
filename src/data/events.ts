/**
 * Upcoming dates, read from Bookwhen.
 *
 * - With BOOKWHEN_API_KEY set (GitHub secret in the deploy workflow), every build fetches the
 *   live list from the Bookwhen API. The workflow rebuilds on a schedule, so a class added in
 *   Bookwhen appears on the site without touching this repo.
 * - Without a key (local dev), the hand-kept `fallbackEvents` below are used instead.
 * - If the key is set but Bookwhen can't be reached, the build fails on purpose: the
 *   previous deploy stays live rather than being replaced by stale fallback dates.
 *
 * Every page reads dates through `getUpcomingEvents()`. Past dates are filtered at build
 * time and again in the browser (HidePastEvents), so a stale date can never show.
 */
import { bookwhen, venue } from '../config';
import { courses, type CourseSlug } from './courses';

export interface BookwhenEvent {
  /** Bookwhen event id of the first session, e.g. "ev-s1rvp-20270110103000". */
  id: string;
  tag: CourseSlug;
  title: string;
  /** ISO start of the first session, with its UTC offset or Z. */
  start: string;
  /** ISO end of the first session. */
  end?: string;
  /** Number of weekly sessions in the course (1 for a one-day course). */
  sessions: number;
  location: string;
  price: string;
  /** Total places, or null when Bookwhen has no limit set. */
  capacity: number | null;
  /** Places still free, or null when there's no limit. */
  placesLeft: number | null;
  waitingList: boolean;
  bookingUrl: string;
}

// Build-time only (Node). Declared here so the site doesn't need @types/node.
declare const process: { env: Record<string, string | undefined> };

const apiKey = process.env.BOOKWHEN_API_KEY?.trim();
const apiBase = (process.env.BOOKWHEN_API_BASE ?? 'https://api.bookwhen.com/v2').replace(/\/$/, '');

/** Where the dates came from. Only 'live' shows the "Live from Bookwhen" note. */
export const eventsSource: 'static' | 'live' = apiKey ? 'live' : 'static';

/** Used only when there's no API key (local dev). */
const fallbackEvents: BookwhenEvent[] = [
  {
    id: 'ev-s1rvp-20270110103000',
    tag: 'level-1',
    title: '10 Week Course · Level 1',
    start: '2027-01-10T10:30:00+00:00',
    end: '2027-01-10T11:30:00+00:00',
    sessions: 10,
    location: venue.name,
    price: '£80, or £10 a week · £10 deposit',
    capacity: 14,
    placesLeft: null, // unknown without the API: the card just says "Places available"
    waitingList: false,
    bookingUrl: bookwhen.eventUrl('ev-s1rvp-20270110103000'),
  },
];

/* ---------- Bookwhen API ---------- */

interface ApiResource {
  id: string;
  type: string;
  attributes: Record<string, any>;
  relationships?: Record<string, { data?: { id: string; type: string } | { id: string; type: string }[] | null }>;
}
interface ApiPage {
  data: ApiResource[];
  included?: ApiResource[];
  links?: { next?: string | null };
}

const ymd = (d: Date) => d.toISOString().slice(0, 10).replace(/-/g, '');

async function fetchAll(): Promise<{ events: ApiResource[]; included: Map<string, ApiResource> }> {
  // Look back a little so a course already under way is recognised as one course (and hidden),
  // rather than its remaining weeks showing up as new dates.
  const from = new Date(Date.now() - 90 * 86_400_000);
  const to = new Date(Date.now() + 400 * 86_400_000);
  let next: string | null | undefined =
    `${apiBase}/events?include=location,tickets&filter[from]=${ymd(from)}&filter[to]=${ymd(to)}`;
  const events: ApiResource[] = [];
  const included = new Map<string, ApiResource>();
  const auth = 'Basic ' + btoa(`${apiKey}:`);

  for (let page = 0; next && page < 50; page++) {
    const res = await fetch(next, { headers: { Authorization: auth, Accept: 'application/json' } });
    if (!res.ok) throw new Error(`Bookwhen API ${res.status} ${res.statusText} for ${next}`);
    const body = (await res.json()) as ApiPage;
    events.push(...body.data);
    body.included?.forEach((r) => included.set(`${r.type}:${r.id}`, r));
    next = body.links?.next;
  }
  return { events, included };
}

const related = (r: ApiResource, name: string, included: Map<string, ApiResource>): ApiResource[] => {
  const d = r.relationships?.[name]?.data;
  return (Array.isArray(d) ? d : d ? [d] : [])
    .map((ref) => included.get(`${ref.type}:${ref.id}`))
    .filter((x): x is ApiResource => !!x);
};

/** Bookwhen tag first (e.g. "level-1"), then a guess from the title. */
function courseFor(title: string, tags: string[] = []): CourseSlug | undefined {
  const slugs = courses.map((c) => c.tag);
  const byTag = tags.map((t) => t.toLowerCase().trim()).find((t): t is CourseSlug => slugs.includes(t as CourseSlug));
  if (byTag) return byTag;
  const t = title.toLowerCase();
  if (/level\s*2/.test(t)) return 'level-2';
  if (/essentials|one[\s-]day|1[\s-]day/.test(t)) return 'one-day-course';
  if (/level\s*1|10[\s-]week|ten[\s-]week/.test(t)) return 'level-1';
  return undefined;
}

const money = (pence: number, currency = 'GBP') =>
  new Intl.NumberFormat('en-GB', { style: 'currency', currency, minimumFractionDigits: pence % 100 ? 2 : 0 }).format(
    pence / 100,
  );

/** "Pottery (week 1 of 10)" → "Pottery", so all weeks of one course share a key. */
const baseTitle = (title: string) =>
  title.replace(/\s*[-–(]?\s*(week|session|wk)\s*\d+(\s*(of|\/)\s*\d+)?\s*\)?\s*$/i, '').trim();

async function loadLive(): Promise<BookwhenEvent[]> {
  const { events, included } = await fetchAll();

  // A 10 week course is usually 10 Bookwhen events, one per week. Work out which sessions
  // belong together:
  //  1. A course ticket ("one ticket covers all 10 weeks") lists its sessions: use that.
  //  2. Otherwise: same series and title, a week apart, up to the course's number of weeks
  //     (so back-to-back courses stay separate).
  const sorted = events
    .filter((e) => !e.attributes.cancelled_at)
    .sort((a, b) => new Date(a.attributes.start_at).getTime() - new Date(b.attributes.start_at).getTime());

  const ticketGroup = new Map<string, string>();
  for (const e of sorted) {
    for (const t of related(e, 'tickets', included)) {
      const d = t.relationships?.events?.data;
      if (!t.attributes.course_ticket || !Array.isArray(d) || d.length < 2) continue;
      const key = 'ticket:' + d.map((x) => x.id).sort().join(',');
      d.forEach((x) => ticketGroup.set(x.id, key));
    }
  }

  const weeksFor = (tag?: CourseSlug) => {
    const m = courses.find((c) => c.tag === tag)?.length.match(/(\d+)\s*weeks?/i);
    return m ? Number(m[1]) : Infinity;
  };
  const runs: ApiResource[][] = [];
  const byTicket = new Map<string, ApiResource[]>();
  const open = new Map<string, ApiResource[]>();
  for (const e of sorted) {
    const tg = ticketGroup.get(e.id);
    if (tg) {
      const run = byTicket.get(tg) ?? [];
      if (!run.length) runs.push(run), byTicket.set(tg, run);
      run.push(e);
      continue;
    }
    const title = baseTitle(String(e.attributes.title ?? ''));
    const series = e.id.split('-')[1] ?? '';
    const key = `${series}|${title}`;
    const run = open.get(key);
    const prev = run?.[run.length - 1];
    const gap = prev ? new Date(e.attributes.start_at).getTime() - new Date(prev.attributes.start_at).getTime() : Infinity;
    if (run && gap <= 8 * 86_400_000 && run.length < weeksFor(courseFor(title, e.attributes.tags))) run.push(e);
    else {
      const fresh = [e];
      runs.push(fresh);
      open.set(key, fresh);
    }
  }

  const out: BookwhenEvent[] = [];
  for (const run of runs) {
    const first = run[0];
    const a = first.attributes;
    const title = baseTitle(String(a.title ?? ''));
    const tag = courseFor(title, a.tags);
    if (!tag) {
      console.warn(`[bookwhen] Skipping "${title}" (${first.id}): add a Bookwhen tag such as level-1, one-day-course or level-2.`);
      continue;
    }
    const course = courses.find((c) => c.tag === tag)!;
    const tickets = related(first, 'tickets', included);
    const location = related(first, 'location', included)[0];

    // Places: the event's own limit/count, else the tickets' issued/taken numbers.
    let capacity: number | null = a.attendee_limit ?? null;
    let taken: number = a.attendee_count ?? 0;
    if (capacity == null) {
      const limited = tickets.filter((t) => t.attributes.number_issued != null);
      if (limited.length) {
        capacity = limited.reduce((n, t) => n + Number(t.attributes.number_issued), 0);
        taken = limited.reduce((n, t) => n + Number(t.attributes.number_taken ?? 0), 0);
      }
    }
    const placesLeft = capacity == null ? null : Math.max(0, capacity - taken);

    // Price: the site's confirmed wording when there is one, else the cheapest Bookwhen ticket.
    const costs = tickets.map((t) => t.attributes.cost).filter((c) => c && typeof c.net === 'number');
    const cheapest = costs.sort((x, y) => x.net - y.net)[0];
    const price = !course.price.includes('[')
      ? course.price
      : cheapest
        ? (costs.length > 1 ? 'From ' : '') + money(cheapest.net, cheapest.currency_code)
        : course.price;

    const address = String(location?.attributes.address_text ?? '').split(/\n|,/)[0]?.trim();
    out.push({
      id: first.id,
      tag,
      title: course.fullName,
      start: a.start_at,
      end: a.end_at,
      sessions: run.length,
      location: address || venue.name,
      price,
      capacity,
      placesLeft,
      waitingList: !!a.waiting_list,
      bookingUrl: bookwhen.eventUrl(first.id),
    });
  }
  console.info(`[bookwhen] ${events.length} sessions → ${out.length} courses`);
  return out;
}

const allEvents: BookwhenEvent[] = apiKey ? await loadLive() : fallbackEvents;

/* ---------- Used by pages ---------- */

export function getUpcomingEvents(options: { tag?: CourseSlug; limit?: number } = {}): BookwhenEvent[] {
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
export function scheduleText(e: BookwhenEvent): string {
  const s = dateParts(e.start);
  const time = e.end ? `${s.time}–${dateParts(e.end).time}` : s.time;
  return e.sessions > 1 ? `${s.weekdayLong}s ${time} · ${e.sessions} weeks` : `${s.weekdayLong} ${time}`;
}

/** Short, human availability line. */
export function placesText(e: BookwhenEvent): string {
  if (e.placesLeft == null) return 'Places available';
  if (e.placesLeft === 0) return e.waitingList ? 'Fully booked · waiting list open' : 'Fully booked';
  if (e.placesLeft === 1) return 'Last place left';
  if (e.placesLeft <= bookwhen.lowPlaces) return `Only ${e.placesLeft} places left`;
  return `${e.placesLeft} of ${e.capacity} places left`;
}
