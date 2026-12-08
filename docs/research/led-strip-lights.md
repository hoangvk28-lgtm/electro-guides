# Research: LED strip lights

Written 2026-12-08 for wave 9. Terse facts. Nothing invented. Read once.

## The product-class line a phrase filter cannot draw

The `led-strip-lights` profile exempts "mounting bracket", "ac adapter for" and
"extension cord", because a strip kit ships clips and an adapter and calls the
extra strip you join on an extension. That leaves you these:

- **A controller, a connector pack, an adapter or a dimmer sold alone** is not a
  strip. Several are in these pools.
- **An LED bulb, a puck light, a bar light, a tube light or a rope light** is a
  different product. Rope light is the closest and the easiest to mis-rank: it
  is a sealed cord, not a flexible PCB on tape.
- **A neon-effect or "neon rope" strip** is a real sub-class and should be
  labelled as one where ranked.
- **A TV backlight kit** cut to a screen size is a real product with a specific
  job; say so rather than ranking it as general-purpose tape.
- A strip with no adhesive and no clips is an install problem, not a feature.

## The content gap worth owning: density and lumens, not chip names

Competing pages lead with chip numbers (2835, 5050, 3528) as if they ranked
themselves. The lighting-trade sources are clearer and more useful:

- **Lumens per foot is the brightness figure**, and the useful bands are roughly
  100 to 350 lm/ft for accent and mood, 175 to 525 lm/ft for under cabinet, and
  500 to 1,000 lm/ft for task light at a distance. Quote the band a pick lands
  in and what it is therefore for.
- **Density beats the chip name.** What matters is LEDs per foot and watts per
  foot; lumens per metre is lumens per LED times LEDs per metre. A 5050 strip at
  low density loses to a 2835 strip at high density, and that is the sentence no
  competing page writes.
- 2835 is generally brighter and more efficient than 3528 and 5050, which
  reverses the assumption that a bigger number is better. 5050 diodes emit up to
  about 250 lm/ft and their size is why larger 5050 builds want 24V.
- **CRI costs brightness.** Higher CRI means fewer lumens from the same power,
  and CRI 85 is the common balance. Where a record names a CRI, say what it buys
  (colour accuracy for a kitchen or a desk) and what it costs.

## Figures and their conditions

- **Length is sold in feet and the power supply is sized to it.** Keep the load
  within about 80 per cent of the supply's rating, so a kit that ships a
  marginal adapter is a real criticism. Say whether a pick's adapter is included
  and rated.
- **Voltage: 12V against 24V.** Longer runs favour 24V. No source I have
  quantifies voltage drop, so do not invent a figure for it: describe it as the
  reason a long single run dims toward the far end, where a record says so.
- **IP rating is a specific claim.** The trade guidance is IP20 or IP65 indoors,
  IP67 or IP68 outdoors, IP68 submerged. Only state the rating a record names,
  and say what that rating actually covers rather than calling it waterproof.
- **Addressable, ARGB and "music sync"** are three different claims. Addressable
  means per-LED control; a music mode on a non-addressable strip is a whole-strip
  brightness effect.
- **Colour temperature in kelvin** is a range on tunable strips and a single
  figure on fixed ones. Quote the range where there is one.
- **Cuttable and rejoinable** is the install spec that decides corners and
  doorways, and it is often absent from the record. Say when it is.

## Who these do not suit
Rotate the KIND of sentence: a kitchen worktop lit by a 150 lm/ft accent strip,
an outdoor run bought at IP20, a 12V kit stretched down a long hallway, a renter
who cannot remove the adhesive cleanly, someone who wanted per-LED effects and
bought a single-colour strip.
