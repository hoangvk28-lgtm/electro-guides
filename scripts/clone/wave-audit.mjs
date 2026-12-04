// Coordinator step, zero AI tokens. The two checks wave.mjs cannot make itself:
// a semantic dedupe against everything already on disk plus every other
// assigned wave, and a family split audit. See CLAUDE.md section 4b.
// Usage: node scripts/clone/wave-audit.mjs <wave> [more waves...]
import { readFileSync, readdirSync } from "fs";
const waves = process.argv.slice(2).map(Number);
if (!waves.length) { console.error("Usage: node scripts/clone/wave-audit.mjs <wave> [...]"); process.exit(1); }

const rows = JSON.parse(readFileSync("scripts/clone/source-index.json", "utf-8"));
const onDisk = readdirSync("data/guides").filter((f) => f.endsWith(".ts")).map((f) => f.replace(/\.ts$/, ""));

const STOP = new Set(["best","for","the","with","and","a","an","to","in","of","cheap","budget"]);
const norm = (s) => s.replace(/(\d+)([a-z]+)/g, "$1 $2").split("-")
  .filter((w) => !STOP.has(w)).map((w) => w.replace(/ies$/, "y").replace(/s$/, "")).filter(Boolean).sort().join(" ");
const jac = (a, b) => {
  const A = new Set(norm(a).split(" ")), B = new Set(norm(b).split(" "));
  return [...A].filter((w) => B.has(w)).length / new Set([...A, ...B]).size;
};
const family = (s) => s.replace(/-under-\d+$/, "").replace(/^best-(cheap|budget)-/, "best-");

let problems = 0;
for (const w of waves) {
  const mine = rows.filter((r) => r.wave === w);
  const others = rows.filter((r) => r.wave && r.wave !== w).map((r) => r.slug);
  const pool = [...onDisk, ...others];
  console.log(`\n=== wave ${w}: ${mine.length} topics ===`);

  const hits = [];
  for (const r of mine) {
    const near = pool.map((p) => ({ p, j: jac(r.slug, p) })).filter((x) => x.j >= 0.85).sort((a, b) => b.j - a.j);
    if (near.length) hits.push(`  ${r.slug}\n      -> ${near.map((h) => `${h.p} (${h.j.toFixed(2)})`).join(", ")}`);
  }
  if (hits.length) { console.log(`DEDUPE: ${hits.length} topics collide at >=0.85`); console.log(hits.join("\n")); problems += hits.length; }
  else console.log("DEDUPE: clean");

  const where = {};
  for (const r of mine) (where[family(r.slug)] ??= new Set()).add(r.w);
  const split = Object.entries(where).filter(([, v]) => v.size > 1);
  if (split.length) { console.log(`FAMILY SPLIT across writers: ${split.map(([k]) => k).join(", ")}`); problems += split.length; }
  else console.log("FAMILY: no family split across writers");

  const counts = {};
  for (const r of mine) counts[r.w] = (counts[r.w] || 0) + 1;
  console.log("SIZES: " + Object.entries(counts).map(([k, v]) => `${k}=${v}`).join(" ") + (Object.values(counts).some((v) => v > 27) ? "  OVER CAP" : ""));
}
console.log(`\n${problems} problem(s) across ${waves.length} wave(s)`);
