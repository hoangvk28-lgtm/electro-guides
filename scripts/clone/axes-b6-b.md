# Writer B, wave 6: smart home hubs, axes and constraints

14 slugs in `scripts/clone/list-b6-b.txt`, one cluster. Research:
`docs/research/smart-home-hub.md`, read once, and nothing else from docs except
the lean brief.

**NO web search.** Everything is in that file and in each slug's
`scripts/clone/work/<slug>.compact.json`. Budget about five tool calls per
article.

## Before anything else

Read `docs/BEST-GUIDE-BRIEF-LEAN.md`. It is the only other document you read.
Do not read CLAUDE.md. Do not read other guides under `data/guides/`. **Never
read a whole cluster's compact files at once**: open one slug's file, write that
slug, move on. That is what emptied a previous writer's context after four
articles.

Write the five base topics first, then the caps, so each cap argues what
survives the cap instead of restating its base.

## One cluster, one pool, so the overlap pressure is real

81 distinct products against 14 guides. Where a product legitimately appears in
several lineups, each guide gives its OWN reason for ranking it, because each
ranks it on a different axis. `lineup-overlap.mjs` prints only pairs at or above
the trigger, so **silence for your slug is a pass, not a failed measurement.**

## The axis each guide owns

- `for-zigbee-and-zwave`: **a protocol logo is not a radio.** This guide owns
  the radio argument: both radios have to be ON BOARD, and on several hubs one
  of them arrives as a separate USB add-on that is not in the box. Where a
  record does not name a radio, the hub does not have it. This guide also owns
  the Z-Wave frequency point: the radio is region locked, so a US unit will not
  pair European devices. Name the frequency where it is stated and say it is not
  published where it is not.
- `for-matter-devices`: **Matter support does not imply a Thread radio.** This
  guide owns that split. A hub can be a Matter controller over WiFi and
  Ethernet and still be no Thread border router, so Thread-based Matter devices
  cannot join it. Two claims, credited separately, per pick. The Aqara M-series
  and the YEELIGHT E1 are the units that state both; say who states only one.
- `for-local-control`: **local control is a spectrum, not a checkbox.** This
  guide owns it: a hub can execute automations on device and still need the
  cloud for remote access, for voice, or for the first setup. Say which of the
  three each pick keeps local, and never claim a hub runs fully offline unless
  that is stated. Home Assistant Green and the Hubitat units are the anchors
  for the argument, and an Ethernet port is part of it.
- `for-beginners`: **what the reader has to understand before anything turns
  on.** This guide owns the setup-cost argument: an app-first hub with a guided
  pairing flow against a hub that expects a dongle, a config file and a
  coordinator choice. A wall panel or a display that is also a Matter
  controller is a legitimate pick here and must be labelled as a screen first.
  Do not re-argue the radios; cite the `for-zigbee-and-zwave` guide in a clause.
- `without-a-monthly-fee`: **what stops working when nobody pays.** This guide
  owns the subscription question, and the honest test is whether a fee is
  required at SETUP rather than for an extra. A hub whose remote access needs
  an account is a different purchase from one whose fee only adds video
  history. Say plainly where a feature needs a cloud account or an app before it
  works at all.
- Bare caps `under-50 / -100 / -150`: each owns a different question. 50 is
  **what a single-radio Zigbee gateway actually is, and that it is a bridge for
  one brand's devices rather than an automation engine.** 100 is **where a
  second radio and an Ethernet port appear.** 150 is **where local execution,
  Z-Wave and a published device limit arrive together.**
- Family caps for `for-zigbee-and-zwave`, `for-matter-devices` and
  `for-local-control` at 50 and 100: the base owns the mechanism, each cap owns
  **what the cap forces you to give up**, named per pick. The two caps inside
  one family must not give up the same thing.

## Pools that need a decision rather than a lineup

- **`for-zigbee-and-zwave-under-50` is a likely skip and you decide it.** The
  pool was re-fetched twice on Z-Wave-shaped keywords and grew to 25 items, and
  no under-cap item in it states a Z-Wave radio: they are Zigbee gateways,
  Tuya bridges and Thread routers. A Z-Wave radio costs money and this looks
  like a thin market rather than a thin pool. Read the records before deciding.
  If five under-cap picks that state a Z-Wave radio cannot be found, report it
  as a skip with that reason and move on. Do not pad with a Zigbee-only hub,
  because the slug promises both.
- `for-matter-devices-under-50` has roughly five rankable under-cap hubs: one
  under-cap item there is a Matter smart plug, not a hub.
- **`underCap` is the only price field you may act on.** `priceTier` is a
  relative label inside a pool that was never price filtered, and reading it as
  a cap put 50 over-cap picks into 17 guides on a previous wave. Nothing KNOWN
  to be over cap ships.

## What you must reject by hand

A phrase filter cannot draw a product-class line, so these are yours. **A
lineup slot goes to a product that does the thing in the slug, or the lineup is
shorter. Five picks is the floor,** and a five-pick guide that says in its intro
why the field is thin is more useful than six where one cannot do the job.
Labelling an off-class pick honestly does not fix it: a reader scanning six
picks reads six recommendations.

- **A smart plug, bulb, button or sensor is not a hub,** however many hub words
  its title carries. Most were filtered; a Matter plug whose title reads as a
  switch survived into at least one pool.
- **A USB radio coordinator is not a hub.** A stick has no processor and no
  automation engine: it needs a computer. Most were filtered.
- **A speaker or a clock is not a hub for these lineups,** even when it is
  genuinely a Matter controller. A wall control panel is, and that difference is
  the labelling job in `for-beginners`.
- **A camera base station or an alarm panel that calls itself a hub** controls
  only its own brand's devices. One Starlink Ethernet adapter also survived into
  a hub pool; it is not a hub at all.
- A bridge for one brand's shades or one vendor's cloud (Tuya, Yoolax) is a real
  product and a narrow one. Rank it only where the guide's axis admits it and
  say what it is limited to.

## relatedGuides

Only slugs that already exist under `data/guides/` may be linked. Until the
coordinator registers this wave, no smart-home-hub slug exists. Link to the
published smart-home families instead, and verify every target with `ls` first.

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
  a firmware channel that goes quiet, a cloud account that logs you out, a
  coordinator that has to be re-paired device by device, a power brick that
  takes the whole house's automations down with it.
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

> No device limit is published for this one, so judge it on the two radios it
> names and on the wired port rather than on a capacity figure.

> Aqara states a Thread border router and Zigbee on the same unit, which is why
> it answers a mixed house that the WiFi-only gateways cannot.

**Never invent a measurement and attribute it to us.** You have no test data.
You may write in the team's voice and you may not invent the team's findings. A
practitioner reading a real figure is the voice: a 2.4GHz-only gateway is the
kind that drops off the network every time the router changes channel. A timed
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
- The three capped families and the five bases argue the same five mechanisms,
  so this is the cluster where one mechanism sentence can reach eight pages.
- `node scripts/clone/cross-dupe.mjs scripts/clone/list-b6-b.txt 45 2` must
  reach zero.
- `node scripts/clone/template-frame.mjs scripts/clone/list-b6-b.txt 4`:
  **count it with `grep -c` and sweep thresholds 4, 5, 6 and 8. Never pipe a
  gate through `tail`**, because these tools sort the worst findings to the top.
  Nothing should exceed 3.
- `selfcheck` rejects a sentence repeated three times, so no filler sentence
  reused across sections.

Report back with: slugs done, tool calls per article, first-draft words, the
near-duplicates you kept and why, anything you rejected as off class, and any
slug you believe is a skip with its reason.
