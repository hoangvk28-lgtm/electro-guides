// Adds more Amazon candidates to a work file. The writer gets at most ONE of these per slug.
// Usage: node scripts/clone/search.mjs <slug> "<query>" ["<query 2>" ...]
import { readFileSync, writeFileSync } from "fs";
import { token, search, sleep } from "./env.mjs";

const [slug, ...queries] = process.argv.slice(2);
if (!slug || !queries.length) {
  console.error('Usage: node scripts/clone/search.mjs <slug> "<query>" ...');
  process.exit(1);
}
const f = `scripts/clone/work/${slug}.input.json`;
const d = JSON.parse(readFileSync(f, "utf-8"));
d.candidates ||= [];
const have = new Set(d.candidates.map((i) => i.asin));
const tok = await token();
for (const q of queries) {
  let n = 0;
  for (const i of await search(tok, q)) {
    if (!have.has(i.asin)) { have.add(i.asin); d.candidates.push({ ...i, foundVia: q }); n++; }
  }
  console.log(`"${q}": +${n}`);
  await sleep(1100);
}
writeFileSync(f, JSON.stringify(d, null, 1));
console.log(`Now run: node scripts/clone/compact.mjs ${slug}`);
