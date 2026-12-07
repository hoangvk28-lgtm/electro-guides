# Writer J, wave 4: axes and constraints

53 slugs in `scripts/clone/list-b4-j.txt`, four clusters: surge protectors,
laptop cooling pads, robot mops, pet cameras.

Research, read the one for the cluster you are writing and nothing else:
- `docs/research/surge-protector.md`, including the wave 4 addendum at the end
- `docs/research/laptop-cooling-pad.md`
- `docs/research/robot-mop.md`
- `docs/research/pet-camera.md`

**NO web search.** Everything you need is in those four files and in each slug's
`scripts/clone/work/<slug>.compact.json`. Your budget is about five tool calls
per article.

## Before anything else

Read `docs/BEST-GUIDE-BRIEF-LEAN.md`. It is the only other document you read.
Do not read CLAUDE.md.

**Two of your slugs are capped siblings of a guide that is already published.**
`best-surge-protector-for-home-theatre-under-20` and `-under-30` are caps of
`best-surge-protector-for-home-theatre`, which shipped in wave 3. Run
`cat data/guides/best-surge-protector-for-home-theatre.ts` and read it before
you write either cap. That guide already owns the home theatre argument: the
long cord, the coaxial and network line protection, the equipment warranty. Your
two caps are about **what survives the cap**, and must not restate it.

Write each cluster as a separate run, base topics before their capped siblings.

## The axis each guide owns

### Surge protectors, 11 slugs

- `for-gaming-setups`: **total connected load and wide-spaced outlets** for
  console and monitor bricks, plus USB-C PD wattage where published. RGB is in
  most of these records and is not a specification; say so once and move on.
- `with-flat-plug`: **depth behind furniture.** The plug profile and the cord
  exit direction, which is a real measurement competing pages skip entirely.
- `for-outdoor-use`: **the enclosure, not the joules.** Do not name an IP figure
  or a weather rating unless a record states the specific one. A protector sold
  for a patio with no stated rating is an indoor unit in a damp place.
- `best-wall-mounted-surge-protector`: **the wall tap and outlet extender
  sub-class**, which is a different shape with a different failure mode. Three
  are in your pools. A plain outlet concealer is not one.
- Bare caps `under-20 / -30 / -50`: 20 is **which picks publish no joule figure
  at all**, because at that cap several do not. 30 is **clamping voltage, which
  is this cluster's real content gap**: under UL 1449 it is published as the
  Voltage Protection Rating, lower is better, the lowest common rating is 330V,
  and a big joule number behind a 500V or unstated VPR is weaker than it looks.
  50 is **the protection indicator and what a spent protector does**.
- `for-home-theatre-under-20 / -30` and `for-gaming-setups-under-20 / -30`: one
  constraint each, and the two caps in one family must not give up the same
  thing. Cite the published home theatre guide rather than rebuilding it.

### Laptop cooling pads, 14 slugs

This cluster's content gap is the most valuable in your list, and it is a
correction rather than an addition: competing pages say a pad lowers
temperatures and quote a figure.

- `best-laptop-cooling-pad-for-quiet-operation`: **noise as dBA at a named
  speed**, and the honest fact that most of these publish none. A high-RPM
  turbofan is loud by construction and your pools hold 4,300 and 6,300 RPM
  units. This guide owns the noise argument.
- `for-gaming-laptops`: **fan placement against the machine's intake vents**,
  which is what decides whether a pad does anything. This guide owns the airflow
  mechanism: the gain is modest, a machine that exhausts downward is made worse,
  and the purchase is justified by fan geometry rather than by a temperature
  claim. Never attribute a temperature delta to us.
- `for-17-inch-laptops`: **the rear lip and the surface depth**, not the stated
  maximum size. A supported size is a range; quote it as one.
- `for-lap-use`: **base isolation.** A padded or neoprene underside against a
  rigid aluminium tray. The Targus Chill Mat family is the anchor.
- `with-adjustable-height`: **the number of steps and the angle range**, and
  what the top step does to wrist position. The word ergonomic is not a spec.
- Bare caps `under-20 / -30 / -50`: 20 is **what a bus-powered two-fan pad
  really is**. 30 is **fan count against airflow, and why CFM is the figure
  almost nobody publishes**. 50 is **pass-through ports and build material**.
- Family caps for gaming-laptops, 17-inch-laptops and lap-use at 20 and 30: one
  constraint each. Do not let all six become the same sentence about fewer fans.

### Robot mops, 14 slugs

- `that-scrubs-rather-than-drags`: **pressure plus rotation.** This guide owns
  the mopping mechanism: a flat static pad drags and relies on the robot's
  weight, spinning pads add rotation and measurable downforce, oscillating pads
  sit between them, and a roller rinses continuously. Attribute roller claims to
  the brand. Every other mop guide cites this one rather than re-arguing it.
- `with-self-cleaning-base`: **the base as the thing that decides upkeep.**
  Clean and dirty tanks, hot water washing where a temperature is published, and
  mop drying as the thing that stops a base smelling. This guide owns the base.
- `for-tile-floors`: **grout sits below the pad plane**, so no flat pad reaches
  it. Tile tolerates water, which changes the answer.
- `for-hardwood`: **mop lift height in mm or inches**, and the least water with
  the fastest dry. Standing water on wood is the risk nobody names.
- `for-sticky-kitchen-floors`: **rotation, pressure and a base that rinses
  mid-run.** Different from tile even though both are hard floors.
- Bare caps `under-150 / -250 / -400`: 150 is **what a flat-pad combo actually
  does**. 250 is **where mop lift and a real app appear**. 400 is **the base
  station tier and what it needs from your floor plan**.
- Family caps for tile-floors, sticky-kitchen-floors and hardwood at 150 and
  250: one constraint each.

**Pa is a vacuum figure, not a mopping figure.** Pages in this category rank
mops by Pa, which is the error you are correcting. Use Pa only where the guide
is about the combo's vacuuming.

### Pet cameras, 14 slugs

- `without-subscription`: **what the plan actually gates, per model.** This is
  the most valuable thing a page in this category can do and almost none do it.
  This guide owns the subscription mechanism. Furbo is in your pools three ways,
  as a Subscription Required variant, a Core Features No Ongoing Cost variant,
  and a variant bundling a plan: those are different purchases wearing one name.
  Say what works with no account and what stops. **Never state a price.**
- `with-treat-dispenser`: **toss against drop, and treat size compatibility.**
  A tossing distance is the brand's figure; quote it as theirs. The practical
  failure is a dispenser jamming on treats outside a narrow size range.
- `for-dogs-with-separation-anxiety`: **a camera does not treat anxiety.** Say
  that plainly. The features that genuinely help are bark or whine alerts,
  two-way audio recognisable as the owner, and a remote reward. Do not fabricate
  a latency figure; no independent testing of audio delay exists here.
- `for-cats`: **a cat ignores thrown food**, so the axis is pan and tilt
  coverage, a high mounting position, and motion alerts tuned to something
  smaller than a dog. Must not become the dog guide with one noun swapped.
- `with-two-way-audio`: **the microphone and speaker as hardware**, plus WiFi
  band, because 2.4GHz only in a congested flat is a different purchase.
- Bare caps `under-50 / -100 / -150`: 50 is **the generic pan-tilt indoor camera
  as the honest answer**, and Tapo, Kasa and Blink Mini are in your pools for
  exactly that. 100 is **where a dispenser first appears**. 150 is **local
  storage against cloud and what each gives up**.
- Family caps for treat-dispenser, separation-anxiety and cats at 50 and 100:
  one constraint each.

## What you must reject by hand

A phrase filter cannot draw a product-class line, so four jobs are yours. A
lineup slot goes to a product that does the thing in the slug, or the lineup is
shorter. **Five picks is the floor and a five-pick guide that says in its intro
why the field is thin is more useful than six where one cannot do the job.**
Labelling an off-class pick honestly does not fix it: a reader scanning six
picks reads six recommendations.

- **Surge protectors.** A plain power strip with no joule figure is not a surge
  protector, and the filter cannot draw that line because a surge protector IS a
  power strip. A wall tap or extension lead that states protection is
  legitimate; a plain outlet concealer or cord hider is not. UPS units were
  filtered, because this site ranks those in 17 published guides already.
- **Cooling pads.** A passive riser with no fan is a stand, not a cooling pad:
  if a record names no fan, it is out. A vacuum-type vent cooler clamps to the
  exhaust and is a different mechanism; the IETS GT202UB and the Tempest unit
  are real products and belong only where a guide's axis admits them, and you
  must say which mechanism you are ranking. A lap desk with a USB fan is not a
  cooling pad; the MAX SMART unit is in your pools.
- **Robot mops.** A mop-only robot and a vacuum-mop combo are both legitimate
  and are different purchases: the EVERYBOT three-spin units have no suction at
  all, so say which a pick is. A manual mop is not a robot. A spare pad pack is
  not a product, and `mop pad` could not be filtered because real Roomba Combo
  units contain the phrase.
- **Pet cameras.** A food feeder with a camera is a real candidate, but a MEAL
  feeder is not a TREAT dispenser; `pet feeder` could not be filtered for that
  reason. A generic pan-tilt security camera marketed for pets is legitimate for
  the bare caps and the two-way-audio guide and is the wrong answer for
  `with-treat-dispenser`. Collar cameras were filtered.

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

Run `node scripts/clone/cross-dupe.mjs scripts/clone/list-b4-j.txt 45 2` over
your own list as you go; it must reach zero. Then
`node scripts/clone/template-frame.mjs scripts/clone/list-b4-j.txt 4`, and
**count it with `grep -c` and sweep the thresholds rather than piping it through
`tail`**: these tools sort the interesting findings to the TOP, so a truncated
report is worse than none. Nothing should exceed 3.

`node scripts/clone/lineup-overlap.mjs` prints only pairs at or above the
trigger. **Silence for your slug is a pass, not a failed measurement.** Do not
re-do work because a gate printed nothing.

**Your cooling pad cluster is the tightest in the wave: 85 distinct products
against 84 lineup slots at six picks.** Expect to write five-pick lineups there
rather than reach for a passive stand, and expect overlap pressure. Where a
product legitimately appears in several guides, each guide must give its own
reason for ranking it, because each ranks it on a different axis.

Report back with: slugs done, tool calls per article, first-draft words, the
near-duplicates you kept and why, and anything you rejected as off class.
