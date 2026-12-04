# ElectroGuides: the 2,000 topic plan

Generated 2026-12-04. The catalog is `scripts/clone/plan/catalog.mjs` and the
plan is built from it:

```bash
node scripts/clone/plan/generate.mjs            # dry run, prints the summary
node scripts/clone/plan/generate.mjs --write    # emits plan.json, plan.csv, waves/
```

2,000 topics, 111 clusters, 40 waves of 50, zero internal near-duplicates.
Re-run the generator after any catalog edit: it re-checks every slug against
`data/guides.ts` and against itself and refuses to pretend a collision is fine.

| | |
|---|---|
| Topics | 2,000 |
| Clusters (one per product type) | 111 |
| Waves of 50 | 40 |
| Topics carrying a price cap | 1,122 |
| Contested product types, deferred | 517, waves 30 to 40 |

By category: audio and video 380, kitchen electronics 369, computers and
laptops 359, smart home 329, home appliances 299, networking and storage 264.

---

## 1. Why there is not one head term in here

The SERP research says the head is not available and the long tail is barely
defended. Both halves of that matter.

**The head is held by people with labs.** `best air purifier for mold` is
RTINGS, updated a fortnight ago, with CADR figures from its own test chamber.
`best air fryer` is Food Network with a test kitchen. `best headphones for
travel` is SoundGuys with a measurement rig. A new domain does not take those
positions with better prose, and on a one-year horizon it does not take them at
all. Every topic in this plan sits off the head on purpose.

**The long tail is held by sites with nothing.** Look at who actually ranks for
the niche variants:

| Query | Who ranks | What they are |
|---|---|---|
| best air purifier for basement mold | clairemysko.com, 309homedesign.com | general lifestyle blogs |
| best headphones for long flights | betterbike.org | a cycling site |
| best headphones for small ears | theclassicalshop.net | a sheet music shop |
| best wifi routers for a large house | sarahleeandjohnny.com | a personal blog |
| best air fryer under $100 | sprucetent.com, homeitemsguide.com | thin affiliate sites |

These are the competitors. Off-topic domains, no topical depth, no specialist
voice, and copy that reads the same on every page. A focused electronics domain
with real hands-on notes outranks that class of page on merit.

## 2. The three gaps, found in every niche SERP checked

Each wave's research pass must encode these as `buyingCriteria` and `faq`
entries for its own clusters. They were the same three on every query sampled.

**The physical constraint is never answered.** `best wifi router for brick
walls` returns ten roundups and not one attenuation figure; the only honest
discussion was a forum thread about a different sized house. `best headphones
for small ears` returns no ear cup opening dimensions at all. The constraint is
in the keyword and nobody addresses it. This is our opening: name the number
that decides the fit, and say who the product does not fit.

**Running cost is omitted.** Filter price over a year, camera subscription,
printer ink per page, standby draw. The roundups compare purchase price, which
we may not print anyway, and ignore the cost that actually decides the purchase.
This is why so many topics carry `with cheap replacement filters`,
`without subscription` and `with refillable tanks`.

**Box figures are copied, not converted.** Coverage claims in square feet are
reprinted verbatim across every air purifier roundup with no air changes per
hour behind them, and "100 mile range" antenna claims go unchallenged. CLAUDE.md
already bans fabricating a standard. It does not ban doing the arithmetic on two
published figures, which is exactly the comparison the reader came for.

One safety finding worth carrying into the air purifier cluster: an IQAir
article warns that an ozone-generating unit in a damp basement can make the
problem worse. Hence `best-air-purifier-that-does-not-produce-ozone`.

## 3. The four layers

Every topic is one of these. `tier` in `plan.json` is a competition estimate and
nothing else. It is not a volume estimate and must never be presented as one.

**Tier 1, the niche constraint. 878 topics.** A physical, bodily, spatial or
compatibility constraint: `for brick walls`, `for small ear canals`,
`without a c wire`, `for cold rooms below 65 degrees`, `that remember state
after a power cut`. The cheapest wins on the site and the reason the plan leads
with them.

**Tier 2, the constraint with a cap. 697 topics.** `best-air-fryer-for-two-people-under-75`,
`best-security-camera-without-subscription-under-75`. Almost nobody writes
these, because they need a lineup that satisfies two filters at once. That is
the work, and it is also the moat.

**Tier 3, the bare cap. 425 topics.** `best-soundbar-under-200` and its
siblings. Contested, but by the thin sites in the table above. Caps are set per
product in the catalog rather than globally, so a laptop ladder runs 300 to
1,000 and a smart plug ladder runs 15 to 60. Note the odd caps on purpose: $75,
$125, $250. `under $100` is where every competitor piles up.

**Tier 4 is empty by design.** Bare prefix adjectives are folded into tier 1
where they carry a real constraint (`quiet`, `without wifi`) and otherwise
left out.

## 4. Wave order: easiest first, and why that order is not optional

Clusters are sorted by two signals, in `generate.mjs`:

1. Whether the product type is in `HARD`, the 22 types where the big testing
   sites and magazines rank. Those clusters go last.
2. Mean modifier length, longest first. A short modifier is a near-head term
   wearing a qualifier. A long one is a constraint nobody wrote a paragraph
   about.

So wave 1 is projectors, AV receivers and KVM switches, and the contested
bluetooth speaker, air fryer and laptop clusters land in waves 30 to 40, by
which point the site has roughly 1,483 published pages of topical authority
behind them. Shipping `best-laptop-for-college-students` in month one spends the
budget on a page that will not rank.

Within a cluster the most specific constraint ships first and the bare cap last,
so the cap page can cite the constraint pages in `relatedGuides`.

## 5. Running a wave

Unchanged from `CLAUDE.md` section 4a and the playbook. The only new step is
the input file:

```bash
cp scripts/clone/plan/waves/topics-w01.json scripts/clone/topics.json
node scripts/clone/fetch.mjs scripts/clone/topics.json
node scripts/clone/compact.mjs --all
node scripts/clone/prefilter.mjs 4
```

Then read `scripts/clone/work/<slug>.drops.txt` per topic before spawning.
Fifty topics is two writers of 25, the maximum the playbook allows in parallel.

Three things this plan does not excuse:

- **`junk.mjs` is still unvalidated.** The wave 0 smoke test produced zero
  phrase-based drops across 111 candidates, which proves nothing. Waves 1 to 3
  open projector, receiver, KVM, camera and purifier pools, which are exactly
  where replacement lamps, mounting brackets, remote handsets and filter
  cartridges live. Read every kept title in those pools by hand and follow the
  phrase procedure in `CLAUDE.md` section 4b before trusting a count.
- **Lineup overlap inside a cluster is the main quality risk.** Fourteen air
  purifier topics drawing on one pool will share picks. `lineup-overlap.mjs`
  before registering, and give each sibling an axis it owns: basement mold is
  humidity tolerance and carbon mass, pet dander is prefilter design, wildfire
  smoke is sealed-path construction and filter life.
- **A pool can be exhausted.** Fourteen topics against a 20 item pool cannot
  produce fourteen distinct lineups. Stage A costs no AI tokens, so retry with
  fresh keywords before accepting a thin pool, and skip rather than pad.

## 6. What is deliberately absent

- Head terms, per section 1.
- `vs` and single product reviews. Different template, different intent, worth
  its own plan once the roundups rank.
- Anything needing a price in prose. Amazon compliance in `CLAUDE.md` section 4
  stands: a `-under-N` slug may name `$N` and nothing else may name a figure.
- Product types where the Amazon pool is accessories more often than products.
  Cables, mounts, adapters and screen protectors are not in the catalog.

## 7. Adding to the catalog

A modifier earns its place by naming a constraint a real buyer types. A
modifier that restates the product does not. Add it to `catalog.mjs`, re-run the
generator dry, and read the collision report before `--write`.
