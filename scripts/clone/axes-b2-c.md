# Writer C, wave 2: axes and constraints

21 slugs in `scripts/clone/list-b2-c.txt`, in order, grouped by family.
Clusters: `portable-projector` (18) and `docking-station` (3).

Research files: `docs/research/portable-projector.md`,
`docs/research/4k-projector.md` (the portable file deliberately does not repeat
the brightness-unit and throw-ratio material, so read both) and
`docs/research/docking-station.md`. Run NO web search.

## The published set overlaps your pool heavily. Read it first.

**39 of the 100 products in your portable-projector pool already appear in
published 4K projector guides on this site.** Before you write anything, read
these three files in ONE call and note which products they rank and on what
axis: `data/guides/best-4k-projector-for-daylight-viewing.ts`,
`data/guides/best-4k-projector-for-short-throw-setups.ts`, and the 4K projector
guides listed in `data/guides.ts` from the batch before yours.

Where a product you want appears there too, it must get a different reason for
being in your lineup, because your axis is portability and theirs was not. You
may not reuse their sentences, their pros bullets or their framing.

Two of your slugs are closest to the danger:
- `best-portable-projector-for-bright-rooms` sits next to the published
  `best-4k-projector-for-daylight-viewing`. That guide argues ANSI lumens
  against marketing lumens. **Your axis is brightness at a PORTABLE's scale**:
  what a few hundred ANSI lumens actually does, the smaller honest image size,
  and whether the unit runs on battery at full brightness at all.
- `best-portable-projector-for-short-throw-distances` sits next to the published
  `best-4k-projector-for-short-throw-setups`. That guide owns throw ratio
  arithmetic and the screen requirement. **Your axis is a short throw you can
  carry**: ratio against weight and the stand, not against a cabinet.

## The axis each guide owns

### Ceiling projection in bedroom family
- base: **the hinge and the mount.** A 180 or 360 degree rotatable stand, a
  quarter inch tripod thread, and auto keystone when pointed straight up. Also
  fan noise, because the unit is beside a sleeping person, and a headphone or
  Bluetooth audio path for after someone is asleep.
- `-under-200`: the same constraint judged on **whether auto focus and auto
  keystone survive the cap**, since a ceiling-pointed image without them is
  a manual job every night.
- `-under-100`: judged on **the stand alone**, since at this cap nothing has
  optical anything. Say plainly what each unit cannot do.

### Bright rooms family
- base: see the warning above. **Standardised brightness at portable scale**,
  plus whether the stated figure applies on battery or only on mains.
- `-under-200`: **who publishes a standard at all under the cap**, and judge the
  rest on what else they state.
- `-under-100`: **the honest floor.** At this cap almost every title carries a
  five-digit marketing figure. Name the mechanism, name who tells the truth.

### Camping family
- base: **battery runtime with the brightness mode it was measured in**, plus
  USB-C PD input so a power bank extends it. Weight in pounds. Not the same
  argument as the backyard guide: camping means no mains at all.
- `-under-200`: **runtime against weight** at the cap, and whether PD input
  survives.
- `-under-100`: **whether a battery exists at this cap**, and what the honest
  alternative is for a reader who expected one.

### Portable projector, standalone constraints
- `for-backyard-movie-nights`: **image size against brightness at dusk**, the
  arithmetic of spreading lumens across a large garden screen, plus built-in
  speaker wattage because a garden has no speakers. Mains is available here, so
  this is NOT the camping argument.
- `for-short-throw-distances`: see the warning above. **Ratio against
  portability.**
- `with-built-in-battery`: **the battery as a component.** Capacity, runtime
  with its mode, whether it charges while running, whether the pack is sealed,
  and the fact that almost nobody publishes a cycle rating. This guide owns the
  battery mechanism, so go deepest here and keep the camping guide shorter on it.
- `with-netflix-built-in`: **licensed platform against unlicensed launcher.**
  Which platform, whether the app is certified, and what sideloading means in
  practice. Name the platform on every pick.
- `for-iphone-mirroring`: **native AirPlay against a third-party app against a
  cable.** These are three different experiences and the titles conflate them.
  Say which one each pick gives and whether it needs the brand's own app.

### Portable projector, bare caps
- `under-500`: **native resolution.** This is the cap where native 1080p is a
  given and real brightness appears.
- `under-300`: **the platform and the auto-setup suite**, which is what the
  extra money buys over the under-200 tier.
- `under-200`: **native resolution against 4K decoding**, since this is the cap
  where 720p panels start hiding behind 4K badges.
- `under-100`: **what is genuinely included.** No battery, often no real
  speaker, usually an unlicensed launcher. The guide is the honest total.

### Docking station, three standalone guides
- `for-dual-4k-monitors`: **dual 4K at 60Hz against dual 4K at 30Hz**, and the
  three things that decide the display count: the dock's chipset, the laptop's
  DisplayPort Alt Mode, and whether DisplayLink with a driver is involved. Say
  that Apple Silicon has per-model display limits no dock changes.
- `for-ethernet-and-power-in-one-cable`: **the two power figures**, which are
  what the dock accepts and what it passes to the laptop, plus Gigabit against
  2.5 Gigabit Ethernet. A 100W in and 85W out dock is normal; say why.
- `that-does-not-overheat`: **the housing and the thermal path.** Aluminium
  against plastic, a vertical stand against a dock sitting under a laptop, and
  the symptoms of thermal trouble: a display dropping out, Ethernet
  disconnecting, needing an unplug to reset. Readers blame the cable.

## Specific warnings

- **A galaxy or star projector is a night light, not a projector.** Nineteen
  were filtered out of your pools and the filter is phrase based, so read the
  kept titles. A planetarium or astronaut lamp projects patterns, not video.
- **A runtime figure without its brightness mode is unusable.** Say the mode is
  not stated rather than quoting the number bare.
- **The advertised maximum diagonal is a focus limit, not a usable size.** A
  500 inch claim on a 300 ANSI lumen unit is not an image anybody watches.
- **Only ANSI and ISO lumens compare.** A five-digit number with the word
  bright after it has no standard behind it; say so and judge on what else the
  unit publishes.
- **A USB-C hub with no power passthrough is a hub, not a dock.** Say which one
  a pick is, and quote the two power figures separately when both are given.
- Do not write a conversion into a unit the record does not use. Quote the
  unit as published and convert in prose if you must.
