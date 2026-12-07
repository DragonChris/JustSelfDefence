/**
 * Machine-readable list of runs and their Stripe Payment Links, for the places Worker
 * (worker/places.js). Holds nothing secret: link ids are public in the Book buttons anyway.
 */
import type { APIRoute } from 'astro';
import { runs } from '../../data/events';

export const GET: APIRoute = () =>
  new Response(
    JSON.stringify(
      runs
        .filter((r) => r.status === 'on-sale' || r.status === 'closed')
        .map((r) => ({
          id: r.id,
          status: r.status,
          capacity: r.capacity,
          bookedOffline: r.bookedOffline ?? 0,
          waitingList: !!r.waitingList,
          paymentLinks: r.tickets.map((t) => t.stripe?.paymentLinkId).filter(Boolean),
          retiredLinks: r.tickets.filter((t) => t.retired).map((t) => t.stripe?.paymentLinkId).filter(Boolean),
        })),
      null,
      2,
    ),
    { headers: { 'Content-Type': 'application/json' } },
  );
