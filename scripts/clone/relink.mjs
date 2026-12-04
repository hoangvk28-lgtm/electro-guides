// Coordinator step, zero AI tokens. Rewrites relatedGuides across a wave.
//
// Why this exists: selfcheck.mjs requires every relatedGuides target to already
// exist on disk, so the first guide of a new category has no sibling to link to
// and the writer has to point at whatever is published. Once the wave is built,
// the right six targets DO exist, and choosing them is mechanical. Doing it here
// costs nothing; asking a writer to redo it costs a full context re-read.
//
// Each guide gets 6 targets: same cluster first, then same category, then the
// rest of the wave. The start offset rotates per guide, so the wave links as a
// ring instead of every page pointing at the same six.
//
// Usage: node scripts/clone/relink.mjs <listfile> [more listfiles...]
import { readFileSync, writeFileSync, existsSync, readdirSync } from "fs";

const lists = process.argv.slice(2);
if (!lists.length) { console.error("Usage: node scripts/clone/relink.mjs <listfile> [...]"); process.exit(1); }

const idx = JSON.parse(readFileSync("scripts/clone/source-index.json", "utf-8"));
const meta = new Map(idx.map((r) => [r.slug, r]));

const onDisk = readdirSync("data/guides").filter((f) => f.endsWith(".ts")).map((f) => f.replace(/\.ts$/, ""));
const titleOf = new Map();
const catOf = new Map();
for (const s of onDisk) {
  const src = readFileSync(`data/guides/${s}.ts`, "utf-8");
  // The title may contain an escaped quote, because an inch mark is a quote:
  // `Best 4K Monitors for 27" Desks (2026)`. A plain [^"]+ capture stops at the
  // backslash and hands back a title ending in one, which then escapes the
  // closing quote of the line this script writes and breaks the build.
  const raw = src.match(/export const guideTitle = "((?:[^"\\]|\\.)*)"/)?.[1] || s;
  titleOf.set(s, raw.replace(/\\(.)/g, "$1").replace(/\s*\(2026\)\s*$/, ""));
  catOf.set(s, src.match(/export const categorySlug = "([^"]+)"/)?.[1] || meta.get(s)?.category || "");
}

const wave = [];
for (const f of lists) for (const s of readFileSync(f, "utf-8").split(/\s+/).filter(Boolean)) wave.push(s);

let changed = 0, skipped = 0;
wave.forEach((slug, i) => {
  if (!existsSync(`data/guides/${slug}.ts`)) { console.log(`  skip ${slug}: not built`); skipped++; return; }
  const cluster = meta.get(slug)?.cluster;
  const category = catOf.get(slug);
  const rank = (t) => {
    if (t === slug) return 99;
    if (meta.get(t)?.cluster === cluster) return 0;
    if (catOf.get(t) === category) return 1;
    if (wave.includes(t)) return 2;
    return 3;
  };
  const pool = onDisk.filter((t) => t !== slug).sort((a, b) => rank(a) - rank(b) || a.localeCompare(b));
  // Rotate inside the best-ranked band so the wave links as a ring.
  const band = pool.filter((t) => rank(t) === rank(pool[0]));
  const rest = pool.filter((t) => rank(t) !== rank(pool[0]));
  const rotated = band.length ? [...band.slice(i % band.length), ...band.slice(0, i % band.length)] : [];
  const targets = [...rotated, ...rest].slice(0, 6);
  if (targets.length < 6) { console.log(`  warn ${slug}: only ${targets.length} link targets exist`); }

  const block = `export const relatedGuides: { title: string; href: string }[] = [\n${
    // Escape the backslash BEFORE the quote, or a title that legitimately ends
    // in a quote emits a trailing backslash and swallows the line.
    targets.map((t) => `  { title: "${titleOf.get(t).replace(/\\/g, "\\\\").replace(/"/g, '\\"')}", href: "/guide/${t}" }`).join(",\n")
  }\n];`;
  const p = `data/guides/${slug}.ts`;
  const src = readFileSync(p, "utf-8");
  const re = /export const relatedGuides: \{ title: string; href: string \}\[\] = \[[\s\S]*?\n\];/;
  if (!re.test(src)) { console.log(`  warn ${slug}: no relatedGuides block found`); skipped++; return; }
  writeFileSync(p, src.replace(re, block));

  // Keep the spec in step, so a later finish.mjs rerun does not undo this.
  const sp = `scripts/clone/specs/${slug}.json`;
  if (existsSync(sp)) {
    const spec = JSON.parse(readFileSync(sp, "utf-8"));
    spec.relatedGuides = targets.map((t) => ({ title: titleOf.get(t), href: `/guide/${t}` }));
    writeFileSync(sp, JSON.stringify(spec, null, 2));
  }
  changed++;
});
console.log(`\nrelinked ${changed} guides, skipped ${skipped}.`);
