// Coordinator gate, zero AI tokens. Flags a size or weight figure that appears
// ONLY in a record's `dimensions` field and nowhere in its feature bullets.
//
// Usage: node scripts/clone/dimension-source.mjs <listfile>
//
// WHY THIS EXISTS. CLAUDE.md section 4b has said since the predecessor site
// that "a product's `dimensions` field is the packaging, not the product. It
// routinely disagrees with the bullets, and the bullets are the specification."
// No gate enforced it: asin-provenance and numeric-provenance both accept a
// figure found anywhere in the record, dimensions field included. Writer E
// reported the gap during wave 8 after sourcing sizes that way itself.
//
// HOW RELIABLE IS THE FIELD? Measured over the wave 8 mini PC corpus, on the 23
// products that state a dimension triple in BOTH places, after normalising
// millimetres and centimetres to inches:
//
//     16 of 23 agree within 15 per cent   -> the field is the product
//      7 of 23 disagree                   -> and they fail in three ways:
//        GEEKOM Air12   1.35 x 4.40 x 4.60 in bullets, 5.27 x 6.92 x 8.94 field
//        MeLE Stick PC  0.52 x 2.00 x 5.10 in bullets, 2.60 x 3.20 x 6.60 field
//                       ^ the field is plainly the shipping box
//        Beelink S12    field reads 1.60 x 4.45 x 58.56  ^ corrupt
//        KAMRUI, ACEMAGIC  field SMALLER than the bullets ^ a different variant
//
// So a figure taken only from the field is wrong about three times in ten, and
// when it is wrong it is wrong in whichever direction. That is not a reason to
// delete every such figure: it is a reason to prefer the bullets, to drop the
// figure where it carries the guide's argument, and to never present a field
// figure as a measured body size. Read the record before acting on a hit: this
// gate names a RISK, not a fabrication. It reads the record's TITLE as well as
// its bullets, because a title figure is published by the maker too.
import fs from "fs";
const listfile = process.argv[2];
if (!listfile) { console.error("Usage: node scripts/clone/dimension-source.mjs <listfile>"); process.exit(1); }
const list = fs.readFileSync(listfile, "utf8").trim().split(/\s+/).filter(Boolean);
const UNIT = /(inch|inches|in|pound|pounds|lb|lbs|oz|ounce|ounces|mm|cm|kg|gram|grams|g)\b/i;
let checked = 0, flagged = 0;
for (const slug of list) {
  let spec, pool = new Map();
  try { spec = JSON.parse(fs.readFileSync(`scripts/clone/specs/${slug}.json`, "utf8")); } catch { continue; }
  try {
    const j = JSON.parse(fs.readFileSync(`scripts/clone/work/${slug}.compact.json`, "utf8"));
    pool = new Map((j.items || j.products || []).map((i) => [i.asin, i]));
  } catch { /* no pool: nothing to compare against */ }
  for (const p of spec.products || []) {
    const rec = pool.get(p.asin);
    if (!rec) continue;
    // The TITLE is part of the record and a legitimate source. Wave 9 caught
    // this gate flagging a screen-size range that the record's own title
    // states ("LED Lights for 32-65 Inch TV") because only the bullets were
    // read. Seventh time a check of mine has produced a first number that was
    // a false positive, and always the same mechanism: the record says it
    // somewhere the pattern does not look.
    const bullets = JSON.stringify([rec.title || "", ...(rec.features || [])]);
    const dims = JSON.stringify(rec.dimensions || {});
    const fields = [p.name, ...(p.specs || []), ...((p.specList || []).map((x) => `${x.label}: ${x.value}`))];
    for (const field of fields) {
      for (const m of field.matchAll(new RegExp(`([0-9]+(?:\\.[0-9]+)?)\\s*${UNIT.source}`, "gi"))) {
        const num = m[1];
        if (num.length < 2) continue;
        checked++;
        if (!bullets.includes(num) && dims.includes(num)) {
          flagged++;
          console.log(`  ${slug}\n     ${p.name.slice(0, 50)}\n     "${m[0]}" in: ${field.slice(0, 90)}`);
        }
      }
    }
  }
}
console.log(`${checked} size/weight figures in product fields, ${flagged} sourced only from the packaging dimensions field`);
