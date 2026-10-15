/**
 * list-candidates.mjs — dev helper. Prints Openverse candidates for a query so
 * a human can choose the right placeholder photograph instead of trusting the
 * first result. Usage: node scripts/list-candidates.mjs "nail art" "salon interior"
 */
const queries = process.argv.slice(2);

const RANK = { cc0: 0, pd: 0, by: 1, "by-sa": 2 };

for (const q of queries) {
  const url = new URL("https://api.openverse.org/v1/images/");
  url.searchParams.set("q", q);
  url.searchParams.set("license_type", "commercial");
  url.searchParams.set("size", "large");
  url.searchParams.set("page_size", "12");
  try {
    const res = await fetch(url, { headers: { Accept: "application/json" } });
    const { results = [] } = await res.json();
    console.log(`\n### ${q}`);
    results
      .sort((a, b) => (RANK[a.license] ?? 3) - (RANK[b.license] ?? 3))
      .forEach((r) => {
        console.log(`${r.license}\t${r.width}x${r.height}\t${(r.title ?? "").slice(0, 55)}\t${r.id}\t${r.url}`);
      });
  } catch (err) {
    console.log(`\n### ${q}\n  error: ${err.message}`);
  }
}
