// Stage A for ElectroGuides: pull live Amazon data for a batch of "best" topics.
// Usage:
//   node scripts/clone/fetch.mjs scripts/clone/topics.json
//   node scripts/clone/fetch.mjs --slug best-mesh-wifi-router --kw "mesh wifi router" "best mesh wifi system"
// Writes scripts/clone/work/<slug>.input.json (gitignored via tmp? no: work/ is data, keep local).
import { readFileSync, writeFileSync, mkdirSync } from "fs";
import { token, search, sleep } from "./env.mjs";

const argv = process.argv.slice(2);
let topics;
if (argv[0] === "--slug") {
  const kwAt = argv.indexOf("--kw");
  topics = [{ slug: argv[1], keywords: argv.slice(kwAt + 1) }];
} else {
  topics = JSON.parse(readFileSync(argv[0], "utf-8"));
}

mkdirSync("scripts/clone/work", { recursive: true });
const tok = await token();

for (const t of topics) {
  const seen = new Set();
  const items = [];
  for (const q of t.keywords) {
    const got = await search(tok, q, 10);
    let added = 0;
    for (const i of got) {
      if (!seen.has(i.asin)) { seen.add(i.asin); items.push({ ...i, foundVia: q }); added++; }
    }
    console.log(`  "${q}": ${got.length} returned, +${added} new`);
    await sleep(1100); // Creators API sits near 1 TPS
  }
  const file = `scripts/clone/work/${t.slug}.input.json`;
  writeFileSync(file, JSON.stringify({
    guideSlug: t.slug,
    // Carried through so compact.mjs filters against the right category instead
    // of defaulting every topic to audio-video.
    categorySlug: t.categorySlug || "audio-video",
    junkProfile: t.junkProfile || null,
    cluster: t.cluster || null,
    mainKeyword: t.keywords[0],
    fetchedAt: new Date().toISOString().slice(0, 10),
    candidates: items,
  }, null, 1));
  console.log(`${t.slug}: ${items.length} candidates -> ${file}\n`);
}
