# Writer C, wave 7: streaming devices, axes and constraints

16 slugs in `scripts/clone/list-b7-c.txt`, one cluster. Research:
`docs/research/streaming-device.md`, read once, and nothing else from docs
except the lean brief.

**NO web search.** Everything is in that file and in each slug's
`scripts/clone/work/<slug>.compact.json`. Budget about five tool calls per
article.

## Before anything else

Read `docs/BEST-GUIDE-BRIEF-LEAN.md`. It is the only other document you read.
Do not read CLAUDE.md. **Never read a whole cluster's compact files at once**:
open one slug's file, write that slug, move on.

Write the seven base topics first, then the caps.

**Three things the last wave's writers got wrong, so that you do not.** They
cost four repair rounds between them:

1. **`opening-repeat` prints TWO sections**, descriptions and all prose fields,
   each with its own verdict. Both writers read the first, saw it pass and
   reported the gate clean while the second was failing on 9 guides. Read both.
2. **`underCap` is the only price field that decides a cap**, never
   `priceTier`. Five over-cap picks shipped into four guides last wave and 50
   into seventeen the wave before. Audit every capped slug yourself.
3. **Vary the grammatical subject of your sentences, not the adjective.** Nine
   of one writer's openings began with a bare "A" plus the product noun. That
   is one skeleton, `template-frame` cannot see it, and `opening-repeat` can.

## One cluster, one pool

16 guides on one pool, and this category has few manufacturers: expect the same
four or five families to recur. Where a product legitimately appears in several
lineups, each guide gives its OWN reason for ranking it.
`lineup-overlap.mjs` prints only pairs at or above the trigger, so silence for
your slug is a pass, not a failed measurement.

## The axis each guide owns

- `for-4k-hdr`: **HDR is a family, not a checkbox.** This guide owns that
  split: HDR10, HLG, Dolby Vision and HDR10+ are four claims and a record that
  names one earns credit for one. Add the frame rate condition, because 4K at
  30 Hz and 4K at 60 Hz are different products.
- `without-ads-on-the-home-screen`: **who owns the first screen you see.** This
  guide owns the interface argument. No platform ships a screen with no
  promotion on it, so rank how much and how removable, and say that plainly
  instead of promising a clean screen. Ads change by firmware, so write what
  the platform does now and never state a support window that is not published.
- `with-ethernet-port`: **the port has to be ON the device.** An adapter for a
  stick is an accessory and a different purchase. This guide owns the wired
  argument: which picks have the jack built in, and what a wired link actually
  fixes, which is bitrate ceilings and a congested 2.4 GHz band.
- `for-plex`: **local playback, not app presence.** USB storage, the formats
  the box plays without re-encoding, and the headroom for high-bitrate local
  files. A stick on WiFi and a box with storage and a wired port are not the
  same client.
- `for-older-tvs`: **what the TV can accept.** An HDMI input at all, and
  whether the set is 1080p, in which case a 4K stick buys a better interface
  and no more resolution. Say that rather than selling resolution upward.
- `for-travel`: **power and the hotel network.** Bus power from a TV's USB port
  against a mains brick, the folded size, and the captive-portal problem, which
  is a real limit and belongs in the copy.
- `for-apple-ecosystem`: **AirPlay and the Home app role**, and the honest point
  that AirPlay now appears on devices outside Apple's own box.
- Bare caps `under-30 / -50 / -100`: 30 is **what resolution and WiFi band you
  actually get, and that an HD model sits beside a 4K model under one family
  name**. 50 is **where 4K and a voice remote become normal**. 100 is **storage,
  RAM and a wired port, which is the step that keeps an interface quick in year
  two**.
- Family caps for `for-older-tvs`, `for-apple-ecosystem` and `for-4k-hdr` at 30
  and 50: the base owns the mechanism, each cap owns **what the cap forces you
  to give up**, named per pick, and the two caps in one family must not give up
  the same thing.

## Pools that need a decision rather than a lineup

- **Model naming is the trap in this category.** Several generations of one name
  ship at once and an HD model sits beside a 4K model in the same family. Name
  the exact model and its own stated resolution in every lineup, and never let a
  family name imply the better model's figures. If two pool entries are the same
  model in different generations, rank one.
- I will send you the per-pool item counts and anything I find odd in the kept
  titles before you start. Read the compact file for each slug anyway.

## What you must reject by hand

The filter CANNOT use "smart tv" here, because half of these sticks sell
themselves as the thing that turns a TV into a smart TV. **A lineup slot goes to
a product that does the thing in the slug, or the lineup is shorter. Five picks
is the floor,** and a five-pick guide that says in its intro why the field is
thin is more useful than six where one cannot do the job. Labelling an off-class
pick honestly does not fix it: a reader scanning six picks reads six
recommendations.

- **A television is not a streaming device,** including a Roku TV or a Fire TV
  Edition set, and their titles read almost the same as a stick's.
- **An HDMI cable, extender, splitter or switch is plumbing**, and some are the
  accessories these sticks ship with, which is why the titles collide.
- **A replacement remote is not the device**, and a universal remote is a
  different product even when it controls one.
- **An Ethernet adapter is an accessory**, which matters most in the
  `with-ethernet-port` guide.
- A projector, a soundbar, an Android tablet or a service gift card returned by
  these keywords is off class.

## relatedGuides

Only slugs that already exist under `data/guides/` may be linked, and no
streaming-device slug exists until I register this wave. Link to the published
audio-video families instead and verify every target with `ls` first.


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
  a remote that eats batteries, a firmware update that rearranges the home
  screen, a stick that heats behind a wall-mounted set, an app that signs you
  out, storage that fills.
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

> No Dolby Vision claim appears for this one, so treat it as an HDR10 device
> and spend the difference on the set instead.

> Roku states 4K at 60 Hz here, which is the figure that separates it from the
> HD model sold under the same family name.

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
- `node scripts/clone/cross-dupe.mjs scripts/clone/list-b7-c.txt 45 2` must
  reach zero.
- `node scripts/clone/template-frame.mjs scripts/clone/list-b7-c.txt 4`:
  **count it with `grep -c` and sweep thresholds 4, 5, 6 and 8. Never pipe a
  gate through `tail`**, because these tools sort the worst findings to the top.
  Nothing should exceed 3.
- `selfcheck` rejects a sentence repeated three times, so no filler sentence
  reused across sections.

Report back with: slugs done, tool calls per article, first-draft words, the
near-duplicates you kept and why, anything you rejected as off class, and any
slug you believe is a skip with its reason.

## Pool notes from Stage A, read before you start

Item counts after filtering, and the under-cap count where there is a cap.
`underCap` is the only price field you may act on.

```
for-older-tvs                   15        for-4k-hdr                 14
for-plex                        13        for-travel                 11
with-ethernet-port              14        without-ads                27
for-apple-ecosystem             10
under-30        29 items,  7 under cap    under-50   13 items, 10 under
under-100       13 items, 13 under cap
for-older-tvs-under-30     27,  5 under   -under-50  14 items, 13 under
for-4k-hdr-under-30        28,  6 under   -under-50  12 items, 10 under
for-apple-ecosystem-under-30  10, 1 under  -under-50  10 items, 3 under
```

Three decisions are yours, with the numbers above:

- **`for-apple-ecosystem-under-30` has ONE under-cap item.** Apple's own box
  does not come near that cap, so the only honest version of this guide ranks
  non-Apple devices that carry AirPlay. One pick is not a lineup. Read the
  records and report it as a skip with the reason unless five appear.
- **`for-apple-ecosystem-under-50` has three.** Same argument, same decision,
  and the floor is five.
- **`for-older-tvs-under-30` has five under cap** out of 27, so it is exactly at
  the floor with no margin. If one of the five turns out off class, it is a
  five-pick guide or a skip, not a padded six.

The apple-ecosystem pools were re-fetched on Apple-shaped keywords after the
first fetch returned AirPlay mirroring dongles and no Apple TV at all. The
Apple TV 4K (4th generation) is in all three pools now. The keyword had been
written around the modifier in the slug rather than around the product, which
is the commonest cause of a pool that looks like a thin market.

**Three Roku televisions survived into the apple pools** and the panel-word
phrases should have caught them; if one reaches you, it is a TV and not a pick.
