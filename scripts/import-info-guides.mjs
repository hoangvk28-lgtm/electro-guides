// Imports the informational-guide HTML bundles into data/guides/<slug>.ts as
// `kind: "info"` modules, which app/(site)/guide/[slug]/page.tsx renders
// through components/guide/InfoGuidePage.tsx.
//
// Usage: node scripts/import-info-guides.mjs "<bundle dir>" ["<bundle dir>" ...]
//
// The drops disagree on nearly every convention, so each step below is written
// against the union of the formats seen so far rather than against one of them:
//
//  - Metadata comes from each bundle's SEO-metadata.csv. Column names are
//    normalised, because the drops disagree on casing and wording
//    ("Meta description" vs "meta_description", "Rendered word count" vs
//    "word_count"). A bundle whose CSV carries no description falls back to the
//    HTML's own <meta name="description">, then to the overrides file.
//  - The HTML file is matched by filename suffix (NN-<slug>.html), not by the
//    Slug: line in a comment header, because only the first drop has one.
//  - The body is unwrapped: a leading metadata comment, a full
//    <!doctype html> document, and an <article> wrapper are all stripped, and
//    so is the body's own <h1>. InfoGuidePage renders the title itself, so a
//    body h1 would put two on the page.
//  - Internal links are rewritten from every form the drops use
//    (/slug/, https://electroguides.com/slug/, .../guide/slug,
//    .../categories/slug) to this site's /guide/<slug>. A link whose target
//    this site does not serve is UNWRAPPED to plain text rather than left
//    pointing at a 404 on our own domain.
//  - Pexels and Unsplash <img> tags are repointed at local copies under
//    public/images/info, so no page hotlinks a third-party CDN. An image with
//    no local copy has its whole <figure> dropped.
//  - readTime is derived from the rendered word count.
//
// scripts/info-guide-overrides.json carries what the drops cannot: a short
// metaTitle per slug (CLAUDE.md's title + 12 <= 60 budget), the category for
// bundles whose CSV omits it, descriptions for bundles whose CSV omits those,
// shortened slugs, and the alias map for cross-links written against slug
// forms this site does not serve.

import { readFileSync, writeFileSync, readdirSync, existsSync } from "fs";
import { resolve, join, dirname, basename } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, "..");
const LAST_UPDATED = new Date().toISOString().slice(0, 10);

const OVERRIDES = JSON.parse(readFileSync(resolve(__dirname, "info-guide-overrides.json"), "utf-8"));
const GUIDE_OVERRIDES = OVERRIDES.guides ?? {};
const LINK_ALIASES = OVERRIDES.linkAliases ?? {};
/** slug -> the sibling that argues the same topic from another angle. */
const CROSS_LINKS = new Map();
for (const [a, b] of OVERRIDES.crossLinkPairs ?? []) {
  CROSS_LINKS.set(a, [...(CROSS_LINKS.get(a) ?? []), b]);
  CROSS_LINKS.set(b, [...(CROSS_LINKS.get(b) ?? []), a]);
}

/** Category display names as the drops spell them -> this site's slugs. */
const CATEGORY_SLUGS = {
  "audio & video": "audio-video",
  "computers & laptops": "computers-laptops",
  "computers & displays": "computers-laptops",
  "networking & storage": "networking-storage",
  "smart home": "smart-home",
  "home appliances": "home-appliances",
  "kitchen electronics": "kitchen-electronics",
};

/** Slugs data/guides.ts already serves, so cross-links to them can resolve. */
const PUBLISHED_SLUGS = new Set(
  [...readFileSync(resolve(ROOT, "data/guides.ts"), "utf-8").matchAll(/slug: "([a-z0-9-]+)"/g)].map((m) => m[1])
);
/** Category listing pages live at /guide/<category-slug> as well as /categories/<slug>. */
const CATEGORY_PAGES = new Set(Object.values(CATEGORY_SLUGS));
/** Routes outside /guide/ that the drops link to and this site really serves. */
const STATIC_PATHS = new Set([
  "/guide/all", "/guide", "/how-we-review", "/about-us", "/contact",
  "/affiliate-disclosure", "/privacy-policy", "/terms-of-use", "/categories",
]);

/** Trims a meta description into the 120..160 band at a clause boundary. */
function trimDescription(text, slug) {
  let d = text.replace(/\s+/g, " ").trim();
  if (d.length <= 160) return d;
  const cut = d.slice(0, 161);
  for (const sep of [". ", "; ", ", ", " "]) {
    const i = cut.lastIndexOf(sep);
    if (i >= 120) {
      d = cut.slice(0, i).replace(/[,;:]$/, "");
      return `${d}.`;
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

// -- Minimal CSV reader (quoted fields, embedded commas and newlines) --------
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

// -- Image map: a CDN url -> the local copy, by photo id --------------------
function localImage(src) {
  // The host decides the prefix. Deriving it from the id's shape instead was a
  // bug: an Unsplash id is often all digits, so every Unsplash figure went
  // looking for a pexels- file and was dropped.
  const pexels = src.match(/images\.pexels\.com\/photos\/(\d+)\//)?.[1];
  const unsplash = src.match(/images\.unsplash\.com\/photo-([a-z0-9]+)/)?.[1];
  const stem = pexels ? `pexels-${pexels}` : unsplash ? `unsplash-${unsplash}` : null;
  if (!stem) return null;
  for (const ext of ["webp", "jpg"]) {
    const path = `/images/info/${stem}.${ext}`;
    if (existsSync(join(ROOT, "public", path))) return path;
  }
  return null;
}

const ALL_SLUGS = new Set();
const articles = [];
const problems = [];

for (const dir of dirs) {
  const base = resolve(process.cwd(), dir);
  const meta = parseCsv(readFileSync(join(base, "SEO-metadata.csv"), "utf-8"));
  const files = readdirSync(base).filter((f) => f.endsWith(".html"));

  for (const row of meta) {
    const csvSlug = row.slug?.trim();
    if (!csvSlug) continue;
    const ov = GUIDE_OVERRIDES[csvSlug] ?? {};
    const slug = ov.renameSlug ?? csvSlug;
    const file = files.find((f) => basename(f, ".html").endsWith(`-${csvSlug}`) || basename(f, ".html") === csvSlug);
    if (!file) { problems.push(`${slug}: no HTML file in ${dir} carries this slug`); continue; }
    if (ALL_SLUGS.has(slug)) { problems.push(`${slug}: duplicate slug across bundles, skipped`); continue; }
    const raw = readFileSync(join(base, file), "utf-8");

    const title = (row.title ?? "").trim() || raw.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1]?.trim() || "";
    if (!title) { problems.push(`${slug}: no title in the CSV and no h1 in the HTML`); continue; }

    const csvDesc = (row.meta_description ?? "").trim();
    const htmlDesc = raw.match(/<meta name="description" content="([^"]*)"/)?.[1]?.trim() ?? "";
    // The overrides file wins: it is where a bundle's short or missing
    // description gets rewritten into CLAUDE.md's 120..160 band.
    const description = (ov.metaDescription ?? "").trim() || csvDesc || htmlDesc;
    if (!description) { problems.push(`${slug}: no meta description in the CSV, the HTML or the overrides`); continue; }
    if (description.length < 120) problems.push(`${slug}: description is ${description.length} chars, under the 120 floor`);

    const csvCat = (row.category ?? "").trim().toLowerCase();
    const categorySlug = ov.categorySlug ?? CATEGORY_SLUGS[csvCat] ?? "";
    if (!categorySlug) { problems.push(`${slug}: no category in the CSV and none in the overrides`); continue; }

    const metaTitle = (ov.metaTitle ?? "").trim() || title;
    if (metaTitle.length + 12 > 60) problems.push(`${slug}: metaTitle is ${metaTitle.length} chars, over the 48-char budget`);

    ALL_SLUGS.add(slug);
    articles.push({
      slug, csvSlug, bundle: dir, file: join(base, file), raw,
      title, metaTitle, categorySlug, description: trimDescription(description, slug),
      mainKeyword: (row.primary_keyword ?? "").trim().toLowerCase() || slug.replace(/-/g, " "),
    });
  }
}

const RENAMES = new Map(
  articles.filter((a) => a.csvSlug !== a.slug).map((a) => [a.csvSlug, a.slug])
);

let droppedFigures = 0;
let creditedGuides = 0;
let unwrapped = 0;
const deadLinks = new Map();

for (const a of articles) {
  let html = a.raw;

  // 1. drop a leading metadata comment, then unwrap a full HTML document
  html = html.replace(/^\s*<!--[\s\S]*?-->\s*/, "");
  html = html.replace(/^[\s\S]*?<body[^>]*>/i, "");
  html = html.replace(/<\/body>[\s\S]*$/i, "");
  html = html.replace(/^\s*<article[^>]*>/i, "").replace(/<\/article>\s*$/i, "");

  // 2. the body's own h1: InfoGuidePage renders the title, so this is a second one
  html = html.replace(/\s*<h1[^>]*>[\s\S]*?<\/h1>\s*/i, "\n");

  // 3. internal links -> /guide/<slug>, from every form the drops use
  const resolveSlug = (s) => {
    const target = RENAMES.get(s) ?? LINK_ALIASES[s] ?? s;
    return ALL_SLUGS.has(target) || PUBLISHED_SLUGS.has(target) || CATEGORY_PAGES.has(target) ? target : null;
  };
  const SITE = "https?:\\/\\/(?:www\\.)?electroguides\\.com";
  const rewrite = (pattern, prefix) => {
    html = html.replace(new RegExp(pattern, "g"), (full, s) => {
      if (STATIC_PATHS.has(`${prefix}/${s}`)) return `href="${prefix}/${s}"`;
      const t = resolveSlug(s);
      if (t) return `href="/guide/${t}"`;
      deadLinks.set(`${prefix}/${s}`, (deadLinks.get(`${prefix}/${s}`) ?? 0) + 1);
      return `href="DEAD:${s}"`;
    });
  };
  // A category link keeps its own route rather than being folded into /guide/.
  html = html.replace(new RegExp(`href="${SITE}\\/categories\\/([a-z0-9-]+)\\/?"`, "g"), (full, s) =>
    CATEGORY_PAGES.has(s) ? `href="/categories/${s}"` : full
  );
  rewrite(`href="${SITE}\\/guide\\/([a-z0-9-]+)\\/?"`, "/guide");
  rewrite(`href="${SITE}\\/([a-z0-9-]+)\\/?"`, "");
  rewrite(`href="\\/([a-z0-9-]+)\\/?"`, "");

  // 4. a link this site cannot serve becomes plain text, never a 404 on our domain
  html = html.replace(/<a href="DEAD:[a-z0-9-]+"[^>]*>([\s\S]*?)<\/a>/g, (full, text) => {
    unwrapped++;
    return text;
  });
  // ... and a list item that was nothing but that link goes entirely
  html = html.replace(/<li>\s*<\/li>\s*/g, "");

  // 5. images: repoint at the local copy, or drop the figure. The drops put a
  //    "Photo source: ..." line in every single figcaption, which the owner
  //    does not want under each image, so the credit is lifted out here and
  //    the captions are removed. The collected credits become one small note
  //    at the foot of the article, in step 5b.
  const credits = new Map(); // photo page url -> { provider, label }
  html = html.replace(/<figure>[\s\S]*?<\/figure>/g, (fig) => {
    const src = fig.match(/src="(https?:\/\/[^"]+)"/)?.[1];
    if (!src) return fig;
    const local = localImage(src);
    if (!local) { droppedFigures++; return ""; }

    const page = fig.match(/<figcaption>[\s\S]*?href="(https?:\/\/(?:www\.)?(?:unsplash|pexels)\.com\/[^"]+)"/)?.[1];
    if (page) {
      const provider = /unsplash\.com/.test(page) ? "Unsplash" : "Pexels";
      // The photo page's own slug describes the picture, and it does so better
      // than the alt text, which several drops repeat verbatim on every image.
      let label = page.replace(/\/$/, "").split("/").pop().replace(/-[A-Za-z0-9_-]{11}$/, "").replace(/-\d+$/, "").replace(/-/g, " ").trim();
      if (!label) label = fig.match(/alt="([^"]*)"/)?.[1]?.trim() ?? provider;
      credits.set(page, { provider, label });
    }

    return fig.replace(src, local).replace(/<figcaption>[\s\S]*?<\/figcaption>/, "");
  });
  html = html.replace(/src="(https?:\/\/(?:images\.pexels\.com|images\.unsplash\.com)[^"]+)"/g, (full, url) => {
    const local = localImage(url);
    return local ? `src="${local}"` : full;
  });

  // 6. external links open in a new tab
  html = html.replace(/<a href="(https?:\/\/[^"]+)"(?![^>]*target=)/g,
    '<a href="$1" target="_blank" rel="noopener noreferrer"');

  // 5b. one small credits note at the foot of the article
  if (credits.size) {
    const items = [...credits.entries()].map(
      ([url, { provider, label }]) =>
        `<a href="${url}" target="_blank" rel="noopener noreferrer">${label}</a> (${provider})`
    );
    creditedGuides++;
    html += `\n<p class="photo-credits">Photographs in this guide are illustrative, not product shots: ${items.join(", ")}.</p>`;
  }

  html = html.replace(/\n{3,}/g, "\n\n").trim();

  // 7. read time from the rendered word count
  const words = html.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
  const readTime = `${Math.max(1, Math.round(words / 225))} min`;

  const hero = html.match(/src="(\/images\/info\/[^"]+)"/)?.[1] ?? "";

  // related: up to 4 other articles this one links to, else same-category siblings
  // A near-duplicate sibling goes first: two pages on the same topic should
  // hand the reader the other angle rather than quietly compete for it.
  const forced = (CROSS_LINKS.get(a.slug) ?? []).filter((s) => articles.some((x) => x.slug === s));
  const linked = [...new Set([...forced, ...[...html.matchAll(/href="\/guide\/([a-z0-9-]+)"/g)].map((m) => m[1])])]
    .filter((s) => s !== a.slug && articles.some((x) => x.slug === s));
  const sameCat = articles.filter((x) => x.slug !== a.slug && x.categorySlug === a.categorySlug).map((x) => x.slug);
  const fallback = [...sameCat, ...articles.map((x) => x.slug)].filter((s) => s !== a.slug && !linked.includes(s));
  const related = [...new Set([...linked, ...fallback])].slice(0, 4)
    .map((s) => articles.find((x) => x.slug === s))
    .filter(Boolean)
    .map((x) => ({ title: x.title, href: `/guide/${x.slug}` }));

  const j = JSON.stringify;
  const out = `// Imported from the informational-guide bundle
// ${a.bundle}
// by scripts/import-info-guides.mjs. The article body is pre-sanitised HTML;
// edit the bundle and re-run the importer rather than this file.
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
  console.log(`+ ${a.slug.padEnd(58)} ${String(words).padStart(5)} words, ${readTime}, ${a.categorySlug}`);
}

console.log(`\nWrote ${articles.length} info guides.`);
if (unwrapped) console.log(`  ${unwrapped} cross-link(s) unwrapped to plain text (target not served here):`);
for (const [s, n] of [...deadLinks.entries()].sort((x, y) => y[1] - x[1])) console.log(`    ${String(n).padStart(3)}x  ${s}`);
if (creditedGuides) console.log(`  ${creditedGuides} guide(s) carry a photo-credits note`);
if (droppedFigures) console.log(`  ${droppedFigures} figure(s) dropped, no local image copy`);
if (problems.length) {
  console.error(`\n! ${problems.length} problem(s):`);
  for (const p of problems) console.error(`    ${p}`);
}
