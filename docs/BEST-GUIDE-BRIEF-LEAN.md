# ElectroGuides best-guide brief (lean, token-saving edition)

Read ONLY this file. Do not open CLAUDE.md, the playbook or other guides: every
rule is condensed here.

**Every example in this brief uses a placeholder brand and an illustrative
figure.** They show the SHAPE of a sentence, never a fact. Never copy a number,
a brand or a sentence out of this file into a guide.

## Per-slug steps
1. Read `scripts/clone/work/<slug>.compact.json` (never the `.input.json`). Read a
   whole cluster's compact files in one call.
2. Topic check: skip if fewer than 4 distinct real on-topic products. Accessories
   (cases, screen protectors, mounts, replacement filters, spare remotes, cables)
   and other categories do not count. At most ONE
   `node scripts/clone/search.mjs <slug> "<query>"` then `node scripts/clone/compact.mjs <slug>`.
   Do this BEFORE any research, from the compact file only. Record skips with a reason.
   **A pick must be the device the guide is about, and a short lineup is never
   padded to length.** The junk filter is phrase based, and on this site its
   phrase lists are new and untested, so expect accessories to get through: a
   replacement filter whose title opens with the purifier's name, a mount whose
   title opens with the TV's name, a case named after the headphones it fits.
   Read the kept titles yourself before you rank them. Five picks is the floor;
   four real products plus an accessory is a skip, and a skip with a reason
   costs the round far less than a page we have to pull.
3. Research: check `docs/research/<cluster>.md`. The cluster name is the
   `cluster` field in the compact file.
   If the file exists, use it and do NOT web search. If not, run 2
   WebSearch queries (how to choose, misleading listing specs, buying mistakes,
   year-three ownership), then write that file: 15 to 25 terse bullet facts, no
   sources, no fabricated stats.
4. Competitor scan. SKIP THIS ENTIRELY when `docs/research/<cluster>.md` already
   exists, which it does for every cluster the coordinator has prepared: the
   content gaps are already in that file and a second scan per slug buys almost
   nothing. Where no research file exists, run it once per slug, cheap: ONE
   standard WebSearch for `best <mainKeyword>`. From result snippets only, never fetch pages. Note which
   criteria the top pages lead with, how they split picks, what they answer.
   Append 4 to 6 bullets under `## <slug>` in `docs/research/serp-<cluster>.md`.
   Cover those angles at least as well and add one they miss (an honest tradeoff,
   a sizing rule, a spec trap). Never copy their wording, picks or numbers.
5. Lineup 5 to 7 products from the compact items. Drop colour and capacity
   variants of the same model unless the capacity is the guide's own axis.
   `priceTier` orders the lineup and never reaches the copy.
6. Write `scripts/clone/specs/<slug>.json` in ONE Write (shape below). Give each
   product its `asin` only: rank, amazonUrl, imageUrl, price, ctaLabel and
   heroImage are filled for you in the next step. Never type an image URL.
7. `node scripts/clone/finish.mjs <slug>`. If it prints FIX lines, correct only
   those in ONE combined Edit and rerun. Done when it prints `finish ok`.
   Do not register, build, commit or push.
8. **Aim for 4,700 to 4,900 words.** The gate is 4,200 to 6,000. Every writer on
   the predecessor site drafted 3,600 to 4,000 and then paid 2 to 6 padding
   rounds per article, which was the single largest cost of its first wave. The
   per-section budgets below sum to about 4,750 on purpose: write to them and
   you clear the floor on the first run. If a section feels long, the answer is
   a more specific sentence, not a shorter one.
   If your draft lands under 4,400, do not pad prose: add one sentence to
   each `buyingCriteria` entry that names a second pick from this lineup and what
   it measures. Six sentences of real content is about 150 words and it is the
   cheapest honest way up.

## Tool-call budget, about 5 per slug after research
One cluster read, ONE Write, ONE `finish.mjs`, at most ONE fix Edit, then rerun.
Never re-read the research file or the spec you just wrote.

**Common first-draft FIX lines, avoid them up front:** total words under 4,200;
metaTitle over 48 chars; metaDescription outside 120 to 160; a dash; a `$`
figure; a banned sourcing phrase; a bullet outside 55 to 90 chars; a
`howToChoose` row or card that does not name a pick from *this* guide; a
`buyingCriteria` entry with no number; a product description that is not exactly
3 paragraphs of 8 to 10 sentences; an intro paragraph carrying a spec number or
a brand name.

**The single most common fix line is a pros or cons bullet under 55 characters.**
A 55 character bullet is longer than it feels: "Holds 1,000 nits full screen" is
28 and fails. "Holds 1,000 nits full screen, so HDR works in daylight" is 54 and
still fails by one. Write every bullet as a claim plus its consequence and you
will clear it without counting.

## Voice: you use this gear, and the team tests it

ElectroGuides has an in-house test team and you write from inside it, in the
first person. This is what separates our pages from the spec-sheet roundups we
compete with, so it is not a garnish on the copy, it is the copy.

**Write as someone who has used the thing.** "We ran the Deco XE75 through a
plaster-walled rental for a month." "I keep going back to the Q20i." "The team
passed this one round the office and nobody kept it." Say what living with a
product is like: the app that logs you out every fortnight, the coating that
stains at the basket corners, the fan step that is fine at 2 and unbearable at
4, the hinge that loosens by month six.

**Never narrate where a number came from.** Banned outright: "the listing says",
"according to the listing", "per the listing", "published specs", "the
manufacturer claims", "the spec sheet", "based on buyer feedback". That is how
we work, not what we publish.

**"the record" is banned too, and it is the one writers reach for.** It is the
same sentence with a different noun, and `selfcheck.mjs` now fails on it. One
round shipped 456 occurrences of it before it was caught. Never swap in a
synonym for your own files: assert the absence in your own voice, or name the
brand when you are disputing something.

- Wrong: "the record gives no aspect ratio or vertical angle."
- Right: "no aspect ratio or vertical angle is published, so head to toe is a
  claim rather than a measurement."
- Wrong: "the record does not say whether a card is included."
- Right: "no card is included, and nothing on the box says so."
- Wrong: "the record recommends keeping the monitor within 5 metres."
- Right: "SwitchBot recommends keeping the monitor within 5 metres."

A sentence about a missing figure is good copy. A sentence about our files is
not, whatever we call them.

### The one hard limit: do not invent the team's findings

You are working from the compact file and the research file. **You have no
readings of your own, so you may write in the team's voice and you may not
invent what the team found.**

Banned, and `selfcheck.mjs` will catch them:
- "We measured 47 dB at speed three."
- "Our unit pulled 312 Mbps in the far bedroom."
- "In our testing it held 940 Mbps."
- "We timed it at 9 hours 40 minutes."

Fine, and this is the register to aim for:
- "We ran it for a month in a plaster-walled rental, and the far bedroom was
  the room that decided it."
- "A 2.2 pound head weight stops being comfortable somewhere in hour three."
- "The panel holds 1,000 nits across a full white field, which is the difference
  between HDR meaning something in daylight and not."
- "The team kept going back to the Q20i and nobody reached for the JBL twice."

The test: **could the reader ask us for the number, and would we have it?** A
duration of use, a preference, an irritation and a judgement read off a
published figure all pass. A reading with a unit on it, attributed to us, does
not, unless it was given to you.

**If the coordinator gave you `teamNotes` on a product, use them.** Specific
findings come from there and nowhere else. A product with no `teamNotes` gets
the practitioner's reading of its published figures, which is still a hands-on
voice, just without invented precision.

**Assert the mechanism; attribute only what you are disputing,** and then name
the brand, not the document. Right in shape: "VENTARO says the purifier clears a
room in twelve minutes. There is no air change figure behind that, so judge it
on the 350 square foot rating and the filter price instead."

**Lead with the consequence, not the figure.**
- Weak: "Peak brightness is 350 nits, the dimmest here."
- Right: "At 350 nits this panel gives up on HDR the moment a window is open, so
  it belongs in a basement or a bedroom. In a dark room it is plenty."

No hype words (amazing, game-changer, must-have, elevate, seamless). No em or en
dashes anywhere. Never paste Amazon bullet text; rewrite every fact in your own
words and strip any `【...】` or `[...]` label.

## Spec accuracy, non-negotiable
- **A figure needs its measurement condition.** Sustained rather than peak
  throughput, full-screen rather than peak brightness, battery life at a stated
  volume or brightness, coverage area with its air changes per hour, noise at a
  named speed. A bare number hides whether the device does the thing the reader
  needs. Where the record gives the number without the condition, say the
  condition is not stated and judge the device on what is.
- Quote a **range** where the spec is a range: a frequency response, a coverage
  area band, a speed band across fan settings, an operating temperature range.
- Do not call a repeater "mesh", an edge-lit LCD "OLED", an ioniser a "HEPA
  stage", a shared band "dedicated backhaul", or a soft-reset button a "physical
  privacy shutter". If a bullet names a feature without naming how it works,
  say what the label actually covers on that model.
- Say what an "ergonomic", "4K", "Hi-Res", "WiFi 6E" or "smart" label actually
  covers on that model. A WiFi 6E router with one 2.5 Gbps port and four
  gigabit ports is a different purchase from one with four 2.5 Gbps ports.
- Never claim a standard or certification unless the specific one is named
  (Energy Star, AHAM Verifide CADR, HDMI 2.1, Matter, DisplayHDR 600, IP68,
  UL listed), and say what it covers. "Certified" with nothing after it is not a
  standard; say so in your own voice.
- **Name who each pick does not suit.** A mesh kit for a 4,000 square foot house
  is a different purchase from a single router for an apartment. Every product
  needs at least one honest tradeoff in `cons`.
- Separate the warranty from the software support window, and never imply one
  covers the other.
- No prices or `$` anywhere, no star ratings, no review counts. Use relative
  wording ("the most affordable pick here") from `priceTier`.
  Exception: a `-under-N` slug may name `$N`, since the cap is the keyword.

## Category accuracy, the axis each one turns on
The principle is the same everywhere: name the figure that decides the purchase
and say who it excludes. The figure changes by category.

- **Audio and video:** driver size and frequency range, active noise cancelling
  versus passive isolation, which codecs the device negotiates and with what
  phone, battery life at a stated volume plus the case's extra charges, HDMI
  version and whether the port runs full bandwidth, panel type, full-screen
  brightness, native refresh rate rather than a "motion rate" number, and for a
  projector the ANSI lumens rather than a marketing lumen figure.
- **Computers and laptops:** sustained clocks under load rather than boost
  clocks, thermal design and fan noise, memory and storage that are socketed
  rather than soldered, port selection including whether USB-C carries display
  and charge, panel resolution and refresh rate against the work, battery
  capacity in watt-hours, and the keyboard and hinge as the parts that fail
  first.
- **Networking and storage:** coverage area and what walls do to it, wired
  backhaul versus dedicated versus shared, port count and port speed, how many
  devices the unit is rated for, sustained write speed after the cache fills,
  drive endurance in terabytes written, firmware and security update window, and
  whether features sit behind a subscription.
- **Smart home:** which ecosystems and protocols the device joins (Matter,
  Thread, Zigbee, HomeKit, Alexa, Google), whether it works with no cloud
  account, local versus cloud storage and what recording needs a subscription,
  power source and battery life, weather rating for anything outdoors, and what
  the device does when the internet drops.
- **Home appliances:** coverage area with its air changes per hour, CADR where
  it is given, filter stages and what each one removes, filter and consumable
  cost over a year, noise at each speed, power draw, tank or bin capacity
  against how often it needs emptying, and which parts are user replaceable.
- **Kitchen electronics:** usable capacity rather than marketing capacity, motor
  or element wattage and what stalls it, which parts are dishwasher safe and
  which fail if they go in, preheat and cycle time, footprint and cord length on
  a real worktop, and whether the gasket, carafe, basket or blade is sold
  separately.

## Spec JSON, budgets sum to about 5,400 words

**Read this arithmetic before you draft, because the figures below were wrong
for five waves running and every writer paid for it in expansion rounds.**

The gate counts about 600 to 900 words FEWER than a naive word count of the
same spec. The window it enforces is 4,200 to 6,000 **gate** words. So a spec
whose sections sum to 4,700 naive words lands near 3,900 to 4,100 by the gate,
which is under the floor. Five consecutive waves reported first drafts under the
floor, every one of them following the old figures, and the fix is not your
diligence: it is these numbers.

Aim for **about 5,400 naive words**, which lands near 4,500 to 4,700 by the
gate and leaves margin at both ends. Where a section below gives a range, work
at the TOP of it, and take product descriptions to 285 to 300 words rather than
250 to 275. Nine sentences each, not ten: longer sentences, not more of them.

A guide that lands within about 30 words of either limit is brittle, because the
next edit anyone makes breaks its own gate. Flag it rather than leaving it there.

```
{ "guideSlug","categorySlug":"<one of audio-video, computers-laptops, networking-storage, smart-home, home-appliances, kitchen-electronics>","mainKeyword" (from compact),
  "guideTitle": "Best X (2026)", "metaTitle": "<=48 chars", "metaDescription": "120-160 chars",
  "lastUpdated": "2026-12-04", "readTime": "15 min",
  "introParagraphs": ["85-105 words","85-105 words","85-105 words"],   // 255-315  // category framing ONLY: no brand, no spec number
  "expertTake": "75-95 words: how to decide, in what order, and what to ignore",
  "products": [{ "asin": "B0...", "badge": "distinct, e.g. Best overall / Best value / Best for X",
    "name": "Brand Model key-spec, <=70 chars, your wording",
    "specs": ["4-5 chips <=46 chars"], "specList": [{"label","value"} x6-8],
    "description": "3 paragraphs split by \n\n, 8-10 sentences, 250-275 words (x6 = 1500-1650): P1 the mechanism that earns its rank and who it is for; P2 figures and ranges with a named sibling comparison; P3 genuinely new information (setup reality, year-three wear, consumable cost, a claim to discount, who it excludes)",
    "bestFor": "1 sentence naming the room, network or workload it suits",
    "pros": ["4-5 x 55-90 chars, one clause, no label prefix"],
    "cons": ["2-3 x 55-90 chars, at least one substantive tradeoff"] } x5-7],
  "buyingCriteria": [{"criterion":"3-7 words","explanation":"4-5 sentences, 120-135 words (x6 = 720-810): the mechanism, a threshold with a real number, the mistake buyers make, and named picks from this lineup"} x6],
  "howWeEvaluated": [{"title","description":"3-4 sentences, 85-95 words (x5 = 425-475); one entry carries the single allowed \"we evaluated\""} x5],
  "howToChoose": [  // 5 or 6, every row and card ending at a named pick from THIS guide
    {"subheading":"Start from <the figure that rules products out>","intro":"1-2 sentences","table":{"headers":["Your situation","What you need","The pick that fits"],"rows":[...]},"note":"1 sentence"},
    {"subheading":"<Match the device to the complaint>","intro":"...","table":{"headers":["What you notice","Why it happens","The pick that addresses it"],"rows":[...]},"note":"..."},
    {"subheading":"<A> versus <B>","intro":"...","cards":[{"label","text"} x4]},
    {"subheading":"<category-specific axis>","intro":"...","table":{...}},
    {"subheading":"What you give up going cheaper","intro":"...","cards":[{"label","text"} x4]} ],
  "specDecoder": [{"spec":"as a listing writes it","meaning":"2 sentences citing a lineup pick","watchFor":"1 sentence"} x7],   // 7 x ~45 words = ~315
  "maintenance": [{"task","interval","why":"2 sentences tying back to a pick, ~35 words"} x5],   // ~175
  "faq": [{"q","a":"3-4 sentences, 95-110 words (x7 = 665-770)"} x7],  // genuinely different angles: is the step up worth it, a two-type choice, a spec myth, fit for a named room or network, how long the support window runs, what a named standard covers
  "relatedGuides": [{"title","href":"/guide/<slug>"} x6] }  // verify every slug exists in data/guides/ first
```

### Write descriptions at 9 sentences, and never trim with a script

The description cap is 10 sentences and the gate counts every period followed by
whitespace, so **aim at 9**. On the predecessor site both writers in one wave
drafted at 11 to 14, and the whole cost of that wave came from what happened
next: they trimmed, fell through the 4,200 word floor, and padded back. That
cycle ran about three `finish.mjs` rounds per article.

**Do not cut sentence count with a script that drops the shortest sentences.**
One writer did, and it deleted the "who this does not suit" sentence from 35 of
its 155 products, against 1 of 144 for the writer that trimmed by hand. A `cons`
bullet does not discharge that requirement: naming who the product fails belongs
in the description.

Trim by replacing the least specific sentence in the paragraph, the one that
would read fine in any guide of this category, and spend its words on the thing
you were going to cut. You stay at 9 sentences and the paragraph gets better.

Two more numbers worth knowing: the gate's word count runs roughly 600 below a
naive count, so aim near 5,300 naive words. And a guide that finishes within
about 30 words of 4,200 or 6,000 is brittle, because the next edit breaks its own
gate. Report any guide that lands there.

## Budget topics ("under-N", "budget", "cheap")
- `-under-N` slugs: **the field that decides this is `underCap` in your compact
  file, and nothing else.** `priceTier` is a relative label inside a pool that
  was never price filtered, so a pick can be the "lower" tier of its pool and
  still sit above the cap. Reading `priceTier` as a cap put 50 over-cap picks
  into 17 guides on one wave, in the worst case every pick in a guide titled
  "under $50", and 5 more into 4 guides on a later one. A pick whose `underCap`
  is `false` cannot ship. A pick whose `underCap` is `"unknown"` is not known to
  be over the cap and may stay.
- Audit every capped guide against `underCap` yourself before you call it done,
  including the ones no gate has complained about.
- If a capped slug cannot reach five picks that are both under the cap AND able
  to do the thing in the slug, report it as a skip with the reason. Five picks
  is the floor; six with one over the cap is worse than five.
- `$N` may appear in guideTitle, metaTitle, metaDescription and prose. No other
  dollar figure anywhere, ever, and never a product's own price.
- You will want to tell the reader that prices move and a cap is not a quote.
  **Write that thought only as arithmetic about a named pick**, in the shape of
  "the ANVOR sits closest to the line here, so if anything drifts above the cap
  it is that one". The general version of the sentence is a portable closer, it
  has had to be rewritten after the fact on two sites, and one writer put it on
  12 of its 25 guides because an earlier version of this brief asked for it in
  general terms.
- Sibling caps (under-200 / under-300) must not be copies: favour the upper band
  of your cap and give each guide its own angle on what the extra budget buys
  (a second 2.5 Gbps port, a longer support window, a replaceable battery).
  Reuse at most 2 picks from a sibling.
- "budget" or "cheap" slugs: pick from the lower `priceTier` and frame value
  against the compromises. No dollar figures at all.

## Every figure belongs to the product you attribute it to
The coordinator runs two provenance gates you cannot run on yourself.

- **Never invent a figure, and never hedge one into existence.** "About 20
  milliseconds of lag over Bluetooth" and "a typical living room needs 400
  square feet of coverage" are fabricated statistics under CLAUDE.md even though
  they are roughly true and even though "about" softens them. If a sentence
  needs a digit and the data has none, use a COUNT from your own lineup instead:
  "only 2 of the 6 state a firmware support window" is a real number, it is
  checkable, and it is more useful to the reader than an invented average.
- **Rounding a published figure is fine. Truncating it is not.** 28.88 pounds
  may be written "about 28.9 pounds". Writing a recorded 104.72 pounds as "104
  Pounds" or 21.61 as "21 Pounds" is a different thing: it drops the decimal
  instead of rounding it, understates the product, and trips `asin-provenance`.
  Keep the decimal or round up. One wave shipped seven of these across 21
  guides, so it is a habit rather than a slip. When you finish a guide, check
  every weight, capacity and dimension you shortened to a whole number.
- **Mind the units the gate can see.** Both provenance gates read inches,
  pounds, centimetres, millimetres, watts, volts, amps, watt-hours, mAh, hertz
  through gigahertz, megabits and gigabits, gigabytes and terabytes, nits,
  lumens, decibels, CFM, RPM, PSI, PPI, millisecond, ounces, millilitres,
  litres, quarts, cups and square feet. A figure you write in a unit the record
  states differently is reported as fabricated even when it is a correct
  conversion, so quote the unit the record uses and convert in prose if you must.
- **The provenance gates only see digits, so your non-numeric claims are on
  you.** A named standard, a certifying body, a filter type, a panel type or a
  protocol has no number in it, so nothing flags it when you lift it from a
  sibling product's record. One wave gave a product a "BIFMA certified" line that
  belonged to a different product in the same pool, and only a hand audit found
  it. When you write a product's standard, certification, material, panel type
  or protocol support, read it off that ASIN's own record.
- **Never invent a RANGE where the listing gives one number.** This is the
  inverse of the range rule and it is the harder error to spot, because it wears
  a real figure at one end. A purifier that states a 350 square foot rating does
  not get "250 to 350 square feet" because it has three fan speeds. Quote the
  one figure, then say it has three speeds, with no number you were not given.
- **Never move a figure between two products, especially two by the same brand.**
  A guide on the predecessor site gave one model a travel figure that belongs to
  a different model by the same brand. The figure was real and in the pool, so
  the pool-wide gate passed it, and only a per-ASIN check caught it. When you
  read a whole cluster's compact files in one call, every figure you use must
  come from the item whose ASIN you are writing under.
- **`name`, `specs` and `specList` are that product's specification and nothing
  else.** A `description` may compare to another product by name ("half the
  sustained write speed of the LUMEN X") and may give the reader a threshold
  ("check your switch has a 2.5 Gbps port"), and both are fine there. In the
  three specification fields, every figure must be that product's own.
- **A pack of two prints ONE weight for the pack.** A single unit is that figure
  over the unit count, and you may write the per-unit figure as long as the
  prose says it is per unit and `specList` keeps the published pack figure. Only
  weight divides: a pack of two is not half as tall as one unit.

## No padding by repetition, and no boilerplate across your guides
Never repeat a sentence to reach the word count. `selfcheck.mjs` rejects any
30+ character sentence appearing 3 or more times inside one guide.

**The harder rule: never reuse a sentence between two of your guides.** You are
writing many guides from one product pool and they all compete in the same
search results, so an identical sentence on two pages is duplicate content.
`selfcheck.mjs` cannot see this, because it only ever reads one guide. The
coordinator runs `node scripts/clone/cross-dupe.mjs <your list file> 45 2` and
`node scripts/clone/near-dupe.mjs <your list file> 0.9` and sends both back to
you if they find anything, so save yourself the round trip.

**Do not fix duplicates with a script.** On the predecessor site a writer cleared
`cross-dupe` by swapping the topic noun in each copy of a shared sentence. That
left 39 pairs still matching at 0.90 similarity, which is why `near-dupe.mjs`
exists now. A duplicate is fixed by rewriting the sentence around this guide's
own pick and its own number, not by renaming the subject. `near-dupe` will not
reach zero and is not meant to: two air fryers really can both hold 5.8 quarts,
and a standard's scope is the same standard everywhere. Say which
near-duplicates you kept and why.

Where this goes wrong, every time, is the sections that feel like procedure:
`howWeEvaluated`, `howToChoose` intro and note, `specDecoder`, and the safety or
budget line at the end of a section. Writing "The lower priced picks here save
money in specific places" is the trap. Write what the cheap pick in THIS guide
actually gives up, and name it, in the shape of: "the ANVOR is the cheapest
route to a 2.5 Gbps port here, and it pays for that with a three-year firmware
window against the LUMEN's five."

Every sentence in a methodology or note field must carry something only this
guide can say: its own topic, a named pick from its own lineup, or a number from
its own data. That is also what makes the guide worth reading.

**The Performance Score disclosure is the single worst offender and it is not
boilerplate.** On the predecessor site 196 of 486 guides ended up sharing one
six-word skeleton for it, which is the one piece of wording its own rules called
absolutely non-negotiable. Keep the substance exactly, which is that the score is
an editorial judgement combining what the team found with the published
specification, rather than a lab result, and build the wording on this guide's
own axes.

**Do not copy the wording below, and do not copy its shape.** Three disclosures
that differ in SHAPE, not only in nouns. Notice that the subject, the clause
order and the sentence count are different in each:

> "The score is a judgement, not a reading: stated coverage area, filter cost
> over a year and how the thing sounded at night, weighted for a room someone
> sleeps in."
> "Treat the number as an argument rather than a measurement: it ranks the port
> layout, the update window and what the backhaul is doing, and no bench
> produced it."
> "Scoring is editorial. What moved a pick up the order was a basket that comes
> apart for washing and a gasket sold on its own, both read off what the model
> publishes."

Rules for your own version, which is what stops the next skeleton:
1. **Vary the structure.** Decide independently whether yours is one sentence or
   two, whether the disclaimer opens or closes, and whether the grammatical
   subject is the score, the device, the reader or us.
2. **The axes in it must be this guide's own axes**, named concretely enough that
   the sentence cannot be moved to a sibling guide.
3. Do not end on the phrase "editorial" plus a negation of testing. That shape
   is spent on the predecessor site. Say the same thing some other way.

The same applies to a standard's scope. AHAM CADR covers the same thing in every
guide, which is fine, but anchor the statement to the product in YOUR guide that
does or does not name a number. A mechanical fact such as a stalling motor or a
coating that peels is about one product, so write it about the product in front
of you.

If one product appears in several of your guides, each guide ranks it on a
different axis, so it needs a different reason for being there. Repeating its
pros bullets verbatim is the commonest source of near-duplicates.

### The template frame, the duplicate that survives BOTH gates

A portable closer is a SENTENCE that fits any guide. A **template frame** is a
sentence SHAPE that does, and it is the larger failure. Told never to reuse a
sentence, a writer keeps the skeleton and swaps one or two nouns per page. Every
instance is then a unique string, `cross-dupe` is silent because nothing is
identical, `near-dupe` is silent because the nouns carry enough of the
similarity score, and the site ends up with one sentence on forty pages.

This is measured. `template-frame.mjs` blanks every number and every proper name
and counts how many guides share each remaining six-word skeleton. Over the
predecessor site's published set it found one frame on 196 of 486 guides, a
second on 68, and three more on 44, 44 and 21. Read what those were: the score
disclosure, the excluded-user sentence, the wear point, the upkeep line, the
budget line. **Every one is a thing the brief REQUIRES you to write. A rule that
mandates a sentence invites a template for it**, and satisfying the rule with one
shape across your whole list is the single most expensive mistake available to
you.

So for each required element, across your own list:
- Write the excluded user as a different KIND of sentence from guide to guide.
  "A 2,000 square foot ranch will leave the far bedroom on one bar" is a place
  doing something. "Anyone running more than about forty devices should buy the
  LUMEN instead" is advice. "There is no version of this that will fill a
  basement" is a flat refusal. Rotate the kind, not the adjective.
- The wear point and the upkeep line are about a specific material or part on a
  specific product. "The gasket hardens and leaks" on nine products means you
  wrote the category, not the product. Say what fails, where, after what, on
  THAT one.
- A capacity or throughput comparison should sometimes lead with the situation it
  affects and sometimes with the figure, and sometimes it should be a clause
  inside a longer sentence rather than its own sentence.

**The self-check you can actually run:** pick any required sentence, line up all
of your guides' versions of it in your head, and ask whether you could turn one
into another by substituting words. If you could, they are one sentence. Rewrite
until the grammar differs, not just the vocabulary. The coordinator runs
`template-frame.mjs` over your list at threshold 4 before anything is registered,
and nothing may exceed 3.

### The portable closer, the duplicate that survives your own gate

A **portable closer** is a sentence that is true, useful, and names no product
and no number. It therefore fits any guide and belongs to none. These pass your
own `cross-dupe` run, because your sibling guides happen not to use that exact
wording, and then collide with a page written in another wave by another writer.
The predecessor site shipped four and every one had to be rewritten after the
fact. They were, in shape: "prices move, so the cap is a ceiling and not a
quote", "keep the return window in mind, since fit is personal", "a range with
no conditions named was treated as a best case", "setup takes about fifteen
minutes with no extra tools".

Each is a fine thought. None of them could be dropped from the guide it was in
without the guide losing anything, which is the test.

**Before you finish a guide, scan `howWeEvaluated`, every `howToChoose` note,
`maintenance`, the FAQ answers and every closing line for sentences with no
product name and no number in them.** That is where portable closers live. Fix
them by doing the arithmetic or naming the pick: not "prices move, so the cap is
a ceiling", but "the ANVOR sits closest to the line here, so if anything drifts
above the cap it is that one". The specific version is also the more useful
sentence, which is the point.

**A category rule must reach the reader through this guide's own numbers.** This
is where one whole round was lost on the predecessor site. Told that every guide
in a category must give one standard comparison, the writer put the rule itself
on ten pages as a single portable sentence. Do the arithmetic for the picks in
front of you instead, in the shape of: "the VENTARO's 350 square foot rating
gives a 300 square foot living room a little over four air changes an hour, while
the ANVOR's 220 leaves the same room under three." That version cannot be copied
to another guide, and it is the more useful sentence. Deriving a figure this way,
by combining a published number with a stated convention, is honest work and the
provenance gates allow it.

**The passive hands-on form is now allowed, because it is true.** "Every unit
was run on the same 300 megabit line for a fortnight" is fine when that is what
happened. What is not fine is a protocol nobody described to you: do not invent
a rig, a room, a route or an instrument. If you were given no test notes, say
what we compared rather than what we did.

## Gates print more than one answer, so read all of it

Two ways a gate report has been misread here, both of which cost a round.

- **`opening-repeat` prints TWO sections**, one for product descriptions and one
  for all prose fields, each with its own pass or fail. One wave's writers both
  read the first, saw it pass and reported the gate as clean while the second
  was failing at 9 guides. A gate's answer is the whole answer.
- **Never pipe a gate through `tail`.** `template-frame`, `cross-dupe`,
  `near-dupe` and both provenance gates sort the worst findings to the TOP and
  print a variable number of them. A coordinator once read the seven findings
  that survived a `tail` as the whole report, when the count was 34, and told a
  writer to stop work with 25 frames left. Count with `grep -c`, sweep the
  thresholds, then read from the top or `head` it.
- A gate that prints nothing has ANSWERED. `lineup-overlap.mjs` prints only
  pairs at or above the trigger, so silence for your slug is a pass, not a
  failed measurement. Do not redo work because a gate was quiet.

## Final report per slug
Picks kept out of the candidates, word count, metaTitle and metaDescription
lengths, the `finish.mjs` result. Then skipped slugs with reasons.
