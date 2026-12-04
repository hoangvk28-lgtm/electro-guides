// Coordinator step, zero AI tokens. Plans the next wave of two writers from the
// topics that are neither published nor already assigned to a wave.
//
// Rules, in priority order:
//   1. A writer never gets more than CAP topics (playbook ceiling).
//   2. A family stays with one writer. Family = the slug with any trailing price
//      cap and any cheap/budget prefix removed, so best-x-under-{100,200,300}
//      and best-x travel together and never produce two near-identical lineups.
//   3. A wave stays inside one category where it fits, and a writer inside one
//      or two clusters, so one research file has exactly one author.
//   4. A cluster is not split across the two writers unless the cap forces it.
//
// Usage: node scripts/clone/wave.mjs <waveNumber> [--write]
//   --write stamps wave/w onto source-index.json and emits the two list files.
import { readFileSync, writeFileSync, existsSync } from "fs";

const IDX = "scripts/clone/source-index.json";
const CAP = 27;
const [waveArg, ...flags] = process.argv.slice(2);
const wave = Number(waveArg);
if (!wave) { console.error("Usage: node scripts/clone/wave.mjs <waveNumber> [--write]"); process.exit(1); }
const write = flags.includes("--write");

const rows = JSON.parse(readFileSync(IDX, "utf-8"));
// A topic already on disk is done, whatever the index says.
for (const r of rows) if (existsSync(`data/guides/${r.slug}.ts`)) r.status = "done";

const family = (s) => s.replace(/-under-\d+$/, "").replace(/^best-(cheap|budget)-/, "best-");

const pool = rows.filter((r) => r.status !== "done" && r.status !== "skipped" && !r.wave);
if (!pool.length) { console.log("Nothing left to assign. All 500 are done, skipped or in flight."); process.exit(0); }

// Families that already have a published member: the writer must be told, so the
// cap guide gets its own lineup order and lead criterion.
const publishedFamilies = new Map();
for (const r of rows) {
  if (r.status !== "done") continue;
  const f = family(r.slug);
  if (!publishedFamilies.has(f)) publishedFamilies.set(f, []);
  publishedFamilies.get(f).push(r.slug);
}

// Build family units out of the pool, then order them by category and cluster.
const units = new Map();
for (const r of pool) {
  const f = family(r.slug);
  if (!units.has(f)) units.set(f, { key: f, rows: [], category: r.category, cluster: r.cluster });
  units.get(f).rows.push(r);
}
const ordered = [...units.values()].sort((a, b) =>
  a.category.localeCompare(b.category) || a.cluster.localeCompare(b.cluster) || a.key.localeCompare(b.key));

const A = [], B = [];
let cur = A;
for (const u of ordered) {
  const n = u.rows.length;
  // Start the second writer at a cluster boundary rather than mid-cluster.
  if (cur === A) {
    const crossing = A.length && A[A.length - 1].cluster !== u.cluster;
    if (A.length + n > CAP || (crossing && A.length >= CAP - 7)) cur = B;
  }
  if (cur === B && B.length + n > CAP) break;
  for (const r of u.rows) { r._w = cur === A ? "A" : "B"; cur.push(r); }
}
if (!B.length) { /* a final short wave is one writer, which the playbook allows */ }

const show = (label, list) => {
  const cl = [...new Set(list.map((r) => r.cluster))];
  const cat = [...new Set(list.map((r) => r.category))];
  console.log(`\nwriter ${label}: ${list.length} topics  [${cat.join("+")}]  clusters: ${cl.join(", ")}`);
  for (const r of list) {
    const pf = publishedFamilies.get(family(r.slug));
    console.log(`  ${r.slug}${pf ? `   <-- family already published: ${pf.join(", ")}` : ""}`);
  }
};
show("A", A);
show("B", B);
console.log(`\nwave ${wave}: ${A.length + B.length} topics. Pool left after this wave: ${pool.length - A.length - B.length}`);
const clusters = [...new Set([...A, ...B].map((r) => r.cluster))];
console.log(`research files needed: ${clusters.map((c) => `docs/research/${c}.md`).join(" ")}`);

if (!write) { console.log("\n(dry run, pass --write to stamp the index and emit the lists)"); process.exit(0); }
for (const r of [...A, ...B]) { r.wave = wave; r.w = r._w; }
for (const r of rows) delete r._w;
writeFileSync(IDX, JSON.stringify(rows, null, 1));
for (const [label, list] of [["A", A], ["B", B]]) {
  if (!list.length) continue;
  writeFileSync(`scripts/clone/list-w${wave}-${label}.txt`, list.map((r) => r.slug).join("\n") + "\n");
  writeFileSync(`scripts/clone/skip-w${wave}-${label.toLowerCase()}.txt`, "");
}
console.log(`\nWrote scripts/clone/list-w${wave}-A.txt and -B.txt. Next: node scripts/clone/fetch-list.mjs ${wave}`);
