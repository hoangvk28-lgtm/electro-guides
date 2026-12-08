# Playbook: batch content writing with AI sub-agents (ElectroGuides)

Ported from ChairAdviser on 2026-12-04, which proved these rules over eleven
waves and roughly 500 guides, and which had them from SweetLivingRoom and
MachineFanatic before that. The generic rules are unchanged; the file names,
thresholds and the "what is different here" section are ElectroGuides'.

**This site has published nothing yet.** Two things follow. First, every
published-set check below (the second `cross-dupe` run, the dedupe pass, the
`template-frame` backlog run) returns an empty answer for wave 1 and becomes
load bearing from wave 2 on: run them anyway, so the habit is in place.
Second, `scripts/clone/junk.mjs` carries seed phrase lists that have never been
tested against a fetched corpus. Validating them against wave 1's kept titles,
by the procedure written at the top of that file, is the first real job of the
first wave.

## 1. Who does what
- **Coordinator (main session):** picks topics, dedupes, runs the zero-token data
  scripts, spawns writers, registers and builds, commits, pushes only after the
  owner approves.
- **Writers (sub-agents):** cheapest capable model (Sonnet). They read one lean
  brief, write one spec per topic, run one check script, fix and stop. They never
  register, build, commit or push.

## 2. Before any writer starts (zero AI tokens)
1. `git pull` so another machine's finished topics are not written twice.
2. Near-duplicate check against the published set in `data/guides.ts`. Normalise
   by dropping `best-`, splitting digit+unit forms, stripping plurals and stop
   words, then sorting the words. Then a manual pass for electronics
   synonyms, which word overlap misses: noise-cancelling/ANC, wifi/wireless,
   mesh/whole-home, large-room/big-room, budget/cheap/affordable/under-N,
   portable/travel/compact, quiet/low-noise, bluetooth/wireless, 4k/uhd,
   ssd/solid-state. Never add a topic that targets the keyword of a live page.
3. Fetch and compact, then prefilter:
   ```bash
   node scripts/clone/fetch.mjs scripts/clone/topics.json
   node scripts/clone/compact.mjs --all
   node scripts/clone/prefilter.mjs 4
   ```
   The coordinator skips thin topics. A writer discovering it costs ~40k tokens.
4. Research once per cluster into `docs/research/<cluster>.md`; later topics in
   the cluster reuse it with no web search.

## 3. Agent split

**The owner's standing decision, taken 2026-12-04 after wave 1 and 2: about 12
topics per writer, four writers to a wave of 50.** This replaces the inherited
table below, which came from a site where a round was 20 guides and a writer
was never asked to hold 27.

| Topics in the round | Writers |
|---|---|
| up to 12 | 1 agent |
| 13 to 25 | 2 agents, about 12 each |
| 26 to 50 | 4 agents, about 12 each |
| over 50 | waves of 4, about 12 each |

Why the inherited "about 25 each" was wrong here, with this round's figures:

| Writer | Topics | Tokens | Wall clock | Repair rounds |
|---|---|---|---|---|
| A | 27 | 848k | 58 min + repairs | 1 |
| B | 18 | 589k | 40 min + repairs | 2 |
| C | 20 | 684k | 41 min + repairs | 2 |

- **A prompt error is multiplied by the list length.** One wrong line in the
  prompt, the synonym for a banned phrase, cost 234 hand fixes in writer A's 27
  guides against 89 in writer C's 20. At 12 the same error costs half that and
  is visible sooner, because the first report arrives earlier.
- **Wall clock, not just tokens.** Four writers of 12 finish in roughly the time
  one writer of 27 takes, and the coordinator can start gating the first list
  while the others run.
- **The frame problem scales with the list.** Writer B brought 17 guides to zero
  frames at threshold 4. Writers A and C, on 27 and 20, stopped at 50 and 41.
  A writer writing 12 guides from one pool has far fewer chances to template.
- The cost is four startups rather than two, which is roughly 10 to 15k tokens
  each and is cheap against any of the above.

Keep every topic family with one writer: that constraint comes first and the
twelve is a target, so a writer may take 9 or 15 to keep a family whole.

- Never 3+ agents at once, never agents of 5 to 10 topics: each startup costs
  ~10 to 15k tokens. Under about 4 topics, write them in the main session
  instead, since one agent's startup is most of the cost of the round.
- Split by cluster, not alphabetically. Sibling topics (`best-mesh-wifi-system`
  and `best-mesh-wifi-for-large-house`) stay with one agent so the lineups and
  sentences stay distinct.
- Each agent writes skips to its own file (skip-a / skip-b).
- Resume a writer that stopped early while its context is under ~150k. Once it
  reports a very large context, hand the rest to a fresh agent and paste the
  previous writer's lessons into its prompt.

## 3a. How the two writers actually run (MachineFanatic, rounds 20 to 47)

MachineFanatic ran this exact split across roughly 2,200 guides. Everything
below was paid for there. Read it as the operating detail under section 3.

**One continuous run per writer, continued by message, never respawned.** Each
agent takes its whole list in a single run and is pushed along with
`SendMessage` when it pauses, so the prompt cache is reused. Round 45 states the
reason outright: respawning a writer to finish its own list pays the startup and
the brief re-read twice.

**Say in the prompt that the token budget is approved.** A round 45 writer
stopped after 2 guides "to save tokens" and had to be told to continue. The
prompt template in section 5 already ends with the no-stopping line; keep it.

**Never let a writer build a generator or a shared sentence pool.** This is the
single largest quality failure in that log, twice:
- Round 21 writer B built a generator from shared pools against the brief. A
  second Sonnet pass tried to rewrite it, again with a script, and the round
  shipped with "product descriptions read templated and in places
  ungrammatical". The owner accepted the debt rather than pay to redo it.
- Round 47 both writers used pool-plus-seeded-shuffle. Before any fix, **74
  prose sentences of 60+ characters appeared in 15 or more guides, the worst in
  all 41 of writer A's.** The repair wrote 2 paraphrase variants per sentence
  and picked one by slug hash, 910 replacements across 69 files, and still left
  652 sentences of 70+ characters in 3 or more guides. Round 46, hand written,
  measured 2 on the same metric.

That is the contrast to quote at a writer: 2 versus 652. The rule in the prompt
is ONE `Write` per spec, written by hand, and no script that assembles prose.

**The description-opening metric, which we do not yet have.** MachineFanatic
counts the most common 4-word opening across the round's product descriptions
and will not ship above 6. It catches the template frame from the other end:
"The tradeoff is that" 61 times, "It suits cooks who" 41, "Charge the pack
after" 6. Our `template-frame.mjs` measures 6-word skeletons anywhere in the
spec; the opening count is cheaper and sharper, and the two do not overlap. Add
it to the gate list for wave 1 and report the number in `WAVE-STATE.md`.

**A repetition-fix pass is a third Sonnet, and it edits by hand.** Rounds 33,
39, 42 and 43 each ran one. Round 42's first pass was so templated that about
190 sentences were rewritten by hand in the spec JSON and every guide rebuilt.
The pass edits `scripts/clone/specs/<slug>.json` and re-runs `finish.mjs`,
never the generated `.ts`.

**Research once per cluster, into a file, and reuse with no web search.** Rounds
24, 29, 44, 46 and 47 all did this; round 44 ran zero web searches because both
research files already existed. On ElectroGuides the file is
`docs/research/<cluster>.md` and the coordinator writes it before spawning.

**Thin or accessory-heavy pools are normal and are fixed with more searches,
not with a padded lineup.** Round 2 needed extra `search.mjs` queries on 11 of
44 slugs. That cost is zero AI tokens and it is always cheaper than a writer
discovering the pool mid-article.

**Writers skip, the coordinator records.** Every skip in that log carries a
reason in one line: "only 2 distinct Eureka wet-dry washers", "no machine under
cap, only solutions", "Shark makes none". Separate `skip-a.txt` / `skip-b.txt`
per writer, same as section 3.

**Two warnings from the tail of that log, both about trust:**
- A writer that reports a lineup weakness is doing its job. Round 47's writer
  flagged steam mops in an electric-mop lineup and hedged claims it had inferred
  from a title. Both were correct and both were left in the log rather than
  silently fixed. Read the writer's final report, and put what it admits into
  `WAVE-STATE.md`.
- Round 2's agent A never read the parent guides it was told to read, and round
  39's writer A simply missed a slug on its own list. Diff the finished slugs
  against the list file before registering. Do not take "done" on faith.

## 3b. Stage A is where this site's rounds actually go wrong

Waves 1 to 3 produced four junk-filter bugs and one plan bug, and not one of
them was a writing problem. CLAUDE.md section 4c holds the full account. The
coordinator's checklist that came out of it, in order:

1. **Before fetching a wave with a new product type**, expand the product
   class's literal name and grep `junk.mjs` for each word. KVM is a keyboard
   switch; a surge protector is a power strip. A hit is a bug, and the fix is a
   `junkProfile` added before the fetch rather than after.
2. **Read the generator's `clusters split across waves` line.** It should name
   only frozen-prefix artefacts. Where a split survives, brief the second
   writer on which guide owns which mechanism.
3. **Never `compact.mjs --all` while writers are running.** It rewrites the
   files they are reading. Compact the new wave's slugs by name.
4. **Print drop reasons on every pool of a new category**, not just the thin
   ones. A uniformly wrong pool looks uniformly healthy: one wave's projector
   pools held a normal 100 items of which nineteen were galaxy night lights.
5. **If a pool is contaminated, suspect the keyword before the market.** A
   light-shaped keyword returns lights. Re-run `search.mjs` with keywords
   written around the product class you want.
6. **Write down what the filter cannot decide**, and put it in the cluster's
   research file and the writer's axes brief. Loosening a phrase to rescue a
   class always lets its lookalike back in.

## 3c. The axes brief, which is now a required artefact

Each writer gets `scripts/clone/axes-b<N>-<x>.md` alongside its list, written
by the coordinator before spawning. One entry per slug naming the figure that
guide ranks on, plus the cluster's spec traps and the lineups of any published
sibling. It exists because a wave of 18 guides from one product pool will
otherwise converge, and because the writer cannot see the published set.

An axes entry says three things: the axis this guide owns, which argument
belongs to a sibling and must not be rebuilt here, and who the guide's picks
do not suit. Write the deepest treatment of a shared mechanism into ONE named
guide and tell the others to cite it.

## 4. The lean brief (the biggest saving)
`docs/BEST-GUIDE-BRIEF-LEAN.md` holds every rule a writer needs. Writers read
only that file, never `CLAUDE.md`.

- Per-section word budgets sum to about 10% above the floor. SweetLivingRoom's
  brief once summed to ~2,700 words against a 3,000 floor, so every article
  needed 6 to 10 padding edits, which roughly doubled the cost per article.
  ElectroGuides' floor is 4,200 and the brief's budgets sum to about 4,700.
- Tool-call budget: one read of a whole cluster's compact files, ONE Write, ONE
  `finish.mjs`, at most ONE combined fix Edit. About 5 calls per article.
- The brief lists `selfcheck.mjs`'s common failures up front so the first draft
  avoids them.
- One command after writing: `node scripts/clone/finish.mjs <slug>`.

## 5. Writer prompt template
```
You are the writer for ElectroGuides round <N>. cd to the repo root before any script.
Read ONLY docs/BEST-GUIDE-BRIEF-LEAN.md. Your list, in order: scripts/clone/<list file> (<count> topics, grouped by cluster).
Per topic: read scripts/clone/work/<slug>.compact.json (read the whole cluster's compact files in one call),
reuse docs/research/<cluster>.md, NO web search, write scripts/clone/specs/<slug>.json in ONE Write following
the word budgets, run `node scripts/clone/finish.mjs <slug>` once, at most one combined fix Edit.
Skip a topic with fewer than 4 real on-topic products: append "<slug>: <reason>" to scripts/clone/<skip file>.
Write every spec BY HAND, one Write each. Do NOT build a generator, a shared sentence pool, a
seeded shuffle or any script that assembles prose, and do NOT fix a repetition report with a script.
A sibling site shipped a round that way and left 74 sentences on 15 or more pages against 2 on the
hand-written round before it. Vary how sentences OPEN as well as what they say: the coordinator
counts the most common four-word opening across your whole list and will send the round back above 6.
Your token budget is approved. Work your whole list in this one run and do not stop to save tokens.
Lessons from earlier writers: <paste>.
Do NOT register, build or use git. Your context is summarized automatically, so do not stop because of token count.
Final report: finished, skipped with reasons, remaining.
```

## 6. Finish (coordinator)
```bash
node scripts/register-dynamic-guide.mjs <slugs>
node scripts/register-new-guides.mjs <slugs>
npm run typecheck && npm run lint && npm run build
```
Grep the build output for `Compiled successfully` **and** `Finished TypeScript`:
a wrapping pipe can report exit 0 over a crashed build.

Before registering, run the five checks a writer cannot run on itself:

```bash
node scripts/clone/cross-dupe.mjs scripts/clone/list-b<N>-<W>.txt 45 2
node scripts/clone/near-dupe.mjs  scripts/clone/list-b<N>-<W>.txt 0.9
node scripts/clone/asin-provenance.mjs    scripts/clone/list-b<N>-<W>.txt
node scripts/clone/numeric-provenance.mjs scripts/clone/list-b<N>-<W>.txt
node scripts/clone/opening-repeat.mjs     scripts/clone/list-b<N>-<W>.txt 4 6
```

Then run `cross-dupe` a second time over **every** published slug, built with
`ls data/guides/*.ts`, not just the wave. Writers cannot see the published set,
and that run has twice caught a new guide reusing a sentence from a page shipped
months earlier. Run `lineup-overlap.mjs` here too, since it reads the specs and
you want the answer before you register, not after.

CLAUDE.md section 4b holds the full list of what waves 1 to 5 got wrong and the
procedures that came out of it. Read it before planning a wave.

`cross-dupe.mjs` catches prose repeated across guides. `selfcheck.mjs` only ever
reads one guide, so a writer can pass every per-slug check and still ship the
same sentence on fourteen pages. Batch 1 writer A did exactly that: 68 shared
sentences across 23 guides, concentrated in `howWeEvaluated`, the `howToChoose`
notes and `specDecoder`. Send the report back to the writer rather than
rewriting it yourself, since the writer still holds the context for every guide
in its list. Also check product lineups between sibling guides: a pair sharing
4 or more of 6 picks needs reworking.

Then write the log entry in `docs/clone-log.md`, commit locally, show localhost
links, and push only after the owner approves.

## 7. Measuring cost honestly
An agent's raw token total includes cached context re-reads, billed at about a
tenth of the price. Report tool calls per article and words per first draft next
to the raw total, not just "tokens per article".

## 8. What is different on ElectroGuides
- **Data source is the Amazon Creators API**, not PA-API. Credentials live in
  `.env.local` as `AMAZON_CREATORS_CREDENTIAL_ID`, `AMAZON_CREATORS_SECRET`,
  `AMAZON_CREATORS_VERSION=3.1`, `AMAZON_PARTNER_TAG` (the tag of the Associates
  account that issued the credentials) and `SITE_AMAZON_TAG=electroguides-amz-20`
  (the tag written into published links). The two tags differ on purpose, and on
  this site the partner tag is shared with ChairAdviser while the site tag is
  not.
- **Accessories and spare parts are the main junk problem.** A search for an air
  purifier returns replacement filters, a search for a TV returns mounts and
  remotes, and a search for headphones returns cases. `scripts/clone/junk.mjs`
  is the single filter shared by compact and prefilter. Phrase based only, and
  its lists are UNVALIDATED seeds: read the procedure at the top of that file
  before adding or removing a phrase.
- **Category boundaries are softer here than on a furniture site.** A soundbar is
  a speaker, a NAS is a computer, a robot vacuum is both a smart home device and
  an appliance. Expect to move terms between `WRONG_CATEGORY` lists after
  reading the first corpus, and expect some topics to need a `junkProfile`
  rather than a category.
- **Word floor is 4,200 and the ceiling is 6,000.** Electronics guides carry
  several figures per pick (throughput, capacity, noise, draw, support window)
  and name who each pick excludes, so the floor is the same as ChairAdviser's.
- **Hands-on specialist voice.** See `CLAUDE.md` section 4 Voice. Writers must
  never narrate sourcing ("the listing says", "published specs"), which
  `selfcheck.mjs` fails the build on. Hands-on first person is REQUIRED here,
  unlike on MachineFanatic and the older siblings where it was banned: the test
  team is real. What is still banned is an invented measurement, protocol,
  duration or incident attributed to us. `selfcheck.mjs`'s invented-measurement
  check flags those; review each hit against `teamNotes` rather than deleting.
- **A figure needs its measurement condition**, not just its number: sustained
  rather than peak throughput, full-screen rather than peak brightness, coverage
  area with its air changes per hour, battery life at a stated volume. A bare
  number hides whether the product does the thing the reader needs.
- **Both provenance gates carry a wider unit list than ChairAdviser's**, because
  this site spans watts, nits, decibels, gigahertz, megabits, millilitres and
  quarts. When one gate gains a unit, the other needs it in the same commit.


## Owner decision, 2026-12-08: no wave-level style repair round

See CLAUDE.md section 4a. In short: the coordinator still RUNS every gate, and
still sends back anything that makes a guide WRONG (over-cap picks, provenance
and claim hits that survive reading the record, packaging-sourced figures that
decide a ranking, a sentence recommending a pick not in the lineup, a raw ASIN
in prose, an unsupported safety or standard claim, cross-dupe above zero,
selfcheck failures, a guide within 30 words of a word limit).

It no longer sends writers back for style residue measured at wave level:
template frames at threshold 4, `opening-repeat` failing because two clusters
converged on one opening, or near-duplicate pairs that are the same product
fact. Those numbers go into `docs/WAVE-STATE.md` as accepted residue.

Writers should therefore get these right in the FIRST draft, because nobody is
coming back for them: vary the grammatical subject rather than the adjective,
and never reuse a sentence shape for a mandated thought.
