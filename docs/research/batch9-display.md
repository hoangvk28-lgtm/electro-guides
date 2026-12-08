# Batch 9 research brief: display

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

## RGB vs YCbCr and 4:4:4 vs 4:2:2 vs 4:2:0 Chroma Subsampling

- slug: `rgb-vs-ycbcr-chroma-subsampling-444-422-420`
- cluster: display

**SERP content gap to close.** Top pages explain notation well but often mix chroma format with range. The rewrite separates RGB versus YCbCr, 4:4:4 sampling, full versus limited range, bit depth, and link bandwidth.

**What ranking pages already do well.** RTINGS uses readable chroma test images, Linux DRM documents pixel formats, and HDMI material provides the transport context.

**Facts to build the page on.**

1. 4:4:4 preserves chroma samples at every luma position.
2. 4:2:2 halves horizontal chroma resolution and 4:2:0 reduces it horizontally and vertically.
3. Desktop text and colored one-pixel edges expose subsampling faster than most video.
4. RGB full and YCbCr limited are range choices separate from chroma sampling.
5. An HDMI link may force a trade among refresh rate, bit depth, and chroma format.

**Sources reviewed.**

- https://www.rtings.com/tv/learn/chroma-subsampling
- https://www.rtings.com/tv/learn/what-is-the-refresh-rate-60hz-vs-120hz
- https://www.kernel.org/doc/html/latest/gpu/drm-kms.html
- https://www.hdmi.org/spec/index

**Section outline.**

1. RGB and YCbCr describe different component systems
2. How 4:4:4, 4:2:2, and 4:2:0 sample chroma
3. Why desktop text exposes chroma loss
4. Why video often tolerates reduced chroma resolution
5. Bandwidth calculations for resolution, refresh, and bit depth
6. Full versus limited range is a separate setting
7. GPU, AVR, cable, and display signal reporting
8. Test patterns for a television used as a monitor
9. HDR tradeoffs when link bandwidth is limited
10. Recommended formats for PC, console, and movie playback

---

## 8-Bit vs 10-Bit Color and FRC Dithering Explained

- slug: `8-bit-vs-10-bit-color-frc-dithering`
- cluster: display

**SERP content gap to close.** Ranking pages tend to infer native 10-bit from HDR support. The rewrite verifies the source, GPU output, application, transport, panel processing, and actual panel drive separately.

**What ranking pages already do well.** RTINGS supplies gradient methodology, EIZO explains code depth, and display specialists distinguish native panels from temporal FRC.

**Facts to build the page on.**

1. 8-bit offers 256 code values per channel while 10-bit offers 1024.
2. FRC alternates neighboring values over time to approximate intermediate shades.
3. Banding may originate in compressed or low-precision source material before the panel.
4. HDR acceptance does not prove the panel is native 10-bit.
5. High refresh and resolution can force an output-depth tradeoff on a bandwidth-limited connection.

**Sources reviewed.**

- https://www.rtings.com/monitor/tests/picture-quality/gradient
- https://www.rtings.com/tv/learn/hdr-vs-sdr
- https://www.eizo.com/library/basics/maximum_display_colors/
- https://www.tftcentral.co.uk/articles/panel-bit-depth

**Section outline.**

1. Code values per color channel
2. Banding, gradients, and source precision
3. Native 10-bit panels versus 8-bit plus FRC
4. GPU output depth and application rendering
5. HDR processing does not prove native panel depth
6. Bandwidth tradeoffs at high refresh rates
7. Visual gradient tests and their limitations
8. Temporal dithering, PWM, and flicker are different
9. Editing workflows that require a 10-bit path
10. How to verify the complete source-to-panel pipeline

---

## HDMI Handshake, EDID, and HDCP: A Black-Screen Troubleshooting Guide

- slug: `hdmi-handshake-edid-hdcp-black-screen`
- cluster: display

**SERP content gap to close.** Most fixes are random reset lists. The rewrite follows hot-plug detection, EDID exchange, format selection, HDCP authentication, and mode transitions in order.

**What ranking pages already do well.** CEDIA emphasizes isolation and power sequence, HDFury exposes EDID behavior, HDMI resources cover cable capability, and a current guide organizes symptoms.

**Facts to build the page on.**

1. EDID tells a source which formats the sink reports.
2. HDCP authentication matters for protected content and can fail after an otherwise valid format negotiation.
3. An AVR or switch becomes both an EDID intermediary and another HDCP hop.
4. A black screen only at a new refresh rate points more strongly to format or link margin than basic connectivity.
5. Direct source-to-display testing creates a known-good boundary before devices are restored one at a time.

**Sources reviewed.**

- https://cedia.org/smart-home-professionals/knowledge/hdmi-troubleshooting
- https://www.hdfury.com/docs/
- https://www.hdmi.org/resource/cables
- https://www.itechguides.com/hdmi-handshake-edid-hdcp-black-screen/

**Section outline.**

1. The HDMI startup sequence in practical terms
2. EDID capability exchange
3. HDCP authentication and protected content
4. Hot-plug detection and device wake order
5. Why an AVR or switch changes the failure surface
6. Resolution and refresh transitions that trigger a resync
7. Cable faults versus handshake faults
8. A direct source-to-display isolation workflow
9. Firmware, input mode, and port-specific settings
10. Building a stable final connection chain

---

## Windows Fractional Scaling and Blurry Apps on High-DPI Displays

- slug: `windows-fractional-scaling-blurry-apps`
- cluster: display

**SERP content gap to close.** Consumer fixes usually recommend 100% scaling. The rewrite explains logical pixels and shows why a system-DPI-aware app becomes bitmap-scaled after crossing monitors.

**What ranking pages already do well.** Microsoft documents DPI-awareness modes, manifests, compatibility behavior, and mixed-monitor transitions.

**Facts to build the page on.**

1. 125 percent scaling maps 96 logical DPI to 120 effective DPI.
2. DPI-unaware applications are bitmap-scaled by Windows.
3. System-aware applications may be sharp on the startup monitor and blurry after a mixed-DPI move.
4. Per-monitor-aware applications can re-layout after a DPI-change message.
5. Native panel resolution, text antialiasing, and app DPI awareness are separate causes of softness.

**Sources reviewed.**

- https://learn.microsoft.com/en-us/windows/win32/hidpi/high-dpi-desktop-application-development-on-windows
- https://learn.microsoft.com/en-us/windows/win32/hidpi/setting-the-default-dpi-awareness-for-a-process
- https://support.microsoft.com/en-us/windows/fix-apps-that-appear-blurry-in-windows-10
- https://blogs.windows.com/windowsdeveloper/2017/04/04/high-dpi-scaling-improvements-desktop-applications-windows-10-creators-update/

**Section outline.**

1. Logical pixels and Windows scale factors
2. DPI-unaware, system-aware, and per-monitor-aware apps
3. Why 125 and 150 percent can expose bitmap scaling
4. Mixed-DPI laptop and external-monitor behavior
5. Remote desktop and virtual-machine scaling
6. Application compatibility overrides
7. Text sharpness versus panel native resolution
8. Testing an app across two monitors
9. What developers can fix and what users can configure
10. A practical mixed-monitor setup checklist

---

## OLED ABL and Automatic Static Brightness Limiting Explained

- slug: `oled-abl-asbl-brightness-dimming`
- cluster: display

**SERP content gap to close.** Many pages call every brightness change ABL. The rewrite identifies load-dependent limiting, time-dependent static detection, tone mapping, energy settings, and content mastering by trigger pattern.

**What ranking pages already do well.** EIZO explains panel load, TFTCentral separates ABL from static-content systems, and RTINGS measures different window sizes.

**Facts to build the page on.**

1. Average picture level helps explain why a small HDR highlight can be brighter than a full white screen.
2. ABL responds to picture load and power or thermal limits.
3. Static-content dimming responds to time and image stability rather than only window size.
4. Peak brightness should be read with the measurement window and duration.
5. Desktop mitigation should preserve panel protection rather than defeating service-menu safeguards.

**Sources reviewed.**

- https://www.eizo.com/library/basics/oled_monitor/
- https://tftcentral.co.uk/articles/oled-dimming-confusion-apl-abl-asbl-tpc-and-gsr-explained
- https://www.rtings.com/tv/tests/picture-quality/peak-brightness
- https://www.flatpanelshd.com/focus.php?subaction=showfull&amp;id=1606961598

**Section outline.**

1. Peak brightness and full-screen brightness measure different loads
2. How average picture level influences OLED output
3. ABL, static-content dimming, and screen protection
4. HDR highlights versus bright desktop windows
5. Energy limits, heat, and panel longevity
6. Picture modes and tone-mapping interactions
7. Safe test material for observing brightness behavior
8. Distinguishing content mastering from panel dimming
9. Desktop settings that reduce unwanted shifts
10. Choosing an OLED for mixed productivity and video use
