/**
 * reduce-large.mjs — dev helper. Replaces oversized Wikimedia originals in
 * public/images with ~1600px thumbnails so the repository does not carry
 * 10–16 MB files. Downloads resized copies via Commons Special:FilePath.
 *
 * Usage: node scripts/reduce-large.mjs
 */
import { writeFile } from "node:fs/promises";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const IMG_DIR = join(__dirname, "..", "public", "images");
const UA = "keona-site-build/1.0";

const JOBS = [
  { file: "studio-1.jpg", name: "Interior view of modern beauty salon.jpg", width: 1760 },
  {
    file: "studio-2.jpg",
    name: "DZ6 0587 A nail technician carefully files a customers nails at a salon surrounded by color samples and manicure tools.jpg",
    width: 1760,
  },
  { file: "work-nails-3.jpg", name: "French tip nail art.jpg", width: 1760 },
  { file: "work-makeup.jpg", curid: 121411228, width: 1400 },
];

async function nameFromCurid(curid) {
  const url = new URL("https://commons.wikimedia.org/w/api.php");
  url.searchParams.set("action", "query");
  url.searchParams.set("curid", String(curid));
  url.searchParams.set("prop", "imageinfo");
  url.searchParams.set("iiprop", "url");
  url.searchParams.set("format", "json");
  const res = await fetch(url, { headers: { "User-Agent": UA } });
  const data = await res.json();
  const first = Object.values(data?.query?.pages ?? {})[0];
  const infoUrl = first?.imageinfo?.[0]?.url;
  if (!infoUrl) throw new Error(`no url for curid ${curid}`);
  return decodeURIComponent(infoUrl.split("/").pop());
}

for (const job of JOBS) {
  try {
    const name = job.name ?? (await nameFromCurid(job.curid));
    const target = `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(name)}?width=${job.width}`;
    const res = await fetch(target, { headers: { "User-Agent": UA } });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const buf = Buffer.from(await res.arrayBuffer());
    await writeFile(join(IMG_DIR, job.file), buf);
    console.log(`✓ ${job.file}  (${Math.round(buf.length / 1024)} KB)  <- ${name}`);
  } catch (err) {
    console.warn(`· ${job.file}: ${err.message}`);
  }
}
