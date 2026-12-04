// Turns a fat <slug>.input.json into the small <slug>.compact.json a writer reads.
// Drops accessories and wrong-category items, dedupes by title, keeps only the
// fields a writer needs. Usage: node scripts/clone/compact.mjs <slug> | --all
import { readFileSync, writeFileSync, readdirSync, existsSync } from "fs";
import { junkReason } from "./junk.mjs";

const WORK = "scripts/clone/work";
const arg = process.argv[2];
if (!arg) { console.error("Usage: node scripts/clone/compact.mjs <slug> | --all"); process.exit(1); }

let slugs;
if (arg === "--all") {
  slugs = readdirSync(WORK).filter((f) => f.endsWith(".input.json")).map((f) => f.replace(".input.json", ""));
} else if (arg === "--cluster") {
  // Scoped so a batch in flight never rewrites a compact file a writer is reading.
  const want = new Set(process.argv[3].split(",").map((c) => c.trim()));
  slugs = JSON.parse(readFileSync("scripts/clone/source-index.json", "utf-8"))
    .filter((r) => want.has(r.cluster))
    .map((r) => r.slug)
    .filter((sl) => existsSync(`${WORK}/${sl}.input.json`));
} else {
  slugs = [arg];
}

// Two titles that share this many leading words are the same product in another colour.
const titleKey = (t) => String(t || "").toLowerCase().replace(/[^a-z0-9 ]/g, " ")
  .split(/\s+/).filter(Boolean).slice(0, 6).join(" ");

for (const slug of slugs) {
  const d = JSON.parse(readFileSync(`${WORK}/${slug}.input.json`, "utf-8"));
  const seen = new Set();
  const kept = [], dropped = [];
  for (const c of d.candidates) {
    const why = junkReason(c, d.junkProfile || d.categorySlug || "audio-video");
    if (why) { dropped.push(`${c.asin} ${why}`); continue; }
    const k = titleKey(c.title);
    if (seen.has(k)) { dropped.push(`${c.asin} duplicate of a kept item`); continue; }
    seen.add(k);
    kept.push({
      asin: c.asin,
      title: c.title,
      brand: c.brand,
      // priceTier is for ordering the lineup only. It never reaches published copy.
      priceTier: null,
      dimensions: c.dimensions,
      features: c.features,
    });
  }
  // Rank by price so a writer can say "the most affordable pick here" without a figure.
  const prices = Object.fromEntries(d.candidates.map((c) => [c.asin,
    parseFloat(String(c.price_internal_only).replace(/[^0-9.]/g, "")) || null]));
  const sorted = kept.filter((k) => prices[k.asin]).sort((a, b) => prices[a.asin] - prices[b.asin]);
  sorted.forEach((k, i) => {
    k.priceTier = i < sorted.length / 3 ? "lower" : i < (sorted.length * 2) / 3 ? "mid" : "upper";
  });

  // For an "-under-N" slug the cap is the keyword, so a pick must actually sit
  // at or below it. Prices move, so this is recorded per fetch, never assumed.
  const cap = /-under-(\d+)$/.exec(slug);
  if (cap) {
    const n = Number(cap[1]);
    for (const k of kept) {
      const v = prices[k.asin];
      k.underCap = v == null ? "unknown" : v <= n;
    }
  }

  const out = {
    guideSlug: slug,
    categorySlug: d.categorySlug || "audio-video",
    junkProfile: d.junkProfile || null,
    cluster: d.cluster || null,
    priceCap: cap ? Number(cap[1]) : null,
    mainKeyword: d.mainKeyword,
    fetchedAt: d.fetchedAt,
    realItemCount: kept.length,
    items: kept,
    droppedCount: dropped.length,
  };
  writeFileSync(`${WORK}/${slug}.compact.json`, JSON.stringify(out, null, 1));
  // The drop reasons go in a sidecar rather than the compact file, because
  // CLAUDE.md requires the coordinator to read them per candidate before
  // trusting an item count, and writers must not pay context for them.
  // A thin pool and an over-filtered pool look identical in the count alone.
  writeFileSync(`${WORK}/${slug}.drops.txt`,
    dropped.length ? dropped.join("\n") + "\n" : "none\n");
  console.log(`${slug}: ${kept.length} real items, ${dropped.length} dropped`);
  if (process.env.VERBOSE) dropped.forEach((x) => console.log("   -", x));
}
