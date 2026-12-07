# Research: NVMe SSDs

Written 2026-12-07 for wave 4. Terse facts. Nothing invented.

## The product-class line a phrase filter cannot draw

30 items were filtered as bare heatsinks, coolers and one CFexpress card. What
you must reject by hand:
- **A drive with a heatsink attached is the product. A heatsink alone is not.**
  The phrases are deliberately narrow so that "990 PRO w/Heatsink SSD" survives.
- **An SSD enclosure or a USB-C reader is not an internal drive.** Two docks and
  one Mac mini stand are still in these pools; they are real products and the
  wrong class here.
- A SATA M.2 drive is not NVMe. Same slot shape, different protocol. Check it.

## The content gap worth owning: DRAM, HMB and the SLC cliff

Competing pages quote one sequential read figure and stop. That figure is the
burst number off the SLC cache and it is not what a big transfer gets.

- **SLC cache** is NAND run in a faster single-bit mode to absorb bursts. When
  it fills, writes fall to the native TLC or QLC rate. This is the cliff.
- **DRAM** on the drive holds the address mapping table. **HMB** (Host Memory
  Buffer) borrows a slice of system RAM to do the same job on a DRAM-less
  drive. They are different resources from the SLC cache and solve a different
  problem: random access and latency, not sustained write.
- HMB support depends on controller, firmware AND host. Not every DRAM-less
  drive has it, and the record usually does not say. Where it does not, say the
  drive publishes no DRAM or HMB detail rather than guessing.
- So for `for-sustained-writes-without-a-dram-cache`: the axis is **what happens
  after the cache fills**, and the honest position is that almost none of these
  records publish a post-cache figure. Name the ones that publish TLC against
  QLC and a DRAM or SLC-cache detail, and judge on that.
- **QLC is the tell.** Where a record names QLC, the post-cache write rate is
  materially lower than TLC. Where it names only "3D NAND", it has told you
  nothing.

## PS5 expansion, stated plainly

Sony's published requirements, which competing pages get half right:
- PCIe Gen4 x4 M.2 NVMe, 250GB to 4TB.
- Sequential read of 5,500 MB/s or faster is Sony's recommendation. Sony also
  states that exceeding it does not guarantee a game behaves as it does on the
  internal drive.
- **A heatsink or equivalent cooling structure is required**, not optional.
- Sizes up to 2280 fit, and the total height including the heatsink is the
  constraint that actually bites.
- Sony does not guarantee any specific drive works. Never imply certification.
- For the under-50 and under-75 caps: many cheap drives are Gen3 or below the
  5,500 MB/s recommendation. Say which picks miss it and what that costs.

## Steam Deck and the 2230 constraint

- Steam Deck and ROG Ally take **M.2 2230**, not 2280. A 2280 drive does not
  fit. This single fact is the whole guide and most pages bury it.
- 2230 drives are a thin market, mostly Crucial P310, Acer, TEAMGROUP, OSCOO.
- Thickness and single-sided construction matter in that chassis.

## Gen 5 boards

- A Gen5 drive in a Gen4 slot runs at Gen4. Backwards compatible, not free.
- Gen5 drives run hot enough that cooling is part of the purchase, which is the
  connection to `that-runs-cool-without-a-heatsink`: that guide's axis is the
  drives whose records claim low power or a graphene spreader instead.

## Figures and conditions
- Read and write speeds are **sequential** unless the record says random. Say
  which. IOPS is the random figure and few of these publish it.
- TBW (terabytes written) and MTBF are endurance figures. Quote TBW where given;
  it is the only durability number with meaning for a buyer.
- Capacity changes the speed: the 500GB version of a drive is usually slower at
  writes than the 2TB. Never carry one capacity's figure onto another.
