# Wave 4 repair queue, coordinator notes

Never more than two writers at once. This is what is owed, in priority order.
Each item names the gate that found it and the measurement, so the next agent
does not have to re-derive it.

## 0. NINE OVER-CAP PICKS IN SIX GUIDES. BLOCKS REGISTRATION. Highest priority.

Writer O reported honestly that it had not checked any price, so the "under $N"
fit of its lineups was unverified. It was right to flag it and the audit found
real misses. `underCap` in each compact file is derived from the record's own
`price_internal_only`, so it is a real price and not a tier estimate.

A guide titled under $30 that ranks a $79 product is wrong in the one way a
reader checks immediately, and every one of these pools has plenty of genuinely
under-cap items, so there is no thin-market excuse.

```
guide                                        cap   pick         price    over   under-cap
                                                                                items in pool
for-nintendo-switch-under-50                  50   B07T4M8GJV   $188.00   276%     15
  Audio-Technica ATH-G1                       50   B074NBSF9N    $59.99    20%
mixing-at-home-under-30                       30   B00HVLUQW8    $79.00   163%     15
  Audio-Technica ATH-M30x                     30   B09D3MFSGJ    $32.99    10%
                                              30   B0FB3QKRXJ    $30.99     3%
mixing-at-home-under-50                       50   B0HBQTCPZ9    $69.99    40%     22
  Superlux HD990                              50   B0C1N1TBYB    $56.99    14%
with-inline-mic-under-30                      30   B01N7EXSJL    $34.99    17%     31
surge-protector-for-home-theatre-under-30     30   B00D600HJU    $32.86    10%     15
wired-headphones-under-200                   200   B0F4DBP55P   $209.99     5%     35
```

The two at 276% and 163% over must be replaced outright. The rest are a
judgement the repair writer makes per guide and must state in its report: a
pick a few percent over a cap is a defensible ranking only if the guide says
plainly that it sits above the cap and why it earns the slot, and the cleaner
answer in most cases is to take an under-cap pick from the same pool. Replacing
a pick means rewriting its description, its pros and cons, its `howToChoose`
row and any sentence elsewhere that names it, then re-running `finish.mjs` and
checking the guide is still inside 4,200 to 6,000 words.

The audit that found this, which should be re-run after the repair:

```
node --input-type=module -e "
import {readFileSync, existsSync} from 'node:fs';
const t=JSON.parse(readFileSync('scripts/clone/topics-w04.json','utf8'));
for(const x of t){
  if(!x.priceCap || !existsSync('scripts/clone/specs/'+x.slug+'.json')) continue;
  const s=JSON.parse(readFileSync('scripts/clone/specs/'+x.slug+'.json','utf8'));
  const d=JSON.parse(readFileSync('scripts/clone/work/'+x.slug+'.compact.json','utf8'));
  const f=new Map((d.items||d.products||[]).map(i=>[i.asin,i.underCap]));
  const bad=(s.products||[]).filter(p=>f.get(p.asin)===false);
  if(bad.length) console.log(x.slug, bad.map(p=>p.asin).join(','));
}"
```

**No price may appear in the copy.** The cap figure is allowed because the slug
names it; the product's price is not, and none of these numbers may be written.

## 0b. 41 MORE OVER-CAP PICKS, in 11 guides. The wave's worst defect.

The same failure as item 0, found again after two more clusters landed, and the
cause is a coordinator omission: no cluster brief ever named the `underCap`
field, so writers read `priceTier` instead, which is only a relative label
inside a pool that was never price-filtered. Writer W asked outright whether
unverified caps were acceptable. They are not.

  toaster-oven, 7 guides, 27 over-cap picks   -> writer Y, running
  nvme-ssd, 4 guides, 14 over-cap picks       -> `scripts/clone/list-b4-z.txt`

```
nvme-ssd-under-100                 100   B0GJSFFLXZ
nvme-ssd-for-ps5-expansion-under-50 50   B0F25F243C B0CN9DRTCR B0DC8K6KQD
                                         B0DN7JK8T4 B0DBR9RZLV B0CM8RVVG1   7 under-cap of 27
nvme-ssd-for-ps5-expansion-under-75 75   B0BHJGV9WR B0H67RTS5D B0F43HC711
                                         B0FGP7W3NJ B0DXDRZ2QN             8 under-cap of 28
nvme-ssd-for-steam-deck-under-50    50   B0BCQ59XRF B09HY56CS4
```

No pool is thin: every one holds 7 to 12 genuinely under-cap items. The PS5
caps are the hard ones, because Sony's own 5,500 MB/s recommendation and a
required heatsink push the price up, so expect to say plainly which picks miss
Sony's recommendation at that cap rather than pretending the cap buys it.

The `underCap` rule is now written at the end of the lessons file and every
later brief points at it first.

## 1. NVMe cluster, 40 template frames at threshold 4. BLOCKS REGISTRATION.

Writer S wrote all 17 and cleared every other gate: cross-dupe 0, both
provenance gates 0, opening-repeat passes at 6, lineup-overlap silent, 6
near-dupe pairs all justified. Frames are the one failure, and it reported the
sweep honestly, from 54 down to 40 after reworking about 110 sentences by hand:

```
@4  40 frames     @5  20     @6  9     @7  3     @8  1
```

They sit mostly in `pros` and `cons` bullets, `specDecoder` watchFor lines and
the excluded-user sentence, and they are nearly all one family: the honest
statement that a figure is not published. Survivors named by writer S:
"and a five year limited warranty", "for a buyer who wants a", "type or cache
detail is printed", "figure or warranty term is printed", "mb s write are
printed for", "so the trade off is honest".

The repair that worked on the cooling pads is the model: a frame is counted per
GUIDE not per sentence, the short fields matter as much as the descriptions, and
the construction has to change rather than the nouns. Do not use a script.

Brittle guides to protect while rewriting, all within 50 words of the floor:
steam-deck-under-75 at 4,217, under-75 at 4,225, under-150 at 4,231.

## 1b. Toaster oven cluster, 14 frames at threshold 4.

Writer W's sweep: 14 at 4, 4 at 5, 0 at 6 and above. Mostly shared product-fact
phrasing rather than a mandated sentence, which is the acceptable residue class,
but it is still over the bar. Named: "bake broil toast and keep warm" (5),
"minute timer with stay on and" (5), two "stay on ... ready bell" windows (5
each), "200f to 450f range" (4), "non stick back pan and wire" (4), "rack
positions and a bake pan" (4). The fix is to rotate the Elite Gourmet,
BLACK+DECKER and Hamilton Beach spec phrasing in one or two guides per frame.

Eight of these guides sit within 50 words of the 4,200 floor, so protect the
word count while rewriting.

## 2. Wired headphone cluster, 11 frames at exactly 4.

The cluster is COMPLETE at 21 of 21. Writer O repaired writer I's 13 from 9
frames to 0 at every threshold, by hand and with no noun-swap script, and both
near-dupe pairs were rewritten rather than kept. Over the combined 21, however,
`template-frame` shows **11 frames at exactly 4 and 0 at 5**, so the
distribution is shallow but the bar of 3 is not met.

The frames are the mandated sentences and the shared missing-figure line, not
product facts, whatever writer O concluded: "and keep the receipt for the"
(the warranty line), "ear pads press on the ear" (the comfort note),
"frequency range or sensitivity is printed" (the absent-figure line),
"an over ear pair such as" and "a second pair plug into the".

Note that CLAUDE.md records this bar as never yet met on a list over 20 guides,
and 0 at 5 on 21 guides is the best distribution this project has had at that
size. Treat it as a tidy-up rather than a blocker, and take it after item 0.

## 3. Surge protector cluster, 4 template frames.

The cluster is complete at 11 of 11 and every other gate is clean. Writer K is
past its context and cannot be resumed, so this needs a fresh agent with
`scripts/clone/list-b4-surge.txt`.

`template-frame` sweep over the 11, measured with grep -c and read from the top:
**4 frames at threshold 4, 1 at 5, 0 at 6.** The bar is 3, so four frames
exceed it. All four are the mandated sentences again:

- `x5 "is named so a spent unit"` plus 2 overlapping windows, in
  home-theatre-under-30, under-30, under-50, with-flat-plug, wall-mounted
- `x4 "a spent unit gives no warning"` in home-theatre-under-30, under-30,
  with-flat-plug, wall-mounted
- `x4 "is the only strip here that"` in for-gaming-setups, for-outdoor-use,
  under-30, with-flat-plug
- `x4 "warranty and a connected equipment guarantee"` in for-gaming-setups,
  home-theatre-under-20, home-theatre-under-30, with-flat-plug

The first two are one argument in two windows: the spent-protector indicator
mechanism. `best-surge-protector-under-50` owns that mechanism by design, so it
keeps the deepest treatment and the other four cite it in a clause that is
shaped differently in each. The warranty frame needs a different grammatical
subject per guide. Rewrite by hand, one instance at a time, never with a script.

Word floors to respect while rewriting: home-theatre-under-30 sits at 4,312 and
home-theatre-under-20 at 4,320, both within about 120 words of the 4,200 floor.

## 4. Clusters not yet written

| List | Count | Cluster | Notes |
|---|---|---|---|
| `list-b4-p.txt` | 17 | nvme-ssd | untouched, research file unread by anyone |
| `list-b4-q.txt` | 16 | toaster-oven | untouched, research file unread by anyone |
| `list-b4-l.txt` | 14 | robot-mop | untouched, research file unread by anyone |
| `list-b4-m.txt` | 14 | pet-camera | untouched, research file unread by anyone |

Each is inside the ~25 ceiling and each is a whole cluster with its families
intact, so any one of them is a complete job for one writer.

## 5. Owed at registration, coordinator work

- **`relink.mjs` over the whole wave.** Writer I's 13 guides and writer K's 7
  link to published guides from other clusters rather than to their own
  siblings, because the siblings did not exist when they were written. That is
  correct behaviour and it has to be undone once the wave is registered.
- Re-run `cross-dupe` over **every** published slug after registering. It was
  clean over all 169 specs on 2026-12-07.
- Re-run the full `selfcheck` sweep over every published slug, because the
  junk filter and the wired-headphones profile both changed mid-wave.

## Gate results already banked, so nobody re-runs them

Surge protector cluster, 11 guides, 2026-12-07:

```
cross-dupe          0
near-dupe           0 pairs at 0.9, 1,866 sentences compared
asin-provenance     0 of 65 products
numeric-provenance  0 fabricated PRODUCT figures
opening-repeat      top opening in 3 guides, limit 6
lineup-overlap      0 pairs sharing 4+, across all 169 specs
template-frame      4 at threshold 4, which is item 1 above
```

`numeric-provenance` also reported 3 unsourced PROSE figures and **all three are
false positives of the class section 4b describes.** Do not send a writer to
delete them:

- `200W`: "eight sockets on the iwister at 1625W means about 200W each", which
  is 1625 divided by 8 and is stated in the prose as arithmetic.
- `15.5W`: "the One Beat shares 5V at 3.1A across four ports, which is about
  15.5W", which is 5 times 3.1 and is likewise stated as arithmetic.
- `330V`: the lowest common UL 1449 clamping rating, a standard's figure from
  the research file rather than a product's.

A false positive that makes a writer delete a true figure is more expensive than
a miss, because it converts a gap into a false statement.


## 6. Coordinator false positives already cleared, so nobody chases them

- **The banned-phrase grep.** A plain grep for "the record" over the specs
  reported 17 hits across 9 guides. Every one was **"the recording"** or
  "the recordings", which is the central noun of the video doorbell class. With
  a word boundary the count is **zero across all 177 specs**, and the built
  guides are zero on both the section 7 gate and the wider ban. Acting on the
  first number would have sent writers to delete 17 correct sentences. Use
  `\b(the|its|that|this) record\b` and never the bare substring. This is
  section 4b's "read the record, do not grep it for the shape you expect",
  arriving from the coordinator's side.
- **Two cooling pad noise claims**, cleared against the KLIM 6300 RPM figure
  and the Thermaltake temperature-regulated fan text. See the lessons file.
- **Three surge protector prose figures**, all correct arithmetic on published
  figures. See the banked gate results below.
