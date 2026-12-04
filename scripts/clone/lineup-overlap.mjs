// Coordinator gate, zero AI tokens. Two guides that share 4 or more of 6 picks
// are the same page twice, however differently the prose reads. selfcheck reads
// one guide and the dupe gates read sentences, so neither can see this.
// Usage: node scripts/clone/lineup-overlap.mjs <listfile> [minShared]
import { readFileSync, existsSync, readdirSync } from "fs";

const [list, minArg] = process.argv.slice(2);
const MIN = Number(minArg) || 4;
const slugs = list
  ? readFileSync(list, "utf-8").split(/\s+/).filter(Boolean)
  : readdirSync("data/guides").filter((f) => f.endsWith(".ts")).map((f) => f.replace(/\.ts$/, ""));

const picks = new Map();
for (const s of slugs) {
  const p = `data/guides/${s}.ts`;
  if (!existsSync(p)) continue;
  const src = readFileSync(p, "utf-8");
  const asins = [...new Set([...src.matchAll(/\/dp\/([A-Z0-9]{10})\?tag=/g)].map((m) => m[1]))];
  if (asins.length) picks.set(s, new Set(asins));
}

const names = [...picks.keys()];
const hits = [];
for (let i = 0; i < names.length; i++) {
  for (let j = i + 1; j < names.length; j++) {
    const a = picks.get(names[i]), b = picks.get(names[j]);
    const shared = [...a].filter((x) => b.has(x));
    if (shared.length >= MIN) hits.push({ a: names[i], b: names[j], n: shared.length, sa: a.size, sb: b.size, shared });
  }
}
hits.sort((x, y) => y.n - x.n);
for (const h of hits) {
  console.log(`${h.n} shared of ${h.sa}/${h.sb}  ${h.a}  vs  ${h.b}`);
  console.log(`   ${h.shared.join(" ")}`);
}
const all = new Set([...picks.values()].flatMap((s) => [...s]));
console.log(`\n${picks.size} guides, ${all.size} distinct ASINs, ${hits.length} pairs sharing ${MIN}+ picks.`);
