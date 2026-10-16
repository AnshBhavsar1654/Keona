# Placeholder image credits

The Keona Beauty Salon website ships with **placeholder photography** because the
studio's own photographs were not available at build time. Every placeholder is
openly licensed for commercial use. Replace each file in `public/images/` with
the salon's own photo of the same filename, then delete the matching entry in
`src/content/image-credits.ts` (the `/credits` page updates automatically).

Images that require attribution (CC BY / CC BY-SA) must keep their credit line
until they are replaced.

| File | Title | Author | Licence |
| --- | --- | --- | --- |
| `hero-nails.webp` | Woman getting manicure, close up | rawpixel | CC0 1.0 |
| `work-nails-1.webp` | Woman manicure nails | rawpixel | CC0 1.0 |
| `work-nails-2.jpg` | Nail polish bottles | Joe Shlabotnik | CC BY 2.0 |
| `work-hair.webp` | Hairdresser fixing bride's hair | rawpixel | CC0 1.0 |
| `work-skin.jpg` | Woman skin — skincare treatment | Authentic Stock (StockSnap) | CC0 1.0 |
| `work-makeup.jpg` | Eyeshadow application on brush (close up) | geehairimages | CC BY 2.0 |

Source links and licence URLs are recorded in `src/content/image-credits.ts`.

Photos of real salon interiors were deliberately *not* used: a stranger's salon
captioned on Keona's site would misrepresent the studio.

## How the set was chosen

Candidates were pulled with `scripts/fetch-images.mjs` and `scripts/list-candidates.mjs`
from [Openverse](https://openverse.org) (which indexes Wikimedia Commons, Flickr,
StockSnap, rawpixel and others), filtered to licences that allow commercial use,
then reviewed by hand — the automated first pick is not always right.

## Replacing them

```bash
# 1. Drop the studio's photos into public/images (any filename / format).
# 2. Point src, alt text and category at them in src/content/site.ts (galleryItems),
#    and update the hero / About image paths in src/components/hero.tsx and about.tsx.
# 3. Remove the entries from src/content/image-credits.ts.
# 4. Set galleryMeta.placeholders = false in src/content/site.ts.
```

## The logo is not a placeholder

`logo.jpg` is the salon's own artwork, so it carries no attribution. The
`logo*.png` files and the app icons are derived from it by
`scripts/build-logo.mjs` — see the **Brand & logo** section of the README.
