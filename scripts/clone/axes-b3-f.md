# Writer F, wave 3: axes and constraints

12 slugs in `scripts/clone/list-b3-f.txt`: the UPS gaming family, the UPS bare
caps, and the whole surge protector cluster. Research:
`docs/research/ups-battery-backup.md` and `docs/research/surge-protector.md`.
NO web search.

**Writer E has the other 10 UPS guides and owns four mechanisms.** Cite them in
one clause rather than rebuilding them: the waveform (pure sine against
stepped), the battery as a serviceable part, USB monitoring for graceful
shutdown, and motor inrush. Before writing your gaming guides, run
`ls data/guides/` and read `best-ups-battery-backup-with-pure-sine-wave-output.ts`
if it exists; if not, write your surge guides first and come back.

**The surge protector cluster is split across waves.** You have 5 of its 16
topics and the remaining 11 land in wave 4 with another writer, so your five
own the mechanism: the joule budget in `for-home-theatre`, the USB wattage
arithmetic in `with-usb-c-ports`, the physical constraints in the
behind-a-desk family. Say in `howWeEvaluated` which guide owns what.

## The axis each guide owns

### UPS, gaming PC family
- base: **watts, not VA, against a GPU transient**, plus pure sine wave for
  active PFC supplies. This is the highest-load guide in the cluster.
- `-under-100`: **whether a pure sine unit exists under the cap**, and what the
  honest alternative is if not.
- `-under-50`: **what a reader should not expect**, per pick, stated plainly.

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
