# Writer G, wave 3: axes and constraints

14 slugs in `scripts/clone/list-b3-g.txt`, the whole remaining
`docking-station` cluster. Research: `docs/research/docking-station.md`.
NO web search.

## Three docking guides are already written and you do not own their arguments

The cluster has 17 topics. Three shipped in wave 2 and are registered:
`best-docking-station-for-dual-4k-monitors`,
`best-docking-station-for-ethernet-and-power-in-one-cable` and
`best-docking-station-that-does-not-overheat`. Read all three in ONE call
before you start.

- **`best-docking-station-for-dual-4k-monitors-under-100` and `-under-50` are
  the capped siblings of a base guide you do not own.** Reuse at most 2 of its
  picks and argue what the cap decides, not what dual 4K is.
- **The heat argument and the two-power-figures argument belong to those
  published guides.** Reference them in a clause; do not build a guide around
  either.

In your final report, list every product you ranked that also appears in a
published docking station guide, with the axis you used.

## The axis each guide owns

### Docking station, standalone constraints
- `for-thunderbolt-4`: **what the Thunderbolt 4 specification actually
  guarantees** against plain USB-C: the bandwidth, the mandatory minimums, and
  whether a port on the laptop is Thunderbolt or USB-C with DisplayPort Alt
  Mode. A dock cannot add a capability the laptop's port lacks. This guide owns
  the protocol mechanism.
- `for-macbook-pro`: **Apple Silicon's per-model external display limit**, which
  no dock changes, and DisplayLink with a driver as the workaround. Also whether
  the dock's charge output matches the MacBook's own charger.
- `for-dell-laptops`: **the two connection routes**, USB-C against a
  proprietary Dell connector, plus whether the dock supports the laptop's own
  charging wattage. Different argument from the MacBook guide.
- `best-usb-c-docking-station`: **hub against dock.** A USB-C hub with no power
  passthrough is a hub. This guide is the line between the two and should say
  which of its picks are which.

### Docking station, dual 4K capped siblings
- `-under-100`: **dual 4K at 60Hz against dual 4K at 30Hz**, which is the thing
  the cap decides and which both get written as dual 4K.
- `-under-50`: **whether DisplayPort MST or DisplayLink is doing the work**, and
  what each costs: MST needs operating system support, DisplayLink needs a
  driver and CPU.

### Docking station, MacBook and Dell capped siblings
- `for-macbook-pro-under-100` / `-under-50`: **the charge output figure** at the
  cap, since a dock that cannot feed a MacBook turns it into a hub with extra
  steps.
- `for-dell-laptops-under-100` / `-under-50`: **port mix against port
  generation**, because at these caps a 10 Gbps port next to several 480 Mbps
  ports is normal and the fast one is rarely labelled.

### Docking station, bare caps
- `under-250`: **Thunderbolt and the display count**, which is what the top cap
  buys.
- `under-150`: **Ethernet speed**, Gigabit against 2.5 Gigabit.
- `under-100`: **the two power figures**, in and out, briefly, since the wave 2
  guide owns that argument. Your angle is what the cap leaves.
- `under-50`: **what a reader is actually buying**, which at this cap is usually
  a hub rather than a dock.

## Specific warnings

  filtered; the filter is phrase based, so read the kept titles.
- **Name the specific safety listing (ETL, UL) or do not claim one.** "Certified"
  with nothing after it covers nothing.
- **A dock cannot add a capability the laptop's port lacks.** DisplayPort Alt
  Mode has to be on the laptop.
- **Quote dual 4K with its refresh rate**, because 30Hz and 60Hz are both
  written dual 4K.
- Quote the dock's power input and output as two separate figures when both are
  given. A 100W in and 85W out dock is normal; say why.
