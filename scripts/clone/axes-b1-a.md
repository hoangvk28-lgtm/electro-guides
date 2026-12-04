# Writer A, wave 1 batch 1: axes and constraints

27 slugs in `scripts/clone/list-b1-a.txt`, in order, grouped by family. Two
clusters: `4k-projector` and `av-receiver`. Research files already exist at
`docs/research/4k-projector.md` and `docs/research/av-receiver.md`. Use them and
run NO web search.

## Five guides are already published. Do not repeat them.

These shipped before you started, so their sentences are live on the site and
`cross-dupe` will be run against the whole published set, not just your list:

- `best-4k-projector-for-daylight-viewing`
- `best-4k-projector-for-short-throw-setups`
- `best-av-receiver-for-4k-120hz-passthrough`
- `best-video-doorbell-without-subscription`
- `best-video-doorbell-under-100`

The first three are the base topics of three families on YOUR list, so your
capped siblings must argue something the base guide does not. Read
`data/guides/best-4k-projector-for-daylight-viewing.ts`,
`best-4k-projector-for-short-throw-setups.ts` and
`best-av-receiver-for-4k-120hz-passthrough.ts` once, in one call, before you
start those three families. You are looking for what to avoid repeating.

Their lineups, which you should not reproduce wholesale:

- daylight viewing: B0CDG3JKQP B0C33XXPMQ B0CHF5CTTW B0G2LH5GRQ B0GZZ3RZVW B0GXV4XTK2
- short throw: B0H8WW98GV B0GN3XX19L B0GN5BDZSB B0FNG9S6N7 B0FG7FMYLZ B0HMWLHVCQ
- 4k 120hz passthrough: B09HFN8T64 B09LH9XZJ5 B0H17HMPYZ B0B9QF1L4K B0H4MMKV5N

A capped sibling may reuse at most 2 picks from its base guide. Where the pool
is thin that is a real constraint, so favour the upper band of your cap.

## The axis each guide owns

Every guide must rank its lineup on the axis named here and say so in
`howWeEvaluated`. Two guides ranking on the same axis is how this batch fails.

### 4K projector, low ceilings family
- `for-low-ceilings`: **optical lens shift against digital keystone.** Lens
  shift moves the image without tilting the chassis; keystone squares it in
  software and discards pixels. Rank on which units publish lens shift or a
  wide vertical offset, and convert each throw ratio into the distance a room
  with a 7.5 to 8 foot ceiling actually has.
- `-under-1000`: the same constraint judged on **what the cap costs you in
  placement latitude**: optical zoom range and four-corner adjustment.
- `-under-500`: the same constraint judged on **ceiling mount weight and the
  rotatable stand**, because at this cap nothing has lens shift and the answer
  becomes physical placement rather than optics.

### 4K projector, daylight viewing capped siblings
- `-under-1000`: **standardised brightness per unit of cap.** Which units
  publish ANSI or ISO at all under the cap, and what the step from 2,000 to
  3,000 ANSI costs.
- `-under-500`: **the honest floor.** At this cap most units quote a light
  source number. Rank on who names a standard, and judge the rest on what else
  they state.

### 4K projector, short throw capped siblings
- `-under-1000`: **throw ratio against the screen requirement.** Under this cap
  ultra short throw is largely out, so the guide is about which short throw
  ratios are real and what surface each needs.
- `-under-500`: **the distance saved per pound spent**, converted into feet for
  a 100 inch image, and whether a smaller image is the cheaper answer.

### 4K projector, standalone constraints
- `with-lens-shift`: **vertical and horizontal shift range as published.** Say
  plainly when a unit publishes no shift figure and only keystone. This is the
  guide that explains the mechanism the low-ceilings family depends on, so go
  deeper here and cross-link rather than repeating it.
- `for-gaming-with-low-input-lag`: **input lag in milliseconds with the
  resolution and refresh rate it applies to.** A lag figure with no mode named
  is the fastest mode. Native refresh rate, not a motion rate number.
- `for-120-inch-screens`: **brightness spread over the area.** The same lumens
  across 120 inches is dimmer per square foot than across 80, so this guide is
  about the arithmetic of image size against ANSI lumens, plus the throw
  distance 120 inches demands. Note: this pool was rescued from a screen-heavy
  SERP, so read the kept titles carefully and drop anything that is a screen.

### 4K projector, bare caps
- `under-1500`: **native resolution.** This is the cap where true 4K panels
  appear, so rank on who publishes a native figure and who publishes decoding.
- `under-1000`: **light source and its running cost.** Laser and LED against
  lamp, with the hour rating's mode named.
- `under-500`: **the licensed platform question.** At this cap a built-in app
  platform is the main differentiator, and the split is licensed platform
  against unlicensed launcher where the service needs sideloading.

### AV receiver, 5.1 family
- `for-5-1-setups`: **what 5.1 actually needs and what it does not.** Five
  channels and one sub output. Rank on power with its conditions stated and on
  whether the unit is a receiver or a multichannel amplifier without decoding.
- `-under-500`: **room correction tier.** Which correction system, how many
  bands, how many listening positions.
- `-under-300`: **decoding.** At this cap many units are amplifiers that cannot
  decode Dolby or DTS at all, and saying which ones is the whole guide.

### AV receiver, two zone family
- `for-two-zone-audio`: **whether Zone 2 is discrete or borrows channels from
  the main amplifier.** This is the axis and almost nobody writes it. A 7.2
  receiver running a second zone is often a 5.2 receiver in the main room.
- `-under-500`: **what the second zone can carry**, audio only or audio and
  video, and whether the source can differ from the main room.
- `-under-300`: **channel arithmetic after the zone is on.** Name what the main
  room is left with on each pick.

### AV receiver, 4K 120Hz capped siblings
- `-under-500`: **how many inputs carry full bandwidth**, not the port count.
  The base guide already makes this argument, so your angle is what the cap
  does to that count.
- `-under-300`: **whether the claim survives the cap at all.** Several units at
  this price say HDMI 2.1 and never say how many inputs carry it. Rank on
  disclosure and say plainly when a unit has not answered.

### AV receiver, standalone constraints
- `for-atmos-in-a-small-room`: **height channels against upward-firing
  modules**, and the ceiling height at which an upward bounce collapses. 5.1.2
  against 5.2.2 against virtualisation. Say what virtualisation actually is.
- `with-phono-input`: **the phono stage itself.** Moving magnet or moving coil,
  and whether the input is a real phono stage or a line input labelled phono.
  A two channel stereo receiver is a legitimate answer in this guide.
- `for-difficult-speaker-loads`: **the rated impedance range.** Nominal 8 ohm
  speakers dip lower across the frequency range, and a receiver rated only into
  8 ohms can protect and shut down. Rank on who states a 4 ohm rating.

### AV receiver, bare caps
- `under-800`: **HDMI generation and the firmware support window**, kept
  separate from the hardware warranty.
- `under-500`: **channel count against amplifier quality**, and why seven
  terminals on a weaker amplifier is usually the worse buy.
- `under-300`: **what is actually a receiver.** This pool contains Bluetooth
  adapters, HDMI switches and amplifiers without decoding. The guide is the
  line between them.

## Specific warnings for these two clusters

- **Projector brightness has three units and only ANSI and ISO compare.** A
  title reading `15000 Bright` or `8000 Daylight Bright` is a marketing figure.
  Never print it as a specification. Say it has no standard behind it and judge
  the unit on what it does publish.
- **4K on a projector usually means 4K decoding.** Look for the words native
  resolution. Where they are absent, say so in that product's entry.
- **A receiver wattage figure with no impedance, channel count and distortion
  is not a comparison.** Say which conditions are missing. Peak and max are not
  continuous power.
- **Count the full bandwidth HDMI inputs, never the sockets.**
- Throw ratio is distance divided by image WIDTH. A 16:9 screen is about 0.87
  times as wide as its diagonal, so a 100 inch screen is roughly 7.25 feet
  wide. Do that arithmetic in the prose; it is honest work and the gates allow
  it.
