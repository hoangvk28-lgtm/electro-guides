# Writer B, wave 1 batch 1: axes and constraints

18 slugs in `scripts/clone/list-b1-b.txt`, in order, grouped by family. One
cluster: `video-doorbell`. The research file already exists at
`docs/research/video-doorbell.md`. Use it and run NO web search.

## Two doorbell guides are already published. Do not repeat them.

- `best-video-doorbell-without-subscription`
- `best-video-doorbell-under-100`

Three other guides shipped in the same round on projectors and receivers, and
`cross-dupe` will run over the whole published set, so a portable closing
sentence of yours can collide with a page you have never seen. Avoid sentences
that name no product and no number.

Read `data/guides/best-video-doorbell-without-subscription.ts` and
`best-video-doorbell-under-100.ts` once, in one call, before you start. Two of
your slugs are close to them and must argue something different:

- `best-video-doorbell-with-local-storage` sits next to the published
  no-subscription guide. That guide's axis is which of the three meanings of
  "no subscription" each model gives. **Yours is the storage medium itself**:
  built-in eMMC against a microSD slot against a base station, the capacity
  ceiling, the retention period, and what happens to the card when the unit is
  stolen. Do not re-argue the subscription question.
- `best-video-doorbell-under-150` sits above the published under-100 guide. Your
  angle is **what the extra 50 dollars buys**, named concretely.

Published lineups, which you may not reproduce wholesale:

- without subscription: B0F5914CT1 B09H2T18WD B0D8M6GNP3 B0FNMBRJ54 B0HB43Y11Z B0HC6FGLB6
- under 100: B0FNMBRJ54 B0H6C7HMQ8 B0CZLFJKYB B0DFG4X87R B0G2D1R15Q B0FX35FCC7

A capped sibling may reuse at most 2 picks from its base guide.

## The axis each guide owns

Every guide ranks its lineup on the axis named here and says so in
`howWeEvaluated`. Eighteen guides from one pool will collide unless each one
owns its axis.

### Apartments and no existing wiring family
- `for-apartments-without-existing-wiring`: **the mount, not the power.** "No
  wiring needed" and "no drilling needed" are different claims and a renter
  needs both. Rank on adhesive and no-drill mounting, the battery capacity in
  mAh, and whether anything in the box requires a screw.
- `-under-75`: the same constraint judged on **battery capacity against the
  stated activation count**, because at this cap recharge frequency is what
  renters complain about.
- `-under-50`: judged on **what you lose**, named per pick: resolution,
  detection method, or storage.

### Packages on the porch family
- `for-packages-on-the-porch`: **package detection as a named feature against
  vertical coverage as a mechanism.** Detection tells you a box arrived;
  vertical coverage lets you see it. Rank on the sensor aspect ratio and the
  second lens, and say which models put detection behind a plan.
- `-under-75`: **whether detection is free at this cap**, per pick.
- `-under-50`: **the lens geometry alone**, since no detection at this cap is
  reliable. Rank on aspect ratio and field of view.

### Head to toe view family
- `with-head-to-toe-view`: **the vertical field of view, and the mechanism
  behind it.** A 4:3 or 1:1 sensor is the real answer; a 16:9 sensor with a wide
  horizontal angle still crops the step. A dual camera is the other answer.
  This is the guide that explains the mechanism, so go deepest here.
- `-under-75`: **single wide lens against dual camera at this cap**, and the
  battery cost of two sensors.
- `-under-50`: **barrel distortion and the software correction that fixes it**,
  and what that correction costs in resolution.

### Power and wiring
- `with-existing-wiring`: **the transformer.** Voltage range and VA rating, the
  brown-out and reboot failure that looks like a WiFi fault, and whether the
  chime needs the supplied power kit or a jumper. Mechanical against digital
  chime. This is the single most useful doorbell guide on the site if you get
  the transformer section right.
- `best-wired-video-doorbell`: **continuous power as a capability**, not as an
  install method: 24/7 recording, no recharge cycle, and PoE where it appears.
  Do not repeat the transformer argument; cross-link to it.
- `best-battery-video-doorbell`: **the battery itself.** mAh, whether the pack
  is removable or sealed, the stated activation count behind each runtime
  figure, and how long the unit is off the wall to charge.
- `for-homes-without-a-chime`: **where the sound comes from.** An included
  plug-in chime, a hub that chimes, a speaker, or a phone alone. Note this pool
  contains wireless doorbells with no camera; they are not the product.

### Connectivity and storage
- `without-wifi`: **the private link architecture.** A dedicated 2.4 GHz pair
  between outdoor unit and indoor monitor, with no router and no account. Rank
  on monitor size, the stated range and the wall count, and be explicit that
  remote access is lost entirely and that recording is usually press-triggered.
- `with-local-storage`: **the storage medium.** See the note above. Built-in
  eMMC against microSD against a base station, the ceiling, the retention
  figure, and the theft question.

### Bare caps
- `under-150`: **what the extra budget buys over the published under-100
  guide**, named per pick: a second lens, colour night vision with a light
  source, a base station, or dual band WiFi.
- `under-75`: **detection method.** PIR against pixel-based against radar, and
  which one produces the three in the morning false alert.
- `under-50`: **what is genuinely included.** At this cap a card is never in the
  box and a chime usually is not either, so the guide is about the real total.

## Specific warnings for this cluster

- **The advertised field of view is horizontal. The vertical figure decides
  whether a parcel is in frame, and almost nobody publishes it.** Look for a
  1:1 or 4:3 sensor aspect ratio, or a second downward lens, as the mechanism.
  Call a head-to-toe claim on a 16:9 sensor what it is.
- **"No subscription" covers three different arrangements**: storage you own,
  free cloud with a retention cap, and live view with no recording. Say which
  one each model gives. Do not re-argue this at length; the published guide owns
  it.
- **A microSD slot is not storage.** Say when a card is not included.
- **Quote a required input voltage as the range it is published as**, for
  example 16 to 24 VAC with its VA minimum. Never one end of it.
- **Matter on a doorbell is narrower than it reads**, because Matter does not
  carry camera streams for every controller. HomeKit Secure Video needs iCloud,
  which is a subscription by another name.
- Battery runtime figures are quoted at an activation count that is often
  unstated. Where it is stated, quote it with the figure. Where it is not, say
  the condition is not given.
- Several of these pools contain doorbell mounts, transformers, chime extenders
  and plain wireless doorbells with no camera. The junk filter was tightened
  twice this round and still is not perfect. Read the kept titles yourself.
