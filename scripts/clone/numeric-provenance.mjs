// Coordinator gate, zero AI tokens. A measurement attributed to a specific chair
// must appear in that product's own fetched data.
//
// Why: batch 2's writers invented plausible figures during padding rounds and
// hedged them with "About", and several landed in `specList`, in `specs` chips
// and even inside product names, where a reader reads them as hard specs. One
// guide also quoted a seat HEIGHT range as though it were a seat depth.
// selfcheck counts words and bans phrases; it cannot tell a real number from an
// invented one.
//
// Two severities, because they need different handling:
//   HARD  the figure sits in a product field (name, specs, specList, pros,
//         cons, bestFor). It is presented as that product's specification, so an
//         absent figure is fabricated. No judgement needed: fix it.
//   JUDGE the figure sits in editorial prose. Some of these are legitimate
//         category conventions (a 17 to 21 inch seat height range, a 10 to 12
//         inch table clearance) or reader bands ("Under 250 lb" in a "Your
//         weight" column), which describe the reader, not a product. A writer
//         must look at each one.
//
// It still cannot catch a real number wearing the wrong label. That needs eyes.
//
// Usage: node scripts/clone/numeric-provenance.mjs <listfile>|--all [--hard]
import { readFileSync, existsSync, readdirSync } from "fs";

// Amazon feature bullets break a decimal with a space: the Keter Solana prints
// `Interior: 50. 4 in. L x 19. 7 in. W`. Without this the gate reads 50 and 4 as
// separate numbers, finds no 50.4, and calls a figure copied straight off the
// record fabricated. Same class as the fraction bug, same cost if acted on.
// Narrow on purpose: only a spaced decimal that is followed by a unit collapses,
// so a sentence boundary such as "weighs 34. 5 lb of frame" is the only shape
// this can touch, and that shape is already a spaced decimal.
// Listings print a dimension as a mixed fraction as readily as a decimal: the
// Timber Ridge high-back's bullet reads `back height is 26 3/8", product height
// is 42 1/2"`, and the XXL's reads `36 3/5 "H`. `asin-provenance.mjs` has
// expanded these since the EXCEBET incident; this gate did not, so wave 7
// reported four correctly quoted figures on two products as fabricated and the
// coordinator told the writer they were swapped between siblings. The writer
// read the record, pushed back, and was right. Keep the two gates in step.
const expandFractions = (s) => String(s || "")
  .replace(/(\d+)[-\s](\d)\/(\d)\b/g, (_, w, n, d) => `${w} ${Number(w) + Number(n) / Number(d)}`)
  .replace(/(?<![\d.\/])(\d)\/(\d)\b/g, (m, n, d) => `${m} ${Number(n) / Number(d)}`);

// A thousands separator splits the number for the regex: a guide writing
// "1,000 pounds" against a record's "1000 lb" was reported as attributing
// "000 pound" to the wrong product. Strip the separator on BOTH sides, the record
// and the scanned fields, or the fix only works one way.
// ElectroGuides note. The unit list below is wider than a single-category site
// needs, because this site spans audio, video, computing, networking, air
// treatment and kitchen electronics, and a figure is only checkable if the gate
// can see its unit. Every gate bug on the predecessor site was one shape: the
// record states the figure in a form the gate cannot parse. Adding a unit here
// is the same class of fix, and both provenance gates must gain it together.
// Bare single-letter units (w, v, l) are included because listings print "65W"
// and "1.8L"; if one of them ever matches a stray word, narrow it in BOTH gates.
// Numbers spelled out in words. Wave 3 found a record printing "a seamlessly
// integrated two point two millimeter heating wire", so neither gate could see
// 2.2 and both reported a true figure as unsourced. The writer then deleted the
// spec to satisfy the gate, which CLAUDE.md section 4b calls worse than the
// original flag, because it turns a gap into a false statement. Same class as
// the fraction and spaced-decimal bugs, and both gates gain it together.
const WORDNUM = { zero: 0, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6,
  seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12, fifteen: 15,
  twenty: 20, thirty: 30, forty: 40, fifty: 50, sixty: 60, seventy: 70,
  eighty: 80, ninety: 90 };
const WORDNUM_RE = Object.keys(WORDNUM).join("|");
const spellOutNumbers = (s) => String(s || "")
  .replace(new RegExp(`\\b(${WORDNUM_RE})\\s+point\\s+(${WORDNUM_RE})\\b`, "gi"),
    (_, a, b) => `${WORDNUM[a.toLowerCase()]}.${WORDNUM[b.toLowerCase()]}`)
  .replace(new RegExp(`\\b(${WORDNUM_RE})\\s+(?=(?:millimet|centimet|inch|pound|watt|volt|amp|hour|minute|quart|litre|liter|foot|feet)\\w*\\b)`, "gi"),
    (_, a) => `${WORDNUM[a.toLowerCase()]} `);

// A European comma decimal. The KLIM Wind record prints "17,3 18 and 19
// inches", so the gate read 17 and 3 as separate numbers, found no 17.3, and
// reported a correctly quoted 17.3 inch overhang as fabricated. Wave 4, writer
// R, and the ninth instance of the one shape every gate bug here has had: the
// record states the figure in a form the gate cannot parse.
// Order matters. Thousands run first, because they take exactly three digits,
// and only then does a comma followed by one or two digits become a decimal
// point. A comma with a space after it, as in a list of "11, 15 and 17", is
// never touched, because the pattern requires a digit immediately after.
// Both gates gain this in the same commit, which is the standing rule here.
const stripThousands = (s) => {
  // Repeat the thousands pass: a single global replace consumes the digits it
  // matched, so "1,000,000" came out as "1000,000" and the comma-decimal pass
  // below would then have been wrong about it.
  let out = String(s || ""), prev;
  do { prev = out; out = out.replace(/(\d),(\d{3})(?!\d)/g, "$1$2"); } while (out !== prev);
  return out.replace(/(\d),(\d{1,2})(?!\d)/g, "$1.$2");
};

const joinSpacedDecimals = (s) => String(s || "")
  .replace(/(\d+)\.\s+(\d+)(\s*)(?=(?:in|inch|inches|lb|lbs|pound|pounds|cm|mm|degree|degrees|w|watt|watts|kw|wh|mah|v|volt|volts|amp|amps|hz|khz|mhz|ghz|mbps|gbps|kbps|gb|tb|mb|nit|nits|lumen|lumens|db|dba|cfm|rpm|psi|ppi|ms|oz|ounce|ounces|ml|l|liter|liters|litre|litres|quart|quarts|qt|cup|cups|sqft)\b)/gi,
    (_, a, b, sp) => `${a}.${b}${sp}`);

const args = process.argv.slice(2);
const hardOnly = args.includes("--hard");
const arg = args.find((a) => !a.startsWith("--"));
const slugs = (!arg || arg === "--all")
  ? readdirSync("data/guides").filter((f) => f.endsWith(".ts")).map((f) => f.replace(/\.ts$/, ""))
  : readFileSync(arg, "utf-8").split(/\s+/).filter(Boolean);

// Wave 12. A figure whose unit is an inch MARK rather than the word, written
// `18.5"` in a spec chip, was invisible to the scan side of both gates: 65
// product spec blocks across 562 published guides carry one and not one of those
// figures had ever been checked. The record side was never affected, because it
// takes every number regardless of unit, which is why this was a silent false
// NEGATIVE and not a false positive. Only the escaped form is matched: inside a
// double-quoted field an inch mark must be written \" , while an unescaped "
// is the field's own delimiter, so this cannot fire on a closing quote.
// Adding a unit only ever adds checks, so this direction cannot push a writer
// into deleting a true spec, which is the EXCEBET failure.
const UNIT = String.raw`(?:inch|inches|in\b|lb|lbs|pound|pounds|degree|degrees|cm|mm\b|watts?\b|w\b|kw\b|l\b|wh\b|mah\b|volts?\b|v\b|amps?\b|hz\b|khz\b|mhz\b|ghz\b|mbps\b|gbps\b|kbps\b|gb\b|tb\b|mb\b|nits?\b|lumens?\b|dba\b|db\b|cfm\b|rpm\b|psi\b|ppi\b|ms\b|oz\b|ounces?\b|ml\b|liters?\b|litres?\b|quarts?\b|qt\b|cups?\b|sq\s?ft\b|\\"|''|″|′)`;
const NUM = String.raw`(?:\d+(?:\.\d+)?|\.\d+)`;
// The inch MARK also appears as the inches half of a feet-and-inches pair:
// `Fits 5'3" to 6'0"`. Without the lookbehind the gate reads the `0` of `6'0"`
// as a standalone "0 inch" claim and reports two published guides for a figure
// nobody wrote. A number carrying a feet mark immediately before it is part of
// that pair, so it is skipped. Feet-and-inches sizing claims therefore remain
// unchecked by this gate, which is what they were before the inch mark was
// added and is a miss rather than a false accusation.
const RE = new RegExp(`(?<![\\d.'′])(${NUM})(?:\\s*(?:-|to|–)\\s*${NUM})?\\s*${UNIT}`, "gi");
// Small integers are stop counts, layers and adjustment axes, never measurements.
const ALLOW = new Set(["1","2","3","4","5","6","7","8","9","10","11","12","2025","2026"]);

let hard = 0, judge = 0, checked = 0;
for (const slug of slugs) {
  const g = `data/guides/${slug}.ts`;
  if (!existsSync(g)) continue;
  // Provenance is the whole fetched payload, not just the compacted view.
  let pool = "";
  for (const f of [`scripts/clone/work/${slug}.input.json`, `scripts/clone/work/${slug}.compact.json`]) {
    if (existsSync(f)) pool += readFileSync(f, "utf-8");
  }
  if (!pool) continue;
  checked++;
  const src = stripThousands(readFileSync(g, "utf-8")).replace(/https?:\/\/\S+/g, "").replace(/\/images\/\S+/g, "");
  const prod = src.match(/export const products[\s\S]*?\n\];/)?.[0] || "";
  const prose = src.replace(/export const products[\s\S]*?\n\];/, "");

  // Numeric, not textual. "About 28.9 pounds" against a published 28.88 pounds
  // is honest rounding, and a substring gate calls it fabricated: that false
  // positive nearly sent two writers to rewrite 20 sound guides.
  // A multi-pack prints ONE weight for the whole pack, so a single product weighs
  // that figure over `unitCount`. Wave 7 raised three HARD hits on correct
  // arithmetic of exactly this kind ("About 14.9 lb each" against a recorded
  // 29.76 lb for two), with the published pack figure in specList and the
  // division spelled out in the prose. The same fix is in asin-provenance.mjs.
  // Only weight divides: a set of two is not half as tall as one product.
  pool = expandFractions(joinSpacedDecimals(stripThousands(spellOutNumbers(pool))));
  const perUnit = [];
  for (const m of pool.matchAll(/"weight"\s*:\s*"([^"]*)"[\s\S]{0,200}?"unitCount"\s*:\s*"?(\d+)/g)) {
    const w = Number(String(m[1]).match(/\d+(?:\.\d+)?/)?.[0] || 0);
    const n = Number(m[2]);
    if (w > 0 && n > 1) perUnit.push(w / n, Math.round((w / n) * 10) / 10, Math.round(w / n));
  }
  for (const m of pool.matchAll(/"unitCount"\s*:\s*"?(\d+)"?[\s\S]{0,200}?"weight"\s*:\s*"([^"]*)"/g)) {
    const n = Number(m[1]);
    const w = Number(String(m[2]).match(/\d+(?:\.\d+)?/)?.[0] || 0);
    if (w > 0 && n > 1) perUnit.push(w / n, Math.round((w / n) * 10) / 10, Math.round(w / n));
  }
  const poolNums = [...new Set([...[...pool.matchAll(/(?:\d+(?:\.\d+)?|\.\d+)/g)].map((m) => Number(m[0])), ...perUnit])];
  const supported = (n) => {
    const v = Number(n);
    return poolNums.some((p) =>
      p === v ||
      Math.abs(p - v) <= 0.051 ||            // one decimal place of rounding
      Math.round(p) === v ||                  // rounded to a whole number
      Math.round(p * 10) / 10 === v);         // rounded to one decimal
  };

  const find = (text) => {
    const out = new Map();
    for (const m of text.matchAll(RE)) {
      const n = m[1];
      if (ALLOW.has(n) || supported(n)) continue;
      const at = m.index;
      if (!out.has(m[0].trim())) out.set(m[0].trim(), text.slice(Math.max(0, at - 70), at + 40).replace(/\s+/g, " "));
    }
    return out;
  };
  // HARD is only the three fields where a figure can mean nothing but this
  // product's specification. Everything else in the product block is JUDGE, for
  // the same reason asin-provenance.mjs narrowed: a `description`, `cons` or
  // `bestFor` legitimately carries derived arithmetic ("18.25 inches leaves
  // 10.75 under a 29 inch table"), a category convention (a 29 to 30 inch
  // table, a 36 inch counter) and reader thresholds. Subtracting a published
  // seat height from a standard table height is honest work, not invention.
  const specFields = [...prod.matchAll(/name:\s*"([^"]*)"/g)].map((m) => m[1])
    .concat([...prod.matchAll(/specs:\s*\[([^\]]*)\]/gs)].map((m) => m[1]))
    .concat([...prod.matchAll(/specList:\s*\[([\s\S]*?)\]/g)].map((m) => m[1]))
    .join(" ");
  const h = find(specFields), j = find(prose + prod.replace(specFields, ""));
  if (h.size) {
    hard++;
    console.log(`\nHARD  ${slug}`);
    for (const [fig, ctx] of h) console.log(`   ${fig}   ...${ctx}...`);
  }
  if (j.size && !hardOnly) {
    judge++;
    console.log(`\nJUDGE ${slug}`);
    for (const [fig, ctx] of j) console.log(`   ${fig}   ...${ctx}...`);
  }
}
console.log(`\nchecked ${checked} guides: ${hard} with a fabricated PRODUCT figure, ${judge} with an unsourced prose figure.`);
