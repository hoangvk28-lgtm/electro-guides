# ElectroGuides

Independent, spec-driven buying guides for audio and video, computers, networking and storage, smart home, home appliances and kitchen electronics.

Next.js 16 App Router, Tailwind v4, **static export**, deployed to **Cloudflare Pages**.

---

## 1. Architecture in one minute

There is no database and no server. Every page is prerendered to plain HTML at build time.

| Layer | Where |
|---|---|
| Brand name, tagline, Amazon tag, score weights | `lib/brand.ts` |
| Categories and nav | `data/categories.ts`, `data/nav.ts` |
| Author profile(s) | `data/authors.ts` |
| Guide content, one file per guide | `data/guides/<slug>.ts` |
| Which slugs the guide route serves | `data/dynamic-guides-registry.ts` |
| Guide index used by sitemap, `/guide`, category pages | `data/guides.ts` |
| Shared guide renderer | `components/guide/RichGuidePage.tsx` |
| Category illustrations | `components/ui/CategoryArt.tsx` |
| Header / footer / homepage copy | `lib/public-settings.ts`, `app/(site)/page.tsx` |
| Metadata, canonical URLs, OG tags | `lib/seo.ts` (`buildMetadata()`) |

`app/(site)/guide/[slug]/page.tsx` serves two things: a registered guide, or a
category listing when the slug matches a category. `dynamicParams = false`, so
anything else 404s.

### Why static export

Cloudflare Pages serves files. `output: "export"` in `next.config.ts` writes the
whole site to `./out`. The consequences are permanent and worth remembering:

- `headers()`, `redirects()` and `rewrites()` in `next.config.ts` do **nothing**.
  Use `public/_headers` and `public/_redirects`, which Cloudflare reads.
- No ISR, no `revalidate`, no API routes, no server actions, no middleware.
- Every dynamic route needs an exhaustive `generateStaticParams()`.
- Any route that renders at build time and is not a page (`app/icon.tsx`,
  `app/apple-icon.tsx`, `app/opengraph-image.tsx`, `app/robots.ts`,
  `app/sitemap.ts`) needs `export const dynamic = "force-static"`.
- `next/image` optimisation is off; images are served as they are.

### Category artwork

The six category cards on the homepage and `/categories` use inline SVG device
illustrations from `components/ui/CategoryArt.tsx`, one per category, with a
panel tint and line colour from `categoryArtTheme` in the same file.

They are drawn rather than photographed on purpose: the free photo pools for
this niche (Wikimedia Commons, Openverse/Flickr) return amateur interiors,
trade-show shots and catalogue scans, nearly all under CC BY or CC BY-SA, which
would mean an attribution line under every card and a grid that does not hang
together. Drawn art stays on brand, needs no extra request and no credit line.

To move to real photos later, the clean route is Amazon product imagery through
the Creators / Product Advertising API, or a paid stock licence. Add an `image`
field to the category and render it in place of `<CategoryArt>`; nothing else in
the card has to change.

---

## 2. Local development

```bash
npm install
cp .env.example .env.local     # set NEXT_PUBLIC_SITE_URL, optionally NEXT_PUBLIC_GA_ID
npm run dev                    # http://localhost:3000
```

Checks before any commit:

```bash
npm run typecheck              # tsc --noEmit, must be clean
npm run lint
npm run build                  # writes ./out
npm run preview                # serves ./out as Cloudflare will
```

---

## 3. Adding a guide

Three steps, in this order. All of them are zero-token scripts.

```bash
node scripts/build-guide.mjs <spec.json>          # -> data/guides/<slug>.ts
node scripts/register-dynamic-guide.mjs <slug>    # -> dynamic-guides-registry.ts
node scripts/register-new-guides.mjs <slug>       # -> data/guides.ts (sitemap + index)
npm run build
```

The spec JSON shape is defined by `scripts/build-guide.mjs`. Required keys:

`guideSlug`, `guideTitle`, `metaTitle`, `metaDescription`, `mainKeyword`,
`categorySlug`, `lastUpdated`, `readTime`, `heroImage`, `introParagraphs[]`,
`products[]`, `buyingCriteria[]`, `howWeEvaluated[]`, `howToChoose[]`, `faq[]`,
`relatedGuides[]`. Optional: `expertTake`, `specDecoder[]`, `maintenance[]`.

**Registry entries must stay literal** `() => import("./guides/exact-slug")`.
A template-literal import (`import(\`./guides/${slug}\`)`) makes the bundler treat
all of `data/guides/` as a glob and exhausts the build heap once the site grows.
`register-dynamic-guide.mjs` already writes the correct form.

### Content rules that apply to every guide

- `guideTitle` always carries `(2026)`.
- `metaTitle.length + 12 <= 60`. Check the number, do not eyeball it.
- `metaDescription` between 120 and 160 characters.
- Never display a price anywhere: no price badge, no price column, no dollar
  figure in prose. The "Check price on Amazon" button covers it.
- Never state an Amazon star rating or review count, in prose or as a field.
  Qualitative framing ("well reviewed") is fine; the number is not.
- Never write "we tested" or "we tried". Use "we evaluated", "we researched",
  "based on published specs and buyer feedback".
- No em dashes or en dashes in any public-facing text.
- Every internal `<Link>` needs `prefetch={false}`.
- Each product `description` is 3 paragraphs separated by `\n\n`, 8 to 10
  sentences total. `pros`/`cons` stay short bullet fragments, roughly 60 to 90
  characters, not paragraphs.
- Every `howToChoose` row must end at a **named pick from this guide**, not
  generic advice.
- `faq` has 5 to 7 entries covering genuinely different angles.

---

## 4. Deploying to Cloudflare Pages

### First time

1. Push the repo to GitHub.
2. Cloudflare dashboard, Workers & Pages, Create, Pages, Connect to Git.
3. Build settings:
   - Framework preset: **None**
   - Build command: `npm run build`
   - Build output directory: `out`
   - Node version: 20 or newer (set `NODE_VERSION=20` as a build variable)
4. Environment variables (Production and Preview):
   - `NEXT_PUBLIC_SITE_URL=https://www.electroguides.com`
   - `NEXT_PUBLIC_GA_ID=` (optional)
5. Custom domains: add `www.electroguides.com`.
6. Apex redirect: add a **Redirect Rule** in the Cloudflare dashboard,
   `electroguides.com/*` to `https://www.electroguides.com/$1`, status 301. Do not
   try to do this in `next.config.ts`, a static export ignores it.

### Manual deploy from this machine

```bash
npm run deploy    # build + wrangler pages deploy out
```

`wrangler.toml` points at `.env.cloudflare`, an intentionally empty file, so
wrangler never picks up `.env.local` and uploads local keys.

### After launch

- Submit `https://www.electroguides.com/sitemap.xml` in Google Search Console
  and Bing Webmaster Tools.
- `public/_headers` carries the security headers and cache policy.
- `public/_redirects` is where every renamed slug gets its 301. Never rename a
  published slug without adding one.

### IndexNow, for Bing

Bing, Yandex, Seznam and Naver all read the one shared IndexNow endpoint, so a
submission reaches all four. Google does not participate: IndexNow does nothing
for Google and does not replace the sitemap.

The key is the filename of the single `<key>.txt` file in `public/`, and that
file's body must be exactly its own key. `scripts/indexnow.mjs` derives both
from the file, so the key is never duplicated in code and rotating it means
renaming one file.

```bash
npm run indexnow -- --changed            # the guides touched in HEAD
npm run indexnow -- /guide/some-slug     # named paths
npm run indexnow -- --all                # every URL in out/sitemap.xml
npm run indexnow -- --changed --dry-run  # print the list, send nothing
```

Order matters. IndexNow fetches `https://www.electroguides.com/<key>.txt` to
confirm ownership, so the key file has to be deployed before the first
submission or every URL in it is rejected. The script checks this and refuses
to send if the key is not live, which is why a ping comes after the Cloudflare
deploy rather than after the commit.

Submit what changed. `--all` is for a first registration or a site-wide move;
resubmitting the whole site every deploy is how a host gets throttled. HTTP 202
means accepted with key validation still pending, which is normal on the first
submission from a new key.

---

## 5. Before launch, open items

- [ ] Replace `AMAZON_ASSOCIATE_TAG` in `lib/brand.ts` with the real site tag.
      It is currently the placeholder `electroguides-amz-20` and every Amazon link
      on the site reads from it. `AMAZON_PARTNER_TAG` in `.env.local` is a
      different tag on purpose and is shared with ChairAdviser: it authenticates
      the Creators API fetch and is never written into a link.
- [ ] Confirm or remove the `@electroguides` Twitter handle in `lib/seo.ts`.
- [ ] Set a real contact address if `hello@electroguides.com` is not live
      (`lib/brand.ts`, and the contact page).
- [ ] Add `NEXT_PUBLIC_GA_ID` once the GA4 property exists.
- [ ] Add the IndexNow key file to `public/<key>.txt` before the first ping.
      `scripts/indexnow.mjs` refuses to run without exactly one.
- [ ] Drop an author photo at `public/authors/marcus-webb.webp` and set
      `avatarUrl` in `data/authors.ts`. It is empty on purpose until there is a
      real image; the avatar falls back to initials.
- [ ] Validate the seed phrase lists in `scripts/clone/junk.mjs` against wave
      one's fetched corpus, by the procedure written at the top of that file.
      They have never been tested against a real product title.
- [ ] Review the author profile in `data/authors.ts`. Every claim there must be
      true: do not add years of experience, certifications or employers that
      cannot be backed up.
