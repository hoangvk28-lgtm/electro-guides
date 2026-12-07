# Research: surge protectors

Written 2026-12-04 for wave 3. Terse facts for writers. Nothing invented.

## The product-class line a writer must draw

- A surge protector is a power strip WITH protection. A plain power strip is not
  a surge protector, and the two sit side by side in these pools using nearly
  identical titles.
- The test is a joule rating. No joule figure, no protection claim worth having.
  Say plainly when a pick publishes none.
- A wall tap or outlet extender is a legitimate sub-class and a different shape.
- An extension lead with protection built in is also legitimate.
- A UPS is a surge protector with a battery and belongs in the UPS guides.

## Joules, clamping voltage and response time

- **Joule rating** is the total energy the unit can absorb over its life, not
  per event. It is a consumable: every surge spends some of it, and the unit
  degrades silently.
- Conventional bands: a few hundred joules is a lamp and a phone charger; around
  1,000 to 2,000 suits a desk with a computer; above that is a home theatre or
  anything with a long life expectancy.
- **Clamping voltage** is the level at which it starts diverting, commonly 330,
  400 or 500 volts. Lower is better and 330V is the lowest common rating.
- **Response time** in nanoseconds is quoted and is largely marketing, because
  the differences are far below what matters.
- **Protected equipment warranty** is a brand promise with conditions, not a
  standard. Say it is a warranty rather than a specification.
- UL 1449 is the relevant standard for surge protective devices. A listing
  saying UL listed without a number has not named the standard.

## The failure nobody designs for

- A degraded protector keeps supplying power with no protection left. The
  **protection indicator light** is the only way to know, and a unit without one
  cannot tell you it has stopped working.
- Some units disconnect power entirely when protection is spent, which is safer
  and extremely annoying if it happens behind a desk.
- Age matters: the metal oxide varistors inside degrade, so a ten year old
  protector on an unchanged joule rating is not the unit it was.

## Ports and physical

- USB-A and USB-C are separate counts, and USB-C with Power Delivery is a third
  claim again. A USB-C port at 5W is not a laptop charger.
- Shared total wattage across USB ports is the figure that decides whether two
  devices charge at full speed. It is rarely published.
- **Flat plugs** and right-angle plugs are what let the strip sit against a wall
  behind furniture, which is the actual constraint in a desk guide.
- Transformer-spaced outlets, outlet count and mounting holes decide whether it
  fits the space.
- Cord length in feet is a real specification for behind a desk or a rack.
- A rack-mount or shelf unit for home theatre is a different form factor.

## Home theatre specifics

- Coaxial and Ethernet pass-through protection exists on some units, which
  matters because a surge can arrive on an aerial or a network cable rather than
  on mains.
- Noise filtering, quoted in dB of EMI/RFI attenuation, is the home theatre
  claim. Treat it as secondary to the joule rating.
- Isolated or filtered banks keep a power amplifier away from a switching supply.

## What the ranking pages do badly, the openings

- They rank plain power strips as surge protectors.
- They treat joules as a per-event figure rather than a lifetime budget.
- They never mention that a dead protector still passes power.
- They count USB ports without the shared wattage.

---

## Addendum, 2026-12-07, wave 4

Wave 4 adds 11 topics to this cluster. Two of them, `for-home-theatre-under-20`
and `for-home-theatre-under-30`, are capped siblings of the PUBLISHED
`best-surge-protector-for-home-theatre`. Read that guide before writing them and
do not repeat its argument; the caps are about what survives the cap.

### New filtering, and what it leaves you

The `surge-protector` profile now also rejects "ups battery backup" and
"uninterruptible power". The pools came back holding CyberPower and APC units
that are a UPS with surge protection built in, and this site already ranks those
in 17 published `ups-battery-backup` guides. Two were filtered. What remains for
you to judge by hand:

- **A plain power strip with no joule figure is not a surge protector.** The
  filter cannot draw this line, because a surge protector IS a power strip. The
  test is still a joule rating.
- **An outlet extender or wall tap that states surge protection is legitimate**
  and is the natural answer for `with-flat-plug` and `wall-mounted`. Three are in
  the pools. A plain outlet concealer or cord-hider is not.
- Under-desk cable trays were filtered; they advertise hanging a protector.

### The new topics' own content gaps

- **Clamping voltage, which almost no competing page mentions.** Under UL 1449
  this is published as the Voltage Protection Rating. Lower is better; the
  lowest common rating is 330V and ratings step 330, 400, 500, 600. A high
  let-through voltage can pass damaging voltage long before the joule rating
  becomes relevant, so a big joule number with a 500V or unstated VPR is a
  weaker buy than it looks. Where a record publishes a clamping figure, lead
  with it; where it publishes only joules, say what is missing in our own voice.
- **`for-outdoor-use` needs a different claim entirely.** The relevant
  specification is an enclosure rating, and do not name an IP figure or a
  weather rating unless the record states the specific one. A protector sold for
  a patio with no stated rating is an indoor unit in a damp place; say so.
- **`for-gaming-setups`** is about total connected load and wide-spaced outlets
  for console bricks, plus USB-C PD wattage where published. RGB lighting is in
  most of these records and is not a specification.
- **`with-flat-plug`** is about depth behind furniture: the plug profile and the
  cord exit direction, which is a real measurement competing pages skip.
- At the 20 and 30 dollar caps, say plainly which picks publish no joule figure
  at all, because at those caps several do not.
