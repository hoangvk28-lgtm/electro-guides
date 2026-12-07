// Coordinator gate, zero AI tokens. Checks each product's figures against THAT
// product's own record, not against the guide's whole pool.
//
// Why this exists separately from numeric-provenance.mjs: batch 2 produced a
// guide that gave product B0HMQ5LHLG a "1.8 inch lumbar travel" taken from
// B0H7VNJXS4, a different product by the same brand that really does state it.
// The figure was real and in the pool, so a pool-wide gate passed it. Only a
// per-ASIN check sees "right number, wrong chair", and a reader who buys on
// that line gets a product that does not do what we said.
//
// Scope: ONLY the fields that are purely this product's specification, which are
// `name`, the `specs` chips and `specList`. Deliberately NOT the product
// `description`, `pros`, `cons` or `bestFor`. A description legitimately names
// other products ("the pad is thinner than the CASASIO's 3.5 inches"), quotes a
// category class ("moves the pan toward the 20 inch class") and gives the reader
// thresholds ("leaves 20 inches of clearance behind the chair"). Scanning those
// produced 18 flagged guides of which almost none was wrong, so the gate now
// looks only where a figure can only mean this product.
//
// Usage: node scripts/clone/asin-provenance.mjs <listfile>|--all
import { readFileSync, existsSync, readdirSync } from "fs";

const arg = process.argv[2];
const slugs = (!arg || arg === "--all")
  ? readdirSync("data/guides").filter((f) => f.endsWith(".ts")).map((f) => f.replace(/\.ts$/, ""))
  : readFileSync(arg, "utf-8").split(/\s+/).filter(Boolean);

// Every record for every ASIN, from the whole fetched corpus: a product's specs
// are the same wherever it was fetched, so the widest evidence is the fairest.
// Listings write seat heights as fractions as often as decimals: EXCEBET's
// B0DLSXLXKB prints `18-7/8" to 22"`. Without this expansion the gate reads the
// record as having no 18.875 and calls a real, correctly quoted figure
// fabricated, which is worse than missing one: it pushes a writer into removing
// a true spec and telling the reader the product publishes none.
// Amazon feature bullets break a decimal with a space: the Keter Solana prints
// `Interior: 50. 4 in. L x 19. 7 in. W`. Without this the gate reads 50 and 4 as
// separate numbers, finds no 50.4, and calls a figure copied straight off the
// record fabricated. Same class as the fraction bug, same cost if acted on.
// Narrow on purpose: only a spaced decimal that is followed by a unit collapses,
// so a sentence boundary such as "weighs 34. 5 lb of frame" is the only shape
// this can touch, and that shape is already a spaced decimal.
// A bullet that runs two sentences together puts a period straight against the
// next figure: the Ketaiyou rocker's record reads "...heated and swiveling
// features.360 degree swivel". The number regex then reads ".360" as the decimal
// 0.36, the pool holds no 360, and a correctly quoted 360 degree swivel is
// reported as fabricated. Narrow on purpose: only a period BETWEEN A LETTER AND
// A DIGIT is split, so a real decimal such as "20.5 inch" is untouched.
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

const splitRunOnSentences = (s) => String(s || "").replace(/([A-Za-z])\.(\d)/g, "$1. $2");

const joinSpacedDecimals = (s) => String(s || "")
  .replace(/(\d+)\.\s+(\d+)(\s*)(?=(?:in|inch|inches|lb|lbs|pound|pounds|cm|mm|degree|degrees|w|watt|watts|kw|wh|mah|v|volt|volts|amp|amps|hz|khz|mhz|ghz|mbps|gbps|kbps|gb|tb|mb|nit|nits|lumen|lumens|db|dba|cfm|rpm|psi|ppi|ms|oz|ounce|ounces|ml|l|liter|liters|litre|litres|quart|quarts|qt|cup|cups|sqft)\b)/gi,
    (_, a, b, sp) => `${a}.${b}${sp}`);

const expandFractions = (s) => joinSpacedDecimals(splitRunOnSentences(stripThousands(spellOutNumbers(s))))
  .replace(/https?:\/\/\S+/g, " ")
  .replace(/(\d+)[-\s](\d)\/(\d)\b/g, (_, w, n, d) => `${w} ${Number(w) + Number(n) / Number(d)}`)
  .replace(/(?<![\d.\/])(\d)\/(\d)\b/g, (m, n, d) => `${m} ${Number(n) / Number(d)}`);

const recs = new Map();
for (const f of readdirSync("scripts/clone/work").filter((x) => x.endsWith(".input.json"))) {
  for (const c of JSON.parse(readFileSync(`scripts/clone/work/${f}`, "utf-8")).candidates || []) {
    // A multi-pack prints ONE weight for the whole pack, so the weight of a
    // single product is pack weight divided by `unitCount`. Wave 7 flagged three
    // guides for "About 14.9 lb each" on a set of two whose record says 29.76
    // lb: correct arithmetic on a published figure, stated as such in the
    // prose, with the pack figure in specList. Deleting those would have been
    // the EXCEBET mistake again, so the derived per-unit weight is admitted as
    // evidence here instead. Only weight divides: a set of two is not half as
    // tall as one product.
    const d = c.dimensions || {};
    const n = Number(String(d.unitCount || "").match(/\d+/)?.[0] || 0);
    const w = Number(String(d.weight || "").match(/\d+(?:\.\d+)?/)?.[0] || 0);
    const perUnit = n > 1 && w > 0
      ? ` ${w / n} ${Math.round((w / n) * 10) / 10} ${Math.round(w / n)} `
      : "";
    const blob = expandFractions(
      [c.title, (c.features || []).join(" "), JSON.stringify(d)].join(" "),
    ) + perUnit;
    recs.set(c.asin, (recs.get(c.asin) || "") + " " + blob);
  }
}
const numsOf = (s) => [...new Set([...s.matchAll(/(?:\d+(?:\.\d+)?|\.\d+)/g)].map((m) => Number(m[0])))];
const supported = (v, pool) => pool.some((p) =>
  p === v || Math.abs(p - v) <= 0.051 || Math.round(p) === v || Math.round(p * 10) / 10 === v ||
  Math.abs(p * 2.54 - v) <= 0.2 || Math.abs(p / 2.54 - v) <= 0.2); // tolerate cm/inch conversion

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
// The inch MARK also appears as the inches half of a feet-and-inches pair:
// `Fits 5'3" to 6'0"`. Without the lookbehind the gate reads the `0` of `6'0"`
// as a standalone "0 inch" claim and reports two published guides for a figure
// nobody wrote. A number carrying a feet mark immediately before it is part of
// that pair, so it is skipped. Feet-and-inches sizing claims therefore remain
// unchecked by this gate, which is what they were before the inch mark was
// added and is a miss rather than a false accusation.
const RE = new RegExp(String.raw`(?<![\d.'′])((?:\d+(?:\.\d+)?|\.\d+))(?:\s*(?:-|to|–)\s*(?:\d+(?:\.\d+)?|\.\d+))?\s*${UNIT}`, "gi");
const ALLOW = new Set([1,2,3,4,5,6,7,8,9,10,11,12,2025,2026]);

let bad = 0, checked = 0, prods = 0;
for (const slug of slugs) {
  const g = `data/guides/${slug}.ts`;
  if (!existsSync(g)) continue;
  const src = readFileSync(g, "utf-8");
  const block = src.match(/export const products[\s\S]*?\n\];/)?.[0];
  if (!block) continue;
  checked++;
  // One segment per product: split on the amazonUrl, which every product has.
  const parts = block.split(/(?=\{\s*id:)/).filter((p) => /\/dp\/[A-Z0-9]{10}/.test(p));
  const hits = [];
  for (const p of parts) {
    prods++;
    const asin = p.match(/\/dp\|?\/?([A-Z0-9]{10})/)?.[1] || p.match(/\/dp\/([A-Z0-9]{10})/)?.[1];
    const rec = asin && recs.get(asin);
    if (!rec) { hits.push(`${asin || "?"}: no fetched record`); continue; }
    const pool = numsOf(rec);
    const seen = new Set();
    // Carve out just the specification fields.
    const specOnly = [
      p.match(/name:\s*"([^"]*)"/)?.[1] || "",
      p.match(/specs:\s*\[([^\]]*)\]/s)?.[1] || "",
      p.match(/specList:\s*\[([\s\S]*?)\]/)?.[1] || "",
    ].join(" ");
    for (const m of stripThousands(specOnly.replace(/https?:\/\/\S+/g, "")).matchAll(RE)) {
      const v = Number(m[1]);
      if (ALLOW.has(v) || supported(v, pool) || seen.has(m[0])) continue;
      seen.add(m[0]);
      const at = specOnly.indexOf(m[0]);
      const ctx = specOnly.slice(Math.max(0, at - 90), at + 50).replace(/\s+/g, " ");
      const own = [...new Set(rec.match(RE) || [])].slice(0, 8).map((x) => x.trim()).join(", ");
      hits.push(`${asin}  "${m[0].trim()}"  NOT in this product's record\n        where: ...${ctx}...\n        this product actually states: ${own || "(no figures)"}`);
    }
  }
  if (hits.length) { bad++; console.log(`\n${slug}`); hits.forEach((h) => console.log(`   ${h}`)); }
}
console.log(`\nchecked ${checked} guides / ${prods} products: ${bad} guides attribute a figure to the wrong product or to no record.`);
