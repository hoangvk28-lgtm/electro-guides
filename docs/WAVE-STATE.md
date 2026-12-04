# Wave state

Nothing is published yet. This file is the running log: one section per wave,
appended by the coordinator, never rewritten.

## Wave 0, scaffold (2026-12-04)

Site cloned from ChairAdviser. What was carried over, what was rebuilt, and what
is still owed.

### Carried over unchanged
- Next.js 16.2.6 static export, Tailwind v4, Cloudflare Pages deploy.
- The whole `scripts/clone` pipeline: fetch, compact, prefilter, search, finish,
  selfcheck, cross-dupe, near-dupe, asin-provenance, numeric-provenance,
  template-frame, lineup-overlap, wave, assign-batches, relink, page-compliance.
- `scripts/build-guide.mjs`, `register-dynamic-guide.mjs`,
  `register-new-guides.mjs`, `audit-guides.mjs`, `indexnow.mjs`.
- Every component and route. Only copy and category data changed.
- The process rules, now CLAUDE.md section 4b.

### Rebuilt for this niche
- `lib/brand.ts`: name, tagline, six content pillars, `electroguides-20` site
  tag, the Performance Score weighting (was the Comfort Score).
- `data/categories.ts`, `data/nav.ts`, `lib/amazon-links.ts`: six categories,
  audio-video, computers-laptops, networking-storage, smart-home,
  home-appliances, kitchen-electronics.
- `data/authors.ts`: one author, Marcus Webb, Lead Electronics Editor. Every
  statement is about method, not credentials. `avatarUrl` is empty on purpose.
- `components/ui/CategoryArt.tsx`: six drawn device illustrations.
- `components/ui/Logo.tsx` and `app/brand-mark.tsx`: a chip with pins and a
  power bolt, plus the bolt alone as the favicon glyph.
- `app/globals.css`: slate navy and electric blue palette.
- `scripts/clone/junk.mjs`: rewritten from scratch. **Seed lists, unvalidated.**
- Both provenance gates: the unit list now covers watts, volts, amps, watt-hours,
  mAh, hertz through gigahertz, megabits and gigabits, gigabytes and terabytes,
  nits, lumens, decibels, CFM, RPM, PSI, PPI, milliseconds, ounces, millilitres,
  litres, quarts, cups and square feet, as well as the inherited inches, pounds
  and centimetres. The two gates must stay in step.
- `docs/BEST-GUIDE-BRIEF-LEAN.md`: the per-category axis section rewritten, the
  examples moved to placeholder brands, the unit list added, the rest kept.
- `public/_redirects`: emptied of the predecessor's legacy inventory, the
  trailing-slash lesson kept at the top.

### Owed before wave 1 ships
- [ ] Amazon Associates account and the real site tag in `lib/brand.ts`.
- [ ] `.env.local` with the Creators API credentials. The partner tag is shared
      with ChairAdviser; `SITE_AMAZON_TAG` is this site's own.
- [ ] Cloudflare Pages project, custom domain, apex redirect rule.
- [ ] `public/<key>.txt` for IndexNow.
- [ ] Author photo at `public/authors/marcus-webb.webp`.
- [ ] Confirm or remove the `@electroguides` handle in `lib/seo.ts`.
- [ ] GA4 property and `NEXT_PUBLIC_GA_ID`.
- [ ] **Validate `scripts/clone/junk.mjs` against wave 1's corpus**, by the
      procedure at the top of that file. State the candidate count and the
      verdicts-changed count in the wave 1 section below.
- [ ] A wave 1 topic plan. `scripts/clone/topics.json` holds seven seed topics,
      one per category, enough to prove Stage A end to end and no more.

### Stage A smoke test (2026-12-04)

Ran the seven seed topics end to end against the live Creators API. Everything
works and the credentials are good.

```
fetch    125 candidates across 7 topics
compact  111 kept, 14 dropped
prefilter all 7 READY at the 4-item floor
```

**All 14 drops were `duplicate of a kept item`**, which is the colour-variant
dedupe in `compact.mjs`, not the junk filter. **Zero candidates were dropped by
a junk phrase.** Read the kept titles by hand: all 111 are the real product
class, no accessory got through.

So `junk.mjs`'s phrase lists are still unproven rather than proven. These seven
keywords happen to return clean pools. Wave 1 must pick at least one keyword
whose SERP is known to be accessory-heavy (an air purifier filter topic, a TV
mount topic, a replacement remote topic) and read that pool's drops, because
that is the pool that will say whether the lists work.

`compact.mjs` now writes `scripts/clone/work/<slug>.drops.txt` next to the
compact file, so the per-candidate audit CLAUDE.md requires is one command
rather than a one-off script. The reasons are deliberately NOT in the compact
file: writers read that file and must not pay context for them.
