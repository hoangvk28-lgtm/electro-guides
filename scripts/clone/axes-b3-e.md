# Writer E, wave 3: axes and constraints

10 slugs in `scripts/clone/list-b3-e.txt`, the UPS constraint families.
Research: `docs/research/ups-battery-backup.md`. NO web search.

Your ten are the guides that OWN the mechanisms for this cluster. Writer F has
the gaming family and the bare caps and is told to cite you rather than rebuild
your arguments, so write the deepest treatment here:

- the waveform mechanism in `with-pure-sine-wave-output`
- the battery-as-serviceable-part mechanism in `with-replaceable-batteries`
- the USB monitoring and graceful-shutdown mechanism in `for-nas`
- motor inrush current in `for-sump-pumps`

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

### UPS, standalone use cases
- `for-sump-pumps`: **motor inrush current**, which is several times the running
  figure, plus pure sine wave for an inductive load and a runtime that covers a
  storm. Different argument from the gaming guide even though both want sine.
- `for-nas`: **USB monitoring and operating system support**, because a NAS
  needs to dismount cleanly rather than lose a write. Modest watts, long
  runtime. This guide owns the monitoring mechanism.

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
