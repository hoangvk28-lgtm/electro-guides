// Near-duplicate detector. cross-dupe.mjs catches an identical sentence on two
// pages; this catches the same sentence with one noun swapped, which is what a
// template-based dedupe produces. Jaccard over word sets, ignoring short words.
// Usage: node scripts/clone/near-dupe.mjs <list file> [threshold]
import { readFileSync, existsSync } from "fs";
import { prose } from "./cross-dupe.mjs";
const list = process.argv[2], THRESH = Number(process.argv[3]) || 0.75;
const slugs = readFileSync(list, "utf-8").split(/\s+/).filter(Boolean);
const sents = [];
const absent = [];
for (const s of slugs) {
  // A list can name a slug the writer skipped. Report it and carry on rather
  // than crashing the gate, which is what made batch 2's writer hand-build a
  // temporary list file.
  if (!existsSync(`scripts/clone/specs/${s}.json`)) { absent.push(s); continue; }
  const j = JSON.parse(readFileSync(`scripts/clone/specs/${s}.json`, "utf-8"));
  for (const x of prose(j).split(/(?<=[.!?])\s+/).map((t) => t.trim())) {
    if (x.length < 45) continue;
    sents.push({ s, x, toks: new Set(x.toLowerCase().replace(/[^a-z0-9 ]/g, " ").split(/\s+/).filter((w) => w.length > 2)) });
  }
}
const jac = (a, b) => { let i = 0; for (const t of a) if (b.has(t)) i++; return i / (a.size + b.size - i); };
const hits = [];
for (let i = 0; i < sents.length; i++) for (let j = i + 1; j < sents.length; j++) {
  if (sents[i].s === sents[j].s) continue;
  const v = jac(sents[i].toks, sents[j].toks);
  if (v >= THRESH) hits.push([v, sents[i], sents[j]]);
}
hits.sort((a, b) => b[0] - a[0]);
console.log(`sentences compared: ${sents.length} | near-duplicate pairs at >=${THRESH}: ${hits.length}`);
for (const [v, a, b] of hits) {
  console.log(`\n${v.toFixed(2)}`);
  console.log(`  ${a.s}\n    ${a.x}`);
  console.log(`  ${b.s}\n    ${b.x}`);
}
if (hits.length) process.exit(1);
if (absent.length) console.log(`\nno spec on disk, not compared (${absent.length}): ${absent.join(", ")}`);
