# Writer D, wave 2: axes and constraints

29 slugs in `scripts/clone/list-b2-d.txt`, in order, grouped by family.
Clusters: `kvm-switch` (15) and `motion-sensor` (14).

Research files: `docs/research/kvm-switch.md` and
`docs/research/motion-sensor.md`. Run NO web search.

Neither cluster overlaps anything published on this site, so your duplicate
risk is entirely internal: fifteen KVM guides from one pool and fourteen sensor
guides from another. Each guide must rank a recurring product on ITS OWN axis.
Repeating a product's pros bullets between two of your guides is the commonest
source of near-duplicates.

## The axis each guide owns

### KVM, two computers one monitor family
- base: **EDID emulation.** This is the feature that decides whether windows
  rearrange after every switch, and almost no competing page mentions it. Rank
  on who publishes it and say plainly when a record does not name it.
- `-under-50`: **the USB hub generation**, 2.0 against 3.0 at 5 Gbps, because
  at this cap that is what separates a usable switch from a frustrating one.
- `-under-30`: **the switching method.** Button, hotkey, wired remote. At this
  cap a wired remote is the differentiator and auto-switching is the hazard.

### KVM, dual monitors family
- base: **whether EDID emulation is per port.** A dual monitor switch
  duplicates the whole video path, so an emulation claim has to cover both.
- `-under-50`: **the resolution and refresh PAIRING on both outputs**, since
  many dual units drop to a lower refresh when both displays are driven.
- `-under-30`: **what is physically possible at this cap**, named per pick. Be
  explicit about what a reader should not expect.

### KVM, 4K 60Hz family
- base: **resolution quoted WITH its refresh rate**, and the cable as the
  limiting component. A 4K/120Hz switch with HDMI 2.0 cables runs at 60Hz, and
  cables are frequently not included.
- `-under-50`: **HDMI version against DisplayPort**, since DisplayPort models
  commonly reach higher refresh for the same money.
- `-under-30`: **whether the 4K claim is at 60Hz or 30Hz**, per pick. Both get
  written as 4K and the difference is the entire guide.

### KVM, standalone constraints
- `for-mac-and-pc-together`: **the specific Mac failures.** Command and Option
  mapping, a Mac not waking from sleep through the switch, and whether a USB-C
  Mac needs an explicit USB-C input rather than an adapter. Per-machine keyboard
  mapping is rare and worth naming where present.
- `with-usb-peripheral-sharing`: **the hub itself.** Port count, port
  generation, whether external power is required for full current, and USB
  enumeration, which is whether peripherals stay registered on the inactive
  machine. This guide owns the peripheral mechanism, so the other guides should
  reference it rather than re-explain it.

### KVM, bare caps
- `under-200`: **port count and build**, which is where three and four computer
  switches and aluminium housings appear.
- `under-100`: **dual monitor capability**, which is the thing the step up from
  under-50 actually buys.
- `under-50`: **what is a KVM and what is not.** This pool contains plain HDMI
  switches and USB selectors. The guide is the line between them.
- `under-30`: **the floor, honestly.** Name what each pick gives up: EDID
  emulation, USB 3.0, a remote, or 60Hz.

### Motion sensor, pets family
- base: **the mechanism behind a pet immunity claim.** Lens masking, a height
  or weight threshold, or mmWave zone exclusion. A "pet friendly" badge with no
  mechanism named is not a specification: say so. Mounting height does more
  than any badge.
- `-under-30`: **PIR against mmWave at the cap**, and which one a cat defeats.
- `-under-20`: **mounting and aim**, since at this cap configuration is the
  only tool available.

### Motion sensor, hallway lights family
- base: **why PIR turns the lights off on someone standing still**, and what
  solves it: mmWave presence, a hybrid, or a longer cooldown. Also the report
  interval and cooldown, which decide how an automation feels.
- `-under-30`: **detection angle and range in a hallway**, where a 120 degree
  sensor in a corner misses half the corridor.
- `-under-20`: **the hub requirement**, because at this cap a Zigbee sensor
  needs a hub that costs more than the sensor. Be blunt about it.

### Motion sensor, garage family
- base: **the operating temperature range and the IP rating.** A garage is
  unheated, coin cells lose capacity in the cold, and this is the figure that
  decides the purchase. Also the driveway alarm with its own receiver as a
  separate product class.
- `-under-30`: **battery chemistry against cold**, coin cell versus AA.
- `-under-20`: **range across a garage**, in feet, per pick.

### Motion sensor, standalone constraints
- `for-zigbee-networks`: **which hub and which ecosystem**, kept as separate
  claims. A Zigbee sensor is not automatically a SmartThings sensor, and Matter
  support for sensors varies by controller. Name the hub each pick requires.
  This guide owns the protocol mechanism.
- `that-runs-on-batteries-for-a-year`: **the runtime figure and what it assumes.**
  Years are PIR at a low report rate, and the interval is rarely stated. Battery
  type, and why WiFi sensors quote months where Zigbee quotes years.

### Motion sensor, bare caps
- `under-50`: **PIR against mmWave against hybrid**, which is the cap where
  mmWave first appears and where the constant-power requirement bites.
- `under-30`: **protocol against total cost**, counting the hub.
- `under-20`: **what the cheapest sensors actually are**, and which of them is a
  standalone alarm rather than a connected sensor.

## Specific warnings

- **A motion sensor LIGHT is a light fixture, not a sensor.** Whole pools were
  full of them and the filter now rejects night lights, stair lights, garage
  shop lights, under cabinet strips, wall sconces and light switches for this
  cluster. The filter is phrase based, so read the kept titles yourself.
- **A driveway alarm with its own chime and a standalone siren sensor are real
  products and are not hub-connected sensors.** Say which class a pick is.
- **A plain HDMI switch is not a KVM switch**, and a USB selector shares
  peripherals without video. Both are in your pools. Name the difference rather
  than quietly ranking one.
- **Quote resolution and refresh rate together, always.** 4K at 30Hz and 4K at
  60Hz are both written 4K.
- **A hub requirement is a purchase decision, not a footnote.** A Zigbee sensor
  with no compatible hub does nothing at all.
- Quote a detection range and a detection angle together: one without the other
  does not tell a reader whether the hallway is covered.
- Do not invent a conversion. Quote the unit the record uses.
