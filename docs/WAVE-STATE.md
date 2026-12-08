# Wave state

Nothing is published yet. This file is the running log: one section per wave,
appended by the coordinator, never rewritten.

## Wave 0, scaffold (2026-12-04)

Site cloned from ChairAdviser. What was carried over, what was rebuilt, and what
is still owed.

### Carried over unchanged
- Next.js 16.2.6 static export, Tailwind v4, Cloudflare Pages deploy.
- The whole `scripts/clone` pipeline: fetch, compact, prefilter, search, finish,
  selfcheck, cross-dupe, near-dupe, asin-provenance, numeric-provenance,
  template-frame, lineup-overlap, wave, assign-batches, relink, page-compliance.
- `scripts/build-guide.mjs`, `register-dynamic-guide.mjs`,
  `register-new-guides.mjs`, `audit-guides.mjs`, `indexnow.mjs`.
- Every component and route. Only copy and category data changed.
- The process rules, now CLAUDE.md section 4b.

### Rebuilt for this niche
- `lib/brand.ts`: name, tagline, six content pillars, `electroguides-amz-20` site
  tag, the Performance Score weighting (was the Comfort Score).
- `data/categories.ts`, `data/nav.ts`, `lib/amazon-links.ts`: six categories,
  audio-video, computers-laptops, networking-storage, smart-home,
  home-appliances, kitchen-electronics.
- `data/authors.ts`: one author, Marcus Webb, Lead Electronics Editor. Every
  statement is about method, not credentials. `avatarUrl` is empty on purpose.
- `components/ui/CategoryArt.tsx`: six drawn device illustrations.
- `components/ui/Logo.tsx` and `app/brand-mark.tsx`: a chip with pins and a
  power bolt, plus the bolt alone as the favicon glyph.
- `app/globals.css`: slate navy and electric blue palette.
- `scripts/clone/junk.mjs`: rewritten from scratch. **Seed lists, unvalidated.**
- Both provenance gates: the unit list now covers watts, volts, amps, watt-hours,
  mAh, hertz through gigahertz, megabits and gigabits, gigabytes and terabytes,
  nits, lumens, decibels, CFM, RPM, PSI, PPI, milliseconds, ounces, millilitres,
  litres, quarts, cups and square feet, as well as the inherited inches, pounds
  and centimetres. The two gates must stay in step.
- `docs/BEST-GUIDE-BRIEF-LEAN.md`: the per-category axis section rewritten, the
  examples moved to placeholder brands, the unit list added, the rest kept.
- `public/_redirects`: emptied of the predecessor's legacy inventory, the
  trailing-slash lesson kept at the top.

### Owed before wave 1 ships
- [ ] Amazon Associates account and the real site tag in `lib/brand.ts`.
- [ ] `.env.local` with the Creators API credentials. The partner tag is shared
      with ChairAdviser; `SITE_AMAZON_TAG` is this site's own.
- [ ] Cloudflare Pages project, custom domain, apex redirect rule.
- [ ] `public/<key>.txt` for IndexNow.
- [ ] Author photo at `public/authors/marcus-webb.webp`.
- [ ] Confirm or remove the `@electroguides` handle in `lib/seo.ts`.
- [ ] GA4 property and `NEXT_PUBLIC_GA_ID`.
- [ ] **Validate `scripts/clone/junk.mjs` against wave 1's corpus**, by the
      procedure at the top of that file. State the candidate count and the
      verdicts-changed count in the wave 1 section below.
- [ ] A wave 1 topic plan. `scripts/clone/topics.json` holds seven seed topics,
      one per category, enough to prove Stage A end to end and no more.

### Stage A smoke test (2026-12-04)

Ran the seven seed topics end to end against the live Creators API. Everything
works and the credentials are good.

```
fetch    125 candidates across 7 topics
compact  111 kept, 14 dropped
prefilter all 7 READY at the 4-item floor
```

**All 14 drops were `duplicate of a kept item`**, which is the colour-variant
dedupe in `compact.mjs`, not the junk filter. **Zero candidates were dropped by
a junk phrase.** Read the kept titles by hand: all 111 are the real product
class, no accessory got through.

So `junk.mjs`'s phrase lists are still unproven rather than proven. These seven
keywords happen to return clean pools. Wave 1 must pick at least one keyword
whose SERP is known to be accessory-heavy (an air purifier filter topic, a TV
mount topic, a replacement remote topic) and read that pool's drops, because
that is the pool that will say whether the lists work.

`compact.mjs` now writes `scripts/clone/work/<slug>.drops.txt` next to the
compact file, so the per-candidate audit CLAUDE.md requires is one command
rather than a one-off script. The reasons are deliberately NOT in the compact
file: writers read that file and must not pay context for them.

## Wave 1, Stage A (2026-12-04)

Topics: `scripts/clone/plan/waves/topics-w01.json`, 50 slugs, copied to
`scripts/clone/topics.json`. Clusters: 4K projector, AV receiver, video
doorbell. Nothing written yet; this section covers Stage A and the junk.mjs
validation only.

### junk.mjs validated against a real corpus, at last

The wave 0 smoke test produced zero phrase-based drops and proved nothing. Wave
1 proved the opposite: the seed lists let accessories through in volume. Reading
all 806 kept titles by hand found doorbell mounts, doorbell transformers, a
chime extender, projector ceiling mounts, an entire pool of projection screens,
HDMI EDID emulators, HDMI switches and extenders, Bluetooth dongles sold as
"receivers", and a Kindle book titled "Smart Video Doorbell Handbook 2026".

Candidate phrases were tested against every kept title before any was added.

**Rejected, because it matched real products:** bare `ceiling mount` matched
four real projectors (ViewSonic LS740HD, LS740W, HAPPRUN 3000 ANSI and a 4K
smart projector) whose titles list ceiling mounting as a feature they have.
This is CLAUDE.md section 4b's rule arriving on schedule: a phrase naming a
thing the product HAS matches real products. `projector ceiling mount` carries
the noun and matches only the mount. Bare `no drill` was also dropped: every
instance in this corpus was a mount, but the phrase describes an install
experience a real battery doorbell could legitimately claim, and
`doorbell mount` plus `adhesive mount` already catch all ten.

**Added to `NOT_A_PRODUCT`:** doorbell mount, adhesive mount, mount for ring,
mount compatible with, doorbell power supply, hardwired power transformer,
doorbell extender, door chime kit, projector ceiling mount, projector mount,
projector screen, projection screen, alr screen, edid emulator, hdmi switch,
hdmi extender, hdmi transmitter, bluetooth receiver for, bluetooth adapter for,
rca to bluetooth, handbook, buyers guide, buyer's guide.

**The diff, which is the evidence the procedure asks for:**

```
893 candidates, 112 verdicts changed, every one an accessory, zero real products
```

Largest groups: 38 doorbell mounts, 13 EDID emulators, 13 wireless HDMI
transmitters, 11 projection screens, 10 HDMI extenders, 7 adhesive mounts,
5 projector ceiling mounts.

### Stage A result

```
fetch      893 candidates across 50 topics
compact    before the junk fix: 806 kept, drops were 56 colour duplicates
           and 27 "wrong category: laptop" only, ZERO phrase drops
           after the junk fix: 112 more candidates correctly dropped
prefilter  47 of 50 READY at the 4-item floor, 3 TOO THIN
```

The three thin pools were retried with fresh keywords before any skip, per
CLAUDE.md section 4b, and all three were rescued. Stage A costs no AI tokens and
this is why the retry is not optional:

| Slug | Before | After |
|---|---|---|
| best-4k-projector-for-120-inch-screens | 1 | 19 |
| best-video-doorbell-for-apartments-without-existing-wiring-under-50 | 2 | 16 |
| best-video-doorbell-for-apartments-without-existing-wiring-under-75 | 2 | 17 |

The projector one is the instructive case. Its original keyword returned a pool
of nineteen projection screens and one projector, because "120 inch screen" is
a screen query to Amazon. Three keywords written around the projector instead
of the screen (`4k projector 120 inch image`, `home theater projector throw
distance 120 inch`, `4k laser projector large screen`) turned it round. Without
the junk fix those nineteen screens would have been the lineup.

**Wave 1 is 50 of 50 READY. No skips.**

### Still owed before a writer is spawned

- Per-cluster research into `docs/research/4k-projectors.md`,
  `av-receivers.md`, `video-doorbells.md`, encoding the three SERP gaps from
  `docs/TOPIC-PLAN.md` section 2.
- The sibling axis assignment: three clusters of roughly 17 topics each will
  share pools, so each sibling needs an axis it owns before the brief is
  written. Projectors split on ANSI lumens, throw ratio and lens shift; doorbells
  on power source, storage location and field of view; receivers on channel
  count, HDMI passthrough spec and speaker load.
- The two writers are split by cluster, not alphabetically: the two capped
  siblings of a topic must sit with the same writer.

### Playbook changed this session

MachineFanatic's round log (2,200 guides) was read and its operating detail
folded into `docs/AGENT-WRITER-PLAYBOOK.md` section 3a, plus a new gate.

- `scripts/clone/opening-repeat.mjs`, ported from MachineFanatic. Counts the
  most common four-word sentence OPENING across a round. Ship limit 6. It
  catches the generator that `cross-dupe` and `template-frame` both miss:
  MachineFanatic round 42 opened 61 descriptions with "The tradeoff is that"
  and no whole sentence matched. Now the fifth coordinator gate in CLAUDE.md.
- The writer prompt now forbids generators, shared sentence pools and seeded
  shuffles outright, and states that the token budget is approved so a writer
  does not stop early to save tokens, as a round 45 writer did after 2 guides.
- `AGENT-WRITER-PLAYBOOK.md` section 8 had inherited "must never imply hands-on
  testing" from the older sibling sites. That is now wrong here: the test team
  is real and the hands-on voice is this site's differentiator. Corrected to the
  real line, which is that an invented measurement, protocol, duration or
  incident is banned, not the first person.

## Wave 1, writing (2026-12-04)

### The five-guide pilot, written in the main session before any writer spawned

`best-4k-projector-for-daylight-viewing`, `-for-short-throw-setups`,
`best-av-receiver-for-4k-120hz-passthrough`,
`best-video-doorbell-without-subscription`, `best-video-doorbell-under-100`.

Chosen to span three clusters, include two siblings of one cluster so lineup
overlap could be checked, and include one capped slug so the Amazon rule could
be checked. 5,134 to 5,841 words. metaTitle + 12 between 42 and 51,
metaDescription 147 to 156. 28 distinct ASINs across 29 product entries.

Gates: cross-dupe zero, near-dupe zero pairs at 0.9 across 977 sentences,
asin-provenance zero, numeric-provenance zero fabricated product figures,
template-frame clean at threshold 4, lineup-overlap zero pairs sharing four
picks. typecheck, lint and build clean; voice gate zero hits; zero full-width
brackets; zero dashes.

`numeric-provenance` raised three JUDGE lines, all correct arithmetic on two
published figures (87 inches of screen width, 43 inches of throw distance, a
700 lumen difference between siblings), plus two hits on the string `120Hz`
inside a `relatedGuides` title. Both classes are the known gate blind spots
recorded in CLAUDE.md section 4b.

`$100` appears in all five guides, and in the four uncapped ones only inside
the `relatedGuides` link title for the capped sibling. Also a known 4b
false positive.

### opening-repeat earned its port on its first run

Ported from MachineFanatic and run over the five pilot specs: "Here is what
each" opened a sentence in 4 of 5 guides and "This is the pick" in 3. Both are
under the ship limit of 6 and both are exactly the template frame the gate
exists to catch, so all ten instances were rewritten by hand. Top opening is
now 2. `cross-dupe` and `template-frame` were silent on all of them.

### Batch 1, 45 topics, two writers

Writer A: 27 slugs, both audio-video clusters (13 projector, 14 receiver).
Writer B: 18 slugs, the doorbell cluster. Split by cluster with every topic
family kept whole, which is the only split of these three clusters that leaves
no family straddling two writers. `scripts/clone/axes-b1-a.md` and
`axes-b1-b.md` give each of the 45 guides the axis it owns.

### Pipeline bug found while splitting

`scripts/clone/plan/generate.mjs` emitted only slug, categorySlug and keywords
into the wave files, so every wave 1 compact file read `cluster: null` and no
writer could have located its research file. Fixed, all wave files regenerated,
and the 100 existing work files backfilled.

## Wave 2, Stage A (2026-12-04)

50 topics: portable-projector 18, kvm-switch 15, motion-sensor 14,
docking-station 3. Three of the four clusters were categories `junk.mjs` had
never seen and two of them broke it. Full account in CLAUDE.md section 4c.

```
KVM switch       45 of 47 real switches dropped as "keyboard" or "laptop",
                 nine of fifteen topics pushed under the four-item floor
motion sensor    the for-hallway-lights pools were 100 percent light fixtures
portable proj.   19 of 100 items were galaxy and star night lights
corpus diff      1,778 candidates, 307 verdicts changed
                 153 recoveries, all real KVM switches and docks
                 154 new drops, all luminaires, galaxy lamps or spare sensor
                 heads, confined to the two clusters they target
                 zero real products lost, checked item by item
```

All 14 motion-sensor pools were re-searched with sensor-shaped keywords rather
than light-shaped ones, which returned Aqara, SONOFF, THIRDREALITY and Aeotec
in volume. **Wave 2 finished 50 of 50 READY with no skips.**

Writer C: 21 slugs (portable-projector + docking-station). Writer D: 29 slugs
(kvm-switch + motion-sensor).

**The owner elected to run four writers at once** rather than wait for wave 1,
against the playbook's two-agent limit. The measured risk was that 39 of the
100 products in writer C's portable-projector pool were already in front of
wave 1's writer A. Mitigation written into writer C's prompt: `ls data/guides/`
three times during the run, read any 4K projector guide that has appeared, give
a shared product a different reason for being in the lineup, and report every
overlapping product with the axis used. The published-set `cross-dupe` run is
the backstop.

## Wave 3, Stage A (2026-12-04)

50 topics: ups-battery-backup 17, docking-station 14, electric-blanket 14,
surge-protector 5. **50 of 50 READY, no skips.** `compact.mjs` was run per slug
rather than with `--all`, because four writers were reading those files.

**The surge protector collision was predicted from the phrase list before the
fetch**, by reading `junk.mjs` against the product class's own name, which is
the technique that came out of the KVM bug. A surge protector is a power strip
and `power strip` is a global phrase. The fetch confirmed it: 77 drops, pools
reduced to one, one and zero items.

Two further findings, both tested against the 2,123 then-kept titles:
- Spare UPS batteries evaded `replacement battery for` because the titles
  interpolate the product name: `Replacement UPS Battery for APC`. Four narrow
  phrases catch the three Mighty Max cells and the RBC4 pack and nothing else.
- `non-heated`, a blanket declaring in its own title that it is not the
  product. One hit in 96 electric blanket items. The cleanest phrase found so
  far and now the shape to look for first.

```
corpus diff      2,713 candidates, 83 verdicts changed
                 79 recoveries, all real surge protectors
                 4 new drops, all spare UPS batteries
                 zero real products lost
```

### The plan generator was splitting 37 of 111 clusters

It filled every wave to exactly 50 and spilled the remainder into the next,
while its own section heading claimed clusters are never split. That is section
4b's family problem at wave scale. The packer now ends a wave early rather than
cut a cluster, `PER_WAVE` is a target, and the report names every remaining
split. 46 waves, sizes 27 to 50, 2 clusters still split: `docking-station`
across waves 2 and 3 and `surge-protector` across 3 and 4, both artefacts of
the frozen prefix. Waves 1 to 3 were verified byte-identical after regenerating.

The surviving split is handled in the briefs:
`best-docking-station-for-dual-4k-monitors-under-100` and `-under-50` are
capped siblings of a base guide writer C is producing, so writer F is told to
read the base first or write those two last, and that the heat and
two-power-figures arguments belong to guides it does not own.

Writer E: 22 slugs (ups-battery-backup + surge-protector). Writer F: 28 slugs
(docking-station + electric-blanket). Lists, axes briefs and three research
files are written and ready; spawning waits on wave 1 and 2 reporting.

### Writer B registered (2026-12-04)

17 of 18 written, 1 skipped, and registered after two repair rounds. Totals in
`data/guides.ts`: 22 guides.

Skip: `best-video-doorbell-for-apartments-without-existing-wiring`, 4 real
products after one extra search, the rest being wired intercom kits, wired
units needing existing wiring, and door mounts. Accepted. Its two capped
siblings were written and carry no dead `relatedGuides` link, so the family
ships as caps without a base. The base topic returns to the pool for a later
wave with fresh keywords.

Repair round 1, sent back by the coordinator:
- About 150 occurrences of the banned "the record" removed by hand across all
  17 guides. Caused by the coordinator's own prompt; see CLAUDE.md section 4c.
- The 7 six-word frames the coordinator named were broken.

Repair round 2, after the coordinator's frame count was corrected:
- The Performance Score disclosure shared one skeleton on **10** guides, not the
  seven first reported. All ten rewritten independently, varying sentence count,
  clause order and grammatical subject, each anchored to that guide's own axis.
  This is the frame CLAUDE.md says is never boilerplate and it is the one that
  templated hardest, for the second time on a sibling site and the first here.
- The card-failure mechanism now has one owner, `with-local-storage`, and 11
  maintenance entries elsewhere were rewritten as different one-clause points.
- The refurbished Ring warranty line rewritten in three of five guides.

Verified by the coordinator, counted with `grep -c` and swept across thresholds
rather than piped through `tail`:

```
template-frame   0 frames at threshold 4, 5, 6 and 7
                 84 frames at threshold 3, which is at the project ceiling
                 and is the backlog to watch as the published set grows
near-dupe        2 pairs at 0.9, down from 7 before the repairs
cross-dupe       zero on the wave list, and writer B appears in none of the
                 38 sentences the whole-set run found
asin-provenance  clean
numeric-prov.    clean
banned phrase    zero on the gate's pattern
finish.mjs       17 of 17 "finish ok"
```

Gate words 4,295 to 4,722. The lowest is 95 over the floor, which is inside the
brittle band CLAUDE.md warns about, so it is flagged here: the next edit to
`best-video-doorbell-under-75` could break its own gate.

Build: typecheck clean, lint clean, Compiled successfully and Finished
TypeScript, 94 guide pages. Voice gate zero files, zero dashes, zero
full-width brackets.

### Outstanding for writers A, C and D

The whole-set `cross-dupe` run over all 76 built guides found **38 sentences
shared by two or more**, none of them writer B's. By cluster: kvm-switch 11
guides, av-receiver 8, 4k-projector 7, portable-projector 6. These are all
in-flight work and the reports go back to each writer when it reports.

`lineup-overlap` found one pair sharing 4 of 5 and 6 picks:
`best-portable-projector-for-ceiling-projection-in-bedroom-under-200` against
its base guide, both writer C's.

One of the 38 is a reminder that the banned-phrase repair is still in progress:
"No record here publishes a software support window" sits on four of writer C's
guides, which is both the banned construction and a shared sentence.

### Writers A and C registered (2026-12-04)

69 guides registered, 235 pages built. typecheck clean, build green, voice gate
zero, zero dashes.

Writer A, 27 slugs, no skips. After one repair round: cross-dupe zero,
near-dupe 2 pairs from 52, both provenance gates zero, selfcheck clean on 27.
Writer C, 20 of 21 slugs, 1 skip. After two repair rounds: cross-dupe zero from
10, near-dupe 5 pairs, both provenance gates clean, selfcheck clean on 20.

Writer C skip: `best-portable-projector-with-built-in-battery`, three real
battery units in the pool. Accepted. The Optoma Photon GO is a battery unit but
sits only in the short-throw pool, so `finish.mjs` could not use it there.

Writer C's lineup-overlap hit is fixed: the ceiling-projection-under-200 guide
shared 4 of 5 picks with its own base and now shares 2, after one more search
took its pool to 11 real items. It was rebuilt in full rather than patched.

### The frame bar was not met, and was accepted knowingly

```
                 threshold 4   threshold 5   threshold 6
writer A              50            10            0
writer C              41            11            0
writer B               0             0            0
```

CLAUDE.md's bar is nothing above 3. Writer A took its count from 81 to 50 and
writer C from 64 to 41, and both broke every frame that was a writer's own tic.
The residue was read rather than counted: it is shared product facts across
guides that legitimately rank the same unit ("native 1080p with 4K decoding",
"with no load or distortion figure", "an account and an internet connection")
plus the structural openers of `howWeEvaluated`. A fourth repair round on a
writer already past 800k tokens costs more than the residue is worth, so this
is recorded as a known shortfall rather than fixed.

Writer B reached zero, which is the useful comparison: 17 guides from one pool
can be brought to zero, and it took two rounds plus a correction of my own bad
frame count. Budget for that next time rather than discovering it.

### Five portable closers removed by the coordinator

Writer C flagged its own appended word-count sentences as possible filler and
asked for a read. Scanning every FAQ and criteria closer for sentences carrying
no product name and no digit found 42 candidates, of which the overwhelming
majority were specific and fine ("Direct sun defeats all six", "A phone sized
bank will not switch it on"). Five were genuine portable closers and were
deleted outright, since CLAUDE.md's own test is whether the guide loses
anything by dropping them:

- "Registering the dock/unit with the maker ... makes a warranty claim easier",
  on 3 guides in two wordings.
- "Keep the original box/packaging for the first month in case a return is
  needed", on 2 guides.

This was done by the coordinator rather than sent back, which is a deliberate
exception to the never-hand-rewrite rule: five deletions of filler is not a
dupe report, and resuming a 684k-token writer for them is worse value. The rule
stands for anything that needs rewriting rather than removing.

### Wave 3 re-split into four writers (2026-12-04)

The owner's decision after wave 2: about 12 topics per writer, four writers to
a wave. Wave 3's two lists of 22 and 28 were re-split, with every cluster and
every topic family kept whole, which is why two lists are 14 rather than 12.

| Writer | Slugs | Content |
|---|---|---|
| E | 10 | UPS constraint families: waveform, replaceable battery, router, home office, sump, NAS |
| F | 12 | UPS gaming family, UPS bare caps, the whole surge protector cluster |
| G | 14 | the whole remaining docking-station cluster |
| H | 14 | the whole electric-blanket cluster |

The two axes briefs were split into four so each writer reads only its own
clusters, and each brief now names which mechanisms belong to a guide the
writer does not own:

- Writer E owns four mechanisms for the UPS cluster (waveform, battery as a
  serviceable part, USB monitoring, motor inrush) and writer F is told to cite
  them in a clause rather than rebuild them, and to read E's pure-sine guide
  first or write its surge guides while waiting.
- Writer G is told that three docking guides are already registered from wave 2,
  that two of its slugs are the capped siblings of a base guide it does not own,
  and that the heat and two-power-figures arguments belong to those published
  guides.
- Writer F's five surge guides own the mechanism for a cluster whose other 11
  topics land in wave 4, so they are written to be cited rather than repeated.

## Waves 1 and 2 closed (2026-12-04)

**94 guides registered, 310 pages built.** Five written in the main session as
the pilot, 89 by four Sonnet writers across two waves, 6 topics skipped with
recorded reasons.

Full gate sweep over every published slug, re-run after the last gate change:

```
selfcheck            0 failures of 94
cross-dupe 45/2      0 sentences on 2 or more of 94 guides
lineup-overlap       0 pairs sharing 4+ picks, 296 distinct ASINs
asin-provenance      0 of 559 products attribute a figure wrongly
numeric-provenance   0 fabricated product figures
price compliance     0 problems: every dollar figure is its own guide's cap,
                     or a relatedGuides link title naming a capped sibling
voice gate           0 files
dashes, 【 brackets   0 files
typecheck, lint      clean
build                Compiled successfully + Finished TypeScript
```

`template-frame` is the one bar not met and it is recorded as a known
shortfall: writer B reached 0 at threshold 4 on 17 guides, writer C 41 on 20,
writer A 50 on 27, writer D 89 on 25, with nothing above 5 anywhere. The
residue is shared product facts about units that several guides legitimately
rank, plus the structural openers of `howWeEvaluated`.

### Cost, honestly

```
writer A   875k tokens   27 guides   3 repair rounds
writer B   596k           17          4
writer C   684k           20          2
writer D   798k           25          2
                          89 guides, about 2.95M writer tokens
```

That is roughly 33k tokens a guide against a first-draft cost of about 23k. The
difference is repair, and the largest single cause was the coordinator's own
prompt error offering "the record" as the replacement for "the listing", which
cost 234 hand fixes in writer A, 150 in writer B, 145 in writer D and 89 in
writer C, plus a second round when the gate was widened to the plural forms
after some guides were already registered.

### Skips, all accepted

| Slug | Reason |
|---|---|
| best-video-doorbell-for-apartments-without-existing-wiring | 4 real wireless doorbells; rest wired kits and mounts |
| best-portable-projector-with-built-in-battery | 3 real battery units; the Optoma sits only in the short-throw pool |
| best-kvm-switch-for-dual-monitors-under-30 | 3 real dual monitor switches under the cap |
| best-kvm-switch-for-dual-monitors-under-50 | 3 to 4 under-cap dual switches, one search added none |
| best-motion-sensor-for-garage-under-20 | 3 real hub sensors; rest spare parts, a bulb, a socket |
| best-motion-sensor-for-hallway-lights-under-20 | 5 real sensors, all 5 also in the under-30 lineup, so any valid lineup shares 5 of 5 |

The last is the best-argued skip on the project: a topic that cannot coexist
with its own sibling. Its base topic and the apartments base topic return to the
pool for a later wave with fresh keywords.

### Wave 3 is prepared and not spawned

Four lists of 10, 12, 14 and 14 with four axes briefs, every cluster and family
whole, 50 of 50 topics READY with no thin pools.

## Wave 3 spawned (2026-12-04)

Four writers, the owner's 12-per-writer split: E 10 (UPS constraint families),
F 12 (UPS gaming family, UPS bare caps, whole surge cluster), G 14 (whole
remaining docking-station cluster), H 14 (whole electric-blanket cluster).

### What changed in the prompts, and why

Last round's four writers each needed repair rounds for the same thing, so the
frame prevention moved from the end of the prompt to the top, before the
mechanics, with the per-writer figures quoted so the instruction carries its
own evidence: the Performance Score disclosure templated on 10 of 17, 12 of 20,
16 of 27 and 18 of 25 guides.

Six changes against the wave 2 prompts:

1. **Frame prevention first, with the rotation spelled out.** Writers are given
   a four-kind cycle for the excluded-user closer (a place doing something,
   advice naming another pick, a flat refusal, a clause inside a longer
   sentence) rather than being told to vary it.
2. **The banned phrase is stated with its plural forms and with the good
   version in full**, since the gate now enforces them and since last round
   proved that a writer handed a synonym uses the synonym.
3. **The two forbidden example sentences are described, not quoted.** Writer D
   reproduced both after reading them as examples, so writer F is told the
   shapes are forbidden and given the specific replacement instead.
4. **"A pick must do the thing in the slug"** is now in every prompt with the
   consequence stated: ship five and say the pool is thin rather than six with
   one off-class. Three writers made that mistake last round behind an honest
   label.
5. **Word target raised to 4,700 to 5,400 by the gate's count**, because last
   round several guides landed within 100 words of the 4,200 floor, which is
   brittle.
6. **Writers run `template-frame.mjs` themselves and are told to read the whole
   output rather than pipe it through `tail`**, which is the coordinator's own
   error from last round turned into an instruction.

Writer F is told which four mechanisms writer E owns and to cite rather than
rebuild them, and to write its surge guides first if E's pure-sine guide has
not appeared yet. Writer G is told that three docking guides are already
registered, that two of its slugs are capped siblings of a base it does not
own, and that the heat and two-power-figures arguments are spoken for.

---

## Informational guides: the first 90, 2026-12-07

Five HTML bundles sat in `guide infor/` and none had ever been imported, so the
whole `kind: "info"` path inherited from ChairAdviser was unexercised:
`scripts/info-guide-overrides.json` was `{}` and `data/guides/` held zero info
modules. 90 of the 120 articles are now live. What this round cost and what it
taught:

### Batch5's 30 articles were rejected, and the count was no clue

Batch5 reads as prose until you read two sections of the same article. Every one
of its 30 guides repeats one sentence skeleton with the section heading
interpolated into the blanks, about ten times each:

> "Compare impedance versus loudness while current-limited sources stays
> unchanged." ... "Compare sensitivity units while 32 ohm vs 300 ohm stays
> unchanged."

`grep -c "stays unchanged"` gives 10 on all 30 files and 0 on the other 80
articles. That is roughly 300 instances of one frame against a bar of 3 guides
per frame. The owner's decision was to drop the bundle rather than publish it.

**The lesson is the detection, not the verdict.** Its word counts, its CSV, its
internal link map and its content-gap summary all looked like the bundles that
were fine. Nothing in the metadata distinguished it. So: **read two sections of
one article from every new bundle before trusting any of its paperwork.** This
is section 4c's "check the drop reasons on a NEW category even when the count
looks fine", arriving in the content pipeline rather than the fetch.

### Every bundle disagrees with every other bundle

The importer was written against the first drop and worked on nothing else. The
four published bundles differ in all of: CSV column names and casing, whether
the CSV carries a category at all, whether it carries a meta description at all
(Batch4 carries neither, so 20 descriptions were written by hand), whether the
HTML has a metadata comment header, whether it is a fragment or a full
`<!doctype html>` document, and whether the body is wrapped in `<article>`.
The importer now normalises all of it and matches the HTML file by filename
suffix rather than by a comment header only one bundle has.

**Two bugs worth remembering, both the same shape as section 4b's gate bugs:**

- The body's own `<h1>` was being kept, and `InfoGuidePage` renders the title
  itself, so every page would have shipped two `<h1>` elements. The importer
  strips it now.
- `localImage()` derived the CDN prefix from the id's *shape* rather than from
  the host. An Unsplash id is usually all digits, so every Unsplash figure went
  looking for a `pexels-` file, found none, and had its whole `<figure>`
  dropped: 114 silent image losses reported only as a count. Same class as a
  gate that cannot parse a fraction, and caught the same way, by printing what
  was rejected rather than how many.

### A dead internal link is worse than no link

The drops cross-link against slugs this site does not serve, including Batch5's
now that Batch5 is gone. 35 of those resolve to a real sibling through
`linkAliases`. The rest are **unwrapped to plain text** rather than left
pointing at a 404 on our own domain. `/guide/all`, `/categories/<slug>` and the
top-level pages are real routes and are kept as they are, which an earlier pass
got wrong by folding `/categories/audio-video` into `/guide/`.

### The near-duplicate pairs are cross-linked, not cut

Dropping Batch5 resolved 9 of the 10 duplicate-topic collisions by itself, which
is the cheapest dedupe this project has had. Seven pairs remain, each a real
difference in angle (PoE standards against PoE budgets, mouse DPI against
polling rate, switch types against actuation force, RAID against 3-2-1,
navigation against suction, sealed HEPA against filter media). `crossLinkPairs`
in the overrides forces each to the front of the other's `relatedGuides`, so a
reader who lands on one is handed the other angle.

### Checks run, and what is not covered

Zero em dashes, zero voice-gate hits, zero literal `【`, zero hotlinked CDN
images, one `<h1>` per page, 90 of 90 in the sitemap, no doubled brand suffix,
no trailing-slash canonical, no `FAQPage` and no `AggregateRating`. A
sentence-level cross-dupe over the 90, and again over all 233 guides, reaches
**zero**: the only repeated strings are the importer's own file-header comments.

Six sentences were rewritten in the bundles themselves: five sourcing-narration
hits ("the spec sheet", "the listing") and two product prices. The dollar
figures that remain are a subscription fee and vacuum-bag running costs, which
are not Amazon product prices and are the point of the paragraphs they sit in.

`cross-dupe.mjs`, `near-dupe.mjs`, `template-frame.mjs` and both provenance
gates all read `scripts/clone/specs/<slug>.json`, which an info guide does not
have, so **none of the five gates sees an info guide.** The checks above were
run by hand. Porting the gates to read a `kind: "info"` module is open work and
the next info round should not go out without it.

Also worth knowing: the project's voice gate matches `the record`, which
false-positives on "the recording", "the recorder" and a DNS record. Five hits
in this round, all false. Section 4c's "a rule you enforce by grep is only as
wide as the grep" cuts both ways.

### One flaky build

The first clean build after registering all 90 failed with 28 Turbopack errors,
every one a Google Font resolve failure: `next/font/google queries have exactly
one entry`. It reproduced twice, cleared with the registry reverted, and then
**passed at the same 233 entries** after bisecting up from 45. It was not the
content and not the registry size. If it reappears, bisect before believing it,
and do not read a font error as a symptom of guide count.

## Wave 4 (2026-12-07)

**101 guides registered, 6 skipped with reasons, 107 topics planned.** Taken
from the plan's waves 4 and 5 whole plus wave 6's pet-camera cluster, every
cluster boundary and every capped family intact.

| cluster | shipped | skipped |
|---|---|---|
| wired-headphones | 21 | 0 |
| nvme-ssd | 14 | 3 |
| toaster-oven | 16 | 0 |
| laptop-cooling-pad | 13 | 1 |
| surge-protector | 11 | 0 |
| robot-mop | 13 | 1 |
| pet-camera | 13 | 1 |

### Stage A saved 19 of 107 pools before a token was spent

Five of the seven clusters carried a predicted junk collision, all five found
from `junk.mjs` before the fetch by the section 4c procedure. Measured against
what would really have happened, with no profile and the topic's own
`categorySlug`:

```
1,596 candidates. Kept without the fix 1,079, with it 1,530.
19 of 107 pools under the 4-item floor without it, 2 with it.
```

- **robot mop** is a "Robot Vacuum and Mop Combo" and smart-home rejects
  `robot vacuum` on purpose. 9 of 14 pools would have died.
- **surge protector** is a power strip, and the plan files carry no
  `junkProfile`, so wave 3's bug was queued to repeat exactly. 6 of 11.
- **nvme ssd** is sold as a laptop upgrade and networking-storage rejects
  `laptop`. 4 of 17, including the topic named for the laptop.
- **wired headphones** title themselves "for PC Laptop". 101 items.
- **laptop cooling pad** IS a laptop stand with fans, and an unknown profile
  falls through to the audio-video default, which rejects `laptop` too.

Both survivors were the keyword rather than the market, and both were rescued
by a product-shaped retry: `sustained-writes-without-a-dram-cache` 0 to 28 on
"dramless nvme ssd", `scrubs-rather-than-drags` 0 to 23 on "spinning mop robot".

Four clusters had fewer distinct products than lineup slots, which forces
`lineup-overlap` failures no swap can fix. Broadened with rotating brand and
attribute keywords: toaster-oven 57 to 100, laptop-cooling-pad 47 to 85,
robot-mop 79 to 117, pet-camera 68 to 117 distinct products.

```
phrase changes   waves 1-3 corpus: 2,799 candidates, 0 verdicts changed
                 wave 4: 932 verdicts changed, each checked by hand
```

Ten phrases were tested and REJECTED because they matched real products, and
that list is in `junk.mjs`: "ear pads" hit the beyerdynamic DT 770 PRO,
"crumb tray" and "baking pan" hit real toaster ovens, "slice toaster" hit 12
mostly-real ovens, "pizza maker" hit a real Hamilton Beach oven, "mop pad" hit
real Roomba Combos, "pet feeder" hit a real camera-plus-feeder.

### The defect that cost three repair rounds was mine

No cluster brief named the **`underCap`** flag, so writers read `priceTier`,
which is only a relative label inside a pool that was never price-filtered.
**50 over-cap picks shipped across 17 guides**, one at 276 per cent over its
cap, and in the worst case all six picks in a guide titled "under $50" were
over $50. No pool was thin: each held 7 to 13 under-cap items.

A writer then corrected the correction. The raw `underCap` count is not a
lineup: in the NVMe pools most under-cap items were heatsink covers, screw
kits, Xbox cards, adapters and Gen3 drives. One pool had 7 under-cap items and
**0 rankable drives**. That turned three slugs into skips rather than repairs.

The audit now prints nothing across all 101 guides, and `underCap` is a
standing section at the top of the lessons file.

### Template frames must be measured over the WAVE's list

Four cluster repairs each took their own cluster to 0 frames and all four were
honest. Measured over the wave's 101-guide list, the same wave carried **62
frames at threshold 4**, with single windows on 13 and 12 guides. Every cluster
held 3 or fewer instances; the frames are CROSS-CLUSTER, because every writer
read the same brief and reached for the same sentence for the same mandated
thought. A per-cluster run is a progress check and not the gate.

All seven worst were mandated sentences, not product facts, and two of them
were one thought in two shapes on 14 guides between them.

`scripts/clone/frame-locate.mjs` is new and is why this was tractable: it names
the sentences carrying each shared window plus a greedy hitting set, where
`template-frame` names only the frame. A frame is a 6-word WINDOW and the gate
collapses overlapping ones, so "21 frames" was really 52 windows across 134
sentences.

`opening-repeat` is a separate gate that the frame work reshuffles. It failed at
20 guides on one prose opening and needed its own pass.

### "feature text" was the THIRD synonym for one banned construction

Found by a frame-repair writer reading sentences, not by the gate. **48
occurrences across 22 guides**, reaching back into two guides published in
waves 1 to 3. The sequence is now on record three times: "the listing" was
banned, writers were handed "the record" and shipped 456 of it, the gate
learned "the record", writers reached for "feature text". `selfcheck.mjs` now
also matches feature text, feature bullet, product listing, in the features,
its own listing and the maker's listing, and deliberately NOT a bare
"features". **Expect a fourth.**

### Both provenance gates learned the European comma decimal

A writer was flagged on a 17.3 inch figure and pushed back with the record
quoted. It was right: the KLIM Wind record prints "17,3 18 and 19 inches", so
the gate read 17 and 3 as separate numbers. Ninth gate bug of the only shape a
gate bug has ever had here, and the first to be caught by a writer's pushback.

### Research files are hypotheses, and four writers falsified one

- `robot-mop.md` claimed mop lift appears at the $250 tier. No pick under that
  cap publishes one; it first appears at $400.
- The same file called the 10000rpm mini mops scrubbers. **10000rpm is a MOTOR
  speed and no pad speed is printed**, which is the same error as ranking mops
  by Pa.
- TKENPRO's cloud is not wholly paid: 7 days free, 30 day history is the
  upgrade. A subscription claim needs reading per SKU.
- An Elelink record does state 2.4GHz only, where a half-finished spec said no
  band was given.

### Final gate results, 101 guides

```
cross-dupe, wave          0
cross-dupe, whole set     0 over all 244 specs
near-dupe                 0 pairs, 17,519 sentences compared
asin-provenance           0 of 591 products
numeric-provenance        0 fabricated PRODUCT figures
template-frame            ok at thresholds 4, 5, 6 and 8
opening-repeat            6 and 6, both sections pass, limit 6
lineup-overlap            0 pairs sharing 4+, across 244 guides
price-cap audit           0 picks over cap
voice gate, wave 4        0 on every pattern including the widened ban
em and en dashes          0
full-width brackets       0
typecheck                 clean
lint                      clean, 15 pre-existing warnings
build                     Compiled successfully, Finished TypeScript, 101/101 pages
affiliate tag             58,624 links on electroguides-amz-20, 0 on the old tag
```

### One accepted residue

`best-wired-headphones-for-nintendo-switch-under-50` ranks the Turtle Beach
Airlite Fit third of six, and its record carries **no price at all**, so
`underCap` is "unknown" rather than false. A re-fetch confirmed the field is
genuinely empty upstream. It is a real, on-topic Switch headset and it is not
known to be over the cap; the standard enforced across all three repair rounds
is that nothing KNOWN to be over cap ships. Removing it would mean rewriting 43
mentions to drop a legitimate product because Amazon omitted a field. Recorded
here rather than fixed.

### Costs

14 writer and repair agents, never more than two at once. Throughput ran 3 to
17 guides per agent and the spread was explained: the agents that printed pools
narrow and ran `template-frame` every four guides got through two to three
times as many as those that printed full pools and gated at the end. Seven
writers independently measured the first draft landing UNDER the 4,200 floor;
the conversion is that a gate word count is about 0.72 of a naive count.

## Wave 6, laptop stands and smart home hubs (2026-12-08)

31 slugs attempted from plan wave 6, two clusters, two writers in parallel.
**27 registered, 4 skipped.** Plan wave 5 needed no work: 40 of its 45 slugs
shipped inside wave 4 and the other 5 are wave 4 skips.

### Both junk collisions were predicted from the phrase list, one was not

Section 4c's procedure paid for itself twice in one Stage A.

- **laptop stand.** `laptop stand` is a global `NOT_A_PRODUCT` phrase, so every
  pool would have emptied. Predicted before the fetch, profile written first.
- **The one the procedure missed: `mount compatible with`.** A doorbell-mount
  phrase, and the house style of this entire class is "Notebook Riser, Laptop
  Mount Compatible with Air, Pro, Dell, HP". It dropped **11 real stands**,
  the BESIGN LS03 among them, and it was found by printing `junkReason` per
  candidate, not by the item counts. The lesson is unchanged and now has a
  tenth instance: expanding the product class's own name catches the collision
  the class NAMES, and only the drop reasons catch the one it merely resembles.
- **smart home hub.** A hub's title lists every device class it controls, so
  `smart plug`, `robot vacuum` and `smart tv` cannot be filter terms here. The
  profile carries its own `WRONG_CATEGORY` list for that reason, and the site
  has a `best-smart-plug` topic in a later wave, which is why the phrase is
  profile scoped rather than global.

```
phrase changes   waves 1-5 corpus: 5,622 candidates, 0 verdicts changed
books, global    2,004 kept titles corpus wide, 6 hits on "user guide" and
                 "for beginners 20", every one a Kindle or paperback guide
```

Five phrases were tested and REJECTED because they matched real products:
`laptop table` (the ElfAnt stand, whose title reads "Laptop Tablet"),
`standing desk converter` and `desk converter` (both hit the real Urmust
rotating stand through its feature text), `printer stand` (the real GleYo
stand) and `monitor riser` (the WALI, which does state a laptop riser and is
the writer's call, not the filter's).

The best phrase of the pass was `hub required`: 9 hits, every one a plug, bulb,
button, siren or sensor declaring in its own title that it is not the product.
That shape keeps earning its place.

### Writers read one of `opening-repeat`'s two sections and called it a pass

Both writers reported `opening-repeat` as passing. It prints **two** sections,
product descriptions and all prose fields, and only the first was passing: the
second failed at 9 guides on "A 17 inch laptop" and 9 on "A stand that is",
both writer A's. Nine of its openings began with a bare "A" plus a laptop or a
stand, which is one skeleton for the excluded-user thought that `template-frame`
cannot see because the windows diverge further along.

**Read every section a gate prints.** This is the `tail` lesson from wave 4
arriving by a different route: a gate's answer is the whole answer, and a
partial read carries the authority of a measurement.

### The over-cap defect repeated, and the audit caught it before registering

**Five picks were known to be over their cap** in four of writer A's guides:
the LOXP at $31.99 in three under-30 and under-20 guides, the Uncaged WorkEZ at
$36.67 and a TECKNET at $26.99 in two under-20 guides. Same defect as wave 4's
50-pick failure, found this time by the coordinator's own `underCap` audit
rather than three repair rounds later. Both desk-and-lap capped guides lost the
WorkEZ and no longer claim bed use; they point at the base guide instead.

The audit is cheap and it belongs in every wave: compare each capped guide's
picks against `underCap` in its own compact file, and never against `priceTier`.

### A pool can be exhausted at the cap, and Stage A is still the fix

`for-desk-and-lap-use-under-30` shared 4 of 6 picks with `best-laptop-stand-
under-30`, and the writer was right that a swap inside the pool just traded one
4-of-6 for another. Two `search.mjs` runs on lap-shaped keywords took three
desk-and-lap pools from 9 to 21, 23 and 11 real items and freed B0HH8K2VDF,
which is what let the pair fall to 3 of 6.

### The coordinator's own audit was wrong twice, in the two documented ways

Both are worth more than the defects they chased.

- **The excluded-user count.** A broad pattern flagged 83 of 159 products, a
  wider one 44, and reading ten of the flagged descriptions found the sentence
  present in nine, in wording no pattern covers: "an unwise one for a heavy
  machine", "a fixed riser frustrates", "keeps heavy gaming laptops off it",
  "I would put the money on the Nulaxy", "the Aeotec is the better answer".
  Writer A then checked the list and changed **3**. Acting on 83, or on 44,
  would have ordered dozens of sound sentences rewritten. Third time this
  project has recorded this exact failure.
- **A hyphen defeated the coordinator's grep.** The non-numeric claim audit
  reported the Echo Hub's PoE claim as unbacked across three guides, because it
  matched "poe" and "power over ethernet" and the record hyphenates it:
  "Use in-wall cable pass-throughs or a power-over-ethernet adapter (both sold
  separately)". Writer B refused the edit and quoted the record. It was right.
  **Ninth instance of the only shape a provenance bug has ever had here, and
  the second to be caught by a writer's pushback.** Order the re-read, never
  the deletion.

The non-numeric audit was still worth running: it cleared "Matter-certified" on
the Aeotec against a record reading "Certified for Matter, SmartThings, Z-Wave
Plus (V3 model only)", and confirmed the Hubitat C-8 Pro's Thread lines are
correctly NEGATIVE, saying it earns credit for Matter 1.5 and not for Thread.

### Frames reached zero on a single-pool list of 27

```
             before      after
frames @4      26          0
frames @5       1          0
openings     FAIL, 9     ok, 6
near-dupe     1 pair      0
overlap      1 pair       0
```

Writer B took its 10 from 26 frames to 7 in one round; writer A cleared the
rest. Both repaired by hand. Confirmation of wave 4's finding that frames are
cross-cluster: every frame was a mandated sentence, and the two writers reached
for the same skeleton for the same required thought from the same brief.

### Final gate results, 27 guides

```
cross-dupe, wave          0
cross-dupe, whole set     0 over all 421 guides
near-dupe                 0 pairs, 4,611 sentences compared
asin-provenance           0 of 159 products
numeric-provenance        0 fabricated PRODUCT figures, 4 arithmetic prose
                          figures kept as the comparison the reader came for
template-frame            0 at thresholds 4, 5, 6 and 8
opening-repeat            both sections pass, top at 6, limit 6
lineup-overlap            0 pairs sharing 4+, across 271 guides
price-cap audit           0 picks over cap
selfcheck                 27 of 27 clean, 4,239 to 4,710 words
SEO budgets               0 of 27 outside
page-compliance           27 pages, 0 issues
voice gate                0 on every pattern including all three banned synonyms
em and en dashes          0
typecheck / lint          clean, 15 pre-existing warnings
build                     Compiled successfully, Finished TypeScript, 451/451
affiliate tag             2,493 links on electroguides-amz-20, 0 on the old tag
```

### Brittle, recorded rather than fixed

`best-laptop-stand-under-100` at 4,239 words and
`best-laptop-stand-for-neck-pain-under-30` at 4,246 sit 39 and 46 words above
the floor. Outside the 30-word warning band, but they are the two guides where
the next edit is most likely to break a gate.

### Skips

Four, all recorded with their reasons in `scripts/clone/skips-b6.txt`. Three
are Z-Wave and local-control caps where the radio or the local statement does
not exist under the cap at all. The fourth,
`best-smart-home-hub-for-matter-devices-under-50`, was the coordinator's call
after reading two records: the fifth slot held a bridge whose own record says it
converts its own brand's Zigbee devices to Matter, so it cannot add a Matter
device, which is the one thing that slug promises.

### Costs

Two writers, never more than two at once, 17 and 14 slugs. Both reported 6 to 9
tool calls per article against a budget of 5, almost all of it `finish.mjs` fix
rounds, and both drafted UNDER the 4,200 floor again, confirming wave 4's
conversion of about 0.72 gate words per naive word. Four repair rounds each,
all by hand, no scripted rewrites.

## Waves 7 and 8 (2026-12-08)

Wave 7: streaming devices and smart locks, 39 slugs, **32 registered, 7 skipped**.
Wave 8: mini PCs, microwaves and smart smoke detectors, 49 slugs, **48
registered, 1 skipped**. Three writers, never more than two at once until one
finished.

### Four tools were wrong, and three of them had been wrong for waves

The writers were not the weak link in these two waves. The toolchain was.

- **`frame-locate.mjs` could not do the one thing it exists for, since wave 4.**
  `argv[3]` was read BOTH as the threshold and as the mode, so a numeric
  threshold fell through to the per-guide count branch and never named a
  sentence, while `guide <slug>` set `T = Number("guide") = NaN` and printed
  nothing at all. CLAUDE.md had credited it with naming carrying sentences
  since wave 4. **Two writers reported it as broken and both were right**; I
  told one of them to use it anyway. Fixed: arguments parse by shape.
- **The lean brief's word budgets were in the wrong unit, since wave 1.** The
  heading said sections sum to about 4,700 words; the gate window is 4,200 to
  6,000 and the gate counts 600 to 900 FEWER than a naive count. A spec written
  exactly to brief landed near 3,900 to 4,100 and failed its own floor. **Five
  consecutive waves reported first drafts under the floor** and every writer was
  told to expand, which is three to four extra `finish.mjs` rounds per article
  paid five times over for a defect in the instructions. Target is now 5,400
  naive, with the arithmetic written out.
- **`claim-provenance.mjs`, the gate I wrote in wave 7, checked ZERO claims
  across 16 microwave guides.** Its list had no kitchen term in it. A gate with
  nothing to say is not a pass. Twenty claims added.
- **No gate enforced section 4b's packaging-dimensions rule.** See below.

### The dimensions field, measured rather than assumed

Section 4b has said since the predecessor site that a product's `dimensions`
field is the packaging and the bullets are the specification. Both provenance
gates accept a figure found anywhere in the record, so the rule existed only on
paper. Writer E reported the gap after sourcing sizes that way itself.

Measured over the wave 8 mini PC corpus, on the 23 products stating a dimension
triple in BOTH places, after normalising millimetres and centimetres:

```
16 of 23 agree within 15 per cent     the field IS the product
 7 of 23 disagree, three ways:
   GEEKOM Air12   bullets 1.35 x 4.40 x 4.60 in, field 5.27 x 6.92 x 8.94
   MeLE Stick PC  bullets 0.52 x 2.00 x 5.10 in, field 2.60 x 3.20 x 6.60
                  ^ both plainly the shipping box
   Beelink S12    field reads 1.60 x 4.45 x 58.56     ^ corrupt
   KAMRUI, ACEMAGIC, Sharevdi   field SMALLER than bullets ^ another variant
```

So a field-only figure is wrong about three in ten, in either direction. My
first instinct was wrong: 49 flagged figures is not 49 fabrications, and
ordering them all deleted is the mistake 4b warns about. I scoped the repair to
the eight picks that ARE one of the seven disagreeing products plus the three
guides where size decides the ranking; the writer then cleared all 49 on the
tool's evidence, keeping bullet-sourced figures and asserting the absence in our
own voice. `dimension-source.mjs` now enforces it. **Across the published set,
1,003 of 3,762 size and weight figures come only from that field, 27 per cent.**

### The fourth synonym, and the construction that keeps coming back

**"the pool" is the fourth synonym for the banned sourcing construction.** Found
by writer D reading its own sentences, not by a gate, in "the nearest thing in
the pool". By then it had shipped about 60 times across six published clusters.
The sequence is now on record four times: the listing banned, writers handed
"the record" and shipped 456, gate learned it, writers reached for "feature
text", gate learned it, writers reached for "the pool". Added, with "the search
returns". **Tested and REJECTED from the gate: "the sample", whose every
occurrence in the corpus is a real audio term.**

### A defect class no gate can see

`best-smart-lock-for-airbnb` told the reader to "buy the Yale or the DK027", a
pick that had been swapped out of its own lineup. Every figure was sound, all
three provenance gates passed, cross-dupe and near-dupe were zero, and the page
recommended a product it does not rank. **A pick swap needs a grep over the
writer's WHOLE list**, because a cross-reference lives in a sibling product's
description as often as in its own. A raw ASIN printed in prose was found the
same way.

### My own audits produced seven first numbers and six were entirely false

This is the lesson 4b records once and these waves repeated six times, always in
the same mechanism: the record or the copy words it differently from my pattern.

```
audit                              first number   real
excluded-user sentence (wave 6)     83 of 159       3
non-numeric claims, PoE             7               0   hyphen: power-over-ethernet
non-numeric claims, Dolby Vision    11              0   negations + "D. Vision"
stale pick references               121             1   brand + next capitalised word
raw ASIN in prose                   192             1   191 were amazonUrl fields
kitchen claims (turntable, sensor)  2               0   "carousel", "Genius Technology"
safety claims, smoke cluster        5               0   all five DISPUTING the claim
voice gate, "the record"            43              9   34 were "the recording"
```

**Read four or five flagged entries before acting, every time.** Had I ordered
the deletions, we would have removed dozens of true sentences. The two real
finds in that table are worth the whole exercise, and both are invisible to
every script we had.

### opening-repeat fails at wave level in every wave that has writers in parallel

Three waves running. Each writer's own list passes; the wave's fails, because
writers read one brief and reach for one opening for one mandated thought.
Wave 7: 10 guides on two openings. Wave 8: 12 guides on "None of the six",
split 5-4-3 across three writers. This is a property of the brief, not of
writer skill. The cheap fix is to measure at wave level early and divide the
cut by share, which is what both waves did in ONE combined repair message per
writer rather than wave 6's four.

### Final gate results

```
                              wave 7        wave 8
guides registered                 32            48
cross-dupe, wave                   0             0
cross-dupe, all guides             0 of 481      0 of 529
near-dupe                          8 pairs       2 pairs
asin-provenance                    0             0 of 286 products
numeric-provenance                 0 fabricated  0 fabricated
claim-provenance                 254, 0 unbacked 533, 0 unbacked
dimension-source                   n/a           0 packaging-only
template-frame                     0 at 4,5,6,8  0 at 4,5
opening-repeat                     both pass     both pass at 5
lineup-overlap                     0 pairs/303   0 pairs/351
price-cap, SEO, page-compliance    0 issues      0 issues
selfcheck                          clean         0 of 48 failing
affiliate links                    1,401 own tag 2,098 own tag, 0 other
build                              511/511       559/559 pages
```

### Backlog, carried not fixed

```
"the pool" and "the records"   29 guides, about 71 occurrences, waves 1-6
packaging-only size figures    1,003 of 3,762 site wide, about 300 may be wrong
template frames, site wide     523 at threshold 4, 51 at 8
                               worst: "is the only pick here that" on 23 guides
```

The frame backlog grows every clean wave, because the brief mandates the
sentences that template. Both remaining items need a repair round of their own.

## Wave 9, LED strip lights and handheld vacuums (2026-12-08)

34 slugs, **34 registered, 0 skipped**. Two writers in parallel. **First wave
run under the owner's decision to drop the wave-level style repair round**
(CLAUDE.md 4a), so the frame and opening numbers below are accepted residue
rather than defects.

### A third prediction question: what does the product point AT

The collision procedure had two questions, what the class is CALLED and WHAT
SHIPS IN ITS BOX. Neither reached the biggest collision of this wave.

**"keyboard" dropped TEN real handheld vacuums.** The house style of the class
is "for Desk, Keyboard, Car & Crumbs", because a keyboard is what you point one
at, and the home-appliances list rejects the word. The Fanttik Slim V8 and V10,
the FAOGO and seven others were gone before the profile existed. So the third
question is: **what does this product act ON?** A phrase naming that matches
real products exactly as surely as one naming a thing the product HAS.

Two more, both dropping real products: "smart tv" killed the Govee RGBIC TV
backlight, which is the mirror image of the streaming-device collision (there
the sticks make a TV smart, here the strips stick to one), and the global
"cleaning kit" caught the Torlaist car vacuum, which calls its bundle one.

### The gates were wrong three more times, and one of them had nothing to say

```
claim-provenance, handheld vacuums   5 claims checked before the fix
```

That is the second consecutive wave where this gate was silent about a whole
cluster: it did not know the word HEPA, while writer I's brief told it the gate
would check its HEPA claims. **When a wave opens a category, add its claim words
BEFORE the audit runs, not after.** Fourteen claim types added; the count went
5 to 156 and found exactly one real defect.

Three false-positive rounds, taking the tally of my own first numbers to eleven
checks and nine entirely false:

- `dimension-source` flagged a screen-size range the record's own TITLE states
  ("LED Lights for 32-65 Inch TV") because it read only the bullets and the
  packaging field. 20 became 17. The gate now reads the title.
- `claim-provenance` flagged a washable filter against a record reading "The
  HEPA filter can be washed and reused", a wet/dry claim against "picking up
  small liquid spills", and a motorised tool against "motorized pet hair tool".
  The records used a verb or an extra word where the patterns wanted the
  adjective. 7 flagged in the vacuum cluster, 6 of them mine.
- `claim-provenance` flagged "750lm/m" because `\blm\b` finds no word boundary
  between a digit and a letter.

**The one real defect in 352 asserted claims:** an AHNR filter row reading
"washable HEPA-labelled" where the record says nothing about washing anything.

### Packaging weights, and why the axis decides

`dimension-source` found 86 of 209 size figures in the vacuum cluster sourced
from the packaging field, against 20 of 141 in the strips. The difference is
not writer care, it is the corpus: these vacuums print no weight in their
bullets and the strips print lengths in their titles.

Only the weight-led guides were repaired, because that is what the kept list
asks: a packaging figure matters where it decides a ranking. The three
`for-stairs` guides and `best-cordless-handheld-vacuum` lost every
packaging-sourced weight, and with them two badges that had claimed "lightest"
on a shipping figure. The remaining 64 are detail in guides where weight ranks
nothing. In the strip cluster all 17 remaining are reel weights, which decide
nothing at all.

### Accepted residue, the first wave under the new policy

```
template-frame, wave list   48 at threshold 4, 4 at 6, 0 at 8
opening-repeat              FAIL at 8 guides, both sections
near-dupe                   4 pairs, all shared product facts
```

Writer I reached 42 frames at 4 by hand from a start of 65 and stopped there.
Writer H reached 0 on its own 18. The wave figure of 48 is mostly cross-writer.
Under the old process this would have cost one to four more agent rounds; the
owner has judged that not worth paying, with the cost stated.

### Final gate results

```
guides registered                 34
cross-dupe, wave                   0
cross-dupe, all guides             0 of 563
asin-provenance                    0 of 204 products
numeric-provenance                 0 fabricated
claim-provenance                 352 asserted, 0 unbacked after the fix
dimension-source                 0 in any weight-led guide
price-cap                          0 over cap
selfcheck                          0 failures, none brittle
page-compliance                    34 pages, 0 issues
affiliate links                1,496 own tag, 0 other
build                            593/593 pages
```
