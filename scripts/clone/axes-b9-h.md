# Writer H, wave 9: LED strip lights, axes and constraints

18 slugs in `scripts/clone/list-b9-h.txt`, one cluster. Research:
`docs/research/led-strip-lights.md`, read once, and nothing else from docs except the lean
brief.

**NO web search.** Everything is in that file and in each slug's
`scripts/clone/work/<slug>.compact.json`. Budget about five tool calls per
article.

## Before anything else

Read `docs/BEST-GUIDE-BRIEF-LEAN.md`. It is the only other document you read.
Do not read CLAUDE.md. **Never read a whole cluster's compact files at once**:
open one slug's file, write that slug, move on.

Write the base topics first, then the caps, and run `template-frame.mjs` every
four articles rather than at the end.

**Five things earlier waves got wrong. They cost five repair rounds between
them, and every one is cheap to avoid from the first draft.**

1. **`opening-repeat` prints TWO sections**, product descriptions and all prose
   fields, each with its own verdict. Three writers in two waves read the first,
   saw it pass and reported the gate clean while the second was failing.
2. **`underCap` is the only price field that decides a cap**, never `priceTier`,
   which is a relative label inside a pool that was never price filtered.
   Over-cap picks have shipped twice this way, 50 in one wave and 5 in another.
3. **Vary the grammatical subject, not the adjective.** Nine of one writer's
   openings began with a bare "A" plus the product noun, and seven of another's
   opened the same mechanism the same way. `template-frame` cannot see that
   skeleton; `opening-repeat` can.
4. **A pick swap needs a grep over your WHOLE list, not just the guide you
   swapped.** One guide shipped a sentence telling the reader to buy a product
   that was not in its lineup, because the cross-reference lived in a SIBLING
   product's description. Every provenance gate passed it.
5. **Never narrate where a figure came from.** Four synonyms have now been
   banned in sequence: the listing, the record, feature text, and most recently
   **the pool**, which had already shipped about 60 times before anyone noticed.
   If you reach for a noun that means "our source", rewrite until the sentence
   has no source in it. Say it about the lineup, the category or the picks.

## The axis each guide owns

18 guides on one pool. Where a product legitimately appears in several lineups,
each guide gives its OWN reason for ranking it. `lineup-overlap.mjs` prints only
pairs at or above the trigger, so silence for your slug is a pass.

Read the research file's content gap before you start: **density and lumens per
foot decide brightness, not the chip number**, and a 2835 strip at high density
beats a 5050 at low density. That reverses what most competing pages imply, and
it is the argument this cluster owns.

- `for-under-cabinets`: **lumens per foot for a work surface**, which the trade
  bands put at roughly 175 to 525 lm/ft. This guide owns task brightness, plus
  the corner problem: a worktop needs cuts and rejoins, so cuttability is a
  ranking axis here more than anywhere else.
- `for-behind-a-tv`: **a backlight kit cut to a screen size is a different
  product** from general-purpose tape. This guide owns bias lighting: low
  brightness on purpose, colour temperature, and USB power taken from the set.
- `for-gaming-rooms`: **per-LED control and sync, which is a software claim.**
  Addressable, ARGB and "music sync" are three different things: addressable
  means per-LED control, and a music mode on a non-addressable strip is a
  whole-strip brightness effect. Say which each pick is, and whether screen or
  music sync needs an app, a camera box or an account.
- `for-outdoor-eaves`: **the IP rating and what it actually covers.** IP65 is not
  IP67 and neither is "waterproof". This guide owns the weather argument and the
  mounting one, because eaves need clips rather than adhesive: a strip held on
  by tape alone over a soffit is a failure waiting for the first frost.
- `for-stairs-with-motion`: **the sensor is a separate device in most of these
  kits.** This guide owns that: whether motion is built in, whether it needs a
  hub, what the trigger interval and the lux threshold are where stated, and
  whether the light fades or snaps. Cite the published `best-motion-sensor-*`
  family rather than rebuilding it.
- `that-stick-and-stay-stuck`: **adhesive as the product's weakest point.** The
  honest finding is that no source quantifies adhesive failure, so rank on what
  records state: tape brand or type where named, clips supplied, surface
  guidance, and strip weight. Say plainly that a figure for adhesion is not
  published by anyone, and that heat and humidity are what defeat it.
- `best-rgbic-led-strip-lights`: **RGBIC means independently controlled
  segments**, which is the whole point and is not the same as RGB. This guide
  owns the segment argument: how many zones, and whether a single strip can show
  two colours at once.
- `best-waterproof-led-strip-lights`: this one and `for-outdoor-eaves` must NOT
  converge. Waterproof is about the rating and the sleeve construction, indoors
  included (a bathroom or a kitchen splashback); eaves is about weather,
  mounting and run length. Give each its own picks where the pool allows.
- Bare caps `under-20 / -30 / -50 / -80`: 20 is **what length and density you
  really get, and whether a rated adapter is in the box**. 30 is **where a named
  lumen figure or an IP rating appears**. 50 is **RGBIC segments and app
  control**. 80 is **CRI, 24V runs and the strips that publish lumens per foot
  at all**.
- Family caps for `for-behind-a-tv`, `for-under-cabinets` and `for-gaming-rooms`
  at 20 and 30: the base owns the mechanism, each cap owns what the cap forces
  you to give up, named per pick, and the two caps in one family must not give
  up the same thing.

## What you must reject by hand

The profile exempts "mounting bracket", "ac adapter for" and "extension cord",
because a strip kit ships clips and an adapter and calls the extra strip an
extension. **A lineup slot goes to a product that does the thing in the slug, or
the lineup is shorter. Five picks is the floor.**

- **A controller, connector pack, adapter, dimmer or remote sold alone is not a
  strip.** Several are in these pools.
- **A bulb, puck light, bar light, tube light or rope light is a different
  product.** Rope light is the closest and the easiest to mis-rank: it is a
  sealed cord, not a flexible board on tape.
- **A neon-effect strip** is a real sub-class; label it where you rank one.
- A strip sold without a power supply in a guide with a price cap is an
  incomplete purchase. Say so.

## relatedGuides

Only slugs that already exist under `data/guides/` may be linked, and no
led-strip slug exists until I register this wave. The published
`best-smart-home-hub-*`, `best-motion-sensor-*` and `best-smart-light-switch`
families, if present, are fair targets. Verify each with `ls` first.


## The sentences that template, and how not to write them

- **The Performance Score disclosure is written per guide, around that guide's
  own axes.** It is not boilerplate and it is the most templated sentence in
  this project's history: one wave put a single skeleton for it on 196 of 486
  pages. Vary the sentence count, the clause order and the grammatical subject,
  and name this guide's axis in it.
- **The excluded-user sentence goes on every pick, in its own words.** Rotate
  the KIND of sentence, not the adjective: a who, a where, a what-breaks, a
  what-you-would-buy-instead. A `cons` bullet does not discharge it.
- **The upkeep line and the wear point** need a different mechanism per guide:
  adhesive that lets go above a hob, a controller that forgets its scene after a
  power cut, a solder joint at a rejoin, colour drift at one end of a long run,
  a silicone sleeve that yellows outdoors.
- **A closing line that names no product and no number fits any guide and
  belongs to none.** Every closer names a pick and a figure. Do not reach for a
  price-cap closer at all; where you need to say a cap is a ceiling, make the
  sentence about a named pick at that cap instead.
- Eighteen guides on one pool is exactly the condition that produces a frame.
  Run `template-frame.mjs` every four articles, not at the end.

## Voice

Never narrate where we got a number. Not the listing, not the spec sheet, not
published specs, not the manufacturer's claim as a hedge, not "the record" in
any of its forms, and not "feature text": those last two are the second and
third synonyms this project has had to ban, and the second shipped 456 times
across 60 guides before anyone noticed. If you reach for a noun that means "our
source", rewrite the sentence until it has no source in it. Assert the absence
in our own voice, or name the brand when you are disputing it. Both of these
are right:

> No lumen figure is published for this one, so brightness is a guess and the
> only honest basis is the LED count per foot and the stated wattage.

> Govee states 2,000 lumens over 16.4 feet here, which is about 120 per foot and
> firmly accent light rather than anything you would work under.

**Never invent a measurement and attribute it to us.** You have no test data.
You may write in the team's voice and you may not invent the team's findings. A
practitioner reading a real figure is the voice: a 2.4 GHz-only stick is the
kind that buffers every evening in a block of flats. A timed
or measured result of our own is a fabrication.

## Budgets, counted the way the gate counts

- **9 sentences per product description**, not 10. Budget about 270 words per
  description, 5-sentence `buyingCriteria` entries and 4-sentence FAQ answers:
  previous writers' first drafts landed UNDER the 4,200 floor, not over.
- Aim near **5,300 naive words**; the gate counts roughly 600 lower. Window is
  4,200 to 6,000, and a guide within 30 words of either limit is brittle: flag
  it rather than leave it at the edge.
- Write every `pros` and `cons` bullet at 60 characters or more up front.
- `howToChoose` rows pass only if the text carries the brand word or the first
  two words of the product name. A label alone fails.
- **Never trim by dropping the shortest sentences, and never trim with a
  script.** That pass deletes the excluded-user sentence, and a noun-swapping
  script is what produces near-duplicates. Trim by replacing the least specific
  sentence.
- No prices anywhere, and no star ratings or review counts. A slug ending
  `-under-N` may name the cap `$N` and no other figure.
- No em dashes or en dashes anywhere in the copy.

## Gates and process

- Finish each slug with `node scripts/clone/finish.mjs <slug>`.
- `finish.mjs` rewrites the spec JSON with its own formatting, so a second edit
  by exact string match fails. Load the JSON in Python, change the field, write
  it back, then re-run `finish.mjs`. **Never hand-edit `data/guides/<slug>.ts`.**
- `node scripts/clone/cross-dupe.mjs scripts/clone/list-b9-h.txt 45 2` must
  reach zero.
- `node scripts/clone/template-frame.mjs scripts/clone/list-b9-h.txt 4`:
  **count it with `grep -c` and sweep thresholds 4, 5, 6 and 8. Never pipe a
  gate through `tail`**, because these tools sort the worst findings to the top.
  Nothing should exceed 3.
- `selfcheck` rejects a sentence repeated three times, so no filler sentence
  reused across sections.

Report back with: slugs done, tool calls per article, first-draft words, the
near-duplicates you kept and why, anything you rejected as off class, and any
slug you believe is a skip with its reason.



## Pool notes from Stage A, read before you start

118 distinct products across the 18 pools, and every pool holds 16 or more real
items. No cap in your list is tight: the cheapest, `under-20`, has 21 under-cap
items of 23. That means the work is in the arguments, not the lineups.

```
under-20   23 items, 21 under cap    under-30   24 items, 24 under
under-50   24 items, 24 under cap    under-80   23 items, 23 under
behind-a-tv-under-20     19, 17 under   -under-30  19 items, 19 under
under-cabinets-under-20  18, 16 under   -under-30  20 items, 20 under
gaming-rooms-under-20    21, 19 under   -under-30  23 items, 23 under
```

Three collisions were caught in Stage A and two of them shape your work:

- **"smart tv" could not be a filter term here**, because a TV backlight strip
  is sold FOR a smart TV and says so in its title. The Govee RGBIC backlight was
  dropped by it before the profile was written. The mirror image of the
  streaming-device problem, where the sticks make a TV smart.
- **"mounting bracket", "ac adapter for" and "extension cord" are exempt**,
  because a strip kit ships clips and an adapter and calls the extra strip you
  join on an extension. So controllers, adapters and connector packs sold alone
  are YOUR rejection, not the filter's.
- **Six light BARS are filtered** (two Govee gaming bars among them), because a
  rigid fixture is not tape on a reel. "shelf light" was tested and rejected
  because it hit a real PAUTIX COB strip.

What the corpus is actually made of, which decides how you write:

- **The TV pools are nearly all backlight kits cut to a screen size range**
  (40-50 inch, 55-65 inch, 70-100 inch). That range IS the spec in those guides:
  a kit for the wrong size is the commonest mis-purchase, and several picks
  publish a length in feet without a matching screen range.
- **COB strips are a substantial part of this corpus** (Olaholii, Lamomo, PAUTIX,
  XINGZHI, BENLUN, JUSJUBR). A COB strip is dotless and that is a real visual
  difference under a cabinet or behind a TV, so it belongs in your criteria.
  Several publish a CRI (Ra93+) and a kelvin figure, which most RGB strips do not.
- **The outdoor pools are dominated by "permanent outdoor lights" for eaves** at
  100 to 600 feet, which are a different install from a 16.4 ft reel: they are
  semi-permanent, app controlled and often IP67. Rank them as what they are, and
  do not let `for-outdoor-eaves` and `best-waterproof-led-strip-lights` converge.
- **The stairs pool is motion-sensor strips**, several of them rechargeable and
  battery operated with the sensor built in, which is the opposite of the
  hub-plus-sensor assumption. Read each record for where the sensor lives.
- Under-cabinet pools mix strips with puck and bar kits; the bars are filtered,
  but multi-piece kits of flexible strips (Litever, WOBANE, maylit) are real and
  are a different product from one continuous reel. Say which each pick is.
