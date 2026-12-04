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
| Topics in the round | Writers |
|---|---|
| up to 25 | 1 agent |
| 26 to 50 | 2 agents in parallel, about 25 each |
| over 50 | waves of 2 agents, about 25 each |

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

Before registering, run the four checks a writer cannot run on itself:

```bash
node scripts/clone/cross-dupe.mjs scripts/clone/list-b<N>-<W>.txt 45 2
node scripts/clone/near-dupe.mjs  scripts/clone/list-b<N>-<W>.txt 0.9
node scripts/clone/asin-provenance.mjs    scripts/clone/list-b<N>-<W>.txt
node scripts/clone/numeric-provenance.mjs scripts/clone/list-b<N>-<W>.txt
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
  account that issued the credentials) and `SITE_AMAZON_TAG=electroguides-20`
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
- **Specialist voice, not a document review.** See `CLAUDE.md` section 4 Voice.
  Writers must never narrate sourcing ("the listing says", "published specs")
  and must never imply hands-on testing. `selfcheck.mjs` fails the build on both.
- **A figure needs its measurement condition**, not just its number: sustained
  rather than peak throughput, full-screen rather than peak brightness, coverage
  area with its air changes per hour, battery life at a stated volume. A bare
  number hides whether the product does the thing the reader needs.
- **Both provenance gates carry a wider unit list than ChairAdviser's**, because
  this site spans watts, nits, decibels, gigahertz, megabits, millilitres and
  quarts. When one gate gains a unit, the other needs it in the same commit.
