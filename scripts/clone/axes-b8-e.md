# Writer E, wave 8: mini PCs, axes and constraints

18 slugs in `scripts/clone/list-b8-e.txt`, one cluster. Research:
`docs/research/mini-pc.md`, read once, and nothing else from docs except the lean
brief.

**NO web search.** Everything is in that file and in each slug's
`scripts/clone/work/<slug>.compact.json`. Budget about five tool calls per
article.

## Before anything else

Read `docs/BEST-GUIDE-BRIEF-LEAN.md`. It is the only other document you read.
Do not read CLAUDE.md. **Never read a whole cluster's compact files at once**:
open one slug's file, write that slug, move on.

Write the base topics first, then the caps, and run `template-frame.mjs` every
four articles rather than at the end.

**Five things earlier waves got wrong. They cost five repair rounds between
them, and every one is cheap to avoid from the first draft.**

1. **`opening-repeat` prints TWO sections**, product descriptions and all prose
   fields, each with its own verdict. Three writers in two waves read the first,
   saw it pass and reported the gate clean while the second was failing.
2. **`underCap` is the only price field that decides a cap**, never `priceTier`,
   which is a relative label inside a pool that was never price filtered.
   Over-cap picks have shipped twice this way, 50 in one wave and 5 in another.
3. **Vary the grammatical subject, not the adjective.** Nine of one writer's
   openings began with a bare "A" plus the product noun, and seven of another's
   opened the same mechanism the same way. `template-frame` cannot see that
   skeleton; `opening-repeat` can.
4. **A pick swap needs a grep over your WHOLE list, not just the guide you
   swapped.** One guide shipped a sentence telling the reader to buy a product
   that was not in its lineup, because the cross-reference lived in a SIBLING
   product's description. Every provenance gate passed it.
5. **Never narrate where a figure came from.** Four synonyms have now been
   banned in sequence: the listing, the record, feature text, and most recently
   **the pool**, which had already shipped about 60 times before anyone noticed.
   If you reach for a noun that means "our source", rewrite until the sentence
   has no source in it. Say it about the lineup, the category or the picks.

## The axis each guide owns

18 guides on one pool. Where a product legitimately appears in several lineups,
each guide gives its OWN reason for ranking it. `lineup-overlap.mjs` prints only
pairs at or above the trigger, so silence for your slug is a pass.

- `best-fanless-mini-pc`: **no fan is a thermal budget, not a feature.** This
  guide owns the passive-cooling argument: what a fanless chassis costs in
  sustained TDP, and that silence is the point. Say which picks state a fanless
  design rather than a quiet one.
- `for-home-server-use`: **uptime hardware.** Wired networking, how many drives
  fit, whether it will wake and restart after a power cut, and idle draw. This
  guide owns the always-on case.
- `for-plex-transcoding`: **hardware transcoding, and whether it is needed at
  all.** Quick Sync or an equivalent block, and the honest point that direct
  play beats transcoding. Cite the published `best-streaming-device-for-plex`
  guide for the client side rather than rebuilding it.
- `for-office-work`: **the memory configuration and the ports.** This is where
  the single-channel trap bites hardest, because the machines at this tier are
  the ones that ship one stick.
- `for-digital-signage`: **running all day at a fixed resolution**, display
  outputs, and the thermal point about an enclosed mount.
- `for-vesa-mounting-behind-a-monitor`: **the bracket is in the box and the heat
  is behind a panel.** This guide owns the mounting argument: whether a VESA
  plate is included, chassis depth, and what a monitor's own warmth does to a
  15W chassis.
- `with-dual-ethernet`: **two ports ON the machine**, and what the second one
  is for: a router or firewall build, or a NAS link. Name the speed of each,
  because 2.5GbE plus gigabit is not two 2.5GbE ports.
- `for-proxmox`: **virtualisation needs memory capacity and slots**, and the
  honest finding is that almost no record names Proxmox. Rank on RAM ceiling,
  slot count, core count and the NIC, and say the hypervisor support is your
  reading of the hardware rather than a claim anyone printed.
- Bare caps `under-200 / -300 / -500 / -700`: 200 is **what an N-series chip and
  a single stick really give you**. 300 is **where dual channel and a free M.2
  slot start appearing**. 500 is **sustained TDP and port mix**. 700 is **the
  machines that publish both a RAM configuration and a 2.5GbE port**.
- Family caps for `for-home-server-use`, `for-plex-transcoding` and
  `for-office-work` at 200 and 300: the base owns the mechanism, each cap owns
  what the cap forces you to give up, named per pick, and the two caps in one
  family must not give up the same thing.

## What you must reject by hand

The profile exempts "mounting bracket" and "wall mount bracket", because a mini
PC ships a VESA bracket and names it in its own title. **A lineup slot goes to a
product that does the thing in the slug, or the lineup is shorter. Five picks is
the floor.**

- **A bracket, case, stand or dock sold alone is not a computer.**
- **A barebones unit with no RAM and no SSD is a kit.** If a record says
  barebones or lists 0GB, it does not fill a slot in a guide with a price cap,
  because the buyer still has to buy parts.
- **An Android TV box is not a mini PC**, and these pools hold them. This site
  already ranks those as streaming devices.
- **A stick PC** is a different form factor and a much weaker machine.
- A used or refurbished enterprise micro desktop is a real product and a
  different purchase; label it where you rank one.

## relatedGuides

Only slugs that already exist under `data/guides/` may be linked, and no mini-pc
slug exists until I register this wave. The published `best-docking-station-*`,
`best-nvme-ssd-*` and `best-streaming-device-for-plex` guides are fair targets.
Verify each with `ls` first.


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
  a fan bearing that whines by month six, thermal paste under a warm cabinet,
  a dust filter nobody cleans, an M.2 drive with nowhere to breathe, a BIOS
  update that has to be done from a USB stick.
- **A closing line that names no product and no number fits any guide and
  belongs to none.** Every closer names a pick and a figure. Do not reach for a
  price-cap closer at all; where you need to say a cap is a ceiling, make the
  sentence about a named pick at that cap instead.
- Eighteen guides on one pool is exactly the condition that produces a frame.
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

> No RAM configuration is published for this one, so you cannot tell whether
> 16GB means one stick or two, and that is the difference between a quick
> machine and a slow one.

> GEEKOM states 32GB in two sticks here, which is why it keeps up with
> machines carrying a faster chip and a single module.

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
- `node scripts/clone/cross-dupe.mjs scripts/clone/list-b8-e.txt 45 2` must
  reach zero.
- `node scripts/clone/template-frame.mjs scripts/clone/list-b8-e.txt 4`:
  **count it with `grep -c` and sweep thresholds 4, 5, 6 and 8. Never pipe a
  gate through `tail`**, because these tools sort the worst findings to the top.
  Nothing should exceed 3.
- `selfcheck` rejects a sentence repeated three times, so no filler sentence
  reused across sections.

Report back with: slugs done, tool calls per article, first-draft words, the
near-duplicates you kept and why, anything you rejected as off class, and any
slug you believe is a skip with its reason.


## Pool notes from Stage A, read before you start

135 distinct products across the 18 pools, and the corpus is clean by this
site's standards: six contaminants in all. Every pool holds 15 or more real
items except the ones noted below. `underCap` is the only price field you may
act on.

```
under-200        25 items, 20 under cap    under-300   23 items, 21 under
under-500        20 items, 17 under cap    under-700   22 items, 21 under
home-server-use-under-200   18, 13 under   -under-300  23 items, 21 under
office-work-under-200       26, 21 under   -under-300  26 items, 24 under
plex-transcoding-under-200  29,  6 under   -under-300  30 items, 12 under
```

- **`for-plex-transcoding` and its two caps were re-fetched** on Quick Sync and
  media-server keywords, because the first fetch gave the base guide 15 items
  and the under-200 cap only 4 under cap. They are now 34, 29 and 30 items.
  Read those compact files fresh; they have changed since the brief was written.
- `for-vesa-mounting-behind-a-monitor` was re-fetched for the same reason and is
  now 29 items. Its first pool was half brackets, which is the collision this
  profile exists for.
- Two phrases were tested and REJECTED during Stage A, and both tell you
  something about this category: `vesa mount` hit 8 items of which SEVEN were
  real mini PCs advertising VESA mounting as a feature they have, and `bay nas`
  hit the AOOSTAR WTR PRO, which is a NAS-shaped mini PC and a legitimate
  candidate for your home server guides. Expect records to advertise the mount
  and expect NAS-style machines to be real.
- The corpus carries a lot of **barebones** units (AOOSTAR, msi Cubi and
  others) that state no RAM and no SSD. In a capped guide they are not a pick,
  because the buyer still has to buy parts the cap does not cover. Say so if you
  mention one.
- It also carries **stick PCs** (MeLE PCG02, HiGOLE and similar) and **used
  enterprise micro desktops** (HP EliteDesk, Dell OptiPlex, Lenovo ThinkCentre).
  Both are real and both are a different purchase; the stick ones will crowd
  `best-fanless-mini-pc` in particular, so decide early whether that guide
  ranks them and say which each pick is.
