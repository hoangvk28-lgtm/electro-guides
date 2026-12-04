# Writer F, wave 3: axes and constraints

28 slugs in `scripts/clone/list-b3-f.txt`, in order. Clusters:
`docking-station` (14) and `electric-blanket` (14). Research:
`docs/research/docking-station.md` and `docs/research/electric-blanket.md`.
NO web search.

## Your docking station family is split, and the other half is being written now

The `docking-station` cluster has 17 topics. Three of them are in wave 2 with
another writer who is working **right now**, and you have the other fourteen.
Two of yours are the capped siblings of a base guide you do not own:

- `best-docking-station-for-dual-4k-monitors-under-100` and `-under-50` are the
  caps under `best-docking-station-for-dual-4k-monitors`, which the other writer
  is producing. Before you write those two, run `ls data/guides/` and read
  `data/guides/best-docking-station-for-dual-4k-monitors.ts` if it exists, plus
  any other `best-docking-station-*.ts`. If it does not exist yet, write your
  other docking guides first and come back to those two last.
- The other writer also has `best-docking-station-for-ethernet-and-power-in-one-cable`
  and `best-docking-station-that-does-not-overheat`. So **the heat argument and
  the two-power-figures argument belong to guides you do not own.** Reference
  them briefly and do not build a guide around them.

In your final report, list every docking station product you ranked that also
appears in a published docking station guide, with the axis you used.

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

### Electric blanket, standalone constraints
- `with-low-emf`: **the wiring geometry that cancels the field**, and the honest
  statement that there is no consumer EMF standard for blankets to be certified
  against, so the claim is a manufacturer description. Do not invent a field
  figure or cite a health standard. This guide owns the EMF mechanism.
- `that-is-machine-washable`: **washable against dryer safe**, which are two
  separate permissions, plus the detachable controller and why a kinked element
  fails. This guide owns the care mechanism.

### Electric blanket, couples with dual controls family
- base: **two separately heated zones with two controllers**, which is the whole
  point. A single controller on a queen blanket heats both sides the same.
- `-under-60`: **whether dual control survives the cap**, per pick.
- `-under-40`: **size against control**, because at this cap you often choose one
  or the other.

### Electric blanket, queen beds family
- base: **the actual dimensions.** Queen is 84 x 90 or 90 x 90, full is 72 x 84,
  and a 50 x 60 throw is not a bed blanket. Rank on published size.
- `-under-60`: **size honesty at the cap**: a full 72 x 84 is often the real
  answer and saying so beats ranking a throw as a queen.
- `-under-40`: the same, harder. Several items in this pool are throws. Name
  them as throws and say who they suit instead.

### Electric blanket, recliners family
- base: **the throw form factor**, 50 x 60 or 50 x 62, plus a foot pocket and a
  cord long enough to reach a socket from a chair. Here a throw is correct and
  a bed blanket is wrong, which is the opposite of the queen guide.
- `-under-60`: **fabric and warmth to the touch** at the cap, flannel against
  sherpa against faux fur.
- `-under-40`: **heat levels and the auto shut-off timer**, because a short
  fixed timer is the thing that annoys a chair user.

### Electric blanket, bare caps
- `under-100`: **size and controls together**, which is what the top cap buys.
- `under-60`: **the auto shut-off window in hours**, which varies more than
  buyers expect.
- `under-40`: **what is genuinely included**, and which picks are throws rather
  than blankets.

## Specific warnings

- **A 50 x 60 throw is not a bed blanket and a bed blanket is not a recliner
  blanket.** Same pool, opposite answers. Rank on the published dimensions.
- **A heated mattress pad goes under the sleeper** and is a different product
  from a blanket. Say which one a pick is.
- **A blanket labelled Non-Heated is not the product.** One was found and
  filtered; the filter is phrase based, so read the kept titles.
- **Machine washable and dryer safe are two separate permissions.** Quote both.
- **Name the specific safety listing (ETL, UL) or do not claim one.** "Certified"
  with nothing after it covers nothing.
- **A dock cannot add a capability the laptop's port lacks.** DisplayPort Alt
  Mode has to be on the laptop.
- **Quote dual 4K with its refresh rate**, because 30Hz and 60Hz are both
  written dual 4K.
- Quote the dock's power input and output as two separate figures when both are
  given. A 100W in and 85W out dock is normal; say why.
