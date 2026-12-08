# Writer D, wave 7: smart locks, axes and constraints

23 slugs in `scripts/clone/list-b7-d.txt`, one cluster. Research:
`docs/research/smart-lock.md`, read once, and nothing else from docs
except the lean brief.

**NO web search.** Everything is in that file and in each slug's
`scripts/clone/work/<slug>.compact.json`. Budget about five tool calls per
article.

## Before anything else

Read `docs/BEST-GUIDE-BRIEF-LEAN.md`. It is the only other document you read.
Do not read CLAUDE.md. **Never read a whole cluster's compact files at once**:
open one slug's file, write that slug, move on.

Write the thirteen base topics first, then the caps. Your list is the largest
in the wave, so run `template-frame.mjs` every four articles, not at the end:
frame count tracks list length more than it tracks care.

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

23 guides on one pool, which is the largest single-pool list this site has run.
Where a product legitimately appears in several lineups, each guide gives its
OWN reason for ranking it, because each ranks it on a different axis.
`lineup-overlap.mjs` prints only pairs at or above the trigger, so silence for
your slug is a pass, not a failed measurement.

## The axis each guide owns

- `for-front-door-with-deadbolt`: **the mechanical fit.** This guide owns
  backset and door thickness, the figure buyers forget and the one no software
  fixes, plus bolt throw, because a short bolt can be shimmed. Where a record
  gives none of them, say so and judge the lock on the bolt material and the
  fixings.
- `for-renters`: **a retrofit that bolts to the existing deadbolt**, which is a
  different product from a replacement deadbolt. This guide owns the no-drill
  argument and the landlord question, and it says which picks leave the outside
  of the door untouched.
- `for-airbnb`: **codes that expire, and a log.** This guide owns guest access:
  how many codes, whether they can be time limited, and whether any of that
  needs a subscription or a cloud account. Say plainly where it does.
- `with-keypad-and-key-backup`: **what happens when the battery is flat.** A
  key override is a yes or no, and it is the difference between an inconvenience
  and a locksmith. This guide owns the failure mode.
- `with-fingerprint-reader`: **capacity and fallback.** How many prints, and
  what a failed read falls back to. A reader on an outward face in winter is the
  hard case and belongs here, not in the cold-weather guide.
- `that-works-in-cold-weather`: **a published operating temperature range.**
  Most of these publish nothing, so the axis is which records state a range at
  all, plus the mechanical point that a motor driving a stiff or swollen bolt is
  where failures start. No reviewer has cold-weather data and neither have we,
  so no sentence here may imply we tested one in a freeze.
- `for-sliding-doors`: **a mechanism, not a size.** A patio slider takes a
  different lock entirely and most of what the pool holds will not fit one. If
  five picks that genuinely suit a slider cannot be found, say so and report it
  as a skip with the reason.
- `for-matter`: **Matter is not a radio.** A Matter lock still needs a
  controller, and over Thread it needs a border router in the building. The
  published `best-smart-home-hub-for-matter-devices` guide owns that argument:
  cite it in a clause and do not rebuild it. This guide owns what Matter buys a
  lock owner specifically, which is one lock in four ecosystems.
- `for-alexa`, `for-google-home`, `for-apple-homekit`, `for-smartthings`,
  `for-home-assistant`: five guides that must NOT converge. Each turns on what
  that ecosystem specifically needs: a required hub or bridge per platform,
  Apple Home Key and tap to unlock, local control and an integration or API for
  Home Assistant, and which picks need a vendor cloud before any of it works.
  A compatibility logo is not an axis. Write these five in a row and make each
  one argue something the previous four did not.
- Bare caps `under-75 / -100 / -150 / -250`: 75 is **what a Bluetooth-only lock
  really is, and that a bridge is sold separately**. 100 is **where WiFi or a
  keypad arrives, and what it costs in batteries**. 150 is **where a published
  grade, a fingerprint reader or Matter starts appearing**. 250 is **the locks
  that publish a grade AND a temperature range AND a battery figure**.
- Family caps for `for-airbnb`, `for-renters` and `for-front-door-with-deadbolt`
  at 75 and 100: the base owns the mechanism, each cap owns what the cap forces
  you to give up, named per pick, and the two caps in one family must not give
  up the same thing.

## Pools that need a decision rather than a lineup

- **`for-sliding-doors` is the likely skip in this cluster.** A patio slider
  lock is a different mechanism and the keyword will mostly answer with
  deadbolts. Read the records before deciding and report the reason either way.
- **The grade claim is the most dangerous sentence in this cluster.** Both
  provenance gates compare numbers and neither can see "ANSI Grade 2" or "ANSI
  certified" as a claim, so a grade lifted from a sibling model ships unflagged.
  Independent sources disagree about the grade of the same lock family, so a
  grade is ours to state only when that product's own record states it. Never
  carry one across models, and never turn a Grade 3 into a sentence about
  security in general.
- I will send you the per-pool item counts and anything odd in the kept titles
  before you start.

## What you must reject by hand

A door hardware search returns every lock ever made. **A lineup slot goes to a
product that does the thing in the slug, or the lineup is shorter. Five picks is
the floor,** and a five-pick guide that says in its intro why the field is thin
is more useful than six where one cannot do the job. Labelling an off-class pick
honestly does not fix it.

- **A padlock, bike lock, cabinet, drawer or locker lock, or a gun safe is not a
  door lock.** This is the bulk of the contamination.
- **A key safe or lock box is not a lock.** It holds a key beside the door.
- **A handle or lever with no locking mechanism** is trim, and a replacement
  cylinder, strike plate, latch or thumbturn is a part.
- **A key fob, RFID card or Thread module sold separately is an accessory**, and
  the module matters: a Bluetooth lock plus a sold-separately module is a
  two-part purchase and must be described as one.
- A video doorbell returned by these keywords is a different product class and
  this site already ranks 20 of them.

## relatedGuides

Only slugs that already exist under `data/guides/` may be linked, and no
smart-lock slug exists until I register this wave. The published
`best-smart-home-hub-*` and `best-video-doorbell-*` families are fair targets.
Verify every one with `ls` first.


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
  batteries in a cold month, a keypad whose markings wear off, a motor driving a
  misaligned bolt, a rubber gasket that lets water in, a cloud account that
  expires.
- **A closing line that names no product and no number fits any guide and
  belongs to none.** Every closer names a pick and a figure. Do not reach for a
  price-cap closer at all; where you need to say a cap is a ceiling, make the
  sentence about a named pick at that cap instead.
- Twenty-three guides on one pool is exactly the condition that produces a frame.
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

> No ANSI grade is published for this one, so judge it on the steel bolt and the
> through-bolted mount rather than on a certification.

> Aqara states an operating range down to -22 F, which is the only temperature
> figure in this lineup and the reason it leads here.

**Never invent a measurement and attribute it to us.** You have no test data.
You may write in the team's voice and you may not invent the team's findings. A
practitioner reading a real figure is the voice: a WiFi lock with four AAs is
the kind you are changing batteries in twice a year. A timed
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
- `node scripts/clone/cross-dupe.mjs scripts/clone/list-b7-d.txt 45 2` must
  reach zero.
- `node scripts/clone/template-frame.mjs scripts/clone/list-b7-d.txt 4`:
  **count it with `grep -c` and sweep thresholds 4, 5, 6 and 8. Never pipe a
  gate through `tail`**, because these tools sort the worst findings to the top.
  Nothing should exceed 3.
- `selfcheck` rejects a sentence repeated three times, so no filler sentence
  reused across sections.

Report back with: slugs done, tool calls per article, first-draft words, the
near-duplicates you kept and why, anything you rejected as off class, and any
slug you believe is a skip with its reason.

## Pool notes from Stage A, read before you start

This is the cleanest new category this site has fetched: 144 distinct products
across the 23 pools, and only five contaminants in the whole corpus (four
padlocks, a gym locker lock, a key lock box, an add-on Nuki keypad, and one
pair of fleece-lined hiking trousers that the cold-weather keyword returned).
All are filtered. Every pool holds 16 or more real items.

Under-cap counts, and `underCap` is the only price field you may act on:

```
under-75        22 items, 14 under cap    under-100   16 items, 12 under
under-150       18 items, 16 under cap    under-250   17 items, 17 under
for-airbnb-under-75      23, 15 under     -under-100  21 items, 18 under
for-renters-under-75     20, 12 under     -under-100  18 items, 14 under
for-front-door-under-75  18,  8 under     -under-100  16 items, 13 under
```

No cap in your list is tight, which means the work is in the arguments rather
than in the lineups. Two consequences:

- **Your thirteen base guides are where this cluster can go wrong.** Five of
  them are ecosystem guides and the pool will offer the same Aqara, Yale,
  Schlage, ULTRALOQ and Kwikset families to all five. Each one has to turn on
  what that ecosystem needs, and the picks have to differ because the
  requirement differs: Apple Home Key and Thread for HomeKit, a Z-Wave model
  for SmartThings and Ring, a local integration for Home Assistant.
- The corpus carries plenty of unbranded Tuya and TTLock hardware alongside the
  named brands. Those are real locks and often the only under-cap option, but
  their records are thin and sometimes self-contradictory. A contaminated record
  is a reason to drop a product, not to guess at its figures.

One figure to notice while reading: several records state an ANSI or BHMA grade
and several state a battery life in months. Those two, plus an operating
temperature range, are the only hard numbers this category publishes with any
consistency, and a guide whose axis is one of them should say which picks
publish it and which do not.
