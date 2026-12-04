// Coordinator gate, zero AI tokens. Scans BUILT pages, not specs, because a
// spec can be clean while the template renders something the rules forbid.
// Scripts and styles are stripped first: a naive grep for "$[0-9]" over the raw
// HTML reported 1,164 prices in wave 2, every one of them a Next.js RSC payload
// marker like "$1".
//
// Owner's ruling, 2026-12-02: a cap figure inside the TITLE of another of our
// guides, as the "Related guides" block renders it ("Best Soundbars Under
// $500"), is that guide's keyword and is not a price. Those are excluded here so
// the gate's output stays worth reading.
//
// Usage: node scripts/clone/page-compliance.mjs <listfile>|--all [outdir]
import { readFileSync, existsSync, readdirSync } from "fs";

const arg = process.argv[2];
const OUT = process.argv[3] || "out/guide";
const slugs = (!arg || arg === "--all")
  ? readdirSync(OUT).filter((f) => f.endsWith(".html")).map((f) => f.replace(/\.html$/, ""))
  : readFileSync(arg, "utf-8").split(/\s+/).filter(Boolean);

// Every cap that appears in one of our own guide titles, so a related link to it
// is recognised rather than reported.
const ourCaps = new Set();
for (const f of readdirSync("data/guides").filter((x) => x.endsWith(".ts"))) {
  const m = /-under-(\d+)\.ts$/.exec(f);
  if (m) ourCaps.add(m[1]);
}

const visible = (html) => {
  let b = html.replace(/<script[\s\S]*?<\/script>/gi, "").replace(/<style[\s\S]*?<\/style>/gi, "");
  b = b.replace(/<[^>]+>/g, " ");
  return b.replace(/&amp;/g, "&").replace(/&nbsp;/g, " ").replace(/&#x27;|&apos;/g, "'")
          .replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/\s+/g, " ");
};

let bad = 0, checked = 0, missing = 0;
for (const slug of slugs) {
  const p = `${OUT}/${slug}.html`;
  if (!existsSync(p)) { console.log(`MISSING PAGE  ${slug}`); missing++; continue; }
  checked++;
  const txt = visible(readFileSync(p, "utf-8"));
  const own = /-under-(\d+)$/.exec(slug)?.[1];
  const issues = [];

  const prices = [...new Set([...txt.matchAll(/\$\s?([\d][\d,]*)(?:\.\d+)?/g)].map((m) => m[1].replace(/,/g, "")))]
    .filter((n) => n !== own && !ourCaps.has(n));
  if (prices.length) issues.push(`price figure(s) ${prices.map((n) => "$" + n).join(", ")}`);

  if (/[—–]/.test(txt)) issues.push(`${(txt.match(/[—–]/g) || []).length} em or en dash(es)`);
  const stars = txt.match(/\b[0-5]\.[0-9]\s*(?:out of 5|stars?)\b|\b[\d,]{3,}\s*(?:reviews|ratings)\b/i);
  if (stars) issues.push(`star rating or review count: ${stars[0]}`);
  if (/【|】/.test(txt)) issues.push("Amazon bracket label");
  if (/ElectroGuides\s*\|\s*ElectroGuides/.test(txt)) issues.push("doubled brand suffix");

  if (issues.length) { bad++; console.log(`${slug}\n   ${issues.join("\n   ")}`); }
}
console.log(`\n${checked} pages checked, ${missing} missing, ${bad} with an issue.`);
