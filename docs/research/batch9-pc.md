# Batch 9 research brief: pc

Extracted by scripts/clone/extract-b9-brief.py from the
ElectroGuides_Batch9_30_SERP_Researched_Rewrite_FINAL bundle.

The bundle's PROSE is not usable: 18 sentences appear on all 30 of its pages and
208 sentences on two or more, so cross-dupe cannot reach zero. Its research is
usable, and that is what this file holds: the verified claims, the reviewed
sources, the SERP content gap and the section outline for each topic. Write the
copy from these, in the voice CLAUDE.md section 4 describes, at the length the
published info guides run (about 1,800 to 2,250 rendered words).

Never copy a sentence out of the bundle. Use the claims as facts and the outline
as a sequence, and write the sentences yourself.

---

## PCIe Lanes, Bifurcation, and M.2 Slot Sharing Explained

- slug: `pcie-lanes-bifurcation-m2-slot-sharing`
- cluster: pc

**SERP content gap to close.** Competitors often count connectors instead of tracing lanes. The rewrite reads the CPU lanes, chipset lanes, DMI uplink, electrical slot width, and firmware bifurcation modes as one topology.

**What ranking pages already do well.** Intel distinguishes processor I/O, ASUS covers bifurcation support, MSI shows lane-sharing tables, and a current explainer translates symptoms.

**Facts to build the page on.**

1. A physically x16 slot may be wired for x4.
2. Bifurcation divides a root port only when CPU, board routing, and firmware all support the split.
3. Some M.2 sockets disable a SATA port while others reduce a PCIe slot width.
4. Chipset-connected devices share the chipset uplink rather than dedicated CPU lanes.
5. A passive four-drive M.2 carrier needs a compatible x4x4x4x4 split unless it contains a PCIe switch.

**Sources reviewed.**

- https://www.intel.com/content/www/us/en/products/docs/processors/core/pcie-lanes.html
- https://www.asus.com/support/faq/1037507/
- https://www.msi.com/blog/m2-slot-and-pcie-lane-sharing
- https://www.itechguides.com/pcie-lanes-bifurcation-m2-slot-sharing/

**Section outline.**

1. CPU lanes versus chipset lanes
2. Physical slot length and electrical link width
3. What PCIe bifurcation changes
4. M.2 sockets that share SATA or PCIe resources
5. Chipset uplink contention
6. Reading a motherboard block diagram and lane table
7. GPU link-width checks under load
8. Multi-NVMe adapter requirements
9. Troubleshooting a missing drive or disabled port
10. Planning expansion before purchasing hardware

---

## SSD TRIM, Garbage Collection, and Write Amplification Explained

- slug: `ssd-trim-garbage-collection-write-amplification`
- cluster: pc

**SERP content gap to close.** Top results often say TRIM “cleans the drive.” The rewrite separates the operating-system hint from controller garbage collection and calculates host versus NAND writes.

**What ranking pages already do well.** SNIA defines write amplification, Kingston covers spare area, Crucial explains consumer TRIM, and a current guide connects the mechanisms.

**Facts to build the page on.**

1. NAND programs pages but erases larger blocks.
2. TRIM identifies logical ranges whose old contents no longer need preservation.
3. Garbage collection relocates still-valid pages before erasing a block.
4. Write amplification is NAND bytes written divided by host bytes written.
5. Sustained write slowdown may reflect SLC-cache exhaustion before it indicates failed TRIM.

**Sources reviewed.**

- https://www.snia.org/education/what-is-trim
- https://www.kingston.com/en/blog/pc-performance/overprovisioning
- https://www.crucial.com/articles/about-ssd/what-is-trim
- https://www.itechguides.com/ssd-trim-garbage-collection-write-amplification/

**Section outline.**

1. NAND pages, erase blocks, and out-of-place writes
2. What the operating system sends with TRIM
3. How background garbage collection reclaims blocks
4. Why free space and overprovisioning matter
5. Write amplification and endurance
6. SLC cache exhaustion versus garbage collection
7. Verifying TRIM without unsafe optimization tools
8. Secure erase, sanitize, and ordinary deletion
9. Testing sustained writes responsibly
10. Maintenance practices for client and NAS SSDs

---

## CPU PL1, PL2, and Tau Power Limits Explained

- slug: `cpu-pl1-pl2-tau-power-limits`
- cluster: pc

**Coordinator note.** Sibling: the published laptop-tdp-tgp-cpu-gpu-power-limits owns the laptop side. This page owns desktop PL1, PL2 and Tau specifically, including motherboard defaults that ignore Intel's values.

**SERP content gap to close.** Ranking pages commonly describe Tau as a countdown timer. The rewrite explains the rolling average model, sustained workloads, board defaults, cooling saturation, and log interpretation.

**What ranking pages already do well.** Intel documents package power control, AnandTech provides historical implementation context, and current explainers translate firmware labels.

**Facts to build the page on.**

1. PL1 controls a longer-term package-power target.
2. PL2 permits a higher short-duration operating region.
3. Tau influences the averaging window rather than guaranteeing an exact boost duration.
4. Firmware performance modes may change limits from processor guidance.
5. A short benchmark can finish before steady-state power and temperature reveal the sustained configuration.

**Sources reviewed.**

- https://www.intel.com/content/www/us/en/docs/programmable/683395/current/package-power-control.html
- https://www.intel.com/content/www/us/en/products/docs/processors/core/core-technical-resources.html
- https://www.anandtech.com/show/13544/why-intel-processors-draw-more-power-than-expected-tdp-turbo
- https://www.itechguides.com/cpu-pl1-pl2-tau-power-limits/

**Section outline.**

1. Processor Base Power and Maximum Turbo Power
2. PL1 as an average-power control
3. PL2 and short-duration boost behavior
4. What Tau changes in the averaging model
5. Motherboard firmware and vendor performance modes
6. Cooling capacity versus electrical limits
7. Logging package power, clocks, and temperature
8. Short benchmarks versus sustained workloads
9. Laptop profiles and battery behavior
10. Comparing two systems with the same processor name

---

## PC Fan Curves, Hysteresis, and Spin-Up Delay Explained

- slug: `pc-fan-curve-hysteresis-spin-up-delay`
- cluster: pc

**SERP content gap to close.** Competitors publish universal percentage curves. The rewrite measures each fan’s start threshold, uses the relevant sensor, and separates step-up response from slower step-down behavior.

**What ranking pages already do well.** Fan Control documents response controls, Arctic focuses on practical airflow, and current guides show sensor choice and baseline curves.

**Facts to build the page on.**

1. A fan may keep running below the duty cycle required to start from rest.
2. PWM and DC modes must match the header and fan type.
3. Case fans in a gaming PC may need the hotter of CPU and GPU rather than CPU alone.
4. Hysteresis creates a temperature band that prevents threshold hunting.
5. A short step-up and slower step-down can protect cooling response while avoiding repeated audible surges.

**Sources reviewed.**

- https://getfancontrol.com/docs/
- https://www.arctic.de/us/blog/optimal-fan-setting-for-gaming-pc
- https://pccaselab.com/pc-fan-curves
- https://thepcbolt.com/how-to-set-up-a-fan-curve/

**Section outline.**

1. PWM and DC fan control
2. Minimum start speed versus minimum running speed
3. Selecting the correct temperature sensor
4. Why short temperature spikes cause fan hunting
5. Hysteresis and response delay
6. Case pressure and coordinated fan groups
7. Building a safe baseline curve
8. Testing idle, gaming, and sustained CPU loads
9. Diagnosing resonance and abrupt tonal changes
10. Saving and validating a quiet configuration

---

## Windows VRR and Optimizations for Windowed Games Explained

- slug: `windows-vrr-windowed-games-optimizations`
- cluster: pc

**SERP content gap to close.** Generic pages toggle every setting at once. The rewrite isolates presentation model, OS optimization, driver policy, frame cap, overlays, and display VRR range.

**What ranking pages already do well.** Microsoft explains flip-model presentation and windowed optimizations, while GPU documentation defines VRR enablement and range.

**Facts to build the page on.**

1. Windowed-game optimization can move compatible DirectX 10 and 11 titles toward flip-model presentation.
2. VRR requires frame delivery inside a display-supported operating range.
3. A cap slightly below the upper boundary can reduce repeated entry into fixed-refresh behavior.
4. Low-frame-rate compensation behavior depends on the display range ratio and driver.
5. Overlays and capture layers can change presentation behavior and must be tested separately.

**Sources reviewed.**

- https://support.microsoft.com/en-us/windows/optimizations-for-windowed-games-in-windows-11
- https://devblogs.microsoft.com/directx/demystifying-full-screen-optimizations/
- https://learn.microsoft.com/en-us/windows/win32/direct3ddxgi/variable-refresh-rate-displays
- https://www.nvidia.com/content/Control-Panel-Help/vLatest/en-us/mergedProjects/nvdsp/Variable_Refresh_Rate.htm

**Section outline.**

1. How variable refresh changes display timing
2. Exclusive fullscreen, borderless, and flip model
3. Windows optimizations for windowed games
4. GPU driver VRR settings and display ranges
5. Frame caps near the top of the VRR range
6. Low frame-rate compensation
7. Overlays, capture tools, and presentation conflicts
8. Testing with frame-time graphs and display indicators
9. Diagnosing flicker and black-screen transitions
10. Per-game settings versus global settings
