// Registers guide data files into data/guides.ts so they appear in the sitemap,
// the /guide index and the category listings.
//
// Usage: node scripts/register-new-guides.mjs <slug1> <slug2> ...
//
// The file is parsed rather than imported: data/guides/<slug>.ts is TypeScript,
// and importing it from plain node depends on a TS loader being present.
import { readFileSync, writeFileSync, existsSync } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, "..");
const slugs = process.argv.slice(2);

if (slugs.length === 0) {
  console.error("Usage: node scripts/register-new-guides.mjs <slug1> <slug2> ...");
  process.exit(1);
}

/** Reads `export const <name> = "<value>";` out of a guide data file. */
function readStringExport(src, name) {
  const m = src.match(new RegExp(`export const ${name} = "((?:[^"\\\\]|\\\\.)*)";`));
  return m ? JSON.parse(`"${m[1]}"`) : "";
}

/** Reads the hrefs out of the relatedGuides array. */
function readRelatedSlugs(src) {
  const m = src.match(/export const relatedGuides[^=]*=\s*\[([\s\S]*?)\n\];/);
  if (!m) return [];
  return [...m[1].matchAll(/href:\s*"([^"]+)"/g)].map((x) => x[1].replace("/guide/", ""));
}

const guidesPath = resolve(ROOT, "data/guides.ts");
let content = readFileSync(guidesPath, "utf-8");

const entries = [];
for (const slug of slugs) {
  const dataPath = resolve(ROOT, `data/guides/${slug}.ts`);
  if (!existsSync(dataPath)) {
    console.error(`✗ ${slug}: data/guides/${slug}.ts not found, run build-guide.mjs first, skipping`);
    continue;
  }
  if (content.includes(`slug: "${slug}"`)) {
    console.log(`  ${slug}: already in data/guides.ts`);
    continue;
  }
  const src = readFileSync(dataPath, "utf-8");
  const kw = readStringExport(src, "mainKeyword") || slug.replace(/^best-/, "").replace(/-/g, " ");

  entries.push(`  {
    title: ${JSON.stringify(readStringExport(src, "guideTitle"))},
    slug: ${JSON.stringify(slug)},
    categorySlug: ${JSON.stringify(readStringExport(src, "categorySlug"))},
    subcategorySlug: "",
    description: ${JSON.stringify(readStringExport(src, "metaDescription"))},
    mainKeyword: ${JSON.stringify(kw)},
    subKeywords: ${JSON.stringify([kw, `${kw} guide`, `best ${kw}`])},
    heroImage: ${JSON.stringify(readStringExport(src, "heroImage"))},
    lastUpdated: ${JSON.stringify(readStringExport(src, "lastUpdated"))},
    author: "Marcus Webb",
    readTime: ${JSON.stringify(readStringExport(src, "readTime"))},
    recommendedProductIds: [],
    sections: [],
    faq: [],
    relatedGuideSlugs: ${JSON.stringify(readRelatedSlugs(src))},
    buyingCriteria: [],
  },`);
  console.log(`✓ ${slug}: indexed`);
}

if (entries.length > 0) {
  const marker = "\n];";
  const lastIdx = content.lastIndexOf(marker);
  if (lastIdx === -1) throw new Error("Could not find the closing marker in data/guides.ts");
  content = content.slice(0, lastIdx) + "\n" + entries.join("\n") + content.slice(lastIdx);
  writeFileSync(guidesPath, content, "utf-8");
}
console.log(`\nIndexed ${entries.length} guide(s) into data/guides.ts`);
