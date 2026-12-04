// Imports the informational-guide HTML bundles into data/guides/<slug>.ts as
// `kind: "info"` modules, which app/(site)/guide/[slug]/page.tsx renders
// through components/guide/InfoGuidePage.tsx.
//
// Usage: node scripts/import-info-guides.mjs "<bundle dir>" ["<bundle dir>" ...]
//
// What it does to each article's HTML:
//  - drops the leading metadata comment block
//  - rewrites internal links from the bundle's root-relative form
//    (/some-slug/) to this site's guide path (/guide/some-slug)
//  - repoints Pexels CDN <img> tags at the local webp copies in
//    public/images/info, so no page hotlinks a third-party CDN
//  - marks external links target=_blank rel=noopener
//  - rewrites absolute https://electroguides.com/<slug>/ links to /guide/<slug>,
//    mapping through overrides.linkAliases and any renameSlug
//  - derives readTime from the rendered word count
//
// Metadata (title, slug, description, primary keyword) comes from each
// bundle's SEO-metadata.csv, not from the HTML comment, so the CSV stays the
// source of truth for SEO fields. Column names are normalised, because the
// drops disagree on casing ("Meta description" vs "meta_description").
//
// scripts/info-guide-overrides.json carries what the drop cannot: a short
// metaTitle per slug (CLAUDE.md's title + 12 <= 60 budget), the real category,
// shortened slugs for drops that slugified the whole H1, and the alias map for
// cross-links written against slug forms this site does not serve.

import { readFileSync, writeFileSync, readdirSync, existsSync } from "fs";
import { resolve, join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, "..");
const LAST_UPDATED = new Date().toISOString().slice(0, 10);

const OVERRIDES = JSON.parse(readFileSync(resolve(__dirname, "info-guide-overrides.json"), "utf-8"));
const GUIDE_OVERRIDES = OVERRIDES.guides ?? {};
const LINK_ALIASES = OVERRIDES.linkAliases ?? {};

/** Slugs data/guides.ts already serves, so cross-links to them can resolve. */
const PUBLISHED_SLUGS = new Set(
  [...readFileSync(resolve(ROOT, "data/guides.ts"), "utf-8").matchAll(/slug: "([a-z0-9-]+)"/g)].map((m) => m[1])
);

/** Trims a meta description into the 120..160 band at a clause boundary. */
function trimDescription(text, slug) {
  let d = text.replace(/\s+/g, " ").trim();
  if (d.length <= 160) return d;
  const cut = d.slice(0, 161);
  for (const sep of [". ", "; ", ", ", " "]) {
    const i = cut.lastIndexOf(sep);
    if (i >= 120) {
      d = cut.slice(0, i).replace(/[,;:]$/, "");
      return sep === ". " ? `${d}.` : `${d}.`;
    }
  }
  console.error(`! ${slug}: could not trim the description cleanly`);
  return cut.slice(0, 157) + "...";
}

const dirs = process.argv.slice(2);
if (dirs.length === 0) {
  console.error('Usage: node scripts/import-info-guides.mjs "<bundle dir>" ...');
  process.exit(1);
}

// ── Minimal CSV reader (quoted fields, embedded commas and newlines) ─────────
function parseCsv(text) {
  const rows = [];
  let row = [], field = "", inQuotes = false;
  text = text.replace(/^﻿/, "").replace(/\r\n/g, "\n");
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (inQuotes) {
      if (c === '"') {
        if (text[i + 1] === '"') { field += '"'; i++; }
        else inQuotes = false;
      } else field += c;
    } else if (c === '"') inQuotes = true;
    else if (c === ",") { row.push(field); field = ""; }
    else if (c === "\n") { row.push(field); rows.push(row); row = []; field = ""; }
    else field += c;
  }
  if (field !== "" || row.length) { row.push(field); rows.push(row); }
  const header = rows.shift();
  return rows
    .filter((r) => r.length === header.length && r.some((v) => v !== ""))
    .map((r) =>
      Object.fromEntries(
        header.map((h, i) => [h.trim().toLowerCase().replace(/\s+/g, "_"), r[i]])
      )
    );
}

// ── Image map: pexels CDN url -> local webp ──────────────────────────────────
function localImage(src) {
  const m = src.match(/photos\/(\d+)\//);
  if (!m) return null;
  const path = `/images/info/pexels-${m[1]}.webp`;
  return existsSync(join(ROOT, "public", path)) ? path : null;
}

const ALL_SLUGS = new Set();
const articles = [];

for (const dir of dirs) {
  const base = resolve(process.cwd(), dir);
  const meta = parseCsv(readFileSync(join(base, "SEO-metadata.csv"), "utf-8"));
  const files = readdirSync(base).filter((f) => f.endsWith(".html"));

  for (const row of meta) {
    const csvSlug = row.slug?.trim();
    if (!csvSlug) continue;
    const ov = GUIDE_OVERRIDES[csvSlug] ?? {};
    const slug = ov.renameSlug ?? csvSlug;
    // Match the HTML file by the Slug: line in its comment header.
    const file = files.find((f) =>
      new RegExp(`^Slug:\\s*${csvSlug}\\s*$`, "m").test(readFileSync(join(base, f), "utf-8"))
    );
    if (!file) { console.error(`✗ ${slug}: no HTML file carries this slug, skipping`); continue; }
    if (ALL_SLUGS.has(slug)) { console.error(`✗ ${slug}: duplicate slug, skipping`); continue; }
    ALL_SLUGS.add(slug);
    const title = row.title.trim();
    if (!ov.metaTitle) console.error(`! ${slug}: no metaTitle override, the full H1 (${title.length} chars) will blow the SEO budget`);
    articles.push({
      slug,
      csvSlug,
      file: join(base, file),
      title,
      metaTitle: ov.metaTitle ?? title,
      categorySlug: ov.categorySlug ?? "audio-video",
      mainKeyword: (row.primary_keyword ?? "").trim().toLowerCase() || slug.replace(/-/g, " "),
      description: trimDescription(row.meta_description.trim(), slug),
    });
  }
}

const RENAMES = new Map(
  articles.filter((a) => a.csvSlug !== a.slug).map((a) => [a.csvSlug, a.slug])
);

let missingImages = 0;
const deadLinks = [];

for (const a of articles) {
  let html = readFileSync(a.file, "utf-8");

  // 1. drop the leading metadata comment
  html = html.replace(/^\s*<!--[\s\S]*?-->\s*/, "");

  // 2. internal links -> /guide/<slug>, both the root-relative form the older
  //    drops used and the absolute electroguides.com form these ones use.
  const resolveSlug = (s) => {
    const target = RENAMES.get(s) ?? LINK_ALIASES[s] ?? s;
    return ALL_SLUGS.has(target) || PUBLISHED_SLUGS.has(target) ? target : null;
  };
  html = html.replace(/href="\/([a-z0-9-]+)\/?"/g, (full, s) => {
    const t = resolveSlug(s);
    return t ? `href="/guide/${t}"` : full;
  });
  html = html.replace(/href="https?:\/\/(?:www\.)?electroguides\.com\/([a-z0-9-]+)\/?"/g, (full, s) => {
    const t = resolveSlug(s);
    if (!t) { deadLinks.push(`${a.slug} -> /${s}/`); return full; }
    return `href="/guide/${t}"`;
  });

  // 3. images: repoint at the local webp copy
  html = html.replace(/src="(https:\/\/images\.pexels\.com\/[^"]+)"/g, (full, url) => {
    const local = localImage(url);
    if (!local) { missingImages++; return full; }
    return `src="${local}"`;
  });

  // 4. external links open in a new tab
  html = html.replace(/<a href="(https?:\/\/[^"]+)"(?![^>]*target=)/g,
    '<a href="$1" target="_blank" rel="noopener noreferrer"');

  // 5. read time from the rendered word count
  const words = html.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
  const readTime = `${Math.max(1, Math.round(words / 225))} min`;

  // hero: the article's first image
  const hero = html.match(/src="(\/images\/info\/[^"]+)"/)?.[1] ?? "";

  // related: up to 4 other articles this one links to, else the next ones in order
  // Only slugs from this import can fill relatedGuides, because that is where
  // the titles come from. Cross-links to already-published guides stay inline
  // in the body; counting them here would silently empty the related list.
  const linked = [...new Set([...html.matchAll(/href="\/guide\/([a-z0-9-]+)"/g)].map((m) => m[1]))]
    .filter((s) => s !== a.slug && articles.some((x) => x.slug === s));
  const fallback = articles.map((x) => x.slug).filter((s) => s !== a.slug && !linked.includes(s));
  const related = [...linked, ...fallback].slice(0, 4)
    .map((s) => articles.find((x) => x.slug === s))
    .filter(Boolean)
    .map((x) => ({ title: x.title, href: `/guide/${x.slug}` }));

  const j = JSON.stringify;
  const out = `// Imported from the informational-guide bundle by
// scripts/import-info-guides.mjs. The article body is pre-sanitised HTML.
export const kind = "info" as const;
export const guideSlug = ${j(a.slug)};
export const guideTitle = ${j(a.title)};
export const metaTitle = ${j(a.metaTitle)};
export const metaDescription = ${j(a.description)};
export const mainKeyword = ${j(a.mainKeyword)};
export const categorySlug = ${j(a.categorySlug)};
export const lastUpdated = ${j(LAST_UPDATED)};
export const readTime = ${j(readTime)};
export const heroImage = ${j(hero)};
export const wordCount = ${words};
export const relatedGuides: { title: string; href: string }[] = ${j(related, null, 2)};
export const html = ${j(html)};
`;
  writeFileSync(join(ROOT, "data", "guides", `${a.slug}.ts`), out, "utf-8");
  console.log(`✓ ${a.slug.padEnd(42)} ${String(words).padStart(5)} words, ${readTime}`);
}

console.log(`\nWrote ${articles.length} info guides.`);
if (deadLinks.length) {
  console.error(`! ${deadLinks.length} cross-link(s) point at a slug this site does not serve:`);
  for (const d of deadLinks) console.error(`    ${d}`);
}
if (missingImages) console.error(`! ${missingImages} image(s) still point at the Pexels CDN, no local copy found`);
