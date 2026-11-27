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
| Upcoming dates                        | `src/data/events.ts`              |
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
- **Date cards** (home, course pages, Book list) currently come from `src/data/events.ts`. Past dates are
  hidden at build time *and* in the browser, so a stale date can never show.
- **Next step:** replace `loadEvents()` with a fetch from the Bookwhen API through a small Cloudflare Worker
  (keeps the API key private, cache ~10 min) and set `eventsSource = 'live'`. Nothing else changes.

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
