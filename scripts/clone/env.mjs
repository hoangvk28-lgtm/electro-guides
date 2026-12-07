// Amazon Creators API client. Loads ./.env.local (repo root). Never commit .env.local.
// Ported from the sweetlivingroom Stage A pipeline.
import { readFileSync, existsSync } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";

// Resolve .env.local from THIS FILE's location, not from process.cwd().
// Wave 3 found the bug the hard way: two writers reported "no Amazon API
// credentials in this environment" and skipped a thin topic without the retry
// the rules require, because they had run node from a directory other than the
// repo root. The credentials were there the whole time. A path that depends on
// where the caller happens to stand silently disables the one retry a thin
// pool is owed.
const here = dirname(fileURLToPath(import.meta.url));          // scripts/clone
const p = [resolve(here, "../../.env.local"), resolve(process.cwd(), ".env.local")]
  .find((c) => existsSync(c)) || resolve(here, "../../.env.local");
if (existsSync(p)) {
  for (const l of readFileSync(p, "utf-8").split(/\r?\n/)) {
    const e = l.indexOf("=");
    if (e > 0 && !l.startsWith("#")) {
      process.env[l.slice(0, e).trim()] ??= l.slice(e + 1).trim().replace(/^["']|["']$/g, "");
    }
  }
}
for (const k of ["AMAZON_CREATORS_CREDENTIAL_ID", "AMAZON_CREATORS_SECRET"]) {
  const v = process.env[k] || "";
  if (v.length < 16) {
    console.error(`${k} missing or too short (len ${v.length}). Put real values in .env.local.`);
    process.exit(1);
  }
}

// Tag used for API auth: must belong to the Associates account that issued the credentials.
export const PARTNER_TAG = process.env.AMAZON_PARTNER_TAG || "kiwihenry-20";
// Tag written into the affiliate links we publish.
export const SITE_TAG = process.env.SITE_AMAZON_TAG || "electroguides-amz-20";
const VERSION = process.env.AMAZON_CREATORS_VERSION || "3.1";

export async function token() {
  const r = await fetch("https://api.amazon.com/auth/o2/token", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      grant_type: "client_credentials",
      client_id: process.env.AMAZON_CREATORS_CREDENTIAL_ID,
      client_secret: process.env.AMAZON_CREATORS_SECRET,
      scope: "creatorsapi::default",
    }),
  });
  const j = await r.json();
  if (!j.access_token) {
    console.error("Auth failed", JSON.stringify(j).slice(0, 200));
    process.exit(1);
  }
  return j.access_token;
}

// itemInfo.productInfo carries the dimension and weight figures guides live on.
const RES = [
  "images.primary.large",
  "itemInfo.title",
  "itemInfo.features",
  "itemInfo.byLineInfo",
  "itemInfo.productInfo",
  "itemInfo.manufactureInfo",
  "itemInfo.classifications",
  "offersV2.listings.price",
];

/** CLAUDE.md section 4: strip 【...】 and [...] labels, reject ad-copy openers. */
function cleanFeature(raw) {
  let s = String(raw).replace(/【[^】]*】/g, " ").replace(/\[[^\]]*\]/g, " ").replace(/\s+/g, " ").trim();
  s = s.replace(/^[-–—:,.;]+\s*/, "");
  if (/^(tired of|introducing|experience|say goodbye|look no further)\b/i.test(s)) return null;
  return s.length < 15 ? null : s;
}

const dims = (pi) => {
  const out = {};
  for (const [k, v] of Object.entries(pi?.itemDimensions ?? {})) {
    if (v && typeof v === "object" && "displayValue" in v) {
      out[k] = `${v.displayValue}${v.unit ? " " + v.unit : ""}`;
    }
  }
  if (pi?.unitCount?.displayValue) out.unitCount = String(pi.unitCount.displayValue);
  return out;
};

const map = (i) => ({
  asin: i.asin,
  title: i.itemInfo?.title?.displayValue,
  brand: i.itemInfo?.byLineInfo?.brand?.displayValue || "",
  manufacturer: i.itemInfo?.byLineInfo?.manufacturer?.displayValue || "",
  productGroup: i.itemInfo?.classifications?.productGroup?.displayValue || "",
  imageUrl: i.images?.primary?.large?.url,
  amazonUrl: `https://www.amazon.com/dp/${i.asin}?tag=${SITE_TAG}`,
  // Editors only, for relative wording like "the most affordable pick here".
  // CLAUDE.md section 4 forbids any figure reaching published prose.
  price_internal_only: i.offersV2?.listings?.[0]?.price?.money?.displayAmount || "",
  dimensions: dims(i.itemInfo?.productInfo),
  features: (i.itemInfo?.features?.displayValues || []).map(cleanFeature).filter(Boolean),
});

const headers = (tok) => ({
  "Content-Type": "application/json",
  Authorization: `Bearer ${tok}, Version ${VERSION}`,
  "x-marketplace": "www.amazon.com",
});

export async function getItems(tok, asins) {
  const r = await fetch("https://creatorsapi.amazon/catalog/v1/getItems", {
    method: "POST",
    headers: headers(tok),
    body: JSON.stringify({
      itemIds: asins.slice(0, 10),
      itemIdType: "ASIN",
      marketplace: "www.amazon.com",
      partnerTag: PARTNER_TAG,
      resources: RES,
    }),
  });
  const d = await r.json();
  return (d.itemsResult?.items || []).filter((i) => i.images?.primary?.large?.url).map(map);
}

export async function search(tok, q, itemCount = 10) {
  const r = await fetch("https://creatorsapi.amazon/catalog/v1/searchItems", {
    method: "POST",
    headers: headers(tok),
    body: JSON.stringify({
      keywords: q,
      marketplace: "www.amazon.com",
      partnerTag: PARTNER_TAG,
      itemCount,
      resources: RES,
    }),
  });
  const d = await r.json();
  if (d.errors?.length) console.warn(`  "${q}" -> ${d.errors[0].code}: ${d.errors[0].message}`);
  return (d.searchResult?.items || []).filter((i) => i.images?.primary?.large?.url).map(map);
}

export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
