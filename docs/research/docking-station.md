# Research: docking stations

Written 2026-12-04 for wave 2. Terse facts for writers. Nothing invented. Only
three topics in this cluster, so this file is deliberately short.

## What the product is

- One cable to a laptop that fans out into displays, Ethernet, USB, audio and
  power. The distinction from a hub is power delivery and usually Ethernet.
- A USB-C hub with no power passthrough is a hub. Say so when ranking one.
- A docking stand or riser with ports in it is a dock with a stand attached, and
  the stand is why it is larger.
- A KVM switch with dock functions exists and belongs in the KVM guides.

## Displays, where most disappointment lives

- The number of monitors a dock drives depends on three things at once: the
  dock's chipset, the laptop's USB-C capability, and whether DisplayPort MST is
  supported by the operating system.
- DisplayPort Alt Mode on the laptop is required for any display output over
  USB-C, and not every USB-C port has it. A dock cannot add it.
- Apple Silicon Macs have per-model external display limits that no dock
  changes, and DisplayLink driver software is the usual workaround. A dock
  claiming three displays may mean three on Windows and fewer on a Mac.
- Dual 4K at 60Hz needs real bandwidth. Many docks run dual 4K at 30Hz, and both
  get written as dual 4K. Quote the refresh rate with the resolution.
- DisplayLink is a different mechanism from DisplayPort Alt Mode: it compresses
  over USB and needs a driver, which costs CPU and sometimes video smoothness.

## Power delivery

- Two figures matter and they are different: the power the dock accepts from its
  adapter, and the power it passes to the laptop. A 100W input with 85W output is
  normal because the dock keeps some.
- A laptop that needs more than the dock delivers will charge slowly or drain
  under load. Match the output figure to the laptop's own charger.
- Bus-powered docks deliver no charge at all and will drop peripherals under
  load.

## Ethernet, USB and the rest

- Gigabit against 2.5 Gigabit Ethernet is a real difference on a fast line.
- USB port generations are mixed on almost every dock: a 10 Gbps port next to
  several 480 Mbps ports is common, and the fast one is rarely labelled on the
  chassis.
- Card readers are UHS-I or UHS-II and the difference is large for photographers.
- Audio jacks on docks are frequently a separate, poorer DAC than the laptop's.

## Heat, which is a published topic in this cluster

- Docks run hot because they concentrate a display controller, an Ethernet
  controller and a USB hub in a small aluminium box.
- Aluminium housings are both the heatsink and the selling point. A plastic dock
  with the same chipset runs hotter.
- The symptoms of a dock overheating are a display dropping out, Ethernet
  disconnecting and the dock needing to be unplugged to reset, and users read
  all three as a cable fault.
- Vertical stands and vented bases help. A dock under a laptop is the worst case.

## Ownership

- Firmware updates for docks exist and are usually Windows-only utilities.
- A dock outlives two or three laptops, so the port mix matters more than it
  seems at purchase.
- Cables are often not included or are the limiting component.

## What the ranking pages do badly, the openings

- They state a display count without naming the laptop capability it assumes.
- They quote dual 4K without the refresh rate.
- They give one wattage figure where there are two.
- They never mention heat, which is the most common long-term complaint.
