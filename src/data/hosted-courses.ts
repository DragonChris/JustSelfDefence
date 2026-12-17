/**
 * Hosted courses: taught by Chris Renton (Just Self Defence) but organised and booked by an
 * independent organiser. They are NOT sold through Stripe; visitors call or text the organiser.
 *
 * THE ONE PLACE TO EDIT. Used by:
 * - the home page promo card in "Book your place" (HostedPromo)
 * - the /book#aberford section and the /courses "Hosted Courses" section (HostedCourses)
 *
 * To add or remove a date, edit `hostedCourses` below. Dates and times are UK local time.
 * Each course disappears once it has finished (at every build, which runs hourly, and in the
 * browser), and the promo card and sections hide when none are left.
 */
import { dateParts, londonToIso } from './events';

export interface HostedCourse {
  /** "2027-01-09" */
  date: string;
  /** 24-hour UK time, "09:00" */
  start: string;
  end: string;
  title: string;
  /** Short name for the home page promo, e.g. "Adults" or "Teens (13–17)". */
  audience: string;
  venue: string;
  places: number;
  organiser: string;
  /** Digits only, e.g. "07939828061". Shown as "07939 828061". */
  phone: string;
}

export const hostedCourses: HostedCourse[] = [
  { date: '2027-01-09', start: '09:00', end: '13:00', title: 'Essential Self Defence (Adults)', audience: 'Adults', venue: 'Aberford Village Hall', places: 14, organiser: 'Lucy', phone: '07939828061' },
  { date: '2027-01-09', start: '14:00', end: '17:00', title: 'Teen Self Defence (Ages 13–17)', audience: 'Teens (13–17)', venue: 'Aberford Village Hall', places: 14, organiser: 'Lucy', phone: '07939828061' },
  { date: '2027-01-23', start: '09:00', end: '13:00', title: 'Essential Self Defence (Adults)', audience: 'Adults', venue: 'Aberford Village Hall', places: 14, organiser: 'Lucy', phone: '07939828061' },
  { date: '2027-01-23', start: '14:00', end: '17:00', title: 'Teen Self Defence (Ages 13–17)', audience: 'Teens (13–17)', venue: 'Aberford Village Hall', places: 14, organiser: 'Lucy', phone: '07939828061' },
];

/** Wording shared by every hosted-course block. */
export const hostedSection = {
  /** /courses section */
  courses: {
    eyebrow: 'Hosted courses',
    heading: 'Hosted Courses – Aberford',
    subheading: 'Taught by Chris Renton, Just Self Defence · Organised by Lucy',
  },
  /** /book section (anchor #aberford) */
  book: {
    id: 'aberford',
    eyebrow: 'One-day courses',
    heading: 'One-day courses – Aberford',
    subheading: 'Taught by Chris Renton · Organised by Lucy',
  },
  /** Home page promo card */
  promo: {
    label: 'One-day courses',
    heading: 'Try a one-day Adult or Teenager course in Aberford, book now for January',
    button: 'See dates & book',
    href: '/book#aberford',
  },
  venue: {
    name: 'Aberford Village Hall',
    address: 'Main St, Aberford, Leeds LS25 3DA',
    postcode: 'LS25 3DA',
    parking: 'On-street parking available.',
  },
  bring: 'Comfortable old clothing, trainers and water.',
  price: 'Contact Lucy for price details and to book.',
  closing: 'Book now – places are limited.',
};

/* ---------- Helpers ---------- */

/** "07939828061" → "07939 828061" (UK 5+6 grouping). */
export const formatPhone = (digits: string) =>
  digits.length === 11 ? `${digits.slice(0, 5)} ${digits.slice(5)}` : digits;

/** "09:00" → "9:00am"; with short, "9am" (keeps minutes when not :00). */
export const formatTime = (hhmm: string, short = false) => {
  const [h, m] = hhmm.split(':').map(Number);
  const mins = short && m === 0 ? '' : `:${String(m).padStart(2, '0')}`;
  return `${((h + 11) % 12) + 1}${mins}${h < 12 ? 'am' : 'pm'}`;
};

export const mapsUrl = (postcode: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(postcode)}`;

export type UpcomingHosted = HostedCourse & { startIso: string; endIso: string };

/** Hosted courses that haven't finished yet, in date order, with UTC start/end. */
export function getUpcomingHosted(now = Date.now()): UpcomingHosted[] {
  return hostedCourses
    .map((c) => ({ ...c, startIso: londonToIso(`${c.date}T${c.start}`), endIso: londonToIso(`${c.date}T${c.end}`) }))
    .filter((c) => new Date(c.endIso).getTime() > now)
    .sort((a, b) => a.startIso.localeCompare(b.startIso));
}

const unique = <T>(xs: T[]) => [...new Set(xs)];
const andList = (xs: string[]) => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} & ${xs.at(-1)}`);

/** The three promo lines, worked out from the upcoming courses. */
export function promoLines(list: UpcomingHosted[]) {
  const days = unique(list.map((c) => c.date)).map((d) => dateParts(londonToIso(`${d}T12:00`)));
  const sameMonth = unique(days.map((d) => d.monthYear)).length === 1;
  const dates = sameMonth
    ? `${andList(days.map((d) => `${d.weekdayLong} ${d.day}`))} ${days[0].monthYear}`
    : andList(days.map((d) => d.long));
  const sessions = unique(
    list.map((c) => `${c.audience} ${formatTime(c.start, true)}–${formatTime(c.end, true)}`)
  ).join(' · ');
  const places = unique(list.map((c) => c.places));
  const where = `${andList(unique(list.map((c) => c.venue)))} · Only ${places.length === 1 ? places[0] : Math.min(...places)} places per course`;
  return [dates, sessions, where];
}
