# Writer F, wave 8: microwaves, axes and constraints

17 slugs in `scripts/clone/list-b8-f.txt`, one cluster. Research:
`docs/research/microwave.md`, read once, and nothing else from docs except the lean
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

17 guides on one pool. Where a product legitimately appears in several lineups,
each guide gives its OWN reason for ranking it. `lineup-overlap.mjs` prints only
pairs at or above the trigger, so silence for your slug is a pass.

- `best-microwave-for-small-counters`: **external footprint and door swing, not
  capacity.** This guide owns the fit argument: width, depth with the door shut,
  and the clearance a vent needs. The reader has a counter, not a cubic foot.
- `for-dorm-rooms`: **watts against a shared circuit.** A different argument
  from small counters even though both are about size, and the two must not
  converge. This guide owns the power draw, plus whether a dormitory would
  permit the thing at all.
- `for-seniors-with-large-buttons`: **the control panel as a specification.**
  Membrane against tactile, a dial against a keypad, how the display reads, and
  whether a door opens by handle or by button. Say which picks publish any of
  it, because most publish none.
- `with-convection`: **a fan plus a heating element is a second appliance in one
  box.** This guide owns the mechanism and the honest caveat: a convection
  microwave preheats, takes longer and is not an air fryer.
- `with-inverter-technology`: **steady low power against pulsed full power.**
  This guide owns the inverter mechanism, which is why reviewers credit it with
  fewer frozen centres. Only claim it where the record states it.
- `best-quiet-microwave`: **almost no record publishes a decibel figure**, so
  the axis is which ones state anything at all, plus the mechanisms that make
  noise: the fan, the vent, the turntable motor and the end-of-cycle beeper,
  including whether the beep can be switched off. Never imply quietness from a
  figure nobody printed.
- `best-over-the-range-microwave`: **a different install entirely.** Cabinet
  width, venting (recirculating against ducted) and CFM where stated, plus the
  fact that it replaces a hood. This guide owns the install argument and should
  say plainly that a countertop unit cannot do this job.
- Bare caps `under-75 / -100 / -150 / -250`: 75 is **what 700 watts really means
  when you follow a packet's times**. 100 is **where 1,000 watts and a sensor
  start appearing**. 150 is **capacity against counter space, with the turntable
  figure leading**. 250 is **inverter power, convection or a genuinely large
  cavity, and which of the three is worth the money**.
- Family caps for `for-dorm-rooms`, `for-small-counters` and
  `for-seniors-with-large-buttons` at 75 and 100: the base owns the mechanism,
  each cap owns what the cap forces you to give up, named per pick, and the two
  caps in one family must not give up the same thing.

## What you must reject by hand

"microwave" is a reject term in the published toaster-oven profile, so this
profile is the one place on the site where the word is the product. **A lineup
slot goes to a product that does the thing in the slug, or the lineup is
shorter. Five picks is the floor.**

- **Microwave cookware is the biggest false pool here**: crisper pans, bacon
  trays, popcorn poppers, steamers, covers. Every one names a microwave.
- **A toaster oven or an air fryer is not a microwave.** This site already ranks
  16 toaster ovens, and a combo unit that is primarily an air fryer belongs
  there rather than in your lineups.
- **A trim kit, turntable plate, roller ring, waveguide cover, door handle or
  magnetron is a part.**
- **An over-the-range or built-in unit is a different purchase** from a
  countertop one. It is the product in `best-over-the-range-microwave` and it is
  off class everywhere else in your list, so say which a pick is.
- A commercial unit with no published domestic rating is a different market.

## relatedGuides

Only slugs that already exist under `data/guides/` may be linked, and no
microwave slug exists until I register this wave. The published
`best-toaster-oven-*` and `best-air-fryer-*` families are the right targets, and
the toaster oven ones especially, since a reader comparing the two classes is
the commonest case. Verify each with `ls` first.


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
  a turntable coupler that slips, a door latch that stops registering, a vent
  filter above a hob, a membrane keypad whose printing wears off, an interior
  coating that stains at the corners.
- **A closing line that names no product and no number fits any guide and
  belongs to none.** Every closer names a pick and a figure. Do not reach for a
  price-cap closer at all; where you need to say a cap is a ceiling, make the
  sentence about a named pick at that cap instead.
- Seventeen guides on one pool is exactly the condition that produces a frame.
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

> No interior dimensions are published for this one, so the cubic foot figure
> is all you get and a dinner plate is a guess until it arrives.

> Panasonic states 1,200 watts and an inverter on this one, which is the pair
> that keeps a frozen centre from surviving a defrost cycle.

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
- `node scripts/clone/cross-dupe.mjs scripts/clone/list-b8-f.txt 45 2` must
  reach zero.
- `node scripts/clone/template-frame.mjs scripts/clone/list-b8-f.txt 4`:
  **count it with `grep -c` and sweep thresholds 4, 5, 6 and 8. Never pipe a
  gate through `tail`**, because these tools sort the worst findings to the top.
  Nothing should exceed 3.
- `selfcheck` rejects a sentence repeated three times, so no filler sentence
  reused across sections.

Report back with: slugs done, tool calls per article, first-draft words, the
near-duplicates you kept and why, anything you rejected as off class, and any
slug you believe is a skip with its reason.


## Pool notes from Stage A, read before you start

107 distinct products across the 17 pools. Under-cap counts, and `underCap` is
the only price field you may act on:

```
under-75   17 items,  7 under cap     under-100  17 items, 11 under
under-150  18 items, 16 under cap     under-250  16 items, 15 under
dorm-rooms-under-75        21, 12 under   -under-100  19 items, 14 under
small-counters-under-75    17,  6 under   -under-100  16 items, 10 under
seniors-large-buttons-under-75  17, 6 under  -under-100  16 items, 9 under
```

Three caps sit at 6 or 7 under-cap items: `under-75`, `small-counters-under-75`
and `seniors-with-large-buttons-under-75`. None is below the floor, but none has
margin either, so check each candidate against the slug before you count it: a
0.7 cubic foot oven is not automatically a small-counter pick, and a touch
keypad is not a large-button control.

What the filter caught, because it tells you what the pools are made of:

- **Cookware is the largest false pool in this category.** Splatter covers,
  guards and colanders, all naming a microwave in their titles.
- **The "quiet microwave" keyword returned three novelty coffee mugs** with the
  word quiet printed on them, plus a music album called Microwave Dreams, a
  cookbook and a market research report. An adjective in a keyword searches the
  whole catalogue. All filtered.
- Mini fridge stands and microwave carts, from the dorm keywords.
- Spare parts: oven light bulbs, a grease filter, a turntable motor.

What the filter deliberately did NOT catch, and is therefore yours:

- **"air fryer" is not a reject term here**, because a microwave with an air fry
  mode is a real product in these pools and several Toshiba and BLACK+DECKER
  combos are in your lineups' reach. You decide whether a unit is primarily a
  microwave. A Nuwave Bravo toaster-oven-with-air-fryer is not.
- **Over-the-range and built-in units are in every pool.** They are the product
  in `best-over-the-range-microwave` and off class everywhere else, including a
  24 inch built-in wall oven combination that is neither.
