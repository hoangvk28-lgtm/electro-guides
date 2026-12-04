// Coordinator gate, zero AI tokens. Counts the most common N-word OPENING
// across the round's product descriptions, and across every other prose field.
//
// Ported from MachineFanatic, which ran this across roughly 2,200 guides and
// will not ship a round whose top 4-word description opening exceeds 6.
//
// Why it is separate from the three gates we already have:
//
//   cross-dupe    needs two sentences identical.
//   near-dupe     needs them about 90% similar.
//   template-frame finds a 6-word skeleton ANYWHERE in the spec.
//
// This one looks only at where a sentence STARTS, which is where a writer
// running a generator gives itself away first and most cheaply. MachineFanatic
// round 42's first pass opened 61 descriptions with "The tradeoff is that", 41
// with "It suits cooks who" and 38 with "The listing says it". None of those
// three was identical as a whole sentence, so cross-dupe was silent on all of
// them, and the frame scan would have needed a 7th token to see them at all.
//
// Unlike template-frame this keeps capitalised words and numbers: an opening
// that repeats a brand name across twenty pages is exactly the finding.
//
// Usage:
//   node scripts/clone/opening-repeat.mjs                  # whole published set
//   node scripts/clone/opening-repeat.mjs <listfile>       # one wave
//   node scripts/clone/opening-repeat.mjs <listfile> 4 6   # 4-word openings, flag at 7+
//
// Ship threshold: top description opening at or below 6. Above that, send the
// report back to the writer. Never fix it with a script: a script that varies
// an opening is how round 47 produced 652 repeated sentences out of 74.

import { readFileSync, readdirSync, existsSync } from "fs";

const SPECS = "scripts/clone/specs";
const arg = process.argv[2];
const WORDS = Number(process.argv[3] || 4);
const LIMIT = Number(process.argv[4] || 6);

const restrict = arg && existsSync(arg)
  ? new Set(readFileSync(arg, "utf-8").split(/\s+/).filter(Boolean))
  : null;

// Same rationale as template-frame.mjs: these hold names, labels and URLs, so
// a repeated "opening" in them is the schema, not the writing.
const SKIP = new Set([
  "asin", "amazonUrl", "imageUrl", "heroImage", "href", "slug", "id",
  "ctaLabel", "shortCtaLabel", "price", "priceTier", "label", "value",
  "metaTitle", "metaDescription", "guideTitle", "title", "name", "badge",
  "criterion", "subheading", "q", "categorySlug", "mainKeyword", "headers",
  "pros", "cons", "specList", "specs",
]);

const sentences = (text) =>
  text.split(/(?<=[.!?])\s+/).map((s) => s.trim()).filter(Boolean);

const opening = (s) => {
  const w = s.replace(/[^A-Za-z0-9$%.,'" -]/g, " ").split(/\s+/).filter(Boolean);
  return w.length < WORDS + 2 ? null : w.slice(0, WORDS).join(" ");
};

// descriptions are counted on their own AND inside the all-prose total, because
// the description is the field a generator writes and the one that ships six
// times per page.
const desc = new Map();   // opening -> Set(slug)
const all = new Map();

function* prose(node, key) {
  if (typeof node === "string") {
    if (!SKIP.has(key)) yield [key, node];
  } else if (Array.isArray(node)) {
    for (const v of node) yield* prose(v, key);
  } else if (node && typeof node === "object") {
    for (const [k, v] of Object.entries(node)) yield* prose(v, k);
  }
}

let scanned = 0;
for (const file of readdirSync(SPECS).filter((f) => f.endsWith(".json"))) {
  const slug = file.replace(/\.json$/, "");
  if (restrict && !restrict.has(slug)) continue;
  let spec;
  try { spec = JSON.parse(readFileSync(`${SPECS}/${file}`, "utf-8")); } catch { continue; }
  scanned++;
  for (const [key, text] of prose(spec, undefined)) {
    for (const s of sentences(text)) {
      const o = opening(s);
      if (!o) continue;
      const add = (m) => { if (!m.has(o)) m.set(o, new Set()); m.get(o).add(slug); };
      add(all);
      if (key === "description") add(desc);
    }
  }
}

const report = (name, map) => {
  const hits = [...map.entries()]
    .map(([o, s]) => [o, s.size])
    .filter(([, n]) => n >= 2)
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  const top = hits.length ? hits[0][1] : 0;
  console.log(`\n${name}: top ${WORDS}-word opening appears in ${top} guide(s)` +
    (top > LIMIT ? `  FAIL, limit is ${LIMIT}` : "  ok"));
  for (const [o, n] of hits.slice(0, 25)) {
    if (n <= LIMIT && n < 3) break;
    console.log(`  ${String(n).padStart(3)}  "${o} ..."`);
  }
  return top;
};

console.log(`Scanned ${scanned} spec file(s) in ${SPECS}` + (restrict ? ` (restricted to the list)` : ""));
const a = report("Product descriptions", desc);
const b = report("All prose fields", all);
process.exitCode = a > LIMIT || b > LIMIT ? 1 : 0;
