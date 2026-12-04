# Research: UPS battery backup

Written 2026-12-04 for wave 3. Terse facts for writers. Nothing invented. Every
product figure comes off that product's own compact record.

## The two ratings, and why quoting one is useless

- A UPS publishes VA (volt-amps, the apparent power) and W (watts, the real
  power). They are not the same number and the watt figure is the one that
  limits what you can plug in.
- The ratio between them is the power factor. A 600VA unit rated 360W has a 0.6
  power factor; a 1500VA unit rated 900W has the same. A listing quoting only VA
  has quoted the flattering figure.
- So size a UPS against the WATTS the equipment draws, not the VA.
- Runtime is not a rating at all: it is watts drawn against battery capacity,
  and it falls away steeply as load rises. A unit that runs 40 minutes at 100W
  may run 5 minutes at 400W. Where a runtime figure appears with no load stated,
  say the condition is missing.

## Topology, the axis almost no competing page explains

- **Standby (offline).** Mains passes straight through and the inverter only
  wakes on failure. Cheapest, a transfer time of several milliseconds, and no
  correction of mains voltage while running.
- **Line-interactive.** Adds an autotransformer that trims over- and
  under-voltage without going to battery. This is what stops a UPS burning
  through battery cycles in an area with sagging mains, and it is the real
  reason to spend more.
- **Online (double conversion).** Always inverting, zero transfer time, and
  priced for server rooms.
- Transfer time in milliseconds matters for a desktop PC with a tight power
  supply and does not matter for a router.

## Sine wave output, which is a real compatibility question

- **Simulated or stepped sine wave** is a blocky approximation. Cheap, and it is
  what most sub-$100 units produce.
- **Pure sine wave** is a clean waveform. It matters for active PFC power
  supplies, which most modern gaming and workstation PCs have, and for motors.
- The failure mode with a stepped wave on an active PFC supply is the PC
  refusing to transfer and shutting down anyway, which defeats the purchase.
  It can also produce an audible buzz from the supply.
- A sump pump is a motor load and an inductive one: a stepped wave can run it
  hot and reduce its life. Motor loads also draw a large inrush current at
  start-up, several times the running figure.
- Where a record does not state the waveform, it is usually stepped. Say so.

## Outlets, and the split that catches people

- Most units split outlets into **battery backed plus surge protected** and
  **surge protected only**. Plugging a PC into the second kind gives it no
  backup at all, and the labelling on the chassis is small.
- Count both numbers separately when both are given.
- Some outlets are spaced for a transformer brick; a unit with eight outlets of
  which two take a brick is effectively a six outlet unit.

## Batteries and ownership

- A sealed lead acid battery is the usual chemistry and lasts roughly three to
  five years regardless of use. Lithium units exist, cost more and last longer.
- **User replaceable against sealed** is a real purchase decision, because a
  sealed unit becomes waste when the battery dies. A replaceable unit needs the
  cell to still be sold, so a common format matters.
- A replacement cell or pack sold on its own is NOT a UPS. These appear in the
  pools and the filter now rejects them.
- Self-test, a replace-battery indicator and an audible alarm are separate
  features. An alarm with no mute is a reason people unplug the unit.
- Software and USB or serial monitoring is what lets a NAS or a PC shut down
  gracefully. For a NAS the specific question is whether the operating system
  supports that UPS over USB, commonly via Network UPS Tools.
- AVR (automatic voltage regulation) is the line-interactive feature named on
  the box. It is not surge protection and it is not a sine wave claim.

## What each use case actually needs

- **Router and modem:** tens of watts, so runtime is the whole point and
  waveform barely matters. DC output units exist that feed a router directly and
  are far more efficient than inverting to mains and back.
- **Home office:** enough watts for a monitor plus a desktop, and graceful
  shutdown software.
- **Gaming PC:** the highest watt figure and pure sine wave, because of active
  PFC supplies and because a GPU transient can exceed the nominal draw.
- **NAS:** modest watts, long runtime, and above all USB monitoring so the array
  dismounts cleanly rather than losing a write.
- **Sump pump:** motor inrush, pure sine wave, and a runtime that covers a power
  cut during a storm, which is when both happen at once.

## What the ranking pages do badly, the openings

- They quote VA and never watts.
- They never explain standby against line-interactive, which is the main price
  difference.
- They give a runtime with no load behind it.
- They ignore that half the outlets are usually not battery backed.
