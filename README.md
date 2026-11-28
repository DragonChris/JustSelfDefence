# Just Self Defence website

Static Astro site built from the "Just Self Defence website options" design (dark direction).
Dates, places and payments live in **Bookwhen**; this site is the brochure around them.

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
| Email, phone, venue, Bookwhen, Payhip | `src/config.ts`                   |
| Course facts, prices, cross-links     | `src/data/courses.ts`             |
| Upcoming dates (from Bookwhen)        | `src/data/events.ts`              |
| FAQs, phases, credentials, stats      | `src/data/content.ts`             |
| Session-by-session comparison         | `src/data/agenda.ts` (example!)   |
| Colours, type, buttons, cards         | `src/styles/global.css` (tokens)  |

Pages: `/`, `/courses`, `/level-1`, `/one-day-course` (Essentials), `/level-2`, `/organisations`,
`/teens-and-schools`, `/safeguarding`, `/host`, `/book`, `/about`, `/contact`, `/books` (ebook).
Old HubSpot URLs redirect via `astro.config.mjs`.

Text in **[square brackets]** is a fact still to confirm with Chris (carried over from the design).

## Bookings (Bookwhen)

- **Book page** embeds Bookwhen's own schedule (`https://bookwhen.com/justselfdefence/iframe`), so every
  date Chris adds in Bookwhen is bookable immediately. Bookwhen's normal event pages refuse to be framed,
  so per-event **Book** buttons open the event page on Bookwhen.
- **Date cards** (home, course pages, Book list) come from the **Bookwhen API** at build time
  (`src/data/events.ts`). The deploy workflow rebuilds **every hour**, so a class added in Bookwhen
  appears on the site within the hour (or straight away: Actions → Deploy to GitHub Pages → Run workflow).
  - Setup: create an API token in Bookwhen, then add it in GitHub as repository secret `BOOKWHEN_API_KEY`
    (Settings → Secrets and variables → Actions). Without it the site uses the fallback list in `events.ts`.
  - Give each Bookwhen event a tag: `level-1`, `one-day-course` or `level-2` (titles are used as a guess
    otherwise; untagged events that can't be matched are skipped, with a warning in the build log).
  - Weekly sessions of one course are grouped into one card (by course ticket, else by title and week).
  - Price shows the wording in `courses.ts`; while that is still `[£ price]`, the cheapest Bookwhen ticket.
  - If Bookwhen can't be reached the build fails on purpose, so the previous deploy stays up.
- **Places left** show on each card ("9 of 14 places left", "Only 3 places left", "Fully booked"),
  from Bookwhen's attendee limit and count. They're as fresh as the last hourly build; for minute-by-minute
  counts deploy the small Cloudflare Worker in `worker/` and set `livePlacesUrl` in `src/config.ts`.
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
- [ ] Bookwhen: account currency shows **$90.00** for Level 1; the design says **£80, or £10 a week, £10 deposit**,
      and there's no deposit ticket yet
- [ ] Teen ages: the design says 13–17 in some places and 12–18 in others (`teenAges` in `src/data/content.ts`)
