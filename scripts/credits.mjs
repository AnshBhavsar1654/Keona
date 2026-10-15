/**
 * credits.mjs — dev helper. Prints author + licence for a list of Wikimedia
 * Commons files (by file name) so IMAGE_CREDITS.md stays accurate.
 * Usage: node scripts/credits.mjs "File one.jpg" "File two.jpg"
 */
const files = process.argv.slice(2);

const url = new URL("https://commons.wikimedia.org/w/api.php");
url.searchParams.set("action", "query");
url.searchParams.set("titles", files.map((f) => `File:${f}`).join("|"));
url.searchParams.set("prop", "imageinfo");
url.searchParams.set("iiprop", "extmetadata|url");
url.searchParams.set("format", "json");

const res = await fetch(url, { headers: { "User-Agent": "keona-site-build/1.0" } });
const data = await res.json();
const pages = Object.values(data?.query?.pages ?? {});
for (const page of pages) {
  const info = page?.imageinfo?.[0];
  const meta = info?.extmetadata ?? {};
  const strip = (html = "") => String(html).replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
  console.log(
    JSON.stringify(
      {
        file: page.title,
        artist: strip(meta.Artist?.value) || "(n/a)",
        credit: strip(meta.Credit?.value) || "",
        licence: strip(meta.LicenseShortName?.value) || "",
        licenceUrl: meta.LicenseUrl?.value || "",
        page: info?.descriptionurl || "",
      },
      null,
      2,
    ),
  );
}
