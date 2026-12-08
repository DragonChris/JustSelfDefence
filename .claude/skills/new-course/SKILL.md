---
name: new-course
description: Add a new bookable course run (dates, places, tickets) to the Just Self Defence website and put it on sale with Stripe Payment Links. Use when asked to add, schedule, open booking for, or put on sale a new course, class, date or run (10 Week Level 1, Essentials one-day, Level 2), or to close, cancel, change places on, or check bookings for an existing run.
---

# New course run

The site's booking module is one JSON file per run in `src/data/runs/` (format:
`src/data/runs/README.md`). The site builds the date cards, the `/book` row, the event page,
the calendar file and the confirmation page from it; payment is a Stripe Payment Link per ticket.
You never edit page code to add a course.

Tooling: `node scripts/stripe-course.mjs new | publish | sync | status` (run it with no arguments
for help; add `--dry-run` to see what it would send to Stripe).

## 1. Gather the details

Ask only for what you can't default. Defaults come from `COURSES` in `scripts/stripe-course.mjs`
and the facts in `src/data/courses.ts`:

| Detail | Needed | Default |
| --- | --- | --- |
| Course | yes | — (`level-1`, `one-day-course`, `level-2`) |
| First class date and start time | yes | Level 1: Sundays 10:30 |
| End time | no | Level 1/2: +1 hr; Essentials: +4 hrs |
| Number of weekly classes | no | 10 (Essentials: 1) |
| Places | no | Level 1: 14, Level 2: 12, Essentials: 14 |
| Tickets and prices | no | Level 1: Full course £90, or Deposit £10 (week 1 free, then £10 a week; £90 total); Level 2: First class £10, then £10 a class paid at each class (runs once enough people sign up); Essentials: £45 in full, or Deposit £10 (rest paid on the day); price can vary by venue |
| Note for the event page | no | e.g. "Sundays from 11 April 2027." |
| Venue | no | Swillington Village Hall |

Skip dates the user says the hall is closed (bank holidays, Christmas) by editing `sessions`
after step 2. Check there's no clash with an existing file in `src/data/runs/`.

Before anything touches Stripe, show a short summary (course, every date, times, places,
tickets with prices) and get a yes.

## 2. Write the module

Id: `YYYY-MM-<course>` of the first class, e.g. `2027-04-level-1` (add `-b` if taken).

```bash
node scripts/stripe-course.mjs new 2027-04-level-1 --course level-1 --start 2027-04-11T10:30 \
  --note "Sundays from 11 April 2027. One ticket covers all 10 weeks."
```

Options: `--end 11:30 --weeks 10 --capacity 14 --status draft` and repeatable
`--ticket "id:Name:pence:Description"` (replaces the default tickets). Then open the file and fix
anything the flags can't express (skipped weeks, a different venue). Run `npm run build`: it
validates every module and fails with a clear message on mistakes.

## 3. Put it on sale in Stripe

The Stripe account is **live**. Confirm with the user before creating anything.

**With a key** (`STRIPE_SECRET_KEY` set, restricted key with write on Products, Prices, Payment Links):

```bash
node scripts/stripe-course.mjs publish 2027-04-level-1 --dry-run   # check
node scripts/stripe-course.mjs publish 2027-04-level-1
```

This creates one product for the run, a price and a Payment Link per ticket (reusing a `productId` /
`priceId` already in the module, e.g. one made in the Stripe dashboard), writes the ids and
`url` into the module, sets `"status": "on-sale"`, and sets each link's limit to the places left.

**Without a key, using the Stripe MCP tools** (`mcp__Stripe__*`, account `justselfdefence.co.uk`,
livemode true), do what `cmdPublish` in the script does, per ticket:

1. `PostProducts` once: `name` "<course full name> · starts <Weekday, D Month YYYY>",
   `metadata[run_id]`, `metadata[course]`.
2. `PostPrices`: `product`, `currency` gbp, `unit_amount` (pence), `nickname` "<id> · <ticket name>",
   `metadata[run_id]`, `metadata[ticket_id]`.
3. `PostPaymentLinks`: `line_items[0][price]`, `line_items[0][quantity]` 1,
   `metadata[run_id]`, `metadata[ticket_id]`,
   `after_completion[type]` redirect, `after_completion[redirect][url]`
   `https://dragonchris.github.io/JustSelfDefence/book/confirmed?run=<id>` (the site's real domain once it moves),
   `phone_number_collection[enabled]` true, `name_collection[individual][enabled]` true,
   custom field `medical` "Injuries or medical conditions?" (text, optional),
   `restrictions[completed_sessions][limit]` = capacity, `submit_type` book,
   `inactive_message` "Sorry, this course is now fully booked or booking has closed. See other dates on our website."
4. Write `"stripe": { "productId", "priceId", "paymentLinkId", "url" }` into the ticket and set
   `"status": "on-sale"`.

Leave automatic tax off unless the user says Just Self Defence is VAT registered: with tax-exclusive
prices it would add VAT on top of the advertised price.

## 4. Check and publish the site

1. `npm run build` (0 errors). The run appears at `dist/book/<id>.html`.
2. Optionally preview (`npm run preview`) and open `/book/<id>`: dates, tickets and the Book
   button (a `buy.stripe.com` link) should be right.
3. Commit only `src/data/runs/<id>.json` (not `dist/`), with a message like
   "Add 10 Week Course Level 1 from 11 April 2027", and push. Pushing to `main` deploys the site
   (GitHub Actions); on another branch, say a merge is needed to go live.
4. Tell the user the event page URL (`https://dragonchris.github.io/JustSelfDefence/book/<id>`)
   and the Stripe links.

## Other jobs on an existing run

Edit the module, build, commit and push, then `node scripts/stripe-course.mjs sync <id>` so Stripe matches
(or the hourly deploy does it if `STRIPE_SYNC_KEY` is set, or the Worker on the next booking):

- **Cash or bank transfer booking:** `bookedOffline` + 1.
- **Close booking:** `"status": "closed"` (still listed, no Book button; links switched off).
- **Cancel:** `"status": "cancelled"` (hidden; links off). Refunds are done in the Stripe dashboard.
- **More or fewer places:** change `capacity`.
- **Who has booked:** `node scripts/stripe-course.mjs status [id]`, or with the MCP tools list
  Checkout Sessions with `payment_link=<plink id>` and `status=complete` (name, email, phone and the
  medical answer are on each session's `customer_details` and `custom_fields`).
- **New price:** Stripe prices can't be edited. Add a new ticket and publish (only tickets without
  a `stripe` block are created); mark the old ticket `"retired": true` (its sales still count towards
  places) and run `sync` to switch its link off.
