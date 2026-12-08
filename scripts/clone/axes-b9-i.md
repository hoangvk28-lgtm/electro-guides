# Writer I, wave 9: handheld vacuums, axes and constraints

16 slugs in `scripts/clone/list-b9-i.txt`, one cluster. Research:
`docs/research/handheld-vacuum.md`, read once, and nothing else from docs except the lean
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

16 guides on one pool. Where a product legitimately appears in several lineups,
each guide gives its OWN reason for ranking it. `lineup-overlap.mjs` prints only
pairs at or above the trigger, so silence for your slug is a pass.

Read the research file's content gap first, because it changes how every guide
in this cluster ranks: **no independent source publishes air watts or kPa for
this class, so a kPa number is the brand's claim and not a comparison.** What
the testers rank on is runtime, weight, dust cup size and filtration. Lead with
those and treat suction figures as claims.

- `for-cars`: **the nozzle set and the cord or runtime question.** A corded unit
  has unlimited runtime and that is a legitimate answer for a garage. This guide
  owns reach: crevice length, whether a hose is supplied, and whether the tools
  stow on the body rather than in a drawer you will lose.
- `for-pet-hair-on-furniture`: **a motorised brush is a mechanism**, a plain
  upholstery tool is not. This guide owns that distinction and names which picks
  state a motorised head, plus what happens to hair wrapped around the roller.
- `for-stairs`: **weight, because you are carrying it one-handed on a slope.**
  The light end of this class is around 1.4 lb and a reviewer makes the point
  that weight is what a buyer with limited strength should compare first. Do not
  let this guide become an upholstery guide: the head matters less here than the
  arm does.
- `for-crumbs-under-a-high-chair`: **bin size and the width of the mouth**, plus
  one thing no competing page writes: this is the job you do three times a day,
  so what decides satisfaction is how fast it comes off the dock and how easily
  the bin empties, not suction. A sealed bin that flings crumbs on opening is
  the real failure.
- `with-wet-and-dry-pickup`: **a wet/dry handheld is a different machine with a
  different filter path**, and most of this pool cannot do it. If five picks
  that genuinely state wet pickup cannot be found, say so and report it as a
  skip rather than ranking a dry vacuum with a rubber nozzle. Where a pick does
  take liquid, say what the maker says about drying it before the next use.
- `best-cordless-handheld-vacuum`: the broad guide, and the one that owns the
  runtime argument: the published band is about 16 to 30 minutes on an unstated
  power mode. Say which figures carry a mode and which do not.
- Bare caps `under-30 / -50 / -75 / -100`: 30 is **whether a runtime or a bin
  volume is published at all, and what a kPa claim is worth without one**. 50 is
  **where a washable filter stack and a real nozzle set appear**. 75 is **where a
  motorised head or a longer runtime arrives**. 100 is **the units that publish
  a runtime, a bin volume and a weight together**.
- Family caps for `for-cars`, `for-pet-hair-on-furniture` and `for-stairs` at 30
  and 50: the base owns the mechanism, each cap owns what the cap forces you to
  give up, named per pick, and the two caps in one family must not give up the
  same thing.

## What you must reject by hand

The profile exempts "filter for", "replacement brush" and "charger for", because
the house style here is "with HEPA filter for pet hair" and every kit ships a
charger and a brush head. **A lineup slot goes to a product that does the thing
in the slug, or the lineup is shorter. Five picks is the floor.**

- **A replacement filter, brush head, charging dock or crevice tool sold alone
  is not a vacuum**, and these keywords return them in volume.
- **A stick vacuum is not a handheld**, even when a handheld detaches from it. A
  2-in-1 is a fair pick where a guide's axis admits it, and then say which half
  you are ranking.
- **A wet/dry shop vac, a car blower and a compressed-air duster** are different
  machines.
- **A robot vacuum** belongs to the published robot families, not here.
- A corded unit is real and is the product in `best-corded-handheld-vacuum`;
  elsewhere name which each pick is rather than letting the reader assume.

## relatedGuides

Only slugs that already exist under `data/guides/` may be linked, and no
handheld-vacuum slug exists until I register this wave. The published
`best-robot-mop-*` family is the right target, since a reader comparing the two
classes is the commonest case. Verify each with `ls` first.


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
  a washable filter that loses suction if refitted damp, a battery that holds
  less after a year of partial charges, a bin seal that stops closing, bristles
  matted with hair, a charging contact that corrodes in a garage.
- **A closing line that names no product and no number fits any guide and
  belongs to none.** Every closer names a pick and a figure. Do not reach for a
  price-cap closer at all; where you need to say a cap is a ceiling, make the
  sentence about a named pick at that cap instead.
- Sixteen guides on one pool is exactly the condition that produces a frame.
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

> No runtime is published for this one, so the battery is an unknown and the
> only solid figures are the 0.7 litre bin and the 2.4 pound body.

> Shark states 1.4 pounds here, which is the figure that makes it the one you
> will actually carry up a flight of stairs.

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
- `node scripts/clone/cross-dupe.mjs scripts/clone/list-b9-i.txt 45 2` must
  reach zero.
- `node scripts/clone/template-frame.mjs scripts/clone/list-b9-i.txt 4`:
  **count it with `grep -c` and sweep thresholds 4, 5, 6 and 8. Never pipe a
  gate through `tail`**, because these tools sort the worst findings to the top.
  Nothing should exceed 3.
- `selfcheck` rejects a sentence repeated three times, so no filler sentence
  reused across sections.

Report back with: slugs done, tool calls per article, first-draft words, the
near-duplicates you kept and why, anything you rejected as off class, and any
slug you believe is a skip with its reason.



## Pool notes from Stage A, read before you start

111 distinct products across the 16 pools, and every pool holds 16 or more real
items. Under-cap counts, and `underCap` is the only price field you may act on:

```
under-30   24 items, 18 under cap    under-50   19 items, 18 under
under-75   18 items, 17 under cap    under-100  18 items, 18 under
cars-under-30      23, 17 under   -under-50  19 items, 18 under
pet-hair-under-30  24, 17 under   -under-50  22 items, 21 under
stairs-under-30    19, 10 under   -under-50  17 items, 16 under
```

`for-stairs-under-30` at 10 under-cap items is the thinnest and still well above
the floor, so nothing here is a skip candidate on pool size.

The biggest collision of the wave was in this cluster:

- **"keyboard" dropped TEN real handheld vacuums**, because the house style is
  "for Desk, Keyboard, Car & Crumbs" and the home-appliances list rejects the
  word. The Fanttik Slim V8 and V10, the FAOGO and seven others were gone before
  the profile was written. The rule is the familiar one from a new direction: a
  phrase naming a thing the product acts ON matches real products, exactly like
  a phrase naming a thing it HAS.
- **"filter for", "charger for" and "replacement brush" are exempt**, because
  "with HEPA filter for pet hair" is the house style. So a filter, a brush head
  or a dock sold alone is YOUR rejection, not the filter's, and the pools hold
  them.
- **Eight stick vacuums are filtered**, and you should know that one of the
  eight is a 3-in-1 that converts to a handheld but names itself a stick first.
  If a guide ends up short, that is the one candidate the filter cost you.
- A pet hair removal TOOL, which is a lint brush, is filtered.

What the corpus is made of:

- **Suction claims are everywhere and they are enormous**: 9,000Pa, 15,000Pa,
  18,000Pa, 20,000, 25,000, 36,000 and one at 50,000Pa, plus an 80,000 RPM
  figure on an air duster. Nobody measures these the same way and no independent
  source publishes a comparable figure for this class. **Treat every Pa number
  as the brand's claim, attribute it to the brand, and rank on runtime, weight,
  bin size and filtration.** A guide that sorts by Pa is sorting by marketing.
- **Weight figures ARE published and they are the useful end of the range**:
  the Shark WANDVAC at 1.4 lb, an Antaha at 1.2 lb, a XenonLab at 1.1 lb. That
  makes `for-stairs` a guide with real numbers behind it.
- **Named brands with real spec text** are BLACK+DECKER dustbuster (several
  models including furbuster with a motorised pet brush), Shark (WANDVAC,
  Cyclone PET, UltraCyclone Pet Pro Plus), Bissell Pet Hair Eraser and Dirt
  Devil Scorpion. The motorised-brush claim concentrates in those.
- **Many 2-in-1 vacuum-and-blower units** are in the car pools, and an air
  duster function is not suction. Say which picks are also blowers and what that
  costs in runtime where a record says.
- `with-wet-and-dry-pickup` is the one guide to watch: most of this corpus is
  dry only. Read the records before assuming five picks exist.
