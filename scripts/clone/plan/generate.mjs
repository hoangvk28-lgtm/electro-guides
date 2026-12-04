// ─── Build the 2,000 topic plan from catalog.mjs ──────────────────────────────
// Usage: node scripts/clone/plan/generate.mjs [--target 2000] [--write]
// Without --write it only prints the summary, so you can tune the catalog
// without touching the plan files.
//
// Emits, under scripts/clone/plan/:
//   plan.json                 every topic with tier, cluster, wave, keywords
//   plan.csv                  the same, for a spreadsheet
//   waves/topics-w<NN>.json   Stage A input, 50 topics a wave, clusters intact
// and docs/TOPIC-PLAN.md is written by hand, not here.

import { writeFileSync, mkdirSync, rmSync, existsSync, readFileSync } from "node:fs";
import { PRODUCTS, BANKS } from "./catalog.mjs";

const ROOT = new URL("../../../", import.meta.url).pathname;
const OUT = `${ROOT}scripts/clone/plan`;
const args = process.argv.slice(2);
const TARGET = Number(args[args.indexOf("--target") + 1]) || 2000;
const WRITE = args.includes("--write");
const PER_WAVE = 50;

const slug = (s) =>
  `best-${s}`.toLowerCase().replace(/\$/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

// Tier is a competition estimate, not a volume estimate. Lower ships first.
//   1  a physical or compatibility constraint nobody has answered properly
//   2  that same constraint with a price cap on top, the thinnest air of all
//   3  a bare price cap, contested but by weak sites
//   4  a prefix adjective, the broadest thing in the plan
const topics = [];
const seen = new Set();

function add({ title, t, p, tier, mod = null, cap = null }) {
  const s = slug(title);
  if (seen.has(s)) return false;
  seen.add(s);
  const bare = title.replace(/^(quiet|compact|slim|portable|wireless|wired|budget) /, "");
  topics.push({
    slug: s,
    categorySlug: p.c,
    cluster: p.t.replace(/ /g, "-"),
    tier,
    product: p.t,
    modifier: mod,
    priceCap: cap,
    keywords: [...new Set([title, bare, `${title} 2026`])].slice(0, 3),
  });
  return true;
}

for (const p of PRODUCTS) {
  const banked = (p.banks || []).flatMap((b) => BANKS[b]);
  for (const mod of [...p.mods, ...banked]) {
    const title = mod.startsWith("*") ? `${mod.slice(1)} ${p.t}` : `${p.t} ${mod}`;
    add({ title, p, tier: 1, mod });
  }
}
for (const p of PRODUCTS) {
  for (const cap of p.caps) add({ title: `${p.t} under $${cap}`, p, tier: 3, cap });
}
// The combined layer. Explicit capMods first, since those pairings were chosen
// by hand, then an automatic pass over each product's leading modifiers: the
// catalog lists each product's most-searched constraints first on purpose.
for (const p of PRODUCTS) {
  for (const [mod, cap] of p.capMods || []) {
    const head = mod.startsWith("*") ? `${mod.slice(1)} ${p.t}` : `${p.t} ${mod}`;
    add({ title: `${head} under $${cap}`, p, tier: 2, mod, cap });
  }
}
let round = 0;
while (topics.length < TARGET && round < 8) {
  for (const p of PRODUCTS) {
    if (topics.length >= TARGET) break;
    const mod = p.mods[round];
    if (!mod) continue;
    const head = mod.startsWith("*") ? `${mod.slice(1)} ${p.t}` : `${p.t} ${mod}`;
    // Pair with the two lowest caps: "under $N" intent lives at the budget end.
    for (const cap of p.caps.slice(0, 2)) {
      if (topics.length >= TARGET) break;
      add({ title: `${head} under $${cap}`, p, tier: 2, mod, cap });
    }
  }
  round++;
}

// ─── Collision check against anything already published ──────────────────────
const norm = (s) =>
  s.replace(/^best-/, "").split("-").filter((w) => !["for", "with", "the", "a", "and", "that", "under", "in", "of"].includes(w))
    .map((w) => w.replace(/s$/, "")).sort().join(" ");
const published = new Set();
const guidesFile = `${ROOT}data/guides.ts`;
if (existsSync(guidesFile)) {
  for (const m of readFileSync(guidesFile, "utf8").matchAll(/slug:\s*"([^"]+)"/g)) published.add(norm(m[1]));
}
const internal = new Map();
const collisions = [];
for (const t of topics) {
  const n = norm(t.slug);
  if (published.has(n)) collisions.push(`${t.slug}: published`);
  if (internal.has(n)) collisions.push(`${t.slug}: duplicates ${internal.get(n)}`);
  else internal.set(n, t.slug);
}

// ─── Waves: easiest first, clusters never split across waves ─────────────────
// Two things make a topic hard, and neither is its search volume. The first is
// the product type: a handful of categories are held by RTINGS, SoundGuys,
// Wirecutter and the big food and tech magazines, and a new domain does not
// take those with better copy. The second is the opposite of specificity: a
// short modifier is a near-head term wearing a qualifier, and a long one is a
// constraint the incumbents never wrote a paragraph about.
const HARD = new Set([
  "laptop", "gaming laptop", "chromebook", "desktop pc", "monitor", "gaming monitor",
  "printer", "noise cancelling headphones", "wireless earbuds", "soundbar",
  "bluetooth speaker", "wifi router", "mesh wifi system", "security camera",
  "robot vacuum", "air purifier", "air fryer", "coffee maker", "blender",
  "espresso machine", "cordless vacuum", "space heater",
]);
const words = (t) => (t.modifier ? t.modifier.replace(/^\*/, "").split(" ").length : 0);
for (const t of topics) t.hard = HARD.has(t.product);

const byCluster = new Map();
for (const t of topics) {
  if (!byCluster.has(t.cluster)) byCluster.set(t.cluster, []);
  byCluster.get(t.cluster).push(t);
}
const mean = (a) => a.reduce((x, y) => x + y, 0) / a.length;
const order = [...byCluster.values()].sort(
  (a, b) =>
    Number(a[0].hard) - Number(b[0].hard) ||
    mean(b.map(words)) - mean(a.map(words)),
);
let wave = 1, room = PER_WAVE;
for (const cluster of order) {
  // Inside a cluster: the most specific constraint first, the bare cap last.
  for (const t of cluster.sort((a, b) => words(b) - words(a) || a.tier - b.tier)) {
    if (room === 0) { wave++; room = PER_WAVE; }
    t.wave = wave;
    room--;
  }
}

// ─── Report ──────────────────────────────────────────────────────────────────
const tally = (key) => topics.reduce((a, t) => ((a[t[key]] = (a[t[key]] || 0) + 1), a), {});
console.log(`topics: ${topics.length}  clusters: ${byCluster.size}  waves: ${wave}`);
console.log("by tier:", tally("tier"));
console.log("by category:", tally("categorySlug"));
console.log(`with a price cap: ${topics.filter((t) => t.priceCap).length}`);
console.log(`contested product types: ${topics.filter((t) => t.hard).length} topics, waves ${
  Math.min(...topics.filter((t) => t.hard).map((t) => t.wave))} to ${wave}`);
console.log(collisions.length ? `COLLISIONS (${collisions.length}):\n  ${collisions.join("\n  ")}` : "collisions: 0");

if (!WRITE) { console.log("\ndry run, pass --write to emit the plan"); process.exit(0); }

writeFileSync(`${OUT}/plan.json`, JSON.stringify(topics, null, 1) + "\n");
writeFileSync(
  `${OUT}/plan.csv`,
  "wave,tier,category,cluster,slug,product,modifier,price_cap\n" +
    topics.map((t) => [t.wave, t.tier, t.categorySlug, t.cluster, t.slug, `"${t.product}"`,
      `"${t.modifier ?? ""}"`, t.priceCap ?? ""].join(",")).join("\n") + "\n",
);
rmSync(`${OUT}/waves`, { recursive: true, force: true });
mkdirSync(`${OUT}/waves`, { recursive: true });
for (let w = 1; w <= wave; w++) {
  const batch = topics.filter((t) => t.wave === w)
    // cluster and priceCap travel with the topic: compact.mjs copies them into
    // the compact file, the writer picks docs/research/<cluster>.md off the
    // first and the cap rule off the second. Omitting cluster here is what made
    // every wave 1 compact file read "cluster": null.
    .map(({ slug, categorySlug, keywords, cluster, priceCap }) =>
      ({ slug, categorySlug, cluster, priceCap: priceCap ?? null, keywords }));
  writeFileSync(`${OUT}/waves/topics-w${String(w).padStart(2, "0")}.json`, JSON.stringify(batch, null, 1) + "\n");
}
console.log(`\nwrote plan.json, plan.csv and ${wave} wave files to scripts/clone/plan/`);
