# Batch 9 research brief: audio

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

## Audio Interface Buffer Size and Round-Trip Latency Explained

- slug: `audio-interface-buffer-size-round-trip-latency`
- cluster: audio

**SERP content gap to close.** Most ranking pages stop at lower-buffer advice. The rewrite adds sample-rate arithmetic, hidden safety buffers, loopback measurement, plug-in latency, and separate tracking and mixing profiles.

**What ranking pages already do well.** Ableton maps the DAW signal path, Focusrite explains buffer pressure, Microsoft defines round-trip latency, and Audizer supplies current setting tables.

**Facts to build the page on.**

1. One buffer period equals samples divided by sample rate.
2. A 128-sample buffer is about 2.90 ms at 44.1 kHz and 2.67 ms at 48 kHz.
3. Round-trip latency includes input conversion, driver buffers, DAW processing, output buffers, and D/A conversion.
4. Direct monitoring bypasses the software round trip but cannot reproduce every software effect.
5. Reported buffer latency can differ from measured loopback latency because drivers may add safety buffers.

**Sources reviewed.**

- https://help.ableton.com/hc/en-us/articles/209072289-How-to-reduce-latency
- https://support.focusrite.com/hc/en-gb/articles/207546885-What-is-latency-in-audio
- https://learn.microsoft.com/en-us/windows-hardware/drivers/audio/low-latency-audio
- https://www.audizer.com/audio-latency-guide/

**Section outline.**

1. Where latency enters an audio interface chain
2. Buffer time math at 44.1, 48, and 96 kHz
3. Input latency, output latency, and round-trip latency
4. ASIO, Core Audio, and shared-system paths
5. Direct monitoring versus software monitoring
6. Plug-ins, lookahead, and delay compensation
7. A repeatable RTL measurement procedure
8. Settings for tracking, overdubbing, and mixing
9. Diagnosing clicks, pops, and buffer underruns
10. Practical configurations for small and large sessions

---

## 48V Phantom Power: Condenser, Dynamic, and Ribbon Microphone Compatibility

- slug: `phantom-power-48v-condenser-dynamic-ribbon-mics`
- cluster: audio

**Coordinator note.** Sibling: the published dynamic-vs-condenser-microphones mentions phantom power as one facet. This page owns ribbon safety, miswired XLR, patchbays, adapters and hot-plug transients.

**SERP content gap to close.** The common answers are too categorical about ribbon safety. The rewrite separates a healthy balanced connection from miswired XLR, patching, adapters, and hot-plug transients.

**What ranking pages already do well.** Shure explains equal DC on balanced signal conductors, Focusrite gives interface practice, and Sound Devices covers powering standards and current demand.

**Facts to build the page on.**

1. P48 applies the same DC potential through matched resistors to XLR pins 2 and 3 relative to pin 1.
2. A balanced moving-coil dynamic normally sees no differential DC across its coil.
3. Active ribbons may require phantom power while passive ribbons generally do not.
4. An XLR-to-TS adapter or faulty cable can destroy the equal-voltage condition.
5. Mute, lower gain, connect the microphone, enable phantom, and allow the supply to settle before monitoring.

**Sources reviewed.**

- https://www.shure.com/en-US/insights/what-is-phantom-power-why-do-i-need-it
- https://service.shure.com/s/article/phantom-power?language=en_US
- https://support.focusrite.com/hc/en-gb/articles/115005178505-What-is-Phantom-Power-48V
- https://www.sounddevices.com/phantom-powering-basics/

**Section outline.**

1. How P48 travels over balanced XLR
2. Why equal voltage does not drive a balanced dynamic coil
3. Condenser microphone current and voltage requirements
4. Passive ribbon microphones and fault conditions
5. Patch bays, adapters, and unbalanced connections
6. Safe connection and disconnection order
7. Diagnosing a microphone that is silent or noisy
8. Per-channel versus global phantom switches
9. Testing cables without risking a microphone
10. Compatibility checklist for a mixed microphone locker

---

## Audio Bit Depth, Dither, and Noise Shaping Explained

- slug: `audio-bit-depth-dither-noise-shaping`
- cluster: audio

**SERP content gap to close.** Many pages repeat the 6 dB-per-bit rule without a delivery workflow. The rewrite follows a signal from 24-bit production through gain processing to one final 16-bit conversion.

**What ranking pages already do well.** Audacity distinguishes dither types, iZotope shows final-stage use and noise shaping, while engineering explainers connect bit depth with quantization.

**Facts to build the page on.**

1. Bit depth controls the number of amplitude codes, while sample rate controls time sampling.
2. Undithered truncation makes quantization error correlate with the signal at low levels.
3. TPDF dither replaces correlated distortion with a very low noise floor.
4. Noise shaping moves more dither energy toward less-sensitive frequency regions.
5. Dither belongs after final level processing and only when reducing fixed-point word length.

**Sources reviewed.**

- https://manual.audacityteam.org/man/dither.html
- https://www.izotope.com/en/learn/what-is-dithering-in-audio.html
- https://www.soundonsound.com/techniques/digital-problems-practical-solutions
- https://www.adobe.com/creativecloud/video/discover/audio-bit-depth.html

**Section outline.**

1. What bit depth changes in PCM audio
2. Quantization error at low signal levels
3. Why 24-bit production files provide working headroom
4. What dither does to correlated error
5. TPDF dither and noise-shaped alternatives
6. Where dither belongs in a mastering chain
7. Why repeated dither is undesirable
8. Exporting 24-bit masters and 16-bit deliverables
9. Listening tests that do not exaggerate differences
10. A decision tree for common delivery formats

---

## Speaker Boundary Interference vs Room Modes: How to Diagnose Bass Problems

- slug: `speaker-boundary-interference-room-modes`
- cluster: audio

**SERP content gap to close.** Ranking content often mixes modes and SBIR under “bass problems.” The rewrite treats resonant room dimensions and boundary path cancellation as different mechanisms with different remedies.

**What ranking pages already do well.** Sound On Sound and Sonarworks visualize reflected-path cancellation, Genelec focuses on placement, and AMROC calculates modal candidates.

**Facts to build the page on.**

1. Axial modal frequencies can be estimated from room dimension and speed of sound.
2. SBIR notch frequency depends on the extra path length of a boundary reflection.
3. Moving a loudspeaker changes SBIR geometry, while moving the listener changes modal sampling.
4. Deep geometric nulls should be addressed with placement before boost EQ.
5. Multiple microphone positions reveal whether a dip is local or broadly persistent.

**Sources reviewed.**

- https://www.soundonsound.com/techniques/all-about-sbir
- https://www.sonarworks.com/blog/learn/what-is-speaker-boundary-interference
- https://www.genelec.com/monitor-placement
- https://amcoustics.com/tools/amroc

**Section outline.**

1. Room modes and boundary cancellation are different problems
2. Calculating axial mode candidates from room dimensions
3. How speaker distance creates SBIR notches
4. Listening-position nulls and peaks
5. Measurement sweep setup and microphone placement
6. Moving speakers before applying equalization
7. Subwoofer placement and crossover interaction
8. Why EQ cannot fill a deep geometric null
9. Using multiple measurements instead of one point
10. A worked small-room placement sequence

---

## Dolby Dialnorm and Dialogue Level Metadata Explained

- slug: `dolby-dialnorm-dialogue-level-metadata`
- cluster: audio

**SERP content gap to close.** Competitors frequently blame the center channel for title-to-title level changes. The rewrite isolates metadata attenuation, dynamic-range profiles, downmixing, and playback processing.

**What ranking pages already do well.** Dolby defines dialnorm and decoder behavior, NRSC adds broadcast context, and Dolby developer material situates the field in encoded delivery.

**Facts to build the page on.**

1. Dialnorm describes the program dialogue reference on a negative dB scale.
2. A decoder can apply attenuation so programs with different metadata align around a reference.
3. Dialnorm is metadata and does not behave like a user volume knob.
4. Dynamic-range-control profiles are separate metadata that may change quiet listening.
5. A controlled comparison requires the same player path and disabled volume normalization.

**Sources reviewed.**

- https://professionalsupport.dolby.com/s/article/Guide-to-Dolby-Metadata
- https://professionalsupport.dolby.com/s/article/Loudness-and-Dialnorm
- https://www.nrscstandards.org/standards-and-guidelines/documents/archive/nrsc-g2-a.pdf
- https://developer.dolby.com/technology/dolby-audio/dolby-digital-plus/

**Section outline.**

1. What the dialnorm value represents
2. How a decoder applies dialogue normalization
3. Dialnorm versus the volume control
4. Relationship between dialnorm and DRC profiles
5. Why two Atmos titles can play at different perceived levels
6. Metadata errors versus center-channel problems
7. Checking source, player, AVR, and television behavior
8. Downmix metadata and dialogue audibility
9. A controlled title-to-title comparison
10. When to adjust playback settings and when not to
