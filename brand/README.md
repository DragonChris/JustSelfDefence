# Just Self Defence · Brand guidelines

**Version 1.0 · December 2026**

This is the reference for how Just Self Defence (JSD) looks and sounds, wherever it appears: the website, e-learning, ebooks, posters, social posts, emails and certificates.

- **Visual version:** [dragonchris.github.io/JustSelfDefence/brand/](https://dragonchris.github.io/JustSelfDefence/brand/)
- **Tokens for developers:** [`tokens.css`](tokens.css) and [`tokens.json`](tokens.json)
- **Logo files:** [`logo/`](logo/)

---

## 1. Who we are

Just Self Defence has taught practical self-defence in West Yorkshire since 2005. Founder and instructor **Chris Renton** brings over forty years of martial arts experience, along with years running pubs and working the door. In 2026 he received the UK Martial Arts Show Hall of Fame **Top Instructor** award.

**What we believe:** you don't need years of training to protect yourself. Self-defence is about the whole incident: before, during and after. It isn't sport fighting and it isn't fitness.

**Who we talk to:**

- Women aged 20 and over (our core audience)
- Students, teenagers, schools and colleges
- Martial artists who want the real-world side
- Organisations, community groups and local hosts

### Brand line

> **It's not fighting. It's Just Self Defence.**

Supporting lines from the website (use as given):

- *You don't need to spend years learning Just Self Defence.*
- *Reaction time is a key to survival.*
- *Don't let your mindset be overlooked.*

### The Four Phases

Our method, always in this order and always with these names:

| # | Phase | One line |
|---|-------|----------|
| 01 | **Awareness** | Spot trouble early, read the signs and stay out of it before it starts. |
| 02 | **Guard** | Protect your space with a simple, strong guard when someone closes in. |
| 03 | **Voice** | Use your words, tone and body language to stop a situation escalating. |
| 04 | **Defence** | Respond physically only when you have to, then get away safely. |

---

## 2. Logo

![JSD roundel](logo/jsd-roundel.png)

The **roundel**: a red ring with "JUST SELF DEFENCE" set top and bottom, "20" and "05" either side, and a clenched fist in the centre. The disc inside is white, so it reads clearly on black, navy and photographs.

| Do | Don't |
|----|-------|
| Use the supplied file as it is | Recolour the ring (it is always JSD Red `#8C0303`) |
| Leave clear space of at least ¼ of its width all round | Stretch, rotate, outline or add shadows |
| Keep it at least 48px (screen) or 15mm (print) wide | Place it over busy parts of a photo |
| Put it on black, navy or a calm photo | Put it on JSD Red or yellow |

**Usual placements:** top-left in the site header (56px), footer (72px), the corner of posters and slides, and the centre of certificates.

> **Still needed:** a vector master (SVG or PDF) of the roundel. The current file is 240 × 240px, which is fine for the web but too small for large print. A one-colour white version for embroidery and t-shirts would also be useful.

---

## 3. Colour

JSD uses a **dark** look: a black base, navy and green panels, and one bright accent, yellow.

### Core

| Swatch | Name | Hex | Use it for |
|--------|------|-----|------------|
| ⬛ | **Black** | `#000000` | Page background. Every layout starts here. |
| 🟦 | **Navy** | `#051D40` | Panels, cards, alternate sections |
| 🟨 | **Yellow** | `#E1C340` | Primary buttons, eyebrows, links, highlights, focus ring |
| ⬜ | **White** | `#FFFFFF` | Body text and headings on dark |

### Supporting

| Name | Hex | Use it for |
|------|-----|------------|
| **Navy raised** | `#254159` | A card sitting on a navy section; pills |
| **Green** | `#36594C` | Alternate panels: trust, community, safeguarding |
| **JSD Red** | `#8C0303` | The logo, small tags ("New", "Few places") and alerts. Never large areas. |
| **Ink** | `#111111` | Text on white or yellow |
| **Muted** | `#C7CDD6` | Secondary text on dark |
| **Mint** | `#9FD8B9` | Positive notes |
| **Live** | `#5FBF8F` | The live "places left" dot only |

### Proportion

Roughly **60% black · 25% navy or green · 10% white text · 5% yellow**. Yellow works because it's scarce. If everything is yellow, nothing stands out.

### Contrast (checked to WCAG 2.1)

| Text | On | Ratio | OK for |
|------|----|-------|--------|
| White | Black | 21 : 1 | Everything |
| White | Navy | 16.7 : 1 | Everything |
| White | Green | 7.8 : 1 | Everything |
| Yellow | Black | 12.1 : 1 | Everything |
| Yellow | Navy | 9.6 : 1 | Everything |
| Yellow | Green | 4.5 : 1 | Large text and buttons only |
| Black | Yellow | 12.1 : 1 | Everything (button labels) |
| Muted | Navy | 10.5 : 1 | Everything |
| Faint `#6B7685` | Black | 4.6 : 1 | Black backgrounds only, never on navy or green |

### Legacy colours

Earlier print documents used **maroon `#6B1E2E`** and **gold `#C9A84C`** with Georgia. They're now **retired**. Don't use them in anything new, and move existing workbooks and handouts to the palette above when they're next updated.

---

## 4. Typography

| Role | Typeface | Weight | Style |
|------|----------|--------|-------|
| **Display** (H1, H2, bands, stats) | [Barlow Condensed](https://fonts.google.com/specimen/Barlow+Condensed) | 700 (600 for sub-heads) | UPPERCASE, tight leading |
| **Body**, buttons, labels | [Poppins](https://fonts.google.com/specimen/Poppins) | 400 / 600 / 700 | Sentence case |
| **Long-form print** (books, workbooks) | Georgia | Regular / Bold | Sentence case |

Both web fonts are free from Google Fonts. Fallback: Helvetica Neue, then Arial.

### Scale

| Style | Size | Line height | Notes |
|-------|------|-------------|-------|
| H1 | 44 → 84px (fluid) | 1.05 | Barlow Condensed 700, uppercase |
| H2 | 34 → 52px (fluid) | 1.1 | Barlow Condensed 700, uppercase |
| Band heading | 30 → 44px | 1.1 | For call-to-action bands |
| H3 | 26px | 1.1 | Barlow Condensed 700, uppercase |
| Eyebrow | 13px | — | Poppins 700, uppercase, +0.14em tracking, **yellow** |
| Lead | 19–20px | 1.75 | Poppins 400 |
| Body | 17px | 1.7 | Poppins 400 |
| Small | 14px | 1.6 | Poppins 400 |
| Label | 12px | — | Poppins 700, uppercase, +0.1em tracking, muted |

### The heading pattern

Each section opens the same way: a short yellow **eyebrow**, then a white uppercase **headline**, then an optional lead paragraph.

```
WHERE TO START                      ← eyebrow (yellow, 13px)
WHICH COURSE IS RIGHT FOR ME?       ← H2 (Barlow Condensed)
Short lead sentence in Poppins.     ← lead
```

---

## 5. Components

### Buttons

All buttons are **pill-shaped** (50px radius), at least 48px tall, Poppins 700, 16px, in **sentence case** ("Book now", not "BOOK NOW").

| Variant | Look | Hover | Use |
|---------|------|-------|-----|
| **Primary** | Yellow fill, black text | White fill | The single main action: *Book now*, *See dates* |
| **Outline** | White border, white text | White fill, black text | Second action next to a primary |
| **Light** | White fill, ink text | Yellow fill | On photos or green panels |
| **Dark** | Black fill, white text | Navy fill | On yellow bands |
| **Text link** | Yellow, bold, with → | White, underlined | "Find out more" inside cards |

Use **one primary button per view**. Labels are verbs that say what happens next: *Book your place*, *See all dates*, *Ask a question*, *Register interest*.

### Cards

Navy background, 10px radius, 28px padding, no shadow. Variants: **raised** (`#254159`) on navy sections, **green**, **outlined in yellow** for a featured option, and **dashed** for "coming soon".

### Tags and pills

- **Tag:** small, square (4px radius), uppercase, JSD Red or green: `NEW`, `FEW PLACES`, `TEENS`.
- **Pill:** rounded, navy-raised or yellow: prices, durations, "4 hours", "£ per person".

### Focus and accessibility

- Every interactive element shows a **3px yellow focus ring** with a 3px offset.
- Touch targets are at least **44 × 44px**.
- Respect *reduced motion*: no auto-playing animation.
- Every image needs alt text. The logo's alt text is "Just Self Defence logo".

### Layout

- Max content width **1200px**; side gutter 40px (20px on mobile).
- Section padding **88px** top and bottom (60px on mobile).
- Alternate section backgrounds (black → navy → black → green) to separate content without lines.

---

## 6. Photography

- **Real class photos only:** real students, real venues, real drills. No stock "fighter" imagery and nothing that looks AI-generated.
- Show **ordinary people** of mixed ages and builds, especially women, practising under realistic pressure.
- Show **concentration and confidence**, not aggression. Avoid blood, weapons pointed at camera, and staged menace.
- Get consent from everyone identifiable. For under-18s, get written consent from a parent or guardian, and never pair a child's photo with their full name.
- Prefer natural, slightly warm light. Keep text off busy areas; put a black gradient behind any text overlay.
- If a photo hasn't been taken yet, leave a clearly marked placeholder rather than using a stand-in.

---

## 7. Voice and tone

JSD sounds like **Chris in the room**: warm, direct and plain-spoken, and with a bit of humour from someone who has been there.

| We are | We are not |
|--------|------------|
| **Direct.** Short sentences. Say the thing. | Corporate, padded or jargon-heavy |
| **Reassuring.** "No experience needed. You work at your own pace." | Fear-based. We don't sell with scary statistics. |
| **Empowering.** "You'll leave knowing what to do." | Macho or aggressive. This isn't sport fighting. |
| **Honest.** We say what a course covers, and how much. | Overpromising. No "secret techniques" or guarantees. |
| **Practical.** Everyday safety: getting home, the pub, the bus stop. | Abstract martial arts philosophy |

### Writing rules

1. **Talk to one person.** Write "you", not "participants" or "attendees".
2. **Lead with the benefit, then the detail.** *"Feel safer getting home. One 4-hour session, no experience needed."*
3. **Use British spelling:** defence, organise, colour, programme.
4. **Use sentence case** for headings in documents and for buttons. Uppercase is a display-font style on the web, not something you type.
5. **Every promo ends with one clear action**: a link, a button or a QR code. Add *"Find us on Facebook: Just Self Defence"* where it fits.
6. **Check before publishing:** dates, prices and venues must be current. Never reuse an old date or assume a past venue is still running.
7. **Don't claim equal depth.** A 4-hour course *introduces* the Four Phases; it doesn't master them.

### Words we use

practical self-defence · personal safety · the whole incident: before, during and after · the Four Phases · Awareness · Guard · Voice · Defence · The Switch · getting home safely · confidence

### Words we avoid

fighting (except "It's not fighting") · combat · kill / destroy / neutralise · secret · guaranteed · "ladies" in a patronising way · victim (say "person", "you")

---

## 8. Applying the brand

| Channel | Notes |
|---------|-------|
| **Website** | Built from these tokens: `src/styles/global.css` in this repo. |
| **E-learning (Teachable)** | Set the theme to black/navy with a yellow accent; Poppins body text. Course thumbnails: photo + Barlow Condensed title + roundel. |
| **Ebooks and workbooks** | Georgia body, Barlow Condensed chapter titles, navy header bar, yellow rule. Roundel on the cover. |
| **Posters and flyers** | Black background, one strong photo, a big Barlow Condensed headline, one yellow button-shaped CTA, QR code bottom right, roundel top left. |
| **Social posts** | 1080 × 1080 or 1080 × 1350. Photo plus a short headline. Keep at least 60px clear at the edges. |
| **Email** | White background for readability, navy header with roundel, yellow pill button, Poppins/Arial. |
| **Certificates** | White or cream, navy border, centred roundel, Barlow Condensed name, Georgia body. |

---

## 9. Contact and credits

**Just Self Defence** · West Yorkshire · [justselfdefence.co.uk](https://www.justselfdefence.co.uk) · justselfdefence@gmail.com

© Just Self Defence. The JSD name, roundel and Four Phases method belong to Just Self Defence. These guidelines are public for partners, hosts, designers and printers. Please don't use the logo for anything JSD hasn't approved.
