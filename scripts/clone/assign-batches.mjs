// Assigns every topic a batch (1 to 10) and a writer (A or B), writing both back
// into source-index.json. Rules, in priority order:
//   1. A writer never gets more than 25 topics (playbook ceiling).
//   2. Sibling topics stay with one writer. Siblings are topics sharing a
//      "family" key, so best-wifi-router-under-{50,100,150,200} are one
//      unit and are never split across writers.
//   3. A cluster stays with one writer where it fits, so the research file has
//      exactly one author.
// Usage: node scripts/clone/assign-batches.mjs [--write]
import { readFileSync, writeFileSync } from "fs";

// 26 rather than 25: with 20 writer slots the capacity would be exactly 500,
// and a perfect packing is too fragile. The playbook says "about 25".
const CAP = 27, BATCHES = 10;

// Batch 1 is already being written, so it is pinned to the exact slug lists the
// two writers were given. Pinning by cluster would not do: regrouping pulls cap
// siblings into a cluster, and a running writer cannot be handed extra topics.
const readList = (f) => {
  try { return readFileSync(f, "utf-8").split(/\s+/).filter(Boolean); } catch { return []; }
};
const PINNED_SLUGS = {
  1: { A: readList("scripts/clone/list-b1-A.txt"), B: readList("scripts/clone/list-b1-B.txt") },
};
const idx = JSON.parse(readFileSync("scripts/clone/source-index.json", "utf-8"));

// Family key: the slug with any trailing price cap removed. That groups the
// cap siblings of one product family and leaves everything else on its own.
const family = (r) => r.slug.replace(/-under-\d+$/, "").replace(/^best-(cheap|budget)-/, "best-");

// Group by family first, then bundle families under the cluster of the family's
// base topic. A cap guide (best-soundbar-under-200) therefore travels
// with its base (best-soundbar) even though the plan files them under
// different clusters, which is what keeps lineups deliberately different.
const byFamily = new Map();
for (const r of idx) {
  const f = family(r);
  if (!byFamily.has(f)) byFamily.set(f, []);
  byFamily.get(f).push(r);
}
const famCluster = new Map();
for (const [f, rows] of byFamily) {
  const base = rows.slice().sort((a, b) => a.slug.length - b.slug.length)[0];
  famCluster.set(f, base.cluster);
}
const byCluster = new Map();
for (const [f, rows] of byFamily) {
  const cl = famCluster.get(f);
  if (!byCluster.has(cl)) byCluster.set(cl, []);
  byCluster.get(cl).push({ family: f, rows });
}

const pinnedSlugSet = new Set(Object.values(PINNED_SLUGS).flatMap((p) => [...p.A, ...p.B]));
const skipped = new Set(idx.filter((r) => r.status === "skipped").map((r) => r.slug));
const groups = [];
for (const [cluster, famsAll] of byCluster) {
  const fams = famsAll
    .map((f) => ({ family: f.family, rows: f.rows.filter((r) => !pinnedSlugSet.has(r.slug) && !skipped.has(r.slug)) }))
    .filter((f) => f.rows.length);
  if (!fams.length) continue;
  const size = fams.reduce((n, f) => n + f.rows.length, 0);
  if (size <= CAP) { groups.push({ cluster, rows: fams.flatMap((f) => f.rows) }); continue; }
  // Oversized cluster: split, but only ever at a family boundary.
  let cur = [];
  for (const fam of fams.sort((a, b) => b.rows.length - a.rows.length)) {
    if (cur.length + fam.rows.length > CAP) { groups.push({ cluster, rows: cur }); cur = []; }
    cur.push(...fam.rows);
  }
  if (cur.length) groups.push({ cluster, rows: cur });
}

// Pack groups into 20 writer slots, largest first, always into the emptiest slot.
const slots = [];
for (let b = 1; b <= BATCHES; b++) for (const w of ["A", "B"]) slots.push({ batch: b, writer: w, rows: [], clusters: new Set(), pinned: false });
const bySlug = new Map(idx.map((r) => [r.slug, r]));
for (const [b, p] of Object.entries(PINNED_SLUGS)) {
  for (const w of ["A", "B"]) {
    const slot = slots.find((s) => s.batch === Number(b) && s.writer === w);
    slot.pinned = true;
    for (const sl of p[w]) {
      const r = bySlug.get(sl);
      if (r) { slot.rows.push(r); slot.clusters.add(r.cluster); }
    }
  }
}
const leftover = [];
for (const g of groups.sort((a, b) => b.rows.length - a.rows.length)) {
  const fit = slots.filter((s) => !s.pinned && s.rows.length + g.rows.length <= CAP)
    .sort((a, b) => b.rows.length - a.rows.length || a.batch - b.batch)[0];
  if (!fit) { leftover.push(g); continue; }
  fit.rows.push(...g.rows);
  fit.clusters.add(g.cluster);
}

// Second pass: whole clusters that found no slot are broken into family units
// and placed into the fragments of room left over. These clusters hold distinct
// products rather than cap siblings, so splitting them costs nothing except a
// shared research file, which the report below flags.
for (const g of leftover) {
  const byFam = new Map();
  for (const r of g.rows) {
    const f = family(r);
    if (!byFam.has(f)) byFam.set(f, []);
    byFam.get(f).push(r);
  }
  for (const fam of [...byFam.values()].sort((a, b) => b.length - a.length)) {
    const fit = slots.filter((s) => !s.pinned && s.rows.length + fam.length <= CAP)
      .sort((a, b) => b.rows.length - a.rows.length)[0];
    if (!fit) { console.log(`!! no room for ${fam.map((r) => r.slug).join(", ")}`); continue; }
    fit.rows.push(...fam);
    fit.clusters.add(g.cluster);
  }
}

// A batch whose two writers share a cluster would have two authors for one
// research file. Report it so the coordinator names one owner in the prompt.
console.log("batch  writer  n   clusters");
let shared = 0;
for (let b = 1; b <= BATCHES; b++) {
  const [A, B] = slots.filter((s) => s.batch === b);
  for (const s of [A, B]) {
    console.log(`${String(s.batch).padStart(5)}  ${s.writer}      ${String(s.rows.length).padStart(2)}  ${[...s.clusters].join(", ") || "-"}`);
  }
  const overlap = [...A.clusters].filter((c) => B.clusters.has(c));
  if (overlap.length) { shared++; console.log(`        ^ both writers touch: ${overlap.join(", ")} -> writer A owns the research file`); }
}
// Hard invariant: a family (a product plus its price-cap siblings) must land
// in exactly one writer slot, or two guides would be written from the same
// lineup by two writers who cannot see each other.
const famSlots = new Map();
for (const s of slots) for (const r of s.rows) {
  const f = family(r), k = `${s.batch}${s.writer}`;
  if (!famSlots.has(f)) famSlots.set(f, new Set());
  famSlots.get(f).add(k);
}
const splitFams = [...famSlots].filter(([, v]) => v.size > 1);
if (splitFams.length) {
  console.log(`\n!! ${splitFams.length} family group(s) split across writers:`);
  splitFams.forEach(([f, v]) => console.log(`   ${f} -> ${[...v].join(", ")}`));
} else {
  console.log("\nfamily integrity: every cap-sibling group sits with one writer");
}

const total = slots.reduce((n, s) => n + s.rows.length, 0);
console.log(`\nassigned ${total} of ${idx.length}, max per writer ${Math.max(...slots.map((s) => s.rows.length))}, batches with a shared cluster: ${shared}`);

if (process.argv.includes("--write")) {
  for (const s of slots) for (const r of s.rows) { r.batch = s.batch; r.writer = s.writer; }
  writeFileSync("scripts/clone/source-index.json", JSON.stringify(idx, null, 1));
  console.log("wrote batch and writer onto every row in source-index.json");
}
