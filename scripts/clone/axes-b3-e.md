# Writer E, wave 3: axes and constraints

22 slugs in `scripts/clone/list-b3-e.txt`, in order. Clusters:
`ups-battery-backup` (17) and `surge-protector` (5). Research:
`docs/research/ups-battery-backup.md` and `docs/research/surge-protector.md`.
NO web search.

Nothing published on this site overlaps your pools, so your duplicate risk is
entirely internal across your own 22 guides.

**One thing to know about your surge protector guides:** this cluster is split
across waves. You have 5 of its 16 topics and the remaining 11 land in wave 4
under a different writer. Write your five as the ones that own the mechanism,
so the later writer can cite them: put the joule budget explanation in
`best-surge-protector-for-home-theatre`, the USB wattage arithmetic in
`best-surge-protector-with-usb-c-ports`, and the physical constraints in the
behind-a-desk family. Say so in `howWeEvaluated` so the coordinator can see
which guide owns what.

## The axis each guide owns

### UPS, standalone constraints
- `with-pure-sine-wave-output`: **the waveform and what it breaks.** Stepped or
  simulated against pure sine, active PFC power supplies refusing to transfer,
  the audible buzz, and motor loads. This guide owns the waveform mechanism, so
  go deepest here and let the gaming and sump pump guides cite it briefly.
- `with-replaceable-batteries`: **the battery as a serviceable part.** Sealed
  lead acid against lithium, the three to five year life, whether the cell is a
  common format still sold, and the fact that a sealed unit becomes waste. A
  replacement cell sold alone is not a UPS; four were filtered out of these
  pools already.

### UPS, router and modem family
- base: **runtime at a tens-of-watts load**, which is the only figure that
  matters here, plus DC output units that feed a router directly instead of
  inverting to mains and back. Waveform barely matters at this load; say so.
- `-under-100`: **VA against watts at the cap**, and who publishes both.
- `-under-50`: **what exists at all**, named per pick, and whether a DC unit
  beats a mains UPS for the money.

### UPS, home office family
- base: **graceful shutdown over USB**, the software, and sizing watts for a
  desktop plus a monitor rather than for the VA figure.
- `-under-100`: **the outlet split**, because at this cap half the sockets are
  surge-only and a reader will plug a PC into the wrong one.
- `-under-50`: **transfer time and topology**, which is where standby units sit
  and what that costs.

### UPS, gaming PC family
- base: **watts, not VA, against a GPU transient**, plus pure sine wave for
  active PFC supplies. This is the highest-load guide in the cluster.
- `-under-100`: **whether a pure sine unit exists under the cap**, and what the
  honest alternative is if not.
- `-under-50`: **what a reader should not expect**, per pick, stated plainly.

### UPS, standalone use cases
- `for-sump-pumps`: **motor inrush current**, which is several times the running
  figure, plus pure sine wave for an inductive load and a runtime that covers a
  storm. Different argument from the gaming guide even though both want sine.
- `for-nas`: **USB monitoring and operating system support**, because a NAS
  needs to dismount cleanly rather than lose a write. Modest watts, long
  runtime. This guide owns the monitoring mechanism.

### UPS, bare caps
- `under-300`: **line-interactive and AVR**, which is what the money buys over
  standby, and why it matters where mains sags.
- `under-200`: **the watt figure per pick**, and the power factor behind it.
- `under-100`: **topology**, standby against line-interactive at the cap.
- `under-50`: **what is actually in the box**, counting battery-backed outlets
  rather than total outlets.

### Surge protector
- `with-usb-c-ports`: **USB-C with Power Delivery against USB-C at 5W**, and the
  shared total wattage across ports, which decides whether two devices charge at
  full speed. Keep the joule rating present but secondary here.
- `for-home-theatre`: **the joule budget as a lifetime consumable**, plus coax
  and Ethernet pass-through protection, because a surge can arrive on an aerial
  or a network cable. EMI filtering in dB is secondary to joules; say so.
- `for-behind-a-desk`: **the physical constraints.** Flat or right-angle plug,
  cord length in feet, outlet spacing for transformer bricks, and mounting
  holes. The protection indicator light matters more here than anywhere because
  nobody looks behind a desk.
- `-under-30`: **joules at the cap**, named per pick, and who publishes none.
- `-under-20`: **whether it is a surge protector at all.** Several items in this
  pool are plain power strips with no joule rating. The guide is that line.

## Specific warnings

- **Quote VA and watts together, always.** A 600VA unit rated 360W has a 0.6
  power factor and the watt figure is the limit. A VA figure alone is the
  flattering one.
- **A runtime figure with no load behind it is unusable.** Say the load is not
  stated rather than quoting the number bare.
- **A plain power strip is not a surge protector.** The filter was changed this
  wave to stop it deleting real surge protectors, which means plain strips now
  pass too. The test is a joule rating. Read the kept titles yourself.
- **Joules are a lifetime budget, not a per-event rating**, and a degraded
  protector keeps passing power with no protection left.
- **Half a UPS's outlets are usually surge-only.** Count battery-backed outlets
  separately whenever both numbers are given.
- Name the specific safety listing (UL 1449, ETL) or do not claim one. "UL
  listed" with no number has not named a standard.
- Do not invent a conversion into a unit the record does not use.
