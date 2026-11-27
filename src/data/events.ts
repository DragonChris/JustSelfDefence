/**
 * Upcoming dates.
 *
 * TODAY: a hand-kept list copied from Bookwhen (checked 28 Nov 2026).
 * NEXT:  swap `loadEvents()` for a fetch from the Bookwhen API via a small Cloudflare
 *        Worker (keeps the API key private, caches ~10 min). Nothing else needs to change:
 *        every page reads dates through `getUpcomingEvents()`.
 *
 * Past dates are filtered out at build time, so a stale entry can never show.
 */
import { bookwhen, venue } from '../config';
import type { CourseSlug } from './courses';

export interface BookwhenEvent {
  /** Bookwhen event id, e.g. "ev-s1rvp-20270110103000". */
  id: string;
  tag: CourseSlug;
  title: string;
  /** ISO start of the first session WITH its UTC offset (Bookwhen's API includes it): +00:00 in winter, +01:00 in summer. */
  start: string;
  /** "Sundays 10:30–11:30 · 10 weeks" */
  schedule: string;
  location: string;
  price: string;
  /** "14 places", "Level 1 graduates", … */
  availability: string;
  bookingUrl: string;
}

/** Where the dates came from. Only 'live' shows the "Live from Bookwhen" note. */
export const eventsSource: 'static' | 'live' = 'static';

function loadEvents(): BookwhenEvent[] {
  return [
    {
      id: 'ev-s1rvp-20270110103000',
      tag: 'level-1',
      title: '10 Week Course · Level 1',
      start: '2027-01-10T10:30:00+00:00',
      schedule: 'Sundays 10:30–11:30 · 10 weeks',
      location: venue.name,
      price: '£80, or £10 a week · £10 deposit',
      availability: '14 places',
      bookingUrl: bookwhen.eventUrl('ev-s1rvp-20270110103000'),
    },
  ];
}

export function getUpcomingEvents(options: { tag?: CourseSlug; limit?: number } = {}): BookwhenEvent[] {
  const now = Date.now();
  const events = loadEvents()
    .filter((e) => new Date(e.start).getTime() >= now)
    .filter((e) => !options.tag || e.tag === options.tag)
    .sort((a, b) => a.start.localeCompare(b.start));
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
  weekday: fmt(iso, { weekday: 'short' }).toUpperCase(),
  month: fmt(iso, { month: 'short' }).toUpperCase(),
  monthYear: fmt(iso, { month: 'long', year: 'numeric' }),
  long: fmt(iso, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).replace(',', ''),
  short: fmt(iso, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }).replace(',', ''),
});
