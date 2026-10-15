/**
 * fetch-images.mjs
 * ---------------------------------------------------------------------------
 * Downloads clearly-labelled PLACEHOLDER photographs for the Keona Beauty
 * Salon website from Openverse (https://openverse.org), which indexes only
 * openly-licensed media (CC0 / public domain / CC BY / CC BY-SA).
 *
 * These are stand-ins for the salon's own photographs. Replace the files in
 * `public/images/` with the salon's real Instagram/work photography before
 * launch, and keep `IMAGE_CREDITS.md` in sync (or delete it if no CC BY /
 * CC BY-SA images remain).
 *
 * Usage:  node scripts/fetch-images.mjs
 * Requires: Node 18+ (uses the built-in global fetch). No API key.
 */
import { mkdir, writeFile } from "node:fs/promises";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT_DIR = join(__dirname, "..", "public", "images");

// Each entry: the local filename we want, and the Openverse search query.
// `prefer` nudges the picker toward a licence tier and orientation.
const TARGETS = [
  { file: "hero-nails.jpg", query: "manicure nails hand close up", prefer: { orient: "portrait" } },
  { file: "work-nails-1.jpg", query: "nail art design polish", prefer: { orient: "portrait" } },
  { file: "work-nails-2.jpg", query: "pink manicure nails", prefer: { orient: "portrait" } },
  { file: "work-nails-3.jpg", query: "french manicure nails", prefer: { orient: "portrait" } },
  { file: "work-lashes.jpg", query: "eyelash extensions lashes", prefer: { orient: "landscape" } },
  { file: "work-hair.jpg", query: "hairdresser styling hair woman", prefer: { orient: "portrait" } },
  { file: "work-skin.jpg", query: "facial spa treatment woman", prefer: { orient: "portrait" } },
  { file: "work-makeup.jpg", query: "makeup artist applying makeup", prefer: { orient: "portrait" } },
  { file: "studio-1.jpg", query: "beauty salon interior", prefer: { orient: "landscape" } },
  { file: "studio-2.jpg", query: "nail salon station interior", prefer: { orient: "landscape" } },
];

const LICENSE_RANK = { cc0: 0, pd: 0, by: 1, "by-sa": 2 };

async function search(query) {
  const url = new URL("https://api.openverse.org/v1/images/");
  url.searchParams.set("q", query);
  url.searchParams.set("license_type", "commercial");
  url.searchParams.set("size", "large");
  url.searchParams.set("page_size", "20");
  const res = await fetch(url, { headers: { Accept: "application/json" } });
  if (!res.ok) throw new Error(`Openverse ${res.status} for "${query}"`);
  const data = await res.json();
  return data.results ?? [];
}

function score(item) {
  const rank = LICENSE_RANK[item.license] ?? 3;
  const area = (item.width ?? 0) * (item.height ?? 0);
  // Prefer permissive licences first, then larger images.
  return rank * 1e12 - area;
}

async function download(item) {
  const res = await fetch(item.url, { headers: { "User-Agent": "keona-site-build/1.0" } });
  if (!res.ok) throw new Error(`download ${res.status}`);
  return Buffer.from(await res.arrayBuffer());
}

const credits = [];
let ok = 0;

await mkdir(OUT_DIR, { recursive: true });

for (const target of TARGETS) {
  try {
    const results = await search(target.query);
    if (!results.length) {
      console.warn(`· no results for "${target.query}" -> ${target.file}`);
      continue;
    }
    const candidates = results
      .filter((r) => (r.width ?? 0) >= 1200 && (r.height ?? 0) >= 800)
      .map((r) => {
        if (target.prefer?.orient === "portrait") {
          return { ...r, _s: (r.height > r.width ? 0 : 1) * 1e13 + score(r) };
        }
        return { ...r, _s: (r.width >= r.height ? 0 : 1) * 1e13 + score(r) };
      })
      .sort((a, b) => a._s - b._s);

    const pick = candidates[0] ?? results.map((r) => ({ ...r, _s: score(r) })).sort((a, b) => a._s - b._s)[0];
    if (!pick) continue;

    const buf = await download(pick);
    await writeFile(join(OUT_DIR, target.file), buf);
    ok += 1;
    credits.push({
      file: target.file,
      title: pick.title,
      creator: pick.creator ?? "Unknown",
      license: pick.license,
      licenseUrl: pick.license_url,
      source: pick.foreign_landing_url,
      provider: pick.provider,
    });
    console.log(`✓ ${target.file}  <-  ${pick.title}  [${pick.license}] ${pick.width}x${pick.height}`);
  } catch (err) {
    console.warn(`· failed ${target.file}: ${err.message}`);
  }
}

await writeFile(
  join(__dirname, "..", "image-sources.json"),
  JSON.stringify(credits, null, 2) + "\n"
);
console.log(`\nDone: ${ok}/${TARGETS.length} images written to public/images/`);
