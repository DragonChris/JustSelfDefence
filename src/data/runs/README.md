# Course runs (the booking module)

Each JSON file here is one bookable run of a course. The site builds everything else from it:
the date card on the home and course pages, the row on `/book`, the event page `/book/<id>`
(all dates, venue, tickets, Book button), the calendar file `/book/<id>.ics` and the
confirmation page Stripe returns to.

**Easiest way to add one:** ask Claude to "add a new course" (the `new-course` skill in
`.claude/skills/`). It writes this file, creates the Stripe Payment Links and publishes.

## Format

```jsonc
{
  "id": "2027-01-level-1",        // = file name; used in the URL /book/2027-01-level-1
  "course": "level-1",            // level-1 | one-day-course | level-2 (src/data/courses.ts)
  "status": "on-sale",            // draft (hidden) | on-sale | closed (shown, no booking) | cancelled (hidden)
  "capacity": 14,                 // places across all tickets
  "bookedOffline": 0,             // places paid in cash / bank transfer / given free
  "waitingList": true,            // when full, offer "Join waiting list"
  "note": "Sundays from 10 January 2027.",   // optional line on the event page
  "title": "…",                   // optional; defaults to the course's full name
  "location": { "name": "…", "address": "…" },  // optional; defaults to Swillington Village Hall
  "sessions": [                   // every class, UK local time (GMT/BST handled)
    { "start": "2027-01-10T10:30", "end": "2027-01-10T11:30" }
  ],
  "tickets": [
    {
      "id": "full", "name": "Full course", "price": 8000,   // pence
      "description": "All 10 weeks, paid in full.",
      "stripe": { "productId": "…", "priceId": "…", "paymentLinkId": "plink_…", "url": "https://buy.stripe.com/…" }
    }
  ]
}
```

`stripe` is filled in by `node scripts/stripe-course.mjs publish <id>`; a ticket without it shows
"Booking opens soon". The build checks every file and stops with a clear message if one is wrong.

## Everyday jobs

| Job | Do this |
| --- | --- |
| Someone paid cash | Add 1 to `bookedOffline`, push, then `node scripts/stripe-course.mjs sync <id>` |
| Stop taking bookings | `"status": "closed"`, push, then `sync <id>` (switches the Stripe links off) |
| Cancel a run | `"status": "cancelled"`, push, `sync <id>`, refund in the Stripe dashboard |
| More places | Raise `capacity`, push, `sync <id>` |
| Who's booked? | `node scripts/stripe-course.mjs status`, or Stripe → Payment Links → the link → Payments |
| Change a price | Add a new ticket and `publish` (Stripe prices can't change); mark the old one `"retired": true` and `sync` |

Old runs can stay: past dates hide themselves, and their event pages keep working for old links.
