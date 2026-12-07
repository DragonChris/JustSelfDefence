# Just Self Defence website

Static Astro site built from the "Just Self Defence website options" design (dark direction).
Dates, tickets and bookings are built into the site (one JSON module per course run); payment is by **Stripe**.

## Run it

```bash
npm install
npm run dev      # http://localhost:4321/JustSelfDefence/
npm run build    # type-checks, then builds to dist/
```

Hosted on **GitHub Pages**: every push to `main` builds and deploys via `.github/workflows/deploy.yml`
(repo Settings → Pages → Source: **GitHub Actions**). Live at https://dragonchris.github.io/JustSelfDefence/.
Internal links go through `url()` in `src/lib/url.ts`, so moving to a custom domain is a one-line change in `astro.config.mjs`.

## Where things live

| Change this…                          | …in this file                     |
| ------------------------------------- | --------------------------------- |
| Email, phone, venue, booking, Payhip  | `src/config.ts`                   |
| Course facts, prices, cross-links     | `src/data/courses.ts`             |
| Course runs: dates, places, tickets   | `src/data/runs/*.json`            |
| FAQs, phases, credentials, stats      | `src/data/content.ts`             |
| Session-by-session comparison         | `src/data/agenda.ts` (example!)   |
| Colours, type, buttons, cards         | `src/styles/global.css` (tokens)  |

Pages: `/`, `/courses`, `/level-1`, `/one-day-course` (Essentials), `/level-2`, `/organisations`,
`/teens-and-schools`, `/safeguarding`, `/host`, `/book`, `/about`, `/contact`, `/books` (ebook).
Old HubSpot URLs redirect via `astro.config.mjs`.

Text in **[square brackets]** is a fact still to confirm with Chris (carried over from the design).

## Bookings (course-run modules + Stripe)

Bookwhen has been replaced by a booking module that lives in this repo:

- **One JSON file per course run** in `src/data/runs/` (format and everyday jobs: `src/data/runs/README.md`).
  From it the site builds the date cards (home, course pages), the timetable on `/book`, an event page
  `/book/<id>` (every class date, venue, ticket choice, places left, **Book now**), a calendar file
  `/book/<id>.ics` and the confirmation page `/book/confirmed`.
- **Add a course with Claude:** ask "add a new course" in Claude Code; the `new-course` skill
  (`.claude/skills/new-course/SKILL.md`) gathers the details, writes the module, creates the Stripe
  product, prices and Payment Links, builds and commits. Or by hand:
  `node scripts/stripe-course.mjs new <id> --course level-1 --start 2027-04-11T10:30`, then `publish <id>`.
- **Payment:** each ticket (e.g. Full course, Deposit) is a Stripe Payment Link. Checkout collects name,
  email, phone and an optional medical note, then returns to `/book/confirmed?run=<id>`. Stripe emails the receipt.
- **Places left:** each link has a Stripe limit, so Stripe itself stops sales when it's full. The build reads how
  many have sold (repository secret `STRIPE_API_KEY`: restricted key, Payment Links **read**), and the hourly
  deploy keeps every ticket's limit in step with the places left (optional secret `STRIPE_SYNC_KEY`:
  Payment Links **write**). For instant counts and per-booking limits, deploy the Worker in `worker/` and set
  `livePlacesUrl` in `src/config.ts`.
  - Without `STRIPE_API_KEY` cards say "Places available"; if Stripe can't be reached the build fails on purpose,
    so the previous deploy stays up.
- **Who's booked:** `STRIPE_SECRET_KEY=… node scripts/stripe-course.mjs status`, or the Stripe dashboard
  (Payment Links → the link → Payments).
- Past dates are hidden at build time *and* in the browser, so a stale date can never show.

## Enquiry form

One form (`src/components/EnquiryForm.astro`) replaces the HubSpot forms. `?interest=teens|bespoke|hosting|booking|dates|other`
preselects the dropdown. Set `enquiryFormEndpoint` in `src/config.ts` (Tally, Formspree, Netlify Forms…) to
post directly; until then it opens the visitor's email app with the message filled in.

## Before launch

- [ ] Set `site` in `astro.config.mjs` to the real domain (canonical URLs)
- [ ] Enquiry form endpoint, Payhip and Amazon links, Facebook URL (`src/config.ts`)
- [ ] Real photos for course/teen pages, ebook cover, venue map
- [ ] Policy PDFs in `public/documents/` and their `href`s in `src/pages/safeguarding.astro`
- [ ] Replace the example agenda in `src/data/agenda.ts`
- [ ] Stripe: publish the January 2027 run (`node scripts/stripe-course.mjs publish 2027-01-level-1`). It reuses the
      existing "10 Week Course Jan 2027" product and £90 price; afterwards switch off the old £90 link (no limit or redirect)
- [ ] Stripe: add repository secrets `STRIPE_API_KEY` (and optionally `STRIPE_SYNC_KEY`); confirm when the £80 balance is paid
      and refund policy (`booking.refundPolicy` in `src/config.ts`)
- [ ] Cancel the Bookwhen subscription once the first Stripe booking has gone through
- [ ] Teen ages: the design says 13–17 in some places and 12–18 in others (`teenAges` in `src/data/content.ts`)
