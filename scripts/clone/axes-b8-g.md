# Writer G, wave 8: smart smoke detectors, axes and constraints

14 slugs in `scripts/clone/list-b8-g.txt`, one cluster. Research:
`docs/research/smart-smoke-detector.md`, read once, and nothing else from docs except the lean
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

14 guides on one pool, and this is the most consequential cluster this site has
written: a reader acts on these pages in a way they do not act on a laptop
stand. Read the safety rules in the research file before anything else.

- `with-carbon-monoxide-detection`: **two hazards, two sensors.** This guide
  owns the combination argument: a CO-only alarm is not a smoke alarm, and a
  combo unit is a third thing. Say which each pick is, every time, and never
  let a combo's CO claim stand in for a smoke sensor type.
- `that-stops-false-alarms`: **particle size is what the two sensor types see
  differently**, which is why kitchen and bathroom proximity is the real
  variable. This guide owns the sensor mechanism. One source holds that
  photoelectric designs suffer fewer nuisance triggers in everyday use: write
  that as the mechanism it is, not as a standards finding, and name which picks
  state a sensor type at all.
- `for-interconnected-wiring`: **one alarm setting off the others is a wiring
  feature, not an app feature.** This guide owns the distinction, and it must
  say that a phone notification is not interconnection.
- `for-rentals`: **battery, no drilling, and what the landlord owns.** This
  guide owns the install argument, including the ten-year sealed unit as a
  disposable-on-schedule purchase rather than a battery you can change.
- `without-subscription`: **what stops working when nobody pays.** Alerts,
  history, professional monitoring: say which of the three each pick keeps
  free, and whether a cloud account is needed before the thing works at all.
- Bare caps `under-50 / -100 / -150`: 50 is **what a single-sensor battery unit
  really is, and which records state a sensor type**. 100 is **where CO
  detection and a published loudness figure arrive**. 150 is **interconnect,
  self-test and a ten-year sealed cell together**.
- Family caps for `for-rentals`, `with-carbon-monoxide-detection` and
  `that-stops-false-alarms` at 50 and 100: the base owns the mechanism, each cap
  owns what the cap forces you to give up, named per pick, and the two caps in
  one family must not give up the same thing.

## The hard rule for this cluster

- **Never state a standard this product's own record does not name.** Not UL
  217, not UL 268, not NFPA 72, not a listing mark. `claim-provenance.mjs` was
  written for exactly this and it will catch you.
- **Never state a placement rule as a code requirement.** One alarm per level
  and one inside every bedroom is widely published advice; it is not ours to
  attribute to a standard we have not seen quoted. Attribute it to a maker's own
  instructions, per product, or leave it out.
- **Never imply an alarm will save a life, and never quantify a risk.** Say what
  the hardware does and what it publishes.
- Where a record publishes no sensor type and no standard, the honest sentence
  is that it publishes neither and that a buyer should not accept that in a
  safety device. That sentence is strong, true and needs no invented figure.

## What you must reject by hand

The profile exempts "mounting bracket" and "wall mount bracket", because these
units ship a mounting plate and name it. **A lineup slot goes to a product that
does the thing in the slug, or the lineup is shorter. Five picks is the floor.**

- **A CO-only alarm is not a smoke alarm**, and in a smoke guide it is padding
  however honestly labelled. It is the product in the CO guides only alongside a
  smoke sensor.
- **A heat alarm, a gas alarm or a propane alarm** is a separate device.
- **A mounting plate, a battery, a replacement sensor, a test spray or a
  magnetic mount is an accessory.**
- **A detector with an app is not interconnected**, and the pools will blur the
  two. Keep them apart in every guide.
- A commercial or marine panel-connected detector is a different market.

## relatedGuides

Only slugs that already exist under `data/guides/` may be linked, and no
smoke-detector slug exists until I register this wave. The published
`best-video-doorbell-*`, `best-motion-sensor-*` and `best-smart-home-hub-*`
families are fair targets. Verify each with `ls` first.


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
  a sensor chamber that collects dust, a ten-year cell that ends the unit's
  life, a chirp nobody can locate, an app that signs you out, a mounting plate
  that will not line up with the old one.
- **A closing line that names no product and no number fits any guide and
  belongs to none.** Every closer names a pick and a figure. Do not reach for a
  price-cap closer at all; where you need to say a cap is a ceiling, make the
  sentence about a named pick at that cap instead.
- Fourteen guides on one pool is exactly the condition that produces a frame.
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

> No sensor type is published for this one, which in a safety device is a
> reason to buy something else rather than a detail to overlook.

> First Alert states both photoelectric smoke and electrochemical CO sensing
> here, which is the pair that makes one unit on a landing enough.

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
- `node scripts/clone/cross-dupe.mjs scripts/clone/list-b8-g.txt 45 2` must
  reach zero.
- `node scripts/clone/template-frame.mjs scripts/clone/list-b8-g.txt 4`:
  **count it with `grep -c` and sweep thresholds 4, 5, 6 and 8. Never pipe a
  gate through `tail`**, because these tools sort the worst findings to the top.
  Nothing should exceed 3.
- `selfcheck` rejects a sentence repeated three times, so no filler sentence
  reused across sections.

Report back with: slugs done, tool calls per article, first-draft words, the
near-duplicates you kept and why, anything you rejected as off class, and any
slug you believe is a skip with its reason.


## Pool notes from Stage A, read before you start

62 distinct products across the 14 pools, the cleanest of wave 8. Under-cap
counts, and `underCap` is the only price field you may act on:

```
under-50   17 items, 10 under cap     under-100  19 items, 16 under
under-150  19 items, 18 under cap
rentals-under-50            18, 11 under   -under-100  16 items, 13 under
carbon-monoxide-under-50    17,  9 under   -under-100  15 items, 13 under
false-alarms-under-50       18, 10 under   -under-100  18 items, 16 under
```

Two things from the corpus that bear directly on your hardest guides:

- **UL 217 is named in a lot of these records**, including the tenth edition on
  several Heiman, X-Sense and SITERLINK units, and UL 2034 on the CO side. So
  the standard claim is often checkable here, which makes it all the more
  important that you only state it where that product's own record names it.
  `claim-provenance.mjs` checks every one.
- **Photoelectric sensing is named by most of the pool**, and dual-beam
  photoelectric by a couple of SITERLINK units. That gives
  `that-stops-false-alarms` a real axis rather than a guessed one. Nothing in
  the corpus names ionisation, so do not frame the guide as a choice between
  the two unless a pick states it.

What the filter caught, and one of them matters more than its count:

- **Three hidden cameras disguised as smoke detectors**, sold as nanny cams.
  Filtered, and worth knowing they exist in this market: if anything
  camera-shaped reaches you, it is not an alarm.
- A Tuya combustible gas and air quality monitor, which is a different device.

What is yours by hand:

- **CO-only units are in every pool**: several Kidde COPDW, COBD and Heiman CO
  detectors. They belong in the CO guides only alongside a smoke sensor, and
  nowhere else. In a smoke guide a CO-only alarm is padding however honestly
  labelled, and in this category that is worse than untidy.
- Multi-packs are common, from 1-pack to 12-pack of the same model. Rank the
  model once and say what the pack options are rather than ranking two packs of
  one alarm as two picks.
