# Writer A, wave 6: laptop stands, axes and constraints

17 slugs in `scripts/clone/list-b6-a.txt`, one cluster. Research:
`docs/research/laptop-stand.md`, read once, and nothing else from docs except
the lean brief.

**NO web search.** Everything is in that file and in each slug's
`scripts/clone/work/<slug>.compact.json`. Budget about five tool calls per
article.

## Before anything else

Read `docs/BEST-GUIDE-BRIEF-LEAN.md`. It is the only other document you read.
Do not read CLAUDE.md. Do not read other guides under `data/guides/` except the
one named below. **Never read a whole cluster's compact files at once**: open
one slug's file, write that slug, move on. That is what emptied a previous
writer's context after four articles.

Write the five base topics first, then the caps, so each cap argues what
survives the cap instead of restating its base.

## One cluster, one pool, so the overlap pressure is real

97 distinct products against 17 guides. Where a product legitimately appears in
several lineups, each guide gives its OWN reason for ranking it, because each
ranks it on a different axis. `lineup-overlap.mjs` prints only pairs at or above
the trigger, so **silence for your slug is a pass, not a failed measurement.**

## The axis each guide owns

- `best-adjustable-laptop-stand`: **height steps and the angle range, not the
  word adjustable.** This guide owns the adjustment mechanism: a two-position
  hinge, a six-level notch plate and a telescopic column are three products
  under one adjective. Say which each pick is and what the lowest setting is,
  because a stand whose floor is already high cannot be used with the laptop's
  own keyboard.
- `best-laptop-stand-for-neck-pain`: **eye level is half a purchase.** This
  guide owns the ergonomics argument: raising the screen raises the keyboard
  with it, so at full height an external keyboard and mouse stop being
  optional. Name the picks whose geometry leaves room for a keyboard
  underneath. The ergonomics sources put the screen at or just below eye level
  and the peripherals at or just below elbow height; that pairing is the
  content gap, and no competing page writes it plainly.
- `best-laptop-stand-for-desk-and-lap-use`: **the underside and the footprint.**
  A rigid aluminium frame on bare legs is a different object from a padded or
  fabric base. This guide owns the dual-surface question: what keeps the stand
  from sliding on a duvet, and whether it folds flat enough to move twice a day.
  A lap desk is NOT a pick here (see rejections).
- `best-laptop-stand-for-17-inch-laptops`: **surface depth and the rear lip, not
  the stated maximum.** A 17.3-inch chassis overhanging a 15.6-inch tray is the
  failure, and the load rating is the second half of the answer.
- `best-laptop-stand-for-standing-desks`: **stability at height on a surface
  that moves.** This guide owns the footprint and non-slip argument: a riser on
  a sit-stand desk gets bumped, raised and lowered. Reach for the tall risers
  and say which picks publish a load figure at full extension and which publish
  none.
- `best-laptop-stand-for-cooling`: **geometry, not a temperature claim.** A
  passive stand has no fan and no published temperature effect. This guide owns
  the airflow argument: open surface area, how much of the base the stand
  touches, and tilt. Say plainly that no delta is published for any of these,
  and that a powered pad is a different purchase.
- `best-portable-laptop-stand`: **folded size and weight.** This guide owns the
  commuter argument. A one-pound Z-fold and a three-pound riser are not
  competing, and the rejection sentence writes itself per pick.
- Bare caps `under-20 / -30 / -50 / -100`: each owns a different question. 20 is
  **what the plastic and the hinge really give you, and which picks state a load
  figure at all.** 30 is **the step up that is real against the one that is
  decoration.** 50 is **where a continuous or telescopic adjustment appears
  instead of notches.** 100 is **load rating and the stands that admit a laptop
  plus a monitor.**
- Family caps for `for-neck-pain`, `for-desk-and-lap-use` and
  `for-17-inch-laptops` at 20 and 30: the base owns the mechanism, each cap owns
  **what the cap forces you to give up**, named per pick. The two caps inside
  one family must not give up the same thing.

## Pools that need a decision rather than a lineup

- `for-desk-and-lap-use` and both its caps were re-fetched on lap-shaped
  keywords, because the desk-shaped keyword answered with desk risers only.
  Read the pool: if fewer than five picks state anything that bears on lap use,
  say so in the intro and ship five, or report it as a skip with the reason.
- `for-cooling` at 13 items is the pool most thinned by the cooling-pad
  rejection. Five honest picks beat six with a fan in the lineup.

## What you must reject by hand

A phrase filter cannot draw a product-class line, so these are yours. **A
lineup slot goes to a product that does the thing in the slug, or the lineup is
shorter. Five picks is the floor,** and a five-pick guide that says in its intro
why the field is thin is more useful than six where one cannot do the job.
Labelling an off-class pick honestly does not fix it: a reader scanning six
picks reads six recommendations.

- **A powered cooling pad is not a stand here.** This site already ranks 14 of
  them in the published `laptop-cooling-pad` family, so one in your lineup both
  mis-sorts the reader and collides with those pages. Most were filtered; a few
  call themselves a cooling STAND and may have survived.
- **A lap desk is not a lap stand.** A padded board with a mouse pad does not
  raise a screen, which is the mechanism this category exists for.
- **A monitor-only riser is not a laptop stand.** The WALI unit in several of
  your pools states a 44 lb monitor rating AND a laptop riser function, so it is
  your call rather than the filter's: rank it only where its geometry suits a
  laptop and say which it is.
- **A tablet or phone holder sized to 11 inches** is in these pools because its
  title says laptop. The stated size range decides it.
- A vertical dock that stores a closed laptop on its edge is a storage product,
  not a screen riser. It is a legitimate pick only where a guide's axis admits
  it, and then say what it is.

## relatedGuides

Only slugs that already exist under `data/guides/` may be linked. Until the
coordinator registers this wave, the laptop-stand slugs do NOT exist. Link to
the published `laptop-cooling-pad` family instead, and verify with `ls` first.
The one guide you may read if you need the comparison is
`data/guides/best-laptop-cooling-pad-with-adjustable-height.ts`, and only that
one.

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
  a hinge that loosens, a silicone pad that peels, a notch plate that slips, a
  rubber foot that marks a desk.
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

> No load rating is published for this one, so judge it on the base width and
> the 6061 aluminium rather than on a number.

> Nulaxy states 22 pounds, which is the only figure here that covers a laptop
> and a monitor on one surface.

**Never invent a measurement and attribute it to us.** You have no test data.
You may write in the team's voice and you may not invent the team's findings. A
practitioner reading a real figure is the voice: a stand that tops out at 6
inches is the kind that fixes a slouch without ever reaching eye level. A timed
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
- `node scripts/clone/cross-dupe.mjs scripts/clone/list-b6-a.txt 45 2` must
  reach zero.
- `node scripts/clone/template-frame.mjs scripts/clone/list-b6-a.txt 4`:
  **count it with `grep -c` and sweep thresholds 4, 5, 6 and 8. Never pipe a
  gate through `tail`**, because these tools sort the worst findings to the top.
  Nothing should exceed 3.
- `selfcheck` rejects a sentence repeated three times, so no filler sentence
  reused across sections.

Report back with: slugs done, tool calls per article, first-draft words, the
near-duplicates you kept and why, anything you rejected as off class, and any
slug you believe is a skip with its reason.
