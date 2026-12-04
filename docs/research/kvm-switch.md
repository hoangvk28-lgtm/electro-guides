# Research: KVM switches

Written 2026-12-04 for wave 2. Terse facts for writers. No sources, nothing
invented. Every product figure comes off that product's own compact record.

## What the product is, and what the pool keeps returning instead

- KVM is Keyboard, Video, Mouse. One set of peripherals and one or more
  monitors shared between two or more computers, switched by button, hotkey or
  a wired remote.
- **A plain HDMI switch is not a KVM switch.** It moves video only, so the
  keyboard and mouse stay with one machine. The pool returns these constantly.
- A USB switch (sometimes "USB selector") shares peripherals and NOT video. It
  is a legitimate product and a different purchase; say so if one is ranked.
- An HDMI extender, an EDID emulator sold on its own, and a wireless HDMI kit
  are all accessories, not switches.
- A USB-C docking station with two inputs blurs the line: some are marketed as
  both. Say which function a reader is buying.

## EDID emulation, the feature that decides daily satisfaction

- EDID is the handshake in which a monitor tells a computer what resolutions it
  supports. When a KVM switches away, a machine without EDID emulation sees the
  monitor disappear.
- The consequences are the common complaints: windows rearrange or pile onto one
  display after a switch, a machine goes to a 1024x768 fallback, a dock resets,
  and a headless machine loses its display entirely.
- So a switch with EDID emulation holds the monitor's identity to both
  computers at all times. On dual monitor switches it needs to do this per port.
- Many budget 4K switches omit it, and omission is rarely stated. If a record
  does not name EDID emulation, say so rather than assuming either way.
- A related term is USB enumeration: whether peripherals stay registered on the
  inactive machine. Different mechanism, same class of annoyance.

## Resolution, refresh and bandwidth

- The useful figure is resolution AND refresh together: 4K at 60Hz is a
  different port from 4K at 30Hz, and both get called 4K.
- Many switches state a high figure at a low resolution and a lower one at the
  top resolution, for example 4K at 240Hz on DisplayPort but 60Hz at maximum
  resolution. Quote the pairing, never the headline number alone.
- 8K claims on this category are usually 8K at 30Hz or a passthrough figure.
- HDMI version matters: a 4K/120Hz claim needs HDMI 2.1 bandwidth on both the
  input and the output side.
- DisplayPort models often reach higher refresh rates than HDMI models at the
  same price, and DisplayPort MST is a separate capability from a second port.
- Cables are frequently not included, and where they are they are often the
  limiting component. A 4K/120Hz switch with HDMI 2.0 cables runs at 60Hz.

## Monitors and computers, the counting problem

- "2 monitors 2 computers" and "1 monitor 2 computers" are different products
  and the titles are easy to misread. Dual monitor switches cost substantially
  more because they duplicate the whole video path.
- Port count for peripherals is separate again: 3 USB ports and 4 USB ports are
  a real difference when a keyboard, a mouse, a webcam and a headset all need
  one.
- USB 2.0 against USB 3.0 on the peripheral hub decides whether an external
  drive or a 4K webcam is usable. USB 3.0 at 5 Gbps is the common figure.
- Some switches dedicate one USB-C port to power delivery. Quote the PD wattage
  in and out separately where both are given, because a 100W in and 18W out
  model does not charge a laptop from the dock.

## Switching and control

- Button on the unit, hotkey on the keyboard, and a wired remote are the three
  methods. A wired remote matters when the switch lives behind a monitor.
- Hotkey switching depends on the keyboard being enumerated, which is why it
  fails on some mechanical keyboards with their own firmware.
- Auto-switching on activity sounds useful and is the commonest source of
  unwanted switches.

## Mac and PC together

- The specific failures are the Command and Option keys mapping incorrectly, a
  Mac not waking from sleep through the switch, and USB-C Macs needing an
  explicit USB-C input rather than an adapter.
- A switch with per-machine keyboard mapping is rare and worth naming.

## Ownership

- These are passive boxes with firmware. An unsupported switch cannot be fixed
  when a computer changes its handshake behaviour after an update.
- Metal housings dissipate heat better than plastic; aluminium is commonly named
  and is worth noting when it is.
- External power is sometimes required for the USB hub to deliver full current,
  and a switch that is bus powered will drop peripherals under load.

## What the ranking pages do badly, the openings

- They never mention EDID emulation, which is the actual cause of the complaint
  most buyers arrive with.
- They quote 4K without the refresh rate.
- They treat a plain HDMI switch and a KVM as the same product.
- They ignore the USB hub generation, which decides whether a drive works.
