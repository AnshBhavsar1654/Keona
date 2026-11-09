# Keona Beauty Salon

A single-page marketing site for **Keona Beauty Salon**, a hair · skin · nails · bridal
studio in Randesan, Gandhinagar (Gujarat, India).

Built with the Next.js App Router, TypeScript and Tailwind CSS. All business content lives
in one file so the site can be updated without touching markup. Every fact shown on the page
is sourced; anything unconfirmed is listed at the bottom of this file.

---

## Contents

- [Stack](#stack)
- [Requirements](#requirements)
- [Getting started](#getting-started)
- [Scripts](#scripts)
- [Editing content](#editing-content)
- [Photography](#photography)
- [Brand & logo](#brand--logo)
- [Accessibility & SEO](#accessibility--seo)
- [Deployment](#deployment)
- [Before launch — details to confirm](#before-launch--details-to-confirm)
- [Project structure](#project-structure)

---

## Stack

| Concern | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router, React 19) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS v4 (`@theme` tokens, no config file) |
| Icons | Lucide React |
| Logo | `scripts/build-logo.mjs` (sharp) → transparent PNGs in `public/images` |
| Motion | Motion for React (scroll reveals) + CSS keyframes (hero entrance) |
| Fonts | `next/font` — Fraunces (display serif) + Jost (sans) |
| Images | `next/image`, local files only |
| Hosting | Vercel |

No database, auth, backend or third-party booking system. "Booking" is a phone call or an
Instagram DM, which are the studio's real channels.

## Requirements

- Node.js 20.9+ (developed on Node 24)
- npm 10+, **or** Bun 1.1+ (Bun 1.4 used in development)

Both `package-lock.json` (npm) and `bun.lock` (Bun) are committed, so either package manager
works out of the box. Pick one and stay with it.

## Getting started

### With npm

```bash
npm install
npm run dev        # http://localhost:3000
```

### With Bun

```bash
bun install
bun run dev        # http://localhost:3000
```

### Production build

```bash
npm run build && npm start       # or: bun run build && bun start
```

## Scripts

| Script | What it does |
| --- | --- |
| `dev` | Start the dev server |
| `build` | Production build |
| `start` | Serve the production build |
| `lint` | ESLint (`eslint-config-next`) |
| `typecheck` | `tsc --noEmit` |
| `images:fetch` | Dev helper — re-download the placeholder photography |
| `logo:build` | Dev helper — re-derive the logo PNGs from `public/images/logo.jpg` |

## Editing content

**All business facts live in [`src/content/site.ts`](src/content/site.ts).** Components never
hard-code an address, phone number, price or claim — they read from there. To change wording,
hours, services, the gallery or the reviews, edit that file.

Each fact has one home on the page, and it is not repeated anywhere else — don't reintroduce a
second copy when editing. The one deliberate exception is the contact block: stated in full in
Contact, repeated as a footer NAP, and previewed as the phone + address pair in the hero.

| Fact | Stated in |
| --- | --- |
| Studio introduction | Hero lede (`business.shortDescription`) |
| Phone and address | Hero (above the fold), then in full in Contact — plus the NAP repeat in the footer |
| Hours | Contact, summarised in the footer |
| Instagram handle | Contact, footer |
| Treatments and the price note | Services |
| Rating and review extracts | Reviews |
| Logo, tagline, promise | Masthead/footer artwork; the promise is quoted once, in About |

There is no scrolling brand marquee: it only restated the tagline, the specialities and the
promise, all of which already have a home.

Handy switches in the same file:

- `booking.whatsapp` — set to a digits-only international number (e.g. `"919274829140"`) and a
  WhatsApp button appears in the Contact section and the mobile booking bar. Leave `null` until
  the owner confirms which number is on WhatsApp.
- Service `price` / `duration` — add either to an item and it replaces the "Price on request"
  label.
- `galleryMeta.placeholders` — set `false` once the studio's own photographs are in, which hides
  the "placeholder photography" note.
- `reviews` — the rating, count and `asOf` date come from the Google Business Profile; refresh
  them periodically.

## Photography

The gallery currently uses **openly-licensed placeholder images** (CC0 / CC-BY / CC-BY-SA) while
the studio's own photographs are gathered. They are honestly labelled as placeholders on the page
and listed, with author and licence, on the `/credits` route.

- Sources, licences and authors: [`IMAGE_CREDITS.md`](IMAGE_CREDITS.md) and
  [`src/content/image-credits.ts`](src/content/image-credits.ts).
- To replace an image: drop the new file into `public/images/`, update its entry in
  `galleryItems` (`src/content/site.ts`), and write honest `alt` text that describes the photo.
  Remove the matching row from `IMAGE_CREDITS.md` / `image-credits.ts` when its placeholder is gone.
- No photograph is used twice: the hero frame and the About frame have their own files, so
  `galleryItems` holds only the four left over. Keep it that way when adding the studio's own work.
- When every placeholder is replaced, set `galleryMeta.placeholders = false`.

## Brand & logo

The salon's logo is supplied as `public/images/logo.jpg`: a stacked lockup —
the round emblem, the "Keona" wordmark and the "Skin · Hair · Nails · Bridal"
line — sitting on a plain field, so it cannot be dropped onto the site as-is.
`npm run logo:build` (`scripts/build-logo.mjs`) keys that field to transparency
and derives every asset the site uses, so the source artwork stays the single
point of truth:

| Asset (in `public/images`) | Where it appears |
| --- | --- |
| `logo-horizontal(.png)` | the masthead — header and credits header |
| `logo.png` | Open Graph share card; `logo` in the `schema.org` data |
| `logo-light.png` | the footer's dark ground (reversed) |
| `logo-mark.png` / `logo-mark-light.png` | the round emblem on its own |
| `src/app/icon.png`, `src/app/apple-icon.png` | browser tab + home-screen icons |

Paths, intrinsic sizes and alt text are declared once in `business.logo`
([`src/content/site.ts`](src/content/site.ts)) and rendered by
[`src/components/wordmark.tsx`](src/components/wordmark.tsx). To change the
logo, replace `logo.jpg` and re-run `npm run logo:build`; once a vector (SVG)
lockup exists, swap the PNGs for it.

## Accessibility & SEO

- Semantic landmarks, one `h1`, a skip link, visible focus rings, keyboard-operable gallery
  lightbox (arrows, Escape, focus trap, focus restore) and mobile menu.
- Colour pairs meet WCAG AA; body text is ~7.4:1 on the page ground.
- Motion respects `prefers-reduced-motion`; the hero renders without JavaScript.
- `metadata` + Open Graph (generated share card at `opengraph-image.tsx`), `robots.txt`,
  `sitemap.xml`, and LocalBusiness JSON-LD in [`src/lib/structured-data.ts`](src/lib/structured-data.ts)
  built only from verified details.

## Deployment

1. Push the repository to GitHub (or GitLab / Bitbucket).
2. Import it at [vercel.com/new](https://vercel.com/new). Vercel detects Next.js; no build
   settings need changing.
3. Add an environment variable **`NEXT_PUBLIC_SITE_URL`** set to the production URL, e.g.
   `https://keonabeauty.in`. This drives canonical URLs, Open Graph and the sitemap. Until it is
   set, the site falls back to Vercel's production URL.
4. Deploy. Add the custom domain under **Settings → Domains** and follow the DNS instructions.
5. After the first deploy, submit `https://<domain>/sitemap.xml` in Google Search Console.

No server-side environment variables or secrets are required.

## Before launch — details to confirm

None of the following are invented on the site; each is either shown as a neutral placeholder or
omitted until confirmed. (Also mirrored in `needsConfirmation` in `src/content/site.ts`.)

1. **Address wording.** Instagram reads "Shop No. 2 & 3, Ayunum Greens … SMVS Road, Randesan";
   Google lists "Shop-3, Ayunam Greens, near Raysan Road, Kudasan, Gandhinagar 382426". Choose one
   and use it everywhere.
2. **Prices and treatment durations** — currently "Price on request".
3. **The full service menu** — items with `source: "google-review"` (manicure, pedicure, hair spa,
   chemical treatments, waxing, threading, makeup) come from client reviews, not the salon. Confirm
   each, and add anything missing (gel polish, lashes).
4. **Which phone number (if either) is on WhatsApp.**
5. **The studio's own photography** to replace the placeholders.
6. **A vector (SVG/EPS) version of the logo** — the site renders the supplied raster artwork.
7. **The production domain** (`NEXT_PUBLIC_SITE_URL`).
8. **Owner names**: "Komal and Kosha" come from a Google review. Confirm the spelling and anything they want said about themselves.
9. **Whether opening hours change on holidays and festivals.**

## Project structure

```
src/
├─ app/
│  ├─ layout.tsx            # fonts, metadata, JSON-LD
│  ├─ page.tsx              # composes the sections
│  ├─ globals.css           # design tokens + base styles + utilities
│  ├─ opengraph-image.tsx   # generated social share card (uses the logo)
│  ├─ icon.png, apple-icon.png
│  ├─ robots.ts, sitemap.ts
│  └─ credits/page.tsx      # placeholder-image attributions
├─ components/              # header, hero, services, gallery, about,
│                           # reviews, visit, footer, mobile bar, wordmark, …
├─ content/
│  ├─ site.ts               # ← all business content lives here
│  └─ image-credits.ts
└─ lib/                     # fonts, structured-data, utils
public/images/              # the placeholder photography + derived logo assets
scripts/                    # dev-only helpers (images:fetch, logo:build)
```

---

_Design and content notes, including deliberate deviations from a generic template look, are kept
alongside the source. Nothing on the page asserts a price, review, qualification or claim that the
studio has not published._
