# Wave 4 repair queue, coordinator notes

Never more than two writers at once. This is what is owed, in priority order.
Each item names the gate that found it and the measurement, so the next agent
does not have to re-derive it.

## 1. Surge protector cluster, 4 template frames. BLOCKS REGISTRATION.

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

## 2. Clusters not yet written

| List | Count | Cluster | Notes |
|---|---|---|---|
| `list-b4-p.txt` | 17 | nvme-ssd | untouched, research file unread by anyone |
| `list-b4-q.txt` | 16 | toaster-oven | untouched, research file unread by anyone |
| `list-b4-l.txt` | 14 | robot-mop | untouched, research file unread by anyone |
| `list-b4-m.txt` | 14 | pet-camera | untouched, research file unread by anyone |

Each is inside the ~25 ceiling and each is a whole cluster with its families
intact, so any one of them is a complete job for one writer.

## 3. Owed at registration, coordinator work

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
