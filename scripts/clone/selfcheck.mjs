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
// The hands-on bans the predecessor site carried are GONE on purpose.
// ElectroGuides has an in-house test team and the copy writes from real use, in
// the first person. See CLAUDE.md section 4, "Hands-on voice". What stays
// banned is narrating where a number came from, which is a liability notice
// rather than a review.
//
// "the record" was added on 2026-12-04 after it reached 456 occurrences across
// 60 guides in one round. It is the same construction wearing a synonym: "the
// record gives no runtime" and "the listing does not support this" narrate the
// sourcing in exactly the same way, and the first was invisible to this gate.
// The coordinator caused it by offering "the record" to four writers as the
// replacement for "the listing". The correct form asserts in our own voice, or
// names the brand when disputing it: "there is no runtime figure behind it",
// "no aspect ratio is published", "Wyze does not say which chime it expects".
const BANNED = [
  /the listing/i, /according to the listing/i, /per the listing/i,
  /published spec/i, /the manufacturer claims/i, /the spec sheet/i, /based on buyer feedback/i,
  /\b(the|its|that|this) record\b/i, /in the record/i, /the data (says|shows|gives)/i,
  /the compact file/i, /the product page/i,
  // The plural and loose forms, added the same day after writer A reported 57
  // of them surviving the singular ban: "no record states a seat count", "each
  // record was read for", "any record here names", "none of the six records
  // states either". Same sourcing narration, same fix. Deliberately NOT a bare
  // /records?/ , because "a doorbell that records to a card" is the verb and is
  // good copy: every pattern here needs a determiner or a reporting verb.
  /\brecords?\s+(states?|shows?|says?|gives?|lists?|names?|carr(y|ies)|describes?|mentions?|puts?)\b/i,
  // "which" and "whose" were in this list for about a minute and came straight
  // out again: "the Tapo and Wyze units, which record nothing until a card is
  // bought" is the verb and is the sentence we want. no/each/every/any cannot
  // precede a verb, so they are safe.
  /\b(no|each|every|any)\s+records?\b/i,
  /\brecords?\s+(below|here|above|themselves)\b/i,
  /\brecords?\s+(was|were|is|are)\s+(read|checked|silent|clear|quiet)\b/i,
  /\b(in|from|against|across|off)\s+(the|these|those)\s+records?\b/i,
  // Wave 4, the THIRD synonym for the same banned construction, found by the
  // frame-repair writer rather than by this gate: "feature text". 48
  // occurrences across 22 guides, concentrated in nvme-ssd and toaster-oven,
  // and reaching back into two guides already published in waves 1 to 3.
  // "stated in the feature text", "the maker's own listing" and "in the
  // features" are the same liability notice as "the listing" and "the record",
  // which is section 4c's rule arriving for the third time: ban the
  // CONSTRUCTION, not the noun, and add the next synonym the day it appears.
  // NOT a bare /features?/: "the feature list a buyer should check" is advice
  // about a page the reader is browsing, which the rules permit, and a real
  // product legitimately has features.
  /\bfeature text\b/i, /\bfeature bullets?\b/i,
  /\b(its|their|the maker'?s?|the brand'?s?)\s+own\s+listing\b/i,
  /\bproduct listing\b/i, /\bin the features\b/i,
  /\bthe (maker|brand|seller)'?s?\s+listing\b/i,

  // ── The FOURTH synonym, added 2026-12-08 during wave 7. ──────────────────
  // Found by a writer reading its own sentences, not by this gate: "the
  // nearest thing in the pool". By then it had already shipped about 60 times
  // across the electric blanket, pet camera, UPS, surge protector, video
  // doorbell and smart home hub clusters. The sequence is now on record FOUR
  // times: "the listing" was banned, writers were handed "the record" and
  // shipped 456 of it, the gate learned "the record", writers reached for
  // "feature text", the gate learned that, and writers reached for "the pool".
  //
  // The pool is our candidate set. A sentence that ranks "the most useful in
  // the pool" or sets "throws aside out of the pool" is telling the reader
  // about our filtering, which is how we work and not what we publish. Say it
  // about the lineup, the category or the picks instead: "the most useful care
  // line of the six here".
  //
  // "The search returns" is the same sentence narrating the fetch instead of
  // the file, and it is in this list for that reason.
  //
  // NOT in this list: /the sample/, tested and rejected. Every occurrence in
  // the corpus is a real audio term, as in sample rate and sample grid.
  // NOT a bare /pool/: a product can legitimately be rated for a swimming pool.
  /\bin (the|this|our) pool\b/i, /\bof the pool\b/i, /\bthe pool'?s\b/i,
  /\bthe pool (gives|offers|holds|has|shows|is|returns|carries)\b/i,
  /\bcandidate pool\b/i, /\bthe search returns?\b/i,
  /\bthese pools?\b/i, /\bthe (item|product) pool\b/i,
];
for (const re of BANNED) if (re.test(all)) F(`banned phrase ${re.source}: see CLAUDE.md section 4 Voice`);

// ── The replacement gate: a measurement with OUR name on it ─────────────────
// The voice is hands-on; inventing the team's findings is not part of it. A
// writer here is an AI agent working from the API record and the research file,
// so it has no readings of its own. A figure the reader cannot check anywhere,
// attributed to us, is the most damaging invented number available.
//
// This fires on a first-person test verb sitting within 60 characters of a
// figure that carries a unit. It is deliberately narrow: "we ran it for a
// month" has no unit and passes, because a duration of use is the voice rather
// than a reading. "We measured 47 dB" does not pass.
//
// A guide whose products carry real `teamNotes` will trip this on true
// sentences. That is the intended behaviour: the coordinator confirms the
// figure against the notes and clears it, the same way a provenance gate hit is
// a question and not a verdict. Never delete a figure on this gate's say-so
// without reading the notes first.
// Two tiers. An explicit measurement verb plus ANY number is a reading, so
// "we timed it at 9 hours 40 minutes" is caught even though an hour is not in
// the unit list. A loose verb such as "saw" or "got" needs a unit, because
// "we got two of them" is ordinary prose.
const MEASURE_VERB = String.raw`\b(?:we|our team|the team|I)\s+(?:measured|recorded|timed|clocked|logged|metered|benchmarked)\b`;
const TEST_VERB = String.raw`\b(?:we|our team|the team|I)\s+(?:measured|recorded|timed|clocked|logged|metered|benchmarked|tested at|saw|got|pulled|hit|averaged)\b`;
const OUR_UNIT = String.raw`\bour\s+(?:unit|sample|review unit|test unit)\b`;
const FIGURE = String.raw`\d[\d,.]*\s*(?:db|dba|nits?|lumens?|watts?|w|kw|wh|mah|volts?|v|amps?|hz|khz|mhz|ghz|mbps|gbps|kbps|gb|tb|mb|cfm|rpm|psi|ppi|ms|fps|degrees?|°)\b`;
for (const src of [
  `${MEASURE_VERB}[^.]{0,60}?\\d`,
  `${TEST_VERB}[^.]{0,60}?${FIGURE}`,
  `${FIGURE}[^.]{0,60}?${TEST_VERB}`,
  `${OUR_UNIT}[^.]{0,60}?${FIGURE}`,
  `\\bin our (?:testing|tests)\\b[^.]{0,60}?${FIGURE}`,
]) {
  const m = new RegExp(src, "i").exec(all);
  if (m) F(`measurement attributed to us: "${m[0].trim().slice(0, 90)}". Only publish a reading the team actually took and recorded in teamNotes. See CLAUDE.md section 4.`);
}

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
