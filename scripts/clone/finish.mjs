// The one command a writer runs after writing a spec.
// Fills product data from the fetched Amazon payload, runs selfcheck, then
// builds the guide data file. Prints short FIX lines only.
// Usage: node scripts/clone/finish.mjs <slug>
import { readFileSync, writeFileSync, existsSync } from "fs";
import { execFileSync } from "child_process";

const slug = process.argv[2];
if (!slug) { console.error("Usage: node scripts/clone/finish.mjs <slug>"); process.exit(1); }

const specPath = `scripts/clone/specs/${slug}.json`;
const inputPath = `scripts/clone/work/${slug}.input.json`;
for (const f of [specPath, inputPath]) {
  if (!existsSync(f)) { console.log(`FIX missing file: ${f}`); process.exit(1); }
}

const spec = JSON.parse(readFileSync(specPath, "utf-8"));
const byAsin = {};
for (const c of JSON.parse(readFileSync(inputPath, "utf-8")).candidates) byAsin[c.asin] = c;

// A writer supplies the ASIN and the editorial copy. Everything machine-known is
// filled here, so a hand-typed image URL or affiliate tag can never ship.
const SITE_TAG = process.env.SITE_AMAZON_TAG || "electroguides-amz-20";
const missing = [];
spec.products.forEach((p, i) => {
  // A writer may give the ASIN as `asin`, as the `id` (sweetlivingroom style),
  // or inside an amazonUrl. An editorial slug id is not an ASIN.
  const idLooksLikeAsin = /^[A-Z0-9]{10}$/.test(p.id || "");
  const asin = p.asin || (p.amazonUrl || "").match(/\/dp\/([A-Z0-9]{10})/)?.[1] || (idLooksLikeAsin ? p.id : null);
  const c = byAsin[asin];
  if (!c) { missing.push(`${p.id || p.name || i}: ASIN ${asin} is not in the fetched data`); return; }
  p.rank = i + 1;
  p.amazonUrl = `https://www.amazon.com/dp/${asin}?tag=${SITE_TAG}`;
  p.imageUrl = c.imageUrl;
  p.price = "";
  p.ctaLabel = "Check price on Amazon";
  p.shortCtaLabel = "Check price";
});
if (missing.length) { console.log(missing.map((m) => `FIX ${m}`).join("\n")); process.exit(1); }
if (!spec.heroImage) spec.heroImage = spec.products[0].imageUrl;
if (!spec.lastUpdated) spec.lastUpdated = new Date().toISOString().slice(0, 10);
writeFileSync(specPath, JSON.stringify(spec, null, 2));

const run = (args) => {
  try { return { ok: true, out: execFileSync("node", args, { encoding: "utf-8" }) }; }
  catch (e) { return { ok: false, out: (e.stdout || "") + (e.stderr || "") }; }
};

const check = run(["scripts/clone/selfcheck.mjs", slug]);
if (!check.ok) { console.log(check.out.trim()); process.exit(1); }

const built = run(["scripts/build-guide.mjs", specPath]);
if (!built.ok) { console.log(`FIX build-guide failed\n${built.out.trim()}`); process.exit(1); }

console.log(check.out.trim());
console.log(`built data/guides/${slug}.ts`);
console.log("finish ok");
