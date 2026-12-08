# ElectroGuides — CLAUDE.md

@AGENTS.md

Read `README.md` first: it holds the architecture, the guide pipeline and the
Cloudflare deployment steps. This file holds the rules that override defaults.

This site was cloned from ChairAdviser on 2026-12-04 and inherits its pipeline
and its hard-won process rules. Section 4b is that inheritance: every rule in it
was paid for once on a sibling site. Do not relearn them. Where a lesson is
written against a chair, the shape of the failure is what transfers, not the
furniture.

**Nothing is published here yet.** Three consequences, all easy to forget:
- Every published-set check returns an empty answer for wave 1 and becomes load
  bearing from wave 2. Run them in wave 1 anyway, so the habit is in place.
- `scripts/clone/junk.mjs` carries seed phrase lists that have **never been
  tested against a fetched corpus**. Validating them against wave 1's kept
  titles, by the procedure at the top of that file, is the first real job of the
  first wave.
- `scripts/clone/topics.json` holds seven seed topics, one per category, enough
  to prove Stage A end to end. It is not a wave plan.

---

## 0. Communication

- **Always address the user as "Cậu"** in every response, without exception.
  This is the user's signal that CLAUDE.md was actually read this session.
- **Never use em dashes (—) or en dashes (–) anywhere on the live site**: not in
  hero copy, headings, body text, metadata or JSON-LD. Use a period, comma,
  colon, or rewrite. Dashes are fine in code comments and in this file.
- **Every internal `<Link>` from `next/link` must include `prefetch={false}`.**

## 1. This is a static export on Cloudflare Pages

`output: "export"` in `next.config.ts`. Before writing any route code:

- `headers()` / `redirects()` / `rewrites()` in `next.config.ts` do nothing.
  Edit `public/_headers` and `public/_redirects` instead.
- No ISR, no `revalidate`, no API routes, no server actions, no middleware.
- Every dynamic route needs an exhaustive `generateStaticParams()` plus
  `export const dynamicParams = false`.
- Any non-page build-time route (`icon`, `apple-icon`, `opengraph-image`,
  `robots`, `sitemap`) needs `export const dynamic = "force-static"`.
- Verify with `npm run build` and confirm "Compiled successfully" **and**
  "Finished TypeScript" in the output. A wrapping pipe can report exit 0 over a
  crashed build, so grep the text, do not trust the exit code.
- **A change to `app/globals.css` alone can survive a rebuild.** Turbopack keeps
  the CSS chunk, reuses the same hashed filename, and the build reports success
  while serving the old stylesheet. A stale colour that will not go away is this,
  not your edit. Run `rm -rf .next out && npm run build`, then grep the built
  chunk under `out/_next/` for the new value before believing the page.

## 2. Next.js version

This is Next.js 16.2.6, not the 14/15 you may know. Read the relevant guide in
`node_modules/next/dist/docs/` before writing framework code.

## 3. Adding a guide

Three scripts, in order (see README section 3):

```
node scripts/build-guide.mjs <spec.json>
node scripts/register-dynamic-guide.mjs <slug>
node scripts/register-new-guides.mjs <slug>
```

Never hand-write a guide's rendering JSX, and never hand-edit
`data/dynamic-guides-registry.ts` into a template-literal import.

## 4. Content rules, non-negotiable

### Voice: write as an electronics specialist who uses this gear

The byline is a person who fits devices to rooms, networks and workloads for a
living, has taken plenty of them apart, and runs an in-house team that puts
products through real use. Write in that voice, in the first person. The reader
wants a verdict from someone who has lived with the thing and knows what 350
nits does to HDR in a sunlit room, not a summary of what a product page says
about itself.

**Never narrate the sourcing.** These phrases are banned from published copy:

> the listing says / the listing does not support / according to the listing /
> published specs / the manufacturer claims / the spec sheet / per the listing /
> the product page / based on buyer feedback / **the record** / in the record /
> the data shows / the compact file

They are how we work, not what we publish. The reader did not ask where we got
the number, and saying it in every paragraph reads as a liability notice.

**"the record" is the same sentence wearing a different word, and it is the one
that got through.** Wave 1 shipped 456 occurrences of it across 60 guides
before anyone noticed, because the voice gate matched "the listing" and not its
synonym, and because the coordinator had offered writers "the record" as the
safe replacement. "The record gives no runtime" is the banned construction. So
is "where the record is silent". Both are now in the gate.

The fix is never a synonym. Assert the absence in our own voice, or name the
brand when you are disputing it:

- Wrong: "the record gives no aspect ratio or vertical angle."
- Right: "no aspect ratio or vertical angle is published, so head to toe is a
  claim rather than a measurement."
- Wrong: "the record does not say which chime the Wyze expects."
- Right: "Wyze does not say which chime type it expects, so read the install
  sheet before opening the chime cover."

A sentence about a missing figure is good copy. A sentence about our files is
not, whatever we call them.

**Assert the mechanism, attribute only the contested claim.** A specification is
just a fact: write "the panel holds 1,000 nits across a full white field" and
move on. Attribute only when you are about to dispute something, and then name
the brand, not the document: "VENTARO says the purifier clears a room in twelve
minutes. There is no air change figure behind that, so ignore it and buy the
unit for its 350 square foot rating and its cheap filters."

**Lead with the consequence, not the figure.** Specifications are evidence for a
judgement, never the judgement itself.

- Weak: "Peak brightness is 350 nits, the dimmest here."
- Right: "At 350 nits this panel gives up on HDR the moment a window is open, so
  it belongs in a basement or a bedroom. In a dark room it is plenty."

**Write the sentence only this guide could contain.** Name the product, give the
number, say who it fails. "Good sound quality matters" belongs in no guide.

### Hands-on voice: we use these products, and the team tests them

ElectroGuides has an in-house test team. The byline is a practitioner who lives
with this gear, and the guides are written from that position. This is the
site's single biggest differentiator against the affiliate pages we compete
with, which are spec sheets in a trench coat. **Write as someone who has used
the thing.**

- **Do** write in the first person, singular and plural: "we ran the Deco XE75
  through a plaster-walled rental for a month", "I keep coming back to the
  Q20i", "the team passed this one around the office". The team is real and the
  copy may say so.
- **Do** write the texture only use gives you: the app that logs you out every
  fortnight, the basket coating that stains at the corners, the fan step that is
  fine at 2 and unbearable at 4, the hinge that loosens by month six.
- **Do** say plainly what we put a product through and over how long, when that
  is what happened.
- Scores are editorial Performance Scores. They combine what the team found with
  the published specification. Say that; do not present a score as a lab result.

### The line that does not move: specifics must be real

The voice is hands-on. That is not a licence to invent evidence, and the two are
easy to confuse when a writer is short of words.

**A writer on this site is an AI agent working from the Amazon Creators API
record and the research file. It has no test data.** So it may write in the
team's voice, and it may not invent the team's findings. Concretely:

- **Never invent a measurement and attribute it to us.** "We measured 47 dB at
  speed three", "our unit pulled 312 Mbps at the far bedroom", "it ran 9 hours
  40 minutes in our testing" are all fabrications unless the figure is in the
  record or in the brief given to the writer. A measurement with our name on it
  is the most damaging kind of invented number, because the reader cannot check
  it anywhere.
- **Never invent a test protocol.** Do not describe a rig, a room, a route or an
  instrument that was not described to you.
- **Never invent a duration or an incident for a named unit.** "After three
  months ours developed a rattle" is a fabricated event.
- Experience-shaped judgement that follows from a published spec is fine and is
  the point of the voice: "a 2.2 pound head weight is the kind that stops being
  comfortable somewhere in hour three" is a practitioner reading a real figure.
  "We timed it at two hours forty before the headband hurt" is not.
- Never fabricate a statistic, standard or certification.
- When a brand's claim is unsupported, say so in your own voice and name the
  brand: not "the listing does not support this" but "that figure has no test
  behind it". Then say what to judge the product on instead.
- Never imply a warranty, certification, support window or capacity we have not
  seen stated.

The test to apply to any hands-on sentence: **could the reader ask us for the
number, and would we have it?** If yes, write it. If the honest answer is that
no one took that reading, write the judgement without the fake precision.

**Where real test notes exist, they win.** When the coordinator has the team's
notes for a lineup, they go into the writer's brief and into
`scripts/clone/specs/<slug>.json` as a `teamNotes` field on the product, and the
writer builds the hands-on passages from those rather than from the voice alone.
A product with `teamNotes` may carry specific findings; a product without it
carries the practitioner's reading of its published figures.

### Amazon compliance
- **No prices anywhere**: no price badge, no price column, no dollar figure in
  prose. The "Check price on Amazon" button covers it. Anchor price talk in
  relative terms ("the most affordable pick here") instead.
  Exception: a slug ending `-under-N` may name the cap `$N`, since the cap is
  the keyword. No other figure, and never a product price.
- **No Amazon star ratings or review counts**, in prose or as structured
  `rating`/`reviews` fields. Qualitative framing is fine, the number is not.
- Affiliate links carry `rel="noopener noreferrer sponsored"` and
  `target="_blank"`, and every page with them shows `<AffiliateDisclosureBar>`.
- Never let raw Amazon feature-bullet text reach published prose. Strip `【...】`
  and `[...]` labels wherever they appear, reject ad-copy openers ("Tired of",
  "Introducing", "Experience"), and never hard-truncate a spec chip mid-word.
  Before shipping a batch, grep `data/guides/*.ts` for literal `【` and `[`:
  zero hits required.

### SEO budgets, check the number, do not eyeball it
- `metaTitle.length + 12 <= 60`.
- `120 <= metaDescription.length <= 160`.
- `guideTitle` always includes `(2026)`.
- All metadata goes through `buildMetadata()` in `lib/seo.ts`. Never build a
  `Metadata` object by hand, and never append "| ElectroGuides" yourself.

### Depth
A sentence that would read fine in any other guide of the same category is not
deep enough. Every section names real products from this guide's lineup and real
published numbers.
- `introParagraphs`: category framing only. No model names, no spec numbers.
- `buyingCriteria`: 5 or more, each a real paragraph with a named pick and a
  number, not a definition.
- `howWeEvaluated`: 4 to 5 category-specific methodology entries.
- `howToChoose`: 4 to 6 subsections, every table row ending at a named pick.
- Product `description`: 3 paragraphs split by `\n\n`, 8 to 10 sentences, the
  third paragraph carrying genuinely new information (setup, consumable cost, a
  named sibling comparison), not a restatement.
- `pros`/`cons`: short bullet fragments, roughly 60 to 90 characters, no label
  prefixes, at least one substantive tradeoff in `cons`.
- `faq`: 5 to 7 entries across genuinely different angles, 2 to 4 sentences each.

### Research
Every new guide gets a competitor content-gap pass before the copy is written:
search the main keyword plus "buying guide" / "how to choose" / "vs", find what
top pages get vague or wrong, and encode 2 to 4 of those findings as specific
`buyingCriteria` and `faq` entries. For a batch, research once per cluster and
apply findings selectively. Never expose the research process in the copy, and
never invent a standard or statistic to fill a gap.

### Electronics accuracy
- **A figure needs its measurement condition.** Sustained rather than peak
  throughput, full-screen rather than peak brightness, battery life at a stated
  volume or brightness, coverage area with its air changes per hour, noise at a
  named speed. Where the condition is not stated, say so and judge the product
  on what is.
- Quote a **range** where the spec is a range: frequency response, a coverage
  band across fan speeds, an operating temperature range. A single number hides
  whether the product fits the reader's situation.
- Do not call a repeater "mesh", an edge-lit LCD "OLED", an ioniser a "HEPA
  stage", or a shared band "dedicated backhaul".
- Say what an "ergonomic", "4K", "Hi-Res", "WiFi 6E" or "smart" label actually
  covers on that model. A WiFi 6E router with one 2.5 Gbps port is a different
  purchase from one with four.
- Do not claim a standard (Energy Star, AHAM Verifide CADR, HDMI 2.1, Matter,
  DisplayHDR, IP rating, UL listing) unless the listing names the specific one,
  and say what it covers if it does.
- Separate the hardware warranty from the software support window. Never imply
  one covers the other, and never state a support window that is not published.
- Name who a product does **not** suit. A mesh kit sized for a 4,000 square foot
  house is a different purchase from a single router for an apartment.
- Say plainly when a feature needs a subscription, a cloud account or an app
  before it works at all.

## 4a. AI writer batches

Full procedure in `docs/AGENT-WRITER-PLAYBOOK.md`. Writers read only
`docs/BEST-GUIDE-BRIEF-LEAN.md`, never this file.

- Writers are Sonnet sub-agents. Max ~25 articles per agent; 26-50 = 2 agents in
  parallel; over 50 = waves of 2. Never 3+ at once, and never agents of 5 to 10
  articles. Under about 4 topics, write them in the main session: one agent's
  startup is most of the cost of the round.
- Split by topic cluster, never alphabetically. Sibling topics of one device
  class or one price cap stay with one agent so lineups and sentences stay
  distinct. Separate skip files per agent (skip-a / skip-b).
- The coordinator does dedupe against the published set, the data fetch, the
  prefilter and the per-cluster research BEFORE spawning writers. Writers never
  register, build, commit or push.
- The lean brief must carry per-section word budgets summing to ~10% above the
  floor, and a ~5-tool-calls-per-article budget. ElectroGuides' floor is 4,200
  words and its ceiling is 6,000.
- Resume a stopped writer while its context is under ~150k; otherwise hand the
  rest to a fresh agent with the previous writer's lessons pasted in.
- Report tool calls per article and first-draft words, not just raw tokens:
  cached context re-reads are billed at about a tenth of the price.
- Push only after the owner approves the local preview.

### Stage A, the zero-AI-token data step
```bash
git pull
node scripts/clone/fetch.mjs scripts/clone/topics.json   # Amazon Creators API
node scripts/clone/compact.mjs --all                     # drops accessories via junk.mjs
node scripts/clone/prefilter.mjs 4                        # skips topics with under 4 real products
```
Credentials in `.env.local` (gitignored): `AMAZON_CREATORS_CREDENTIAL_ID`,
`AMAZON_CREATORS_SECRET`, `AMAZON_CREATORS_VERSION=3.1`, `AMAZON_PARTNER_TAG`
(the Associates account that issued the credentials, shared with ChairAdviser)
and `SITE_AMAZON_TAG` (the tag written into published links, which is this
site's own). The two tags differ on purpose. If `.compact.json` files already
exist for the round, do not re-run Stage A.

Then eyeball per-slug item counts and titles. Skip any topic with fewer than 4
distinct real on-topic products, and never pad a lineup with an accessory.
`scripts/clone/junk.mjs` is the single filter shared by compact and prefilter:
phrase based only, and test any new term against a real product title first,
because "air purifier with HEPA filter" is a purifier and "HEPA replacement
filter" is not.

A writer finishes a slug with `node scripts/clone/finish.mjs <slug>`, which
fills the product data, runs `selfcheck.mjs` and builds the guide file.

Before registering, the coordinator runs the check no writer can run on itself:

```bash
node scripts/clone/cross-dupe.mjs scripts/clone/list-b<N>-<W>.txt 45 2
node scripts/clone/near-dupe.mjs  scripts/clone/list-b<N>-<W>.txt 0.9
```

`selfcheck.mjs` only ever reads one guide, so a writer can pass every per-slug
check and still put the same sentence on every page in its list. `cross-dupe`
must reach zero. `near-dupe` catches the same sentence with one noun swapped,
which is what a writer produces if it fixes `cross-dupe` with a script, and it
will not reach zero: two air fryers really can both hold 5.8 quarts, and a
standard's scope is the same standard in every guide. Require the writer to say
which near-duplicates it kept and why.

Send both reports back to the writer. Never hand-rewrite them yourself: the
writer still holds the context for every guide in its list, and a coordinator
rewrite is both dearer and worse.

The coordinator then registers, links, runs typecheck, lint and build, checks
sibling lineups do not share 4 or more of 6 picks, and commits.

### Owner decision, 2026-12-08: no wave-level STYLE repair round

The owner has dropped the final repair round as too slow for what it buys. It
was the longest step in waves 6 to 9: one to four extra agent rounds per wave,
spent almost entirely on `template-frame` and `opening-repeat` at wave level
after every writer's own list already passed.

**What is dropped.** The wave-level style round. Do not send writers back for:
- `template-frame` residue at threshold 4 on the WAVE list,
- `opening-repeat` failing only because writers in different clusters converged
  on the same opening,
- `near-dupe` pairs that are the same product fact on the same product line.

Run those gates anyway, because they cost seconds, and **record the numbers in
`docs/WAVE-STATE.md` as accepted residue instead of repairing them.** A wave
now ships with frames and shared openings in it, and the backlog grows. That is
the owner's call, taken with the cost stated.

**What is NOT dropped, because it is correctness and not polish.** These still
go back to the writer, and a wave does not register until they are clean:
- a pick whose `underCap` is false, or any price over a cap,
- `asin-provenance`, `numeric-provenance`, `claim-provenance` hits that survive
  a read of the record,
- `dimension-source` figures that decide a ranking,
- a sentence recommending a pick that is not in its own lineup, or a raw ASIN
  in prose,
- any safety, standard or certification claim the record does not carry,
- `cross-dupe` above zero, which is duplicate content and not a style matter,
- `selfcheck` failures and any guide inside 30 words of a word limit.

The distinction to hold on to: **the dropped gates make the writing worse; the
kept gates make it wrong.** Waves 6, 7 and 8 each shipped a correctness defect
that only the kept list caught: 5 over-cap picks in 4 guides, a page telling
the reader to buy a product it does not rank, and 49 figures taken from the
packaging dimensions field.

## 4b. What the sibling sites' waves 1 to 12 got wrong

Every rule here was paid for once, on ChairAdviser or the sites before it. The
examples are furniture; the failures are not. Read the shape, not the noun.

### A gate hit is a question, not a verdict

`asin-provenance` once flagged a chair's seat range as fabricated. The listing
printed `18-7/8" to 22"` and the gate could not parse fractions. Acting on the
gate without checking the record cost a true spec and shipped a guide that told
the reader the product publishes no range, which was worse than the original
flag. **Before ordering a writer to delete a figure, open the record and read
it.** Then fix the gate. A false positive that makes a writer delete a fact is
more expensive than a miss, because it converts a gap into a false statement.

Gates have been wrong in these specific ways, all now fixed, all worth
remembering as a class:
- `asin-provenance` could not read fractional specs.
- `selfcheck` scanned `relatedGuides` for prices and failed every guide linked
  to a capped sibling over a cap it does not itself name.
- `numeric-provenance` reports arithmetic on two published figures as unsourced.
  A subtraction such as "1.3 gigabits slower than the LUMEN" is the comparison
  the reader came for. Only a figure with no record behind it is a real hit, and
  `0 with a fabricated PRODUCT figure` is the line that matters.
- Neither gate could divide a multi-pack weight. A set of two prints ONE weight
  for the pack, so a single unit is that figure over `unitCount`. Three guides
  were flagged for "About 14.9 lb each" against a record of 29.76 lb for two:
  correct arithmetic, stated as arithmetic in the prose, with the published pack
  figure sitting in `specList` exactly as it should. Three true specs would have
  been deleted. The gates now admit the per-unit weight as evidence, and only
  weight divides: a set of two is not half as tall as one unit. **When one
  provenance gate is wrong about a figure, check whether the other one is wrong
  about it in the same way.**
- Neither gate could read a decimal broken by a space. Amazon bullets print
  them: one listing reads `Interior: 50. 4 in. L x 19. 7 in. W`, so the gate saw
  50 and 4 as separate numbers, found no 50.4, and called a figure copied
  straight off the record fabricated. Both gates now join a spaced decimal when
  a unit follows it. Same class as the fraction bug, and the same cost had it
  been acted on.
- `numeric-provenance` had never learned the mixed fractions that
  `asin-provenance` had gained. **Keep the two gates in step.** When one gains a
  parsing rule or a unit, the other needs it in the same commit. On this site
  that matters more than on the predecessor, because the unit list is longer:
  watts, nits, decibels, gigahertz, megabits, millilitres, quarts and square
  feet were all added at once, and a unit present in one gate and absent in the
  other produces a false positive on every guide that uses it.
- A bullet that runs two sentences together puts a period against the next
  figure: `...swiveling features.360 degree swivel`. The gate read `.360` as the
  decimal 0.36. Fixed by splitting a period that sits between a letter and a
  digit.
- A thousands separator splits the number: a guide writing `1,000 nits` against
  a record's `1000 nits` would be reported as attributing `000 nit` to the wrong
  product. Fixed by stripping the separator on **both** sides, the record and
  the scanned fields. Fixing only one side does nothing.

Every gate bug so far is one shape: **the record states the figure in a form the
gate cannot parse.** Fractions, pack weights, spaced decimals, a unit the gate
does not know. One wave raised five provenance hits across 47 guides and **all
five were the gate, none the writer.**

The last one is the cautionary half. A guide was flagged on three heights, and
the coordinator checked two records, found different numbers in the `dimensions`
field, and told the writer the figures had been swapped between siblings. They
had not. The bullets printed the real figures as fractions, and the writer had
quoted them correctly. The coordinator's own grep had been written to find the
shape it expected, so it could not see a fraction either.

Two rules come out of it:
- **A product's `dimensions` field is the packaging, not the product.** It
  routinely disagrees with the bullets, and the bullets are the specification.
  Finding a different number there is not evidence of fabrication.
- **Read the record, do not grep it for the shape you expect.** The writer was
  ordered to delete four true figures and only avoided it because it was told to
  re-read the record first and pushed back. Order the re-read, never the
  deletion, and treat a writer's pushback with a record citation as the likelier
  truth.

### A fixer edits the spec JSON, never the generated guide

`scripts/clone/specs/<slug>.json` is the source of truth, and `finish.mjs`
regenerates `data/guides/<slug>.ts` from it. `selfcheck`, `cross-dupe` and
`near-dupe` all read the spec JSON. One editor hand-edited the `.ts` files
first, discovered this after 76 edits, and had to transport them back into the
specs with a one-off script, mangling several on the first attempt and restoring
from backups. Any agent sent to fix a dupe or provenance report must be told, in
the prompt, to edit the spec JSON and then run `finish.mjs`.

### Check the pool's drop reasons, never just the count

A thin pool and an over-filtered pool look identical in the item count. Print
`junkReason` per candidate before you trust a number. Two different failures
have both been caught this way:
- **Lost real products.** `fetch.mjs` did not carry `categorySlug`, so every
  topic was filtered under one profile and whole product classes were discarded
  as "wrong category". A junk phrase also rejected the very products whose own
  titles name the accessory they replace.
- **Kept things that are not the product.** Car neck pillows passed a chair
  filter because their titles say "Gaming Chair Pillow". A lineup once contained
  a wheel stand with no seat on it. **A lineup is never padded with an
  accessory, whatever the guide is about.**

Before spawning, confirm each compact file's `categorySlug` and `cluster` are
the ones you intended, and skim the kept titles of any topic whose count is
unusual in either direction.

**On this site that skim is mandatory for every pool in wave 1,** not only the
unusual ones, because `junk.mjs`'s lists have never met a real corpus.

### Adding a phrase to junk.mjs has a fixed procedure

1. Prefer the narrowest phrase that does the job. `remote` would one day drop a
   real TV that ships one; `replacement remote` cannot.
2. Test the candidate against **every title the filter currently keeps**, not
   against a guess. Required result: catches every accessory you are targeting,
   matches zero real products.
3. Diff old against new `junkReason` over the whole corpus and state the number.
   `3,682 candidates, 0 verdicts changed` is what a safe category change looks
   like.

On the predecessor site, one pass added four phrases this way and reported
**8,800 candidates, 23 verdicts changed, every one an accessory or a spare
part, zero real products.** A second pass added nine more for 17 changes. That
is the standard of evidence a phrase change needs.

**The rejected candidates are the more useful half of such a pass.** Each of
these was tested and thrown out because it matched real products: `tray table`
matched five real home theater seats, which all advertise one. `with cup holder`
is a real recliner feature. `cushion` alone is a real chair's upholstery.

The pattern: **a phrase naming a thing the product HAS, or a thing it converts
into, always matches real products. A phrase naming a connector spec, a pin
count, or "only", "without" and "replacement" almost never does.** Reach for the
second kind. For this site: `with remote` is a real TV feature and `remote only`
is a spare part; `with HEPA filter` is a real purifier and `replacement filter`
is not; `with case` is a real pair of earbuds and `case only` is not.

A junk profile tuned on one category does not cover a new one. **When a wave
opens a category the filter has not seen, read the kept titles of every pool in
it before spawning, not just the thin ones.** Electronics categories are softer
than furniture ones: a soundbar is a speaker, a NAS is a computer, a robot
vacuum is both a smart home device and an appliance. Expect to move terms
between `WRONG_CATEGORY` lists after the first corpus, and expect some topics to
need a `junkProfile` rather than a category.

### A thin pool usually deserves one retry before a skip

Fresh keywords once rescued a topic from 2 items to 17 and another from 1 to 9.
Stage A costs no AI tokens, so retry before skipping. Skip when the keyword's
SERP is genuinely not the product class: one topic returned 24 mats and caster
sets against 2 real products across two keyword attempts. Record every skip with
its reason.

### Writers template sentences, and only the coordinator can see it

`selfcheck` reads one guide, so a writer can pass every per-slug check and still
put one sentence on twenty-two pages. One wave came back with 35 cross-dupe
sentences and 296 near-dupe pairs, of which six template sentences accounted for
most of the count: the score disclosure on 17 pages, a standard's scope on 12, a
mechanism fix on 8.

- **The Performance Score disclosure is written per guide, around that guide's
  own axes.** It is not boilerplate.
- A standard's scope is the same standard everywhere, which the project accepts,
  but anchor each statement of it to the product in *that* guide that does or
  does not name a number.
- **Never let a writer fix a dupe report with a script.** A script that swaps
  nouns is what produces near-duplicates. Send the report back; the writer still
  holds the context and a coordinator rewrite is dearer and worse.
- The guide appearing in the most pairs is the one that borrowed hardest from
  its siblings. Name it to the writer and have it reread that guide first.

### The portable closer

A sentence that is true, useful, and names no product and no number fits any
guide and belongs to none. It passes the writer's own `cross-dupe` run and
collides with a page from another wave. One wave shipped four, including "Prices
move, so the cap is a ceiling and not a quote" and "Assembly takes about 15
minutes with no extra tools". They appear in `howWeEvaluated`, `howToChoose`
notes, `maintenance`, FAQ answers and closing lines. The published-set
`cross-dupe` run is the only thing that catches them, which is why that run is
not optional.

### The template frame, the failure the dupe gates are blind to

`cross-dupe` needs two sentences identical. `near-dupe` needs them about 90
percent similar. A writer told never to reuse a sentence satisfies both by
swapping one or two nouns per page. What survives is one sentence **skeleton**
across dozens of pages, every instance unique as a string, and both gates
silent. This is the portable closer's older and larger sibling: the closer is a
sentence that fits any guide, and the frame is a sentence *shape* that does.

`scripts/clone/template-frame.mjs` measures it. It reads the spec JSON rather
than the built `.ts` so field names cannot pollute the count, drops the fields
that hold names and labels, blanks every number and every capitalised word over
two letters, and counts how many guides share each remaining 6-word skeleton.

Run over the predecessor's whole published set for the first time, it found one
frame on **196 of 486 guides**: the score disclosure, the one piece of wording
its CLAUDE.md called absolutely non-negotiable and never boilerplate. Two fifths
of the site shared a single frame for it. The next four frames, on 68, 44, 44 and
21 guides, were the excluded-user sentence, the wear point, the upkeep line and
the budget line, all of them required by the brief.

Two lessons, both costly to relearn:
- **A rule that mandates a sentence invites a template for it.** Every time this
  file adds a required sentence, write the variation requirement next to it, or
  the next wave satisfies the rule with one skeleton.
- **Run `template-frame.mjs` before registering, at threshold 4 over the wave's
  own list.** Nothing should exceed 3. Then run it over the whole set to watch
  the backlog, which `cross-dupe` at any threshold will never show you.

### Five gates no writer can run on itself

Run all five before registering, and send the reports back to the writer:

```bash
node scripts/clone/cross-dupe.mjs <wave list> 45 2     # must reach zero
node scripts/clone/near-dupe.mjs  <wave list> 0.9      # will not reach zero
node scripts/clone/asin-provenance.mjs <wave list>     # must reach zero
node scripts/clone/numeric-provenance.mjs <wave list>  # 0 fabricated PRODUCT figures
node scripts/clone/opening-repeat.mjs <wave list> 4 6  # top opening at or below 6
```

`opening-repeat.mjs` is MachineFanatic's, ported on 2026-12-04 after reading
that site's round log. It counts the most common four-word sentence OPENING
across the round, which is where a writer running a generator gives itself away
first. Its round 42 opened 61 descriptions with "The tradeoff is that" and 41
with "It suits cooks who", and `cross-dupe` was silent on both because no whole
sentence matched. Its round 47 is the cost of ignoring it: 74 sentences in 15 or
more guides, against 2 for the hand-written round before it.

Then run `cross-dupe` again over **every published slug**, not just the wave.
Writers cannot see the published set, and that run has twice found a new guide
reusing a sentence from a page shipped months earlier. Build the list with
`ls data/guides/*.ts`.

`lineup-overlap.mjs` reads the specs, so run it **before** registering rather
than discovering a 4-of-6 pair afterwards.

### A pool can be exhausted, and the fix is Stage A, not a swap

When two published guides shared 4 of 6 picks, the obvious fix failed: 16 of the
17 candidates in that topic's pool already sat in another lineup and the 17th
was off topic. A fresh `search.mjs` on three new keywords took the pool to 32
and freed 11 candidates. **Check a candidate against every published spec, not
just against the sibling you are fixing.**

Where one product legitimately appears in several guides, each guide must give
its own reason for ranking it, because each guide ranks it on a different axis.

### Audit topic families yourself, semantically

`wave.mjs` family() strips only a price cap and a cheap/budget prefix, so it
splits families it cannot see. On the predecessor it separated a base topic from
its two capped siblings and scattered five sizing variants across two writers.
Read both lists before spawning and move slugs until every family sits with one
writer. A split family produces two lineups arguing the same thing in the same
words.

Within one writer's list, give each sibling an axis it owns and say so in the
brief. For this site: coverage area for a large-room guide, noise floor for a
bedroom guide, filter cost for a budget guide, port speed for a wired guide,
support window for a premium guide.

### Dedupe against the published set catches what word overlap misses

Normalising and sorting words finds `best-white-gaming-chair` against the
published `best-white-gaming-chairs`. It does not find
`best-gaming-chair-with-massage` against `best-vibrating-gaming-chair`, which is
the same topic in different words. On this site the equivalent pairs are
`best-noise-cancelling-headphones` against `best-anc-headphones`,
`best-mesh-wifi-system` against `best-whole-home-wifi`, and
`best-air-purifier-for-large-rooms` against `best-air-purifier-for-big-rooms`.
**Read the published slug list for the category by eye as well.** Where the
owner elects to keep a close pair, brief the writer on the exact angle each page
owns and state what the published sibling already argues, so the new page cannot
repeat it.

### Word budget: the gate counts lower than you do

Writers keep drafting descriptions at 11 to 14 sentences against a cap of 10,
trimming with a script, falling through the 4,200 floor and padding back. That
cycle cost about three `finish.mjs` rounds per article across two waves and was
the largest avoidable cost of one of them.

- Tell writers **9 sentences** per description, not 10. The gate counts every
  period followed by whitespace.
- The gate's word count runs roughly 600 below a naive count. Aim near 5,300
  naive words to land safely inside 4,200 to 6,000.
- **Never trim by dropping the shortest sentences.** That pass deleted the "who
  this product does not suit" sentence from several picks, and a `cons` bullet
  does not discharge that requirement. One wave proved the cost twice over: the
  writer that admitted using a script to drop sentences left **35 of its 155
  products** with no excluded-user sentence, against **1 of 144** for the writer
  that trimmed by hand. That ratio is how you detect a script after the fact,
  and no gate reports it. **Audit it yourself before registering.** Match on a
  broad set of shapes, not one: "does not suit", "wrong choice for", "should
  choose the", "a poor choice for", "anyone running more than", "too loud for a
  bedroom". A narrow pattern first reported 120 of 299 products missing the
  sentence, and reading the flagged descriptions showed almost all of them had
  it in words the pattern did not cover. Acting on that first number would have
  ordered 120 sound sentences rewritten. Trim by replacing the least specific
  sentence, the one that would read fine in any guide.
- A guide that lands within about 30 words of either limit is brittle: the next
  edit breaks its own gate. Flag it rather than leave it at the edge.

### Figures: round up or keep the decimal

Writers truncate downward, turning a recorded 104.72 pounds into "104 Pounds"
and 21.61 into "21 Pounds". Both understate the product and both trip
`asin-provenance`. Quote the decimal or round up. The habit is systemic rather
than occasional: one wave carried seven of them across 21 guides, so when you
find one, have the writer scan every product's own fields against its record
instead of fixing only the ones the gate named.

### The provenance gates only see numbers

`asin-provenance` and `numeric-provenance` compare figures. A claim with no
digit in it is invisible to both, so a standard, a certification, a material, a
panel type, a protocol or a mechanism can be lifted from a sibling product's
record and ship unflagged. One wave attributed "BIFMA certified" to a product
whose record says no such thing, carried in alongside a capacity figure the gate
did catch. On this site the equivalents are "Matter compatible", "true HEPA",
"DisplayHDR 600", "Energy Star" and "dedicated backhaul".

`asin-provenance` also scans only `name`, the `specs` chips and `specList`, and
deliberately not the `description`. That carve-out is correct, because a
description legitimately names other products, but it leaves a real blind spot:
**a figure attributed to a named sibling inside a description is checked by
nothing.** One wave shipped "the MAXYOYO's 350 pound rating" where that product
prints no capacity at all, and the writer found it by hand after being sent back
for an unrelated fix. When a writer compares two products by number in prose,
the comparison product's figure needs the same check as the subject's.

So when a gate flags one figure on a product, treat the whole product entry as
suspect and have the writer re-read that record end to end. And when auditing by
hand, check the non-numeric claims: a named standard, a named certifying body,
the filter or panel type, the protocols listed, and whether a feature is
described as working without a subscription. Those are the claims a reader acts
on and no script defends them.

---

---

## 4c. What ElectroGuides' own waves 1 to 3 got wrong

Section 4b is inherited. This section is ours, paid for here, and every rule in
it was found in the first three waves of this site. Read it before any wave
that opens a product type the filter has not met.

### Predict the junk collision from the phrase list BEFORE you fetch

This is the single highest-value thirty seconds in Stage A and it was learned
twice, the second time cheaply because the first was expensive.

**The shape: a product class whose own name contains a word another category's
reject list throws away.** Section 4b's gate bugs were all "the record states a
figure in a form the gate cannot parse". This is the filter's equivalent, and it
does not announce itself, because an over-filtered pool and a thin market print
the same item count.

Two instances, both on this site:

- **KVM switch.** KVM is Keyboard, Video, Mouse. The `networking-storage`
  `WRONG_CATEGORY` list rejects `keyboard` and `laptop`, and every real KVM
  listing names the keyboard and mouse it shares. It discarded **45 of 47 real
  switches** and put nine of fifteen KVM topics under the four-item floor.
  Found only by printing `junkReason` per candidate.
- **Surge protector.** A surge protector IS a power strip, and `power strip` is
  a global `NOT_A_PRODUCT` phrase. **77 drops, all five pools emptied to one,
  one and zero items.** This one was predicted from the phrase list before the
  fetch ran, by reading the lists against the product class's own name, and the
  fetch merely confirmed it.

So the procedure, before `fetch.mjs` on any wave with a new product type:

1. Write down what the product class is literally called, expanded. KVM is a
   keyboard switch. A surge protector is a power strip. A docking station is a
   laptop accessory. A motion sensor light is a light.
2. Grep `junk.mjs` for each of those words.
3. Any hit is the bug. Add a `junkProfile` before you fetch, not after.

`junkReason` now lets a profile carry its **own** `WRONG_CATEGORY` list rather
than inheriting from the real category, which is what makes the fix possible.
A profile key must also exist in `ACCESSORY_EXEMPT`, even as an empty array, or
it is not recognised at all.

### A phrase filter cannot draw a product-class line. Say so in the brief.

Some distinctions need a number read off the record, and no phrase reaches
them. These belong in `docs/research/<cluster>.md` and the writer's axes file as
an explicit instruction, never in `junk.mjs`:

- A plain power strip is not a surge protector. The test is a joule rating, and
  loosening the filter to rescue surge protectors necessarily let plain strips
  back in. That is the correct trade and the writer has to finish the job.
- A plain HDMI switch moves video only and is not a KVM switch.
- A 50 x 60 heated throw is the right answer for a recliner guide and the wrong
  answer for a queen bed guide. **Same pool, opposite verdicts, decided by a
  dimension.** No phrase can do that.
- A USB-C hub with no power passthrough is not a docking station.
- A driveway alarm with its own chime is a real product and not a
  hub-connected sensor.

When you loosen the filter to rescue a class, write down in the brief what the
writer now has to reject by hand.

### Global or profile: the rejected candidates are the useful half

`junk.mjs` phrases are global by default and that is wrong more often than it
looks. Scope a phrase to a profile whenever the word is a real product
elsewhere on this site.

- Light-fixture terms (`ceiling light`, `garage light`, `night light`) are junk
  in a motion sensor pool and are products in home-appliances. Profile scoped.
- `hdmi switch` is junk everywhere except the `kvm` profile.
- `power strip` and `extension cord` are junk everywhere except
  `surge-protector`.
- **Tested and rejected:** `lumens` and `lm,` as a way of catching motion sensor
  lights. Both match real projectors by the dozen. `no drill` was also rejected:
  every instance in the corpus was a doorbell mount, but it describes an install
  experience a real battery doorbell could claim, and `doorbell mount` plus
  `adhesive mount` already caught all ten. Bare `ceiling mount` was rejected
  because it matched four real projectors that list ceiling mounting as a
  feature they have.

### A phrase cannot reach a term the title interpolates

`replacement battery for` could not catch **Replacement UPS Battery for APC**,
because the product name sits inside the phrase. When a phrase fails on an
obvious accessory, check whether the title has split it before you widen the
phrase, and reach for a fragment the interpolation cannot break: `ah
replacement` caught all three cells and nothing else.

The inverse is the best phrase this site has found. **A product that declares in
its own title that it is not the product.** `non-heated` on a blanket, in an
electric blanket pool. One hit in 96 items, zero risk, and it is worth looking
for that shape first in any category where the real product has an obvious
unpowered twin.

### The keyword can be the bug rather than the market

Wave 2's `motion-sensor` pools were up to 100 percent light fixtures, and the
`for-hallway-lights` pools contained no sensors at all. The plan's keyword was
light-shaped, so the SERP answered with lights. Sensor-shaped keywords
(`zigbee motion sensor hub required`, `pet immune pir motion sensor alarm`)
returned Aqara, SONOFF, THIRDREALITY and Aeotec in volume across all fourteen
pools.

So before accepting that a category is thin or contaminated, **re-run
`search.mjs` with keywords written around the product you want rather than
around the modifier in the slug.** It costs no AI tokens. Section 4b already
says retry before skipping; this is the sharper version: retry with a keyword
aimed at a different product class.

### A banned construction will come back wearing a synonym

Wave 1 shipped **456 occurrences of "the record" across 60 guides** before
anyone noticed, and the coordinator caused it: told to stop writing "the
listing", the writers were offered "the record" as the replacement, in their
prompts, by me. "The record gives no runtime" is the banned sentence. The voice
gate matched one noun and not the other, so nothing failed.

Three rules out of it:

- **When you ban a phrase, ban the construction, not the noun.** The gate now
  matches the record, its record, that record, this record, in the record, the
  data says, the compact file and the product page. Add the next synonym to the
  gate the day you first see it in a draft.
- **Never hand a writer a synonym as the fix.** The fix is a different kind of
  sentence: assert the absence in our own voice, or name the brand when
  disputing it. "No aspect ratio is published" and "Wyze does not say which
  chime it expects" are both right; every version that mentions our files is
  wrong, whatever the files are called.
- **A rule you enforce by grep is only as wide as the grep.** This is the same
  lesson as section 4b's "read the record, do not grep it for the shape you
  expect", arriving from the other direction: a gate that passes is not
  evidence, it is the absence of one specific kind of evidence.

The repair was sent back to the four writers who still held the context, with
an explicit instruction not to fix it with a script, because a regex swap would
have put one sentence shape on sixty pages and converted a voice problem into a
template frame.

### A named-forbidden example is the likeliest sentence a writer will write

The brief cites specific sentences as what NOT to write. Wave 2's writer D put
two of them on most of its list: "a cheaper sensor saves money in specific
places" on **22 of 25 guides**, which is the brief's own named example of the
trap, and "the cap is a ceiling and not a quote" on **12**, which is one of the
four portable closers the brief lists as having had to be rewritten after the
fact on the predecessor site.

The mechanism is obvious once seen: a worked example in a brief is the nearest
available wording when a writer needs that thought, and a negative example is
indistinguishable from a positive one at the moment of writing. So:

- **Never put a forbidden sentence in a brief as a quotable string.** Describe
  the shape and give the GOOD version in full. The lean brief now does this for
  the sourcing narration and should do it everywhere.
- **Grep the wave for the brief's own forbidden examples before registering.**
  It takes seconds and it is the highest-yield grep available, because those are
  the exact strings a writer has been handed.

### A pick that cannot do the thing the guide is about is padding

Three times in two waves a writer filled a lineup slot with a real product from
the wrong class and labelled it honestly, as though the label discharged the
problem:

- two USB switches in `best-kvm-switch-under-50`, which share peripherals and
  no video
- a 4K/60Hz HDMI 2.0 receiver in
  `best-av-receiver-for-4k-120hz-passthrough-under-500`, swapped in over an
  Onkyo that states 4K/120Hz passthrough, VRR and ALLM
- heated throws of 50 x 60 inches in a queen bed guide

Each writer flagged it, which is to their credit, and each thought the label
was the fix. It is not. A reader scanning six picks reads six recommendations.

The rule: **a lineup slot goes to a product that does the thing in the slug, or
the lineup is shorter.** Five picks is the floor and a five-pick guide that says
in its intro that the cap is thin is more useful than six where one cannot do
the job. The exception is a guide whose own axis is the comparison, as
`best-kvm-switch-with-usb-peripheral-sharing` legitimately ranks USB selectors
against KVMs and says so in its intro.

Two corollaries worth having:

- **A weakness within the axis is not a disqualification from it.** The Onkyo
  states 4K/120Hz without saying how many inputs carry it, which is a real
  criticism and belongs in its description. It is still the right kind of
  product. Do not trade a flawed on-topic pick for a clean off-topic one.
- **Check the overlap arithmetic before accepting a swap.** The writer avoided
  restoring the Onkyo because it feared pushing lineup overlap back over the
  trigger. It would have gone to 3 of 6 against a trigger of 4, because an
  earlier swap had already removed another shared pick. Do the sum: a fear of
  one gate produced a worse answer on another.

### Widening a gate re-opens work you have already registered

The banned-phrase ban was widened twice in one round: once to "the record",
once to its plural and loose forms. Each widening was correct and each one
invalidated guides that had already passed, been verified and been registered.
Writer B's 17 were clean under the singular ban and six of them failed the
moment the plural patterns landed, ten occurrences in total.

That is not an argument against widening a gate mid-round. It is an argument
for sequencing:

- **Widen the gate before you register, not after.** When a writer's report
  reveals a gap, as writer A's "57 plural forms remain" did, fix the gate and
  re-run it across every spec on disk, including the ones already registered,
  before registering anything else.
- **Re-run the full gate sweep over all published slugs after any gate
  change.** `for s in $(ls data/guides/*.ts | ...); do selfcheck $s; done` takes
  a minute and is the only thing that tells you how far back the change reaches.
- **Keep the writer resumable until the wave is closed.** Writer B was resumed
  three times, and the third time was only possible because nothing had been
  done to make it unreachable. A coordinator who closes a writer out as soon as
  its list is registered pays for the next gate change in its own prose.

### Silence from `lineup-overlap.mjs` is the pass

A writer reported that it could not confirm its own overlap count because the
tool "printed no output when I filtered it for this slug". That tool reads every
spec and prints only pairs at or above the trigger, so silence for a slug means
that slug has cleared. Say so in the brief: a gate that prints nothing has
answered, and a writer treating a pass as a failed measurement will either
re-do work or leave a real problem alone on the same reasoning.

### The frame bar and the dupe bar are not the same kind of rule

`cross-dupe` must reach zero: an identical sentence on two of our own competing
pages is duplicate content and there is no acceptable residue. `template-frame`
has a bar of 3 that this site has not yet met on a list over 20 guides, and its
residue is often shared product facts about a unit several guides legitimately
rank.

Treat them differently when a repair round has to be scoped. Wave 1 and 2's
four writers finished at:

```
             cross-dupe   frames@4   list size
writer A          0           50         27
writer B          0            0         17
writer C          0           41         20
writer D         37          115         25
```

Writer B is the proof that zero frames is reachable on a single-pool list, and
it took two rounds plus a correction of the coordinator's own miscount. Writer
D is the proof that the frame count tracks list length more than writer skill:
same instructions, 25 guides, 115 frames.

### Never pipe a gate's output through `tail`

The coordinator ran `template-frame.mjs <list> 4 | tail -22`, read the seven
frames that survived the pipe as the whole answer, and told a writer its own
estimate of about forty-five was pessimistic. The true count was **34 frames**.
The writer, correctly, deferred to the coordinator's number and left roughly
twenty-five frames alone on bad information.

These tools print a variable number of findings and the interesting ones are at
the TOP, sorted by how many guides share them. So:

- Count first: `node scripts/clone/template-frame.mjs <list> 4 | grep -c "^x"`.
- Sweep the thresholds, which is three seconds and tells you the shape of the
  problem: 25 frames at 4, 12 at 5, 4 at 6, 3 at 7, 0 at 8 is a very different
  report from 25 frames all sitting at exactly 4.
- Then read the whole output, or `head` it, never `tail` it.

The same applies to `cross-dupe`, `near-dupe` and both provenance gates. A
truncated gate report is worse than no gate report, because it carries the
authority of a measurement.

### Re-run the frame scan after any mass repair

Repairing one fault across a whole writer's list is itself a frame generator.
One writer removed about 150 banned-phrase occurrences across 17 guides by
hand, which is the right method, and the frame count still only fell from 34 to
25, because a hand-written replacement used in several guides is a shared
skeleton however carefully it was written.

So a repair round is not finished when the thing you asked for is fixed. Re-run
`template-frame.mjs` and `near-dupe.mjs` afterwards and compare against the
before figures, which means **taking the before figures before you send the
work back.**

### The first number from a hand audit is usually wrong

CLAUDE.md section 4b says a narrow pattern once reported 120 of 299 products
missing the excluded-user sentence, and that reading them showed almost all had
it. That repeated here exactly. A broad-looking pattern reported **67 of 102**
of one writer's products missing it. Reading the flagged descriptions found the
sentence present in every one sampled, in forms no pattern would cover:

> "a household that pays for the plan and wants a doorbell that never leaves
> the wall is the audience, and a long free feature list is not on offer"
> "a system that must run on battery with no mains socket near the door is
> where it fails"
> "a pick for a sunny doorstep and a poor one for a covered porch"

Widening the pattern took it from 67 to 52 and the next sample was clean too.
**Do not act on the count. Read four or five flagged entries first, every
time.** And note what the variety means: the writer had rotated the KIND of
sentence rather than the adjective, which is what the brief asks for and what
keeps the frame scan clean. A pattern that matches everything would have been
evidence of a template, not of compliance.

### Audit the PLAN for split clusters once, not each wave

`generate.mjs` filled every wave to exactly 50 and spilled the remainder, which
split **37 of 111 clusters** across two consecutive waves while its own section
heading said clusters are never split. A split cluster is section 4b's family
problem at wave scale: two writers, two rounds, neither able to see the other,
producing lineups that argue the same thing in the same words.

The packer now ends a wave early rather than cut a cluster, and `PER_WAVE` is a
target instead of a quota, so wave sizes run 27 to 50 across 46 waves. Two
clusters remain split because waves 1 to 3 are frozen, and the generator now
**names every remaining split cluster in its report** so the next one cannot be
discovered by accident.

Two standing rules out of it:

- Read the generator's `clusters split across waves` line on every run. It
  should name only frozen-prefix artefacts.
- Where a split survives, brief the second writer on the first: which guide
  owns which mechanism, and which of its slugs are capped siblings of a base
  guide it does not own. Have it `ls data/guides/` and read the base before
  writing the caps, or write those slugs last.

### Never run `compact.mjs --all` while writers are running

Writers read `scripts/clone/work/<slug>.compact.json` throughout their run.
`--all` rewrites every one of them, including the files the current wave's
writers are mid-way through. Compact the new wave's slugs by name instead. The
same applies to `search.mjs`: only touch pools nobody is holding.

### Check the drop reasons on a NEW category even when the count looks fine

Section 4b says to skim kept titles for pools whose count is unusual. On a
category the filter has never seen, that is not enough, because a uniformly
wrong pool looks uniformly healthy. Wave 2's portable projector pools held a
normal-looking 100 items, nineteen of which were galaxy and star night lights.
Read the kept titles of **every** pool in a new category, and grep them for the
product class's unpowered or decorative twin.

## 5. Slugs, links, redirects
- Slugs are lowercase kebab-case.
- **Never rename a published slug without adding a 301 to `public/_redirects`**,
  in both the slashed and unslashed form. Read the note at the top of that file:
  the slashed form is the one that is indexed and the one that was broken for
  five waves on the predecessor site.
- Before adding `relatedGuides`, verify every target slug exists.
- Before adding a round of slugs, check them against the published set in
  `data/guides.ts` for near-duplicates: normalise by dropping `best-`, splitting
  digit+unit forms, stripping plurals and stop words, then sorting the words.
  Then read the list by eye for synonyms the normaliser cannot see
  (noise-cancelling/ANC, mesh/whole-home, 4k/uhd, ssd/solid-state). A duplicate
  topic competes with our own page and wastes the writing budget.

## 6. Schema
Allowed on a guide: `Article`, `BreadcrumbList`, `ItemList` (name and url only).
Forbidden: `FAQPage` on commercial pages, `AggregateRating` built from our own
editorial scores, any fake price or rating count.

`Review` markup is a separate question from the voice. The team's testing is
real, so a `Review` is not dishonest in principle, but it is still off until the
owner decides: Google's product review guidance expects evidence of the testing
in the page itself, and a `Review` on a multi-product roundup is the shape most
often ignored or penalised. Do not add it on your own initiative. If it is
added later, it attaches only to a product with real `teamNotes` behind it.

## 7. Pre-commit gate
1. `npm run typecheck` clean.
2. `npm run lint` clean.
3. `npm run build` shows "Compiled successfully" and "Finished TypeScript".
4. Title has no doubled brand suffix, canonical has no trailing slash.
5. Voice gate, zero hits required in `data/guides/*.ts`:
   ```bash
   grep -oiE "the listing|according to the listing|per the listing|published spec|the manufacturer claims|the spec sheet|based on buyer feedback" data/guides/*.ts
   ```
   Telling the reader what to look for on a product page they are browsing is
   fine. The ban is on narrating where *we* got a number.

   First-person and hands-on wording is **not** in this gate: the team is real
   and the voice is the point of the site. What replaces it is the invented
   measurement check inside `selfcheck.mjs`, which flags a reading attributed to
   us. Review each hit against the team's notes rather than deleting it: on a
   lineup the team really did test, a hit is a true sentence and clears.
6. No secrets staged. `.env.local` is never committed.
