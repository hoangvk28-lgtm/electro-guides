// Picks the next N "todo" topics from source-index.json, fetches live Amazon
// data for each, compacts it, and marks the rows "inprogress".
// Usage: node scripts/clone/next-batch.mjs <N> [cluster,cluster,...]
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "fs";
import { token, search, sleep } from "./env.mjs";

const IDX = "scripts/clone/source-index.json";
const [n = "50", clusterArg] = process.argv.slice(2);
const clusters = clusterArg ? new Set(clusterArg.split(",").map((c) => c.trim())) : null;
const rows = JSON.parse(readFileSync(IDX, "utf-8"));

// A topic already on disk is done, whatever the index says.
for (const r of rows) if (existsSync(`data/guides/${r.slug}.ts`)) r.status = "done";

const pick = rows.filter((r) => r.status === "todo" && (!clusters || clusters.has(r.cluster))).slice(0, Number(n));
if (!pick.length) { console.log("Nothing left to fetch."); process.exit(0); }

mkdirSync("scripts/clone/work", { recursive: true });
const tok = await token();
let ok = 0;
for (const r of pick) {
  const seen = new Set();
  const items = [];
  for (const q of r.queries) {
    try {
      for (const i of await search(tok, q, 10)) {
        if (!seen.has(i.asin)) { seen.add(i.asin); items.push({ ...i, foundVia: q }); }
      }
    } catch (e) { console.log(`  ${r.slug} query "${q}" failed: ${e.message}`); }
    await sleep(1100);
  }
  writeFileSync(`scripts/clone/work/${r.slug}.input.json`, JSON.stringify({
    guideSlug: r.slug, categorySlug: r.category, cluster: r.cluster,
    mainKeyword: r.mainKeyword, fetchedAt: new Date().toISOString().slice(0, 10),
    candidates: items,
  }, null, 1));
  r.status = "inprogress";
  ok++;
  console.log(`${String(ok).padStart(3)}/${pick.length}  ${r.slug}  ${items.length} candidates`);
}
writeFileSync(IDX, JSON.stringify(rows, null, 1));
console.log(`\nFetched ${ok} topics. Now: node scripts/clone/compact.mjs --all`);
