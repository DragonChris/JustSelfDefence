/**
 * Hosted courses: taught by Chris Renton (Just Self Defence) but organised and booked by an
 * independent organiser. They are NOT sold through Stripe; visitors call or text the organiser.
 *
 * To add or remove a date, edit `hostedCourses` below. Dates are UK local time.
 * A course disappears automatically once it has finished (at build time and in the browser),
 * and the whole section hides when none are left.
 */
import { londonToIso } from './events';

export interface HostedCourse {
  /** "2027-01-09" */
  date: string;
  /** 24-hour UK time, "09:00" */
  start: string;
  end: string;
  title: string;
  venue: string;
  places: number;
  organiser: string;
  /** Digits only, e.g. "07939828061". Shown as "07939 828061". */
  phone: string;
}

/** Shown once, under the cards. */
export const hostedSection = {
  heading: 'Hosted Courses – Aberford',
  subheading: 'Taught by Chris Renton, Just Self Defence · Organised by Lucy',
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

export const hostedCourses: HostedCourse[] = [
  { date: '2027-01-09', start: '09:00', end: '13:00', title: 'Essential Self Defence (Adults)', venue: 'Aberford Village Hall', places: 14, organiser: 'Lucy', phone: '07939828061' },
  { date: '2027-01-09', start: '14:00', end: '17:00', title: 'Teen Self Defence (Ages 13–17)', venue: 'Aberford Village Hall', places: 14, organiser: 'Lucy', phone: '07939828061' },
  { date: '2027-01-23', start: '09:00', end: '13:00', title: 'Essential Self Defence (Adults)', venue: 'Aberford Village Hall', places: 14, organiser: 'Lucy', phone: '07939828061' },
  { date: '2027-01-23', start: '14:00', end: '17:00', title: 'Teen Self Defence (Ages 13–17)', venue: 'Aberford Village Hall', places: 14, organiser: 'Lucy', phone: '07939828061' },
];

/* ---------- Helpers for the page ---------- */

/** "07939828061" → "07939 828061" (UK mobile / 5+6 grouping). */
export const formatPhone = (digits: string) =>
  digits.length === 11 ? `${digits.slice(0, 5)} ${digits.slice(5)}` : digits;

/** "09:00" → "9:00am", "13:00" → "1:00pm" */
export const formatTime = (hhmm: string) => {
  const [h, m] = hhmm.split(':').map(Number);
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, '0')}${h < 12 ? 'am' : 'pm'}`;
};

export const mapsUrl = (postcode: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(postcode)}`;

/** Upcoming hosted courses, in date order, with UTC start/end for display and hiding. */
export function getUpcomingHosted(now = Date.now()) {
  return hostedCourses
    .map((c) => ({ ...c, startIso: londonToIso(`${c.date}T${c.start}`), endIso: londonToIso(`${c.date}T${c.end}`) }))
    .filter((c) => new Date(c.endIso).getTime() > now)
    .sort((a, b) => a.startIso.localeCompare(b.startIso));
}
