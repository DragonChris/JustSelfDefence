/**
 * Calendar file for one course run: every class as its own event.
 * Linked from the event page and the booking confirmation page.
 */
import type { APIRoute } from 'astro';
import { site } from '../../config';
import { getAllEvents, type CourseEvent } from '../../data/events';

export function getStaticPaths() {
  return getAllEvents().map((event) => ({ params: { id: event.id }, props: { event } }));
}

const stamp = (iso: string) => iso.replace(/[-:]/g, '').replace(/\.\d+/, '');
const esc = (s: string) => s.replace(/[\;,]/g, (c) => '\\' + c).replace(/\n/g, '\\n');

export const GET: APIRoute = ({ props }) => {
  const event = (props as { event: CourseEvent }).event;
  const now = stamp(new Date().toISOString());
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Just Self Defence//Courses//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    ...event.dates.flatMap((s, i) => [
      'BEGIN:VEVENT',
      `UID:${event.id}-${i + 1}@justselfdefence`,
      `DTSTAMP:${now}`,
      `DTSTART:${stamp(s.start)}`,
      `DTEND:${stamp(s.end)}`,
      `SUMMARY:${esc(event.sessions > 1 ? `${event.title} (week ${i + 1} of ${event.sessions})` : event.title)}`,
      `LOCATION:${esc(`${event.location}, ${event.address}`)}`,
      `DESCRIPTION:${esc(`Just Self Defence. Wear comfortable clothes and trainers. Questions: ${site.email} or ${site.phone.display}.`)}`,
      'END:VEVENT',
    ]),
    'END:VCALENDAR',
  ];
  return new Response(lines.join('\r\n') + '\r\n', { headers: { 'Content-Type': 'text/calendar; charset=utf-8' } });
};
