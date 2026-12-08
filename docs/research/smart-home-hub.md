# Research: smart home hubs

Written 2026-12-08 for wave 6. Terse facts. Nothing invented. Read once.

## The product-class line a phrase filter cannot draw

The `smart-home-hub` profile carries its own wrong-category list, because a
hub's title names every device class it controls. "smart plug", "robot vacuum"
and "smart tv" therefore CANNOT be filter terms here, and that leaves four
hand rejections:

- **A smart plug, bulb or sensor returned by a hub search is not a hub.** These
  pools hold them in volume because their titles say "hub required" or "works
  with hub".
- **A USB radio dongle is not a hub.** A Zigbee or Z-Wave coordinator stick has
  no processor and no automation engine: it needs a computer. Real product,
  wrong class, except where a guide's own axis admits it and says so.
- **A smart display or speaker with a radio inside** (Echo Hub, Echo Show,
  HomePod mini, Nest Hub) genuinely IS a Matter controller and Thread border
  router. It is a legitimate pick where the guide's axis is protocol coverage
  or beginners, and it has to be labelled for what it is: a speaker or screen
  first. Do not rank one in `for-local-control` without saying its automations
  depend on the vendor cloud.
- **A camera NVR or alarm panel base station** calls itself a hub and controls
  only its own brand's sensors.

## The content gap worth owning: a protocol name is not a radio

Competing pages print a compatibility grid and stop. Three things that grid
hides, all of which decide whether the reader's existing devices work:

- **Matter support does not imply a Thread radio.** A hub can be a Matter
  controller over WiFi and Ethernet and still have no Thread border router, so
  Thread-based Matter devices cannot join it. These are two separate claims and
  a record that names only one gets credit only for that one.
- **Zigbee and Z-Wave need their own radios,** and on several hubs they arrive
  as a USB add-on that is not in the box. Where a record does not name the
  radio, the hub does not have it. This is the whole argument of
  `for-zigbee-and-zwave`: name which picks state both radios on board.
- **Z-Wave is region locked by frequency.** A US 908.42 MHz unit will not pair
  European devices and the reverse. Where a record names a frequency, say so;
  where it does not, say the frequency is not published and that a Z-Wave buyer
  has to confirm the region before ordering.
- The verdict no competing page writes: **list the radios the reader already
  owns, then buy the hub that has those radios on board.** Protocol logos on a
  box are a software claim; the radio is the hardware.

## Local control, which is the axis most often faked

- **Local control is a spectrum, not a checkbox.** A hub can execute
  automations on device while still needing the cloud for remote access, for
  voice, or for the app's first setup. Say which of the three a pick keeps
  local, and never state a hub works fully offline unless the record says so.
- **A monthly fee buys different things on different hubs:** remote access,
  video history, professional monitoring, or advanced automations. For
  `without-a-monthly-fee` the honest test is what stops working when nobody
  pays, and whether a subscription is required at SETUP rather than for an
  extra. A hub whose dispenser-style feature needs activation before first use
  is a different product from one whose fee adds history.
- Say plainly where a feature needs a cloud account or an app before it works
  at all. That is a CLAUDE.md requirement and this is the category it was
  written for.

## Figures and their conditions

- **Device count limits** are the hub's capacity spec, and most publish none.
  Where one states a maximum, say it. Where none is stated, judge on radios.
- **Range** is a mesh property and a figure with no condition. A stated metre
  figure is line of sight; say so or do not use it.
- **Ethernet against WiFi only.** A hub on WiFi alone is a worse coordinator
  than one with a wired port, and that is a real criticism.
- **Power and battery backup.** A hub that dies with the mains takes the whole
  house's automations with it.
- Separate the hardware warranty from the software support window. Hub software
  is the thing that goes end of life, and never state a support window that is
  not published.

## Who these do not suit
Rotate the KIND of sentence: a WiFi-only Matter controller for a house of
Z-Wave locks, a European Z-Wave buyer facing a US-frequency radio, a renter who
cannot run Ethernet, someone who wanted their automations to survive an outage,
a beginner handed a hub that expects a dongle and a config file.
