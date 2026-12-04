// Coordinator gate, zero AI tokens. Finds TEMPLATE FRAMES: one sentence shape
// reused across many guides with the nouns swapped out.
//
// Why this exists separately from cross-dupe.mjs and near-dupe.mjs:
//
//   cross-dupe compares whole sentences and needs them identical.
//   near-dupe compares sentence pairs and needs them ~90% similar.
//
// A writer that is told "never reuse a sentence" obeys both by swapping one or
// two nouns per page. The result is a single sentence skeleton on dozens of
// pages, every instance unique as a string, and both existing gates silent.
// Wave 10 found this: "they are editorial rankings with no laboratory number
// under them" sat in 196 of 486 guides, which is the Performance Score disclosure
// that CLAUDE.md says must be written per guide and is never boilerplate. The
// same scan found the excluded-sitter sentence sharing one frame on 68 pages
// and "save money in specific places" on 21.
//
// Method: read the spec JSON, not the built .ts, so TypeScript boilerplate and
// field names cannot pollute the count. Drop fields that are names, labels and
// URLs. Replace every number with a placeholder and drop every capitalised word
// longer than two letters, which removes brand names and model codes. What is
// left is the frame: function words and common nouns. Count distinct guides per
// 6-word frame.
//
// Usage:
//   node scripts/clone/template-frame.mjs                 # whole published set, threshold 8
//   node scripts/clone/template-frame.mjs <listfile>       # restrict the count to one wave
//   node scripts/clone/template-frame.mjs <listfile> 3      # with a lower threshold
//
// Reading the report: a frame on 2 or 3 pages is usually a real shared fact. A
// frame on 8 or more is a template. The Performance Score disclosure and any
// closing line should never appear in the report at all.

import { readFileSync, readdirSync, existsSync } from "fs";

const SPECS = "scripts/clone/specs";
const arg = process.argv[2];
const threshold = Number(process.argv[3] || 8);

const restrict = arg && existsSync(arg)
  ? new Set(readFileSync(arg, "utf-8").split(/\s+/).filter(Boolean))
  : null;

// Fields that hold a name, a label, a URL or a heading. A frame built from
// these is an artefact of the schema and not of the writing.
const SKIP = new Set([
  "asin", "amazonUrl", "imageUrl", "heroImage", "href", "slug", "id",
  "ctaLabel", "shortCtaLabel", "price", "priceTier", "label", "value",
  "metaTitle", "metaDescription", "guideTitle", "title", "name", "badge",
  "criterion", "subheading", "q", "categorySlug", "mainKeyword", "headers",
]);

function* strings(node, key) {
  if (typeof node === "string") {
    if (!SKIP.has(key)) yield node;
  } else if (Array.isArray(node)) {
    for (const v of node) yield* strings(v, key);
  } else if (node && typeof node === "object") {
    for (const [k, v] of Object.entries(node)) yield* strings(v, k);
  }
}

const frameOf = (sentence) =>
  sentence
    .replace(/[^A-Za-z0-9 ]/g, " ")
    .split(/\s+/)
    .filter(Boolean)
    // a number is the one thing a template varies honestly, so blank it and
    // refuse any frame that still contains one: those are real comparisons.
    .map((w) => (/^[0-9.]+$/.test(w) ? "#" : (/^[A-Z]/.test(w) && w.length > 2 ? "@" : w.toLowerCase())))
    .filter((w) => w !== "@");

const frames = new Map(); // frame -> Set(slug)
let scanned = 0;

for (const file of readdirSync(SPECS).filter((f) => f.endsWith(".json"))) {
  const slug = file.replace(/\.json$/, "");
  if (restrict && !restrict.has(slug)) continue;
  let spec;
  try {
    spec = JSON.parse(readFileSync(`${SPECS}/${file}`, "utf-8"));
  } catch {
    continue;
  }
  scanned++;
  const seen = new Set();
  for (const text of strings(spec, undefined)) {
    for (const raw of text.split(/(?<=[.!?])\s+/)) {
      const toks = frameOf(raw);
      if (toks.length < 7) continue;
      for (let i = 0; i + 6 <= toks.length; i++) {
        const key = toks.slice(i, i + 6).join(" ");
        if (key.includes("#") || seen.has(key)) continue;
        seen.add(key);
        if (!frames.has(key)) frames.set(key, new Set());
        frames.get(key).add(slug);
      }
    }
  }
}

// One template produces many overlapping 6-word windows. Report only the
// longest-reaching window of each cluster, so a single template is one line.
const hits = [...frames.entries()]
  .filter(([, slugs]) => slugs.size >= threshold)
  .sort((a, b) => b[1].size - a[1].size || a[0].localeCompare(b[0]));

// Two windows belong to the same template when they share most of their words
// and most of their guides. Keep the first, which is the widest-reaching, and
// fold the rest into it so one template prints one line.
const kept = [];
for (const [key, slugs] of hits) {
  const words = new Set(key.split(" "));
  const sameTemplate = kept.find(([k, s]) => {
    const other = k.split(" ");
    const sharedWords = other.filter((w) => words.has(w)).length;
    let sharedSlugs = 0;
    for (const g of slugs) if (s.has(g)) sharedSlugs++;
    return sharedWords >= 4 && sharedSlugs >= Math.min(s.size, slugs.size) * 0.6;
  });
  if (sameTemplate) sameTemplate[2].push(key);
  else kept.push([key, slugs, []]);
}

console.log(`${scanned} guide specs scanned, threshold ${threshold}`);
if (!kept.length) {
  console.log("template-frame ok: no 6-word prose frame is shared by that many guides");
} else {
  console.log(`${kept.length} template frame(s):\n`);
  for (const [key, slugs, variants] of kept) {
    console.log(`x${slugs.size}  "${key}"`);
    if (variants.length) console.log(`      (${variants.length} more overlapping window(s) of the same template)`);
    console.log(`      ${[...slugs].sort().slice(0, 8).join(", ")}${slugs.size > 8 ? `, and ${slugs.size - 8} more` : ""}\n`);
  }
}
