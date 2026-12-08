# Batch 9 research brief: network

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

## Wi-Fi DFS Channels and Radar Events Explained

- slug: `wifi-dfs-channels-radar-events`
- cluster: network

**SERP content gap to close.** Top pages warn that DFS disconnects Wi-Fi but rarely show how to prove radar versus reboot or roaming. The rewrite adds event-log timing and channel-state evidence.

**What ranking pages already do well.** Cisco explains regulatory state changes, TP-Link provides consumer behavior, and Wi-Fi specialists show log interpretation and client effects.

**Facts to build the page on.**

1. DFS lets Wi-Fi share parts of 5 GHz with protected radar services.
2. A channel availability check may be required before an AP begins transmission.
3. Radar detection forces the AP to vacate the affected channel.
4. A non-occupancy period prevents immediate reuse of the detected channel.
5. Wider bonded channels touch more DFS spectrum and can increase the practical exposure to a radar event.

**Sources reviewed.**

- https://www.cisco.com/c/en/us/support/docs/wireless-mobility/wireless-lan-wlan/212344-dynamic-frequency-selection-dfs.html
- https://www.tp-link.com/us/support/faq/763/
- https://wyebot.com/blogs/dfs-channels-wifi/
- https://wifispeed.io/dfs-channels/

**Section outline.**

1. Why portions of 5 GHz require DFS
2. Channel availability checks before transmission
3. What happens after radar detection
4. Non-occupancy periods and channel changes
5. Wide channels and the radar detection surface
6. Client devices that avoid or scan DFS slowly
7. Reading access-point event logs
8. Distinguishing radar events from ordinary roaming
9. Channel-planning alternatives
10. A home and small-office mitigation workflow

---

## OFDMA vs MU-MIMO in Wi-Fi 6: What Each Feature Actually Does

- slug: `wifi-ofdma-vs-mu-mimo`
- cluster: network

**SERP content gap to close.** Ranking comparisons frame the features as rivals. The rewrite shows that an AP scheduler can use OFDMA, MU-MIMO, or both according to packet size, channel state, and client support.

**What ranking pages already do well.** Huawei compares frequency allocation, Cisco explains spatial separation, and Meraki visualizes multi-user scheduling.

**Facts to build the page on.**

1. OFDMA divides a channel into resource units assigned to different users.
2. MU-MIMO sends simultaneous spatial streams to separable clients.
3. Wi-Fi 6 supports uplink and downlink multi-user operation under AP scheduling.
4. Single-client throughput is a poor test of multi-user efficiency.
5. Small packets from many active clients are a stronger OFDMA use case than one large download.

**Sources reviewed.**

- https://info.support.huawei.com/info-finder/encyclopedia/en/OFDMA.html
- https://www.cisco.com/site/us/en/learn/topics/networking/what-is-mu-mimo.html
- https://documentation.meraki.com/Wireless/Design_and_Configure/Architecture_and_Best_Practices/Wi-Fi_6_%28802.11ax%29_Technical_Guide
- https://www.extremenetworks.com/resources/glossary/what-is-80211ax

**Section outline.**

1. OFDMA divides frequency resources
2. MU-MIMO separates simultaneous spatial streams
3. Downlink and uplink support
4. Why a single-client speed test misses the point
5. Small packets, latency, and airtime efficiency
6. Client capability and scheduler decisions
7. Channel width and signal quality constraints
8. Testing a mixed-device network
9. Reading access-point statistics carefully
10. When Wi-Fi 6 features produce visible benefits

---

## Wi-Fi 7 Multi-Link Operation Explained

- slug: `wifi-7-multi-link-operation-mlo`
- cluster: network

**SERP content gap to close.** Most pages equate MLO with adding band speeds. The rewrite separates simultaneous-radio and switched-radio clients, link steering, security, regulatory availability, and application throughput.

**What ranking pages already do well.** Android exposes negotiated link information, ASUS distinguishes STR and EMLSR, Cisco diagrams modes, and MikroTik documents deployment constraints.

**Facts to build the page on.**

1. An MLO client associates with an AP multi-link device and can maintain more than one affiliated link.
2. STR hardware can transmit and receive on links simultaneously while EMLSR reuses a radio more selectively.
3. A temporary link disablement need not force a full reassociation when another link remains.
4. 6 GHz availability and channel width depend on region and device support.
5. Aggregate PHY rates do not subtract protocol overhead, interference, or application bottlenecks.

**Sources reviewed.**

- https://source.android.com/docs/core/connect/wifi-7
- https://www.asus.com/global/support/faq/1053342/
- https://www.cisco.com/c/en/us/products/collateral/networking/wireless/wifi7-future-of-wireless-dg.html
- https://manual.mikrotik.com/docs/wireless/wifi/multi-link-operation/

**Section outline.**

1. What constitutes a link in MLO
2. Multi-link device and access-point requirements
3. Simultaneous versus switched link operation
4. Latency, reliability, and throughput goals
5. 2.4, 5, and 6 GHz regulatory availability
6. Client drivers and negotiated link status
7. MLO security and association behavior
8. Testing near, far, and interfered conditions
9. Why headline aggregate rates are not application throughput
10. Planning a Wi-Fi 7 upgrade around real clients

---

## NAT Loopback, Hairpinning, and Split DNS for Home Services

- slug: `nat-loopback-hairpinning-split-dns`
- cluster: network

**SERP content gap to close.** Competitors often give one firewall rule without explaining reply translation. The rewrite traces DNS resolution, DNAT, optional SNAT, state, TLS hostname, and inside/outside tests.

**What ranking pages already do well.** Netgate compares NAT reflection with split DNS, NetBird provides a self-hosted case, APNIC explains NAT behavior, and Jelia connects it to RFC requirements.

**Facts to build the page on.**

1. Hairpin NAT turns a LAN client toward the router public address and back to an internal server.
2. Split DNS returns a private address to inside clients while public resolvers return the public address.
3. TLS can keep one hostname even when inside and outside addresses differ.
4. A missing source-NAT step can cause an internal server to reply directly and break connection state.
5. CGNAT affects inbound reachability but does not by itself explain every LAN hairpin failure.

**Sources reviewed.**

- https://docs.netgate.com/pfsense/en/latest/nat/reflection.html
- https://docs.netbird.io/selfhosted/maintenance/scaling/hairpin-nat-and-split-dns
- https://blog.apnic.net/2022/05/03/how-nat-traversal-works-concerning-cgnats/
- https://networks.jelia.nyc/nat/

**Section outline.**

1. How a public hostname resolves inside the LAN
2. What NAT hairpinning does to an internal flow
3. Split DNS as an alternative path
4. TLS certificates and consistent hostnames
5. Port forwarding and firewall state
6. Testing DNS, routing, and application response separately
7. Double NAT and carrier-grade NAT complications
8. IPv6 changes the design
9. Common self-hosting failure patterns
10. A secure internal and external access plan

---

## VPN MTU, MSS Clamping, and Fragmentation Explained

- slug: `vpn-mtu-mss-fragmentation`
- cluster: network

**Coordinator note.** Sibling: jumbo-frames-and-mtu-explained (just published) owns MTU on the LAN and NAS throughput. This page owns the tunnel: encapsulation overhead, MSS clamping, and why PMTUD fails across a VPN.

**SERP content gap to close.** Many pages offer a magic MTU. The rewrite measures the path, distinguishes IPv4 and IPv6 feedback, and explains when interface MTU or TCP MSS clamping applies.

**What ranking pages already do well.** Palo Alto and Cisco tie encapsulation overhead to symptoms, RFC 1191 defines PMTUD, and Avanet supplies a current symptom-led workflow.

**Facts to build the page on.**

1. Tunnel headers reduce the payload that fits inside an outer packet.
2. PMTUD relies on ICMP feedback when a do-not-fragment packet is too large.
3. A blocked ICMP message can create a black hole where small transfers work and larger ones stall.
4. TCP MSS excludes IP and TCP headers and can be clamped at a forwarding boundary.
5. MSS clamping helps TCP but does not solve oversized UDP datagrams.

**Sources reviewed.**

- https://live.paloaltonetworks.com/t5/globalprotect-articles/troubleshooting-globalprotect-mtu-issues/ta-p/384894
- https://www.cisco.com/c/en/us/support/docs/security/dynamic-multipoint-vpn-dmvpn/111976-dmvpn-troubleshoot-00.html
- https://www.rfc-editor.org/rfc/rfc1191
- https://www.avanet.com/en/kb/sophos-firewall-mtu-mss-vpn/

**Section outline.**

1. Tunnel headers reduce usable payload
2. Path MTU discovery and ICMP feedback
3. TCP MSS negotiation and clamping
4. Why small pings can pass while websites stall
5. IPv4 fragmentation and IPv6 packet-too-big behavior
6. Nested tunnels and PPPoE overhead
7. Finding the largest working packet safely
8. Changing tunnel MTU versus clamping MSS
9. Testing TCP, UDP, and real applications
10. Documenting a stable value without over-reducing MTU
