# Writer I, wave 4: axes and constraints

54 slugs in `scripts/clone/list-b4-i.txt`, three clusters that share no
products and no arguments: wired headphones, NVMe SSDs, toaster ovens.

Research, read the one for the cluster you are writing and nothing else:
- `docs/research/wired-headphones.md`
- `docs/research/nvme-ssd.md`
- `docs/research/toaster-oven.md`

**NO web search.** Everything you need is in those three files and in each
slug's `scripts/clone/work/<slug>.compact.json`. Your budget is about five tool
calls per article.

## Before anything else

Read `docs/BEST-GUIDE-BRIEF-LEAN.md`. It is the only other document you read.
Do not read CLAUDE.md.

Your three clusters are independent, so write them as three separate runs and
finish one cluster before starting the next. The capped siblings of a base topic
are in your list together on purpose: write the base first, then its caps, so
each cap can argue what survives the cap rather than restating the base.

## The axis each guide owns

### Wired headphones, 21 slugs

The cluster's own mechanisms, each owned by one guide. Go deepest in the owner
and let the others cite it in a clause:

- `for-high-impedance-sources`: **impedance as a load, and sensitivity as the
  other half of the answer.** This guide owns the ohms mechanism. The verdict
  most readers need is that they do not need the high-ohm version, and the
  beyerdynamic DT 770 PRO at 80 ohm is the anchor for saying it.
- `best-closed-back-wired-headphones`: **isolation in both directions.** What
  closed back costs in stage width, who needs it.
- `best-open-back-wired-headphones`: **leakage as a design choice**, and the
  rooms and people it rules out. Do not re-argue closed back here; cite it.
- `with-detachable-cable`: **the cable as the part that fails and the part you
  can replace.** Name the connector where the record gives it, because a
  proprietary connector defeats the point. This guide owns the cable mechanism.
- `with-inline-mic`: **the mic on the cable, not on a boom**, plus whether the
  controls work on both phone platforms. A headset with a boom is a different
  product; say which each pick is.
- `for-mixing-at-home`: **why an open back bleeds into a live mic**, so closed
  for tracking and open for mixing. Frequency response as a range with its
  tolerance window, or the honest statement that no window is published.
- `for-airplane-armrest-jacks`: **the dual-socket seat.** The honest answer is
  an ordinary 3.5mm headphone plus the knowledge that some older seats need an
  adapter, and the adapter is not what you are ranking. Cable length and
  folding matter here more than anywhere.
- `for-nintendo-switch`: **the single 3.5mm jack and where chat audio actually
  goes**, which is the phone app in many titles rather than the console. That
  is the sentence competing pages do not write.
- `for-kids`: **a volume limit as a published figure**, cable durability, and
  size. Do not claim a safety standard unless the record names the specific one.
- Bare caps `under-30 / -50 / -100 / -200`: each owns a different question.
  30 is **what exists at all and what the plug is made of**. 50 is **the step up
  that is real against the one that is marketing**. 100 is **where a named
  driver and a published response window start appearing**. 200 is **the studio
  tier and whether the reader's source can drive it**.
- Family caps for armrest-jacks, nintendo-switch, inline-mic and
  mixing-at-home at 30 and 50: the base owns the mechanism. Each cap owns
  **what the cap forces you to give up**, named per pick, and the two caps in
  one family must not give up the same thing.

### NVMe SSDs, 17 slugs

- `for-sustained-writes-without-a-dram-cache`: **the SLC cliff, and DRAM against
  HMB as a separate question from it.** This guide owns the cache mechanism.
  The honest finding is that almost none of these records publish a post-cache
  figure, so the usable evidence is TLC against QLC and whatever DRAM or HMB
  detail is stated. Say that in our own voice.
- `for-ps5-expansion`: **Sony's published requirements**, including that a
  heatsink is required rather than optional and that Sony guarantees no specific
  drive. This guide owns the PS5 requirements.
- `for-steam-deck`: **M.2 2230, not 2280.** One fact, and it is the whole guide.
  A 2280 drive does not fit. Thin market, so a five-pick lineup is fine.
- `for-laptop-upgrade`: **single-sided construction, thickness and thermals in a
  chassis with no airflow**, plus the fact that a laptop slot is often Gen3.
- `for-gen-5-boards`: **a Gen5 drive in a Gen4 slot runs at Gen4**, and Gen5 heat
  makes cooling part of the purchase.
- `that-runs-cool-without-a-heatsink`: **the drives whose records claim low power
  or a graphene spreader instead of a block.** Cite the Gen5 guide on heat
  rather than re-arguing it.
- Bare caps `under-50 / -75 / -100 / -150 / -250`: 50 is **capacity against
  generation, and which picks miss Sony's read recommendation**. 75 is **where
  Gen4 becomes normal**. 100 is **TBW as the first durability figure worth
  having**. 150 is **2TB and what capacity does to write speed**. 250 is **the
  drives that publish both DRAM and a TBW figure**.
- Family caps for ps5-expansion, steam-deck and laptop-upgrade at 50 and 75:
  each owns one constraint the base states and the cap sharpens. Never repeat
  the base's requirement list.

### Toaster ovens, 16 slugs

- `with-convection`: **convection is a fan, and natural convection is no fan.**
  This guide owns the mechanism, and several BLACK+DECKER records in your pools
  say "natural convection" in their own words. Do not call those convection.
- `for-12-inch-pizza`: **interior width against the claim.** Where a record
  publishes no interior dimension, the 12-inch claim has no measurement behind
  it; say so in our voice and judge on what is published.
- `for-small-kitchens`: **external footprint plus the clearance a hot oven
  needs**, which is the figure no competing page gives.
- `for-dorm-rooms`: **wattage against one shared circuit**, plus whether a
  dormitory would permit it at all. Different argument from small kitchens even
  though both are about size; do not let them converge.
- `for-toast-and-bake-together`: **whether one cavity can do an even dark toast
  AND hold a bake temperature**, and the timer length that makes a long bake
  possible. The Hamilton Beach 2-in-1 with a separate slot section is the
  interesting case, not the default answer.
- `best-countertop-toaster-oven`: **the broad guide.** It owns the slice-rating
  problem: there is no standard slice, so interior dimensions and rack size are
  the real figures and the slice count is the brand's own claim.
- Bare caps `under-50 / -75 / -100 / -200`: 50 is **what a mechanical timer and
  a small cavity really give you**. 75 is **where a fan and a digital control
  appear**. 100 is **air fry as high-speed convection, and what it does not
  match**. 200 is **cavity volume and element type**.
- Family caps for small-kitchens, toast-and-bake-together and 12-inch-pizza at
  50 and 75: one constraint each, and the 50 and the 75 in one family must not
  both be about the same shortage.

## What you must reject by hand

A phrase filter cannot draw a product-class line, so three jobs are yours. A
lineup slot goes to a product that does the thing in the slug, or the lineup is
shorter. **Five picks is the floor and a five-pick guide that says in its intro
why the field is thin is more useful than six where one cannot do the job.**
Labelling an off-class pick honestly does not fix it: a reader scanning six
picks reads six recommendations.

- **Headphones.** An earbud is not a headphone for the closed-back, open-back,
  mixing and high-impedance guides. It is a fair pick for the bare caps and the
  kids guide. A headphone that ships an airplane adapter is a real product; only
  the bare adapter was filtered. A boom-mic headset is not an inline-mic
  headphone.
- **SSDs.** A drive with a heatsink attached is the product; a heatsink alone is
  not, and the filter is deliberately narrow so "990 PRO w/Heatsink SSD"
  survives. An enclosure or a USB-C reader is not an internal drive, and two
  docks are still in your pools. A SATA M.2 drive is not NVMe.
- **Toaster ovens.** A pop-up slot toaster is not a toaster oven, and four are
  still in your pools because "4-Slice Toaster Oven" contains the phrase that
  would have caught them. A basket air fryer is not a toaster oven. A dedicated
  electric pizza oven is a different class, and that matters most in the
  12-inch-pizza guides.

## The sentences that template, and how not to write them

Every rule that mandates a sentence invites a skeleton for it. Four to watch,
because they are what previous waves templated hardest:

- **The Performance Score disclosure is written per guide, around that guide's
  own axes.** It is not boilerplate and it is the single most templated sentence
  in this project's history: one wave put one skeleton for it on 196 of 486
  pages. Vary the sentence count, the clause order and the grammatical subject,
  and anchor it to this guide's axis by name.
- **The excluded-user sentence** must be on every pick, in its own words. Rotate
  the KIND of sentence, not the adjective: a who, a where, a what-breaks, a
  what-you-would-buy-instead. A `cons` bullet does not discharge it.
- **The upkeep line and the wear point** need a different mechanism per guide.
- **A closing line that names no product and no number fits any guide and
  belongs to none.** If a sentence would read fine in a different guide of the
  same category, it is not finished. Every closer names a pick and a figure.

Do not reach for a price-cap closer at all. Where you need to say a cap is not a
quote, make the sentence about a named pick at that cap instead.

## Voice, and the trap that cost wave 1 sixty guides

Never narrate where we got a number. Not the listing, not the spec sheet, not
published specs, not the manufacturer's claim as a hedge, and **not "the
record"** or any of its forms: that one shipped 456 times across 60 guides
because the gate matched one noun and not its synonym.

Assert the absence in our own voice, or name the brand when you are disputing
it. Both of these are right:

> No aspect ratio or vertical angle is published, so head to toe is a claim
> rather than a measurement.

> Wyze does not say which chime type it expects, so read the install sheet
> before opening the chime cover.

A sentence about a missing figure is good copy. A sentence about our files is
not, whatever we call them. If you find yourself reaching for a noun that means
"our source", rewrite the sentence so it has no source in it.

**Never invent a measurement and attribute it to us.** You have no test data.
You may write in the team's voice and you may not invent the team's findings.
A practitioner reading a real figure is the voice: a 2.2 pound head weight is
the kind that stops being comfortable somewhere in hour three. A timed result is
a fabrication.

## Budgets, counted the way the gate counts

- **9 sentences per product description**, not 10. The gate counts every period
  followed by whitespace and it counts lower than you do.
- Aim near **5,300 naive words**. The gate's count runs roughly 600 below a
  naive count, and the window is 4,200 to 6,000. A guide landing within 30 words
  of either limit is brittle; flag it rather than leaving it at the edge.
- **Never trim by dropping the shortest sentences, and never trim with a
  script.** That pass deletes the excluded-user sentence, and a script that
  swaps nouns is exactly what produces near-duplicates. Trim by replacing the
  least specific sentence, the one that would read fine in any guide.
- No prices anywhere, and no star ratings or review counts. A slug ending
  `-under-N` may name the cap `$N` and no other figure.
- No em dashes or en dashes anywhere in the copy.

## Gates you can run, and what a pass looks like

Finish each slug with `node scripts/clone/finish.mjs <slug>`.

Run `node scripts/clone/cross-dupe.mjs scripts/clone/list-b4-i.txt 45 2` over
your own list as you go; it must reach zero. Then
`node scripts/clone/template-frame.mjs scripts/clone/list-b4-i.txt 4`, and
**count it with `grep -c` and sweep the thresholds rather than piping it through
`tail`**: these tools sort the interesting findings to the TOP, so a truncated
report is worse than none. Nothing should exceed 3.

`node scripts/clone/lineup-overlap.mjs` prints only pairs at or above the
trigger. **Silence for your slug is a pass, not a failed measurement.** Do not
re-do work because a gate printed nothing.

`best-laptop-cooling-pad` is not yours, but the same pressure applies to your
own tightest cluster: toaster ovens have 100 distinct products against 96 slots
at six picks. Where a product legitimately appears in several guides, each guide
must give its own reason for ranking it, because each ranks it on a different
axis.

Report back with: slugs done, tool calls per article, first-draft words, the
near-duplicates you kept and why, and anything you rejected as off class.
