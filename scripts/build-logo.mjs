/**
 * ---------------------------------------------------------------------------
 * Derives the web-ready logo assets from the salon's source artwork.
 * ---------------------------------------------------------------------------
 * Source:  public/images/logo.jpg — a flat JPEG of the full lockup (round
 *          emblem, "Keona" wordmark, "Skin • Hair • Nails • Bridal") sitting
 *          on a plain near-white field with a thin grey frame.
 *
 * This script keys that field to transparency, trims the lockup, cuts the
 * round emblem and a tight horizontal lockup for the header, and builds a
 * reversed (light) variant for the dark footer — then writes the app icons.
 * The icon puts the light mark on a solid plum square: the emblem is fine
 * line art, so at 16px it averages away on any light ground and only the
 * tile carries the silhouette.
 * Everything is generated from the one source file, so re-running it after
 * the artwork changes is all that is needed.
 *
 *   node scripts/build-logo.mjs
 *
 * Geometry below is in source pixels (the 1080×1080 JPEG).
 */
import sharp from "sharp";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(fileURLToPath(new URL("..", import.meta.url)));
const SRC = path.join(root, "public/images/logo.jpg");
const IMG = path.join(root, "public/images");
const APP = path.join(root, "src/app");

/* --- Source geometry (measured from the artwork) -------------------------- */
const FRAME = 4; // the thin grey border around the JPEG, dropped
const CONTENT = { left: 139, top: 225, right: 940, bottom: 855 }; // full lockup + 8px breathing room
const EMBLEM = { left: 361, top: 221, right: 717, bottom: 577, cx: 178.5, cy: 178.5, r: 170 };
const EMBLEM_CUT = { left: 373, top: 233, right: 707, bottom: 601 }; // the emblem's footprint above the wordmark
const WORDMARK = { left: 143, top: 515, right: 936, bottom: 757 }; // "Keona" alone

const LOCKUP = { markH: 250, wordH: 214, gap: 78 }; // header composition

const CREAM = [252, 249, 245];
const GOLD = [226, 190, 138];
const PLUM = [93, 47, 69];
const ICON = { ground: { r: PLUM[0], g: PLUM[1], b: PLUM[2], alpha: 1 }, inset: 0.06 };

/* --- Load the source and key the white field to transparency --------------- */
const { data: src, info } = await sharp(SRC).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
const W = info.width;
const H = info.height;

const ink = Buffer.alloc(W * H * 4);
for (let i = 0; i < W * H; i++) {
  const p = i * 4;
  const x = i % W;
  const y = (i / W) | 0;
  if (x < FRAME || y < FRAME || x >= W - FRAME || y >= H - FRAME) continue;
  const r = src[p];
  const g = src[p + 1];
  const b = src[p + 2];
  const a = 255 - Math.min(r, g, b); // white → 0, ink → high
  if (a <= 0) continue;
  const af = a / 255;
  const un = (c) => Math.max(0, Math.min(255, Math.round((c - (1 - af) * 255) / af)));
  ink[p] = un(r);
  ink[p + 1] = un(g);
  ink[p + 2] = un(b);
  ink[p + 3] = a;
}

/* --- Buffer helpers -------------------------------------------------------- */
const rgba = (buf, width, height) => ({ data: buf, width, height });

function crop(buf, { left, top, right, bottom }) {
  const w = right - left;
  const h = bottom - top;
  const out = Buffer.alloc(w * h * 4);
  for (let y = 0; y < h; y++) {
    buf.copy(out, y * w * 4, ((top + y) * W + left) * 4, ((top + y) * W + left + w) * 4);
  }
  return rgba(out, w, h);
}

function erase(buf, { left, top, right, bottom }) {
  const out = Buffer.from(buf);
  for (let y = top; y < bottom; y++) {
    for (let x = left; x < right; x++) out[(y * W + x) * 4 + 3] = 0;
  }
  return out;
}

/** Reversed variant for dark grounds: ink → cream, gold accents kept. */
function reversed(buf) {
  const out = Buffer.from(buf);
  for (let p = 0; p < out.length; p += 4) {
    if (!out[p + 3]) continue;
    const t = Math.max(0, Math.min(1, (out[p] - out[p + 2] - 8) / 40)); // goldness
    out[p] = Math.round(CREAM[0] + (GOLD[0] - CREAM[0]) * t);
    out[p + 1] = Math.round(CREAM[1] + (GOLD[1] - CREAM[1]) * t);
    out[p + 2] = Math.round(CREAM[2] + (GOLD[2] - CREAM[2]) * t);
  }
  return out;
}

function circleMask(buf, box, cx, cy, r, feather = 1.5) {
  const c = crop(buf, box);
  for (let y = 0; y < c.height; y++) {
    for (let x = 0; x < c.width; x++) {
      const p = (y * c.width + x) * 4;
      const d = Math.hypot(x - cx, y - cy);
      const m = Math.max(0, Math.min(1, (r - d) / feather));
      c.data[p + 3] = Math.round(c.data[p + 3] * m);
    }
  }
  return c;
}

const toPng = (buf, file) =>
  sharp(buf.data, { raw: { width: buf.width, height: buf.height, channels: 4 } })
    .png({ compressionLevel: 9 })
    .toFile(file);

/** Emblem + wordmark side by side, on a transparent canvas. */
async function composeLockup(mark, word, { markH, wordH, gap }, file) {
  const markPng = await sharp(mark.data, { raw: { width: mark.width, height: mark.height, channels: 4 } })
    .resize({ height: markH })
    .png()
    .toBuffer();
  const wordPng = await sharp(word.data, { raw: { width: word.width, height: word.height, channels: 4 } })
    .resize({ height: wordH })
    .png()
    .toBuffer();
  const a = await sharp(markPng).metadata();
  const b = await sharp(wordPng).metadata();
  const height = Math.max(a.height, b.height);
  const width = a.width + gap + b.width;
  return sharp({ create: { width, height, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
    .composite([
      { input: markPng, left: 0, top: Math.round((height - a.height) / 2) },
      { input: wordPng, left: a.width + gap, top: Math.round((height - b.height) / 2) },
    ])
    .png({ compressionLevel: 9 })
    .toFile(file);
}

/** App icon: the light mark centred on a solid square. */
async function composeIcon(mark, background, size, inset, file) {
  const inner = Math.round(size * (1 - 2 * inset));
  const markPng = await sharp(mark.data, { raw: { width: mark.width, height: mark.height, channels: 4 } })
    .resize({ width: inner, height: inner })
    .png()
    .toBuffer();
  return sharp({ create: { width: size, height: size, channels: 4, background } })
    .composite([{ input: markPng, gravity: "centre" }])
    .png({ compressionLevel: 9 })
    .toFile(file);
}

/* --- Build everything ------------------------------------------------------ */
const mark = circleMask(ink, EMBLEM, EMBLEM.cx, EMBLEM.cy, EMBLEM.r);
const markReversed = rgba(reversed(mark.data), mark.width, mark.height);
const wordBuf = erase(ink, EMBLEM_CUT);
const word = crop(wordBuf, WORDMARK);
const wordReversed = rgba(reversed(word.data), word.width, word.height);
const full = crop(ink, CONTENT);
const fullReversed = rgba(reversed(full.data), full.width, full.height);

await Promise.all([
  toPng(full, path.join(IMG, "logo.png")),
  toPng(fullReversed, path.join(IMG, "logo-light.png")),
  toPng(mark, path.join(IMG, "logo-mark.png")),
  toPng(markReversed, path.join(IMG, "logo-mark-light.png")),
  composeLockup(mark, word, LOCKUP, path.join(IMG, "logo-horizontal.png")),
  composeLockup(markReversed, wordReversed, LOCKUP, path.join(IMG, "logo-horizontal-light.png")),
  // Browser tab + home-screen icons: the light mark on a plum square.
  composeIcon(markReversed, ICON.ground, 512, ICON.inset, path.join(APP, "icon.png")),
  composeIcon(markReversed, ICON.ground, 180, ICON.inset, path.join(APP, "apple-icon.png")),
]);

console.log("logo assets written to public/images and src/app");
