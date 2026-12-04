// Coordinator step: flags topics too thin to be worth a writer's tokens.
// A writer discovering this itself costs far more than running this here.
// Usage: node scripts/clone/prefilter.mjs [minItems]
import { readFileSync, readdirSync, existsSync } from "fs";

const MIN = Number(process.argv[2]) || 4;
const WORK = "scripts/clone/work";
const rows = [];
for (const f of readdirSync(WORK).filter((x) => x.endsWith(".compact.json"))) {
  const d = JSON.parse(readFileSync(`${WORK}/${f}`, "utf-8"));
  const published = existsSync(`data/guides/${d.guideSlug}.ts`);
  rows.push({ slug: d.guideSlug, n: d.realItemCount, published });
}
rows.sort((a, b) => a.n - b.n);
const go = [], thin = [], done = [];
for (const r of rows) {
  if (r.published) done.push(r);
  else if (r.n < MIN) thin.push(r);
  else go.push(r);
}
const show = (label, list) => {
  if (!list.length) return;
  console.log(`\n${label} (${list.length})`);
  list.forEach((r) => console.log(`  ${String(r.n).padStart(3)} items  ${r.slug}`));
};
show(`READY (>= ${MIN} real items)`, go);
show(`TOO THIN (skip, do not spawn a writer)`, thin);
show(`ALREADY PUBLISHED`, done);
console.log(`\nWriter list:\n${go.map((r) => r.slug).join("\n")}`);
