// Submits URLs to IndexNow, which Bing, Yandex, Seznam and Naver all read from
// the one shared endpoint. Google does not participate, so this does nothing
// for Google and is not a substitute for the sitemap.
//
// The key lives in exactly one place: the filename of the .txt file in public/.
// IndexNow verifies ownership by fetching https://<host>/<key>.txt and checking
// that its body is the key, so the file must be deployed and live BEFORE a
// submission, or every URL comes back rejected. This script checks that for you
// and refuses to submit if the key is not reachable.
//
// Usage:
//   node scripts/indexnow.mjs /guide/some-slug /guide/another        # paths
//   node scripts/indexnow.mjs https://www.electroguides.com/guide/x   # absolute
//   node scripts/indexnow.mjs --changed                              # slugs touched in HEAD
//   node scripts/indexnow.mjs --all                                  # every URL in out/sitemap.xml
//   node scripts/indexnow.mjs --all --dry-run                        # print, send nothing
//
// IndexNow is for URLs that actually changed. Resubmitting the whole site on
// every deploy is how a host gets its submissions throttled, so --all is for a
// first registration or a site-wide move, not for routine use.

import { readdirSync, readFileSync, existsSync } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";
import { execSync } from "child_process";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.electroguides.com").replace(/\/$/, "");
const HOST = new URL(SITE_URL).host;
const ENDPOINT = "https://api.indexnow.org/indexnow";
const MAX_PER_REQUEST = 10000;

const args = process.argv.slice(2);
const dryRun = args.includes("--dry-run");
const wantAll = args.includes("--all");
const wantChanged = args.includes("--changed");
const positional = args.filter((a) => !a.startsWith("--"));

// ── Locate the key ──────────────────────────────────────────────────────────
const keyFiles = readdirSync(resolve(ROOT, "public")).filter((f) => /^[a-f0-9]{8,128}\.txt$/i.test(f));
if (keyFiles.length !== 1) {
  console.error(
    keyFiles.length === 0
      ? "No IndexNow key file in public/. Expected one file named <key>.txt whose body is the key."
      : `Found ${keyFiles.length} candidate key files in public/: ${keyFiles.join(", ")}. Keep exactly one.`
  );
  process.exit(1);
}
const key = keyFiles[0].replace(/\.txt$/i, "");
const body = readFileSync(resolve(ROOT, "public", keyFiles[0]), "utf-8").trim();
if (body !== key) {
  console.error(`public/${keyFiles[0]} must contain exactly its own key. Found ${JSON.stringify(body)}.`);
  process.exit(1);
}
const keyLocation = `${SITE_URL}/${keyFiles[0]}`;

// ── Build the URL list ──────────────────────────────────────────────────────
function fromSitemap() {
  const p = resolve(ROOT, "out/sitemap.xml");
  if (!existsSync(p)) {
    console.error("out/sitemap.xml not found. Run npm run build first.");
    process.exit(1);
  }
  return [...readFileSync(p, "utf-8").matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
}

function fromHead() {
  const changed = execSync("git show --name-only --pretty=format: HEAD", { cwd: ROOT, encoding: "utf-8" })
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);
  const urls = new Set();
  for (const f of changed) {
    const guide = f.match(/^data\/guides\/(.+)\.ts$/);
    if (guide) urls.add(`${SITE_URL}/guide/${guide[1]}`);
  }
  return [...urls];
}

let urls = [];
if (wantAll) urls = fromSitemap();
else if (wantChanged) urls = fromHead();
else urls = positional.map((p) => (p.startsWith("http") ? p : `${SITE_URL}${p.startsWith("/") ? p : `/${p}`}`));

urls = [...new Set(urls)].filter((u) => {
  if (new URL(u).host === HOST) return true;
  console.warn(`skipping off-host URL: ${u}`);
  return false;
});

if (urls.length === 0) {
  console.error("Nothing to submit. Pass paths, or --changed, or --all.");
  process.exit(1);
}

console.log(`host         ${HOST}`);
console.log(`keyLocation  ${keyLocation}`);
console.log(`urls         ${urls.length}`);
for (const u of urls.slice(0, 20)) console.log(`  ${u}`);
if (urls.length > 20) console.log(`  ... and ${urls.length - 20} more`);

if (dryRun) {
  console.log("\n--dry-run: nothing sent.");
  process.exit(0);
}

// ── Verify the key is live, because a missing key file rejects everything ───
const keyCheck = await fetch(keyLocation, { redirect: "follow" });
const keyBody = keyCheck.ok ? (await keyCheck.text()).trim() : "";
if (!keyCheck.ok || keyBody !== key) {
  console.error(
    `\nKey not verifiable at ${keyLocation} (HTTP ${keyCheck.status}${keyCheck.ok ? `, body ${JSON.stringify(keyBody.slice(0, 40))}` : ""}).` +
      "\nDeploy the key file first. IndexNow fetches it to confirm ownership and rejects the submission without it."
  );
  process.exit(1);
}
console.log(`\nkey verified live at ${keyLocation}`);

// ── Submit ──────────────────────────────────────────────────────────────────
let failed = 0;
for (let i = 0; i < urls.length; i += MAX_PER_REQUEST) {
  const batch = urls.slice(i, i + MAX_PER_REQUEST);
  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: HOST, key, keyLocation, urlList: batch }),
  });
  const text = await res.text();
  const label = `batch ${i / MAX_PER_REQUEST + 1} (${batch.length} urls)`;
  if (res.status === 200 || res.status === 202) {
    console.log(`✓ ${label}: HTTP ${res.status}${res.status === 202 ? " accepted, key validation pending" : " accepted"}`);
  } else {
    failed++;
    console.error(`✗ ${label}: HTTP ${res.status} ${text.slice(0, 300)}`);
  }
}
process.exit(failed > 0 ? 1 : 0);
