// Stage A for one wave, zero AI tokens. Fetches live Amazon data for exactly the
// slugs in that wave's list files, compacts them, and leaves every compact file
// belonging to another wave untouched, so a writer in flight never has a file
// rewritten under it.
// Usage: node scripts/clone/fetch-list.mjs <waveNumber>
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "fs";
import { token, search, sleep } from "./env.mjs";

const wave = Number(process.argv[2]);
if (!wave) { console.error("Usage: node scripts/clone/fetch-list.mjs <waveNumber>"); process.exit(1); }

const IDX = "scripts/clone/source-index.json";
const rows = JSON.parse(readFileSync(IDX, "utf-8"));
const bySlug = new Map(rows.map((r) => [r.slug, r]));

const slugs = [];
for (const label of ["A", "B"]) {
  const f = `scripts/clone/list-w${wave}-${label}.txt`;
  if (existsSync(f)) slugs.push(...readFileSync(f, "utf-8").split(/\s+/).filter(Boolean));
}
if (!slugs.length) { console.error(`No list files for wave ${wave}. Run wave.mjs ${wave} --write first.`); process.exit(1); }

mkdirSync("scripts/clone/work", { recursive: true });
const tok = await token();
let done = 0, skipped = 0;
for (const slug of slugs) {
  const r = bySlug.get(slug);
  if (!r) { console.log(`  ${slug} is not in the index, skipping`); continue; }
  if (existsSync(`scripts/clone/work/${slug}.input.json`)) {
    console.log(`${String(++done).padStart(3)}/${slugs.length}  ${slug}  already fetched`);
    skipped++;
    r.status = "inprogress";
    continue;
  }
  const seen = new Set();
  const items = [];
  for (const q of r.queries) {
    try {
      for (const i of await search(tok, q, 10)) {
        if (!seen.has(i.asin)) { seen.add(i.asin); items.push({ ...i, foundVia: q }); }
      }
    } catch (e) { console.log(`  ${slug} query "${q}" failed: ${e.message}`); }
    await sleep(1100);
  }
  writeFileSync(`scripts/clone/work/${slug}.input.json`, JSON.stringify({
    // junkProfile overrides which phrase list compact.mjs filters against,
    // without changing the guide's category. A topic whose products title
    // themselves after an accessory they replace needs it, because the
    // category's own junk profile rejects that phrase.
    guideSlug: slug, categorySlug: r.category, cluster: r.cluster,
    junkProfile: r.junkProfile || null,
    mainKeyword: r.mainKeyword, fetchedAt: new Date().toISOString().slice(0, 10),
    candidates: items,
  }, null, 1));
  r.status = "inprogress";
  console.log(`${String(++done).padStart(3)}/${slugs.length}  ${slug}  ${items.length} candidates`);
}
writeFileSync(IDX, JSON.stringify(rows, null, 1));
console.log(`\nFetched ${done - skipped}, reused ${skipped}. Now compact only this wave:`);
console.log(slugs.map((s) => `node scripts/clone/compact.mjs ${s}`).join(" && "));
