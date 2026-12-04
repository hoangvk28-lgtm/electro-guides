// Coordinator gate: finds prose repeated ACROSS guides. selfcheck.mjs only sees
// one guide at a time, so a writer producing 25 guides from one product pool can
// pass every per-slug check and still ship the same sentence on 14 pages.
// Usage: node scripts/clone/cross-dupe.mjs <list file|--all> [minLen] [minGuides]
import { readFileSync, readdirSync } from "fs";



export const prose = (j) => [
  ...j.introParagraphs, j.expertTake || "",
  ...j.products.flatMap((p) => [p.description, p.bestFor, ...p.pros, ...p.cons]),
  ...j.buyingCriteria.map((c) => c.explanation),
  ...j.howWeEvaluated.map((c) => c.description),
  ...(j.specDecoder || []).map((c) => `${c.meaning} ${c.watchFor}`),
  ...(j.maintenance || []).map((c) => c.why),
  ...j.faq.map((c) => c.a),
  ...j.howToChoose.flatMap((h) => [h.intro || "", h.note || "", ...(h.cards || []).map((c) => c.text)]),
].join(" ");

// Only run when invoked directly. Importing this file for `prose` must not
// execute the report, or the importing script never gets to run.
import { fileURLToPath } from "url";
if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const arg = process.argv[2] || "--all";
  const MINLEN = Number(process.argv[3]) || 45;
  const MING = Number(process.argv[4]) || 2;
  const slugs = arg === "--all"
    ? readdirSync("scripts/clone/specs").filter((f) => f.endsWith(".json")).map((f) => f.replace(".json", ""))
    : readFileSync(arg, "utf-8").split(/\s+/).filter(Boolean);
  const where = new Map();
  for (const s of slugs) {
    let j;
    try { j = JSON.parse(readFileSync(`scripts/clone/specs/${s}.json`, "utf-8")); } catch { continue; }
    const seen = new Set();
    for (const x of prose(j).split(/(?<=[.!?])\s+/).map((t) => t.trim())) {
      if (x.length < MINLEN || seen.has(x)) continue;
      seen.add(x);
      if (!where.has(x)) where.set(x, []);
      where.get(x).push(s);
    }
  }
  const rep = [...where].filter(([, v]) => v.length >= MING).sort((a, b) => b[1].length - a[1].length);
  if (!rep.length) { console.log(`cross-dupe ok: no sentence of ${MINLEN}+ chars appears in ${MING}+ of ${slugs.length} guides`); process.exit(0); }
  console.log(`${rep.length} sentence(s) shared by ${MING}+ guides, across ${slugs.length} checked:\n`);
  for (const [x, v] of rep) {
    console.log(`x${v.length}  ${x}`);
    console.log(`      ${v.join(", ")}\n`);
  }
  process.exit(1);

}
