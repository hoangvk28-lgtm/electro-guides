// Mechanical gate for a best-guide spec. Prints short FIX lines only.
// Every rule here comes from CLAUDE.md section 4. Passing this is NOT the same
// as being publishable: it cannot see thin writing, only broken writing.
// Usage: node scripts/clone/selfcheck.mjs <slug>
import { readFileSync, existsSync } from "fs";

const slug = process.argv[2];
if (!slug) { console.error("Usage: node scripts/clone/selfcheck.mjs <slug>"); process.exit(1); }
const specPath = `scripts/clone/specs/${slug}.json`;
if (!existsSync(specPath)) { console.error(`FIX missing spec: ${specPath}`); process.exit(1); }
const s = JSON.parse(readFileSync(specPath, "utf-8"));

const fix = [];
const F = (m) => fix.push(`FIX ${m}`);

// ── Word budget ────────────────────────────────────────────────────────────
const WORD_MIN = 4200, WORD_MAX = 6000;
const prose = [
  ...s.introParagraphs, s.expertTake || "",
  ...s.products.flatMap((p) => [p.description, p.bestFor, ...p.pros, ...p.cons]),
  ...s.buyingCriteria.map((c) => `${c.criterion} ${c.explanation}`),
  ...s.howWeEvaluated.map((c) => `${c.title} ${c.description}`),
  ...(s.specDecoder || []).map((c) => `${c.spec} ${c.meaning} ${c.watchFor}`),
  ...(s.maintenance || []).map((c) => `${c.task} ${c.interval} ${c.why}`),
  ...s.faq.map((c) => `${c.q} ${c.a}`),
  ...s.howToChoose.flatMap((h) => [h.subheading, h.intro || "", h.note || "",
    ...(h.cards || []).map((c) => `${c.label} ${c.text}`),
    ...(h.table ? [...h.table.headers, ...h.table.rows.flat()] : [])]),
].join(" ");
const words = prose.trim().split(/\s+/).length;
if (words < WORD_MIN) F(`total words ${words}, floor ${WORD_MIN}: add real specifics, never filler`);
if (words > WORD_MAX) F(`total words ${words}, ceiling ${WORD_MAX}: cut repetition, not substance`);

// ── SEO budgets ────────────────────────────────────────────────────────────
if (s.metaTitle.length + 12 > 60) F(`metaTitle ${s.metaTitle.length} chars, max 48 (+12 suffix = 60)`);
if (s.metaDescription.length < 120 || s.metaDescription.length > 160) {
  F(`metaDescription ${s.metaDescription.length} chars, must be 120 to 160`);
}
if (!s.guideTitle.includes("(2026)")) F("guideTitle must contain (2026)");
if (/\| ?ElectroGuides/i.test(s.metaTitle)) F("never append the brand to metaTitle yourself");

// ── Banned characters and claims ───────────────────────────────────────────
const all = JSON.stringify(s);
const capRe = /-under-(\d+)$/.exec(slug);
if (/[—–]/.test(all)) F("em or en dash present, rewrite with a period, comma or colon");
if (/【|】/.test(all)) F("Amazon bracket label 【 】 present, strip it");
for (const m of all.matchAll(/"[^"]*\[[A-Za-z][^\]"]*\][^"]*"/g)) F(`bracket label in prose: ${m[0].slice(0, 60)}`);
// The price scan deliberately skips relatedGuides. Those titles belong to OTHER
// guides, and a sibling's `-under-N` cap is part of its name, not a price quoted
// in this guide's copy. The owner ruled the Related guides block may carry them.
// Scanning them made every guide linked to a capped sibling fail on a cap it
// does not itself name, which is how this exemption came to be recorded.
const priceScan = JSON.stringify({ ...s, relatedGuides: undefined });
for (const m of priceScan.matchAll(/\$\s?[\d,]+/g)) {
  if (!(capRe && m[0].replace(/[^\d]/g, "") === capRe[1])) F(`price figure ${m[0]} present, no prices anywhere`);
}
const BANNED = [
  /we tested/i, /we tried/i, /in our lab/i, /we measured/i, /hands[- ]on/i,
  /\bI sat in\b/i, /on our test rig/i, /after a week (?:in|with) this (?:chair|unit|device|machine)/i,
  /the listing/i, /according to the listing/i, /per the listing/i,
  /published spec/i, /the manufacturer claims/i, /the spec sheet/i, /based on buyer feedback/i,
  // Passive hands-on claims. The predecessor site put "Every chair was set
  // against a 29 to 30 inch table with a standard apron" into 16 guides: nobody
  // set anything against anything. The physical-noun requirement is deliberate,
  // so that "were set against a 40 hour week" and "set against the 1,000 nit
  // convention", which are comparisons and perfectly fine, still pass.
  /\b(?:was|were)\s+(?:set|placed|put|positioned|sat|stood|rolled|pushed)\s+(?:against|at|on|under|beside)\s+(?:a|an|the|about|roughly)?\s*[^."]{0,45}?\b(?:table|desk|counter|bench|wall|floor|shelf|outlet|router|rig|bench top)\b/i,
];
for (const re of BANNED) if (re.test(all)) F(`banned phrase ${re.source}: see CLAUDE.md section 4 Voice`);
const evals = (all.match(/we evaluated|we researched/gi) || []).length;
if (evals > 1) F(`"we evaluated" appears ${evals} times, allowed once in howWeEvaluated only`);
for (const re of [/\bamazing\b/i, /game[- ]changer/i, /must[- ]have/i, /\belevate\b/i, /\bseamless\b/i]) {
  if (re.test(all)) F(`hype word ${re.source}, cut it`);
}
const starish = all.replace(/five[- ]star|four[- ]star|5[- ]star/gi, "");
if (/(star|customer|average|seller|overall)\s+rating|\breview count\b|rated\s+\d(\.\d)?\b|\d(\.\d)?\s*(out of|\/)\s*5\b|[\d,]{4,}\s+(reviews|ratings)/i.test(starish)) {
  F("star rating or review count present, never publish the number");
}

// ── Structure and depth ────────────────────────────────────────────────────
if (s.introParagraphs.length < 2 || s.introParagraphs.length > 3) F("introParagraphs must be 2 or 3");
for (const [i, p] of s.introParagraphs.entries()) {
  for (const pr of s.products) {
    const brand = pr.name.split(/\s+/)[0];
    if (brand.length > 3 && new RegExp(`\\b${brand}\\b`, "i").test(p)) {
      F(`introParagraphs[${i}] names ${brand}: intro is category framing only`);
    }
  }
  if (/\d+(\.\d+)?\s*(inch|lb|inches|pounds|degree)/i.test(p)) F(`introParagraphs[${i}] carries a spec number, intro is category framing only`);
}
if (s.products.length < 5 || s.products.length > 7) F(`products ${s.products.length}, want 5 to 7`);
if (s.buyingCriteria.length < 5) F(`buyingCriteria ${s.buyingCriteria.length}, want 5 or more`);
if (s.howWeEvaluated.length < 4 || s.howWeEvaluated.length > 5) F(`howWeEvaluated ${s.howWeEvaluated.length}, want 4 to 5`);
if (s.howToChoose.length < 4 || s.howToChoose.length > 6) F(`howToChoose ${s.howToChoose.length}, want 4 to 6`);
if (s.faq.length < 5 || s.faq.length > 7) F(`faq ${s.faq.length}, want 5 to 7`);

const badges = new Set();
for (const p of s.products) {
  const tag = `${p.id}`;
  if (badges.has(p.badge)) F(`${tag} badge "${p.badge}" is a duplicate, every badge must be distinct`);
  badges.add(p.badge);
  const paras = p.description.split("\n\n");
  if (paras.length !== 3) F(`${tag} description has ${paras.length} paragraphs, must be 3 split by \\n\\n`);
  const sent = (p.description.match(/[.!?](\s|$)/g) || []).length;
  if (sent < 8 || sent > 10) F(`${tag} description ${sent} sentences, must be 8 to 10`);
  if (!p.imageUrl || !/^https:\/\/m\.media-amazon\.com\//.test(p.imageUrl)) F(`${tag} imageUrl must come from the fetched data, never typed by hand`);
  if (p.price) F(`${tag} price must stay an empty string`);
  if (p.pros.length < 4) F(`${tag} pros ${p.pros.length}, want 4 or more`);
  if (p.cons.length < 2) F(`${tag} cons ${p.cons.length}, want 2 or more`);
  for (const b of [...p.pros, ...p.cons]) {
    if (b.length < 55 || b.length > 92) F(`${tag} bullet ${b.length} chars, want 55 to 90: "${b.slice(0, 40)}"`);
    if (/^[A-Z][A-Za-z ]{2,22}:/.test(b)) F(`${tag} bullet has a label prefix, drop it: "${b.slice(0, 40)}"`);
  }
  for (const c of p.specs) if (c.length > 46) F(`${tag} spec chip ${c.length} chars, keep chips short and never truncate mid-word`);
}

// Every howToChoose row and card has to land on a named pick from this lineup.
const names = s.products.map((p) => p.name);
const mentions = (txt) => names.some((n) => {
  const brand = n.split(/\s+/)[0];
  return txt.includes(brand) || (n.split(/\s+/)[1] && txt.includes(n.split(/\s+/).slice(0, 2).join(" ")));
});
for (const [i, h] of s.howToChoose.entries()) {
  for (const [j, row] of (h.table?.rows || []).entries()) {
    if (!mentions(row.join(" "))) F(`howToChoose[${i}].rows[${j}] ends in generic advice, name a pick from this guide`);
  }
  for (const [j, c] of (h.cards || []).entries()) {
    if (!mentions(c.text)) F(`howToChoose[${i}].cards[${j}] names no pick from this guide`);
  }
}
for (const [i, c] of s.buyingCriteria.entries()) {
  const sent = (c.explanation.match(/[.!?](\s|$)/g) || []).length;
  if (sent < 3) F(`buyingCriteria[${i}] ${sent} sentences, needs a real paragraph of 3 or more`);
  if (!mentions(c.explanation)) F(`buyingCriteria[${i}] names no pick from this guide`);
  const NUMWORD = /\b(one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve)\b/i;
  if (!/\d/.test(c.explanation) && !NUMWORD.test(c.explanation)) F(`buyingCriteria[${i}] carries no number`);
}

// ── Repetition, the round 9 failure ────────────────────────────────────────
const sentences = prose.split(/(?<=[.!?])\s+/).map((x) => x.trim()).filter((x) => x.length >= 30);
const counts = {};
for (const x of sentences) counts[x] = (counts[x] || 0) + 1;
for (const [x, n] of Object.entries(counts)) {
  if (n >= 3) F(`sentence repeated ${n} times, add real specifics instead: "${x.slice(0, 50)}"`);
}

// ── Links ──────────────────────────────────────────────────────────────────
if (!s.relatedGuides?.length) F("relatedGuides is empty");
for (const r of s.relatedGuides || []) {
  const target = r.href.replace("/guide/", "");
  if (!existsSync(`data/guides/${target}.ts`)) F(`relatedGuides target does not exist: ${target}`);
  if (target === slug) F("relatedGuides links to itself");
}

if (fix.length) { console.log(fix.join("\n")); console.log(`\n${fix.length} FIX line(s). Words: ${words}.`); process.exit(1); }
console.log(`selfcheck ok: ${words} words, ${s.products.length} products, metaTitle ${s.metaTitle.length}, metaDescription ${s.metaDescription.length}`);
