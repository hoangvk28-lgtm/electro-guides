# Batch 9 research brief: smart-home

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

## MQTT QoS, Retained Messages, and Persistent Sessions Explained

- slug: `mqtt-qos-retained-messages-persistent-sessions`
- cluster: smart-home

**SERP content gap to close.** Top tutorials discuss QoS, retain, and sessions in isolation. The rewrite runs one sensor and actuator example through reconnects, duplicates, stale state, expiry, and Last Will.

**What ranking pages already do well.** OASIS defines protocol state, Mosquitto gives concise semantics, AWS documents persistent sessions, and HiveMQ provides practical diagrams.

**Facts to build the page on.**

1. QoS 0 is at most once, QoS 1 is at least once, and QoS 2 adds a handshake for exactly-once protocol delivery.
2. A retained message is the broker stored last value for a topic rather than a topic history.
3. Retained messages are separate from a client session.
4. Persistent sessions can preserve subscriptions and queue eligible messages while a client is offline.
5. QoS 1 consumers should be idempotent because retransmission can produce duplicates.

**Sources reviewed.**

- https://docs.oasis-open.org/mqtt/mqtt/v5.0/mqtt-v5.0.html
- https://mosquitto.org/man/mqtt-7.html
- https://docs.aws.amazon.com/iot/latest/developerguide/mqtt.html
- https://www.hivemq.com/mqtt/mqtt-essentials/

**Section outline.**

1. Topics, publishers, subscribers, and the broker
2. QoS 0 at most once
3. QoS 1 duplicates and idempotent consumers
4. QoS 2 handshake cost
5. Retained messages are topic state not history
6. Clean start, session expiry, and queued messages
7. Last Will and Testament behavior
8. Stale retained values and deletion
9. Reconnection tests with an unavailable broker
10. Design patterns for dependable home telemetry

---

## Zigbee Groups, Binding, and Scenes Explained

- slug: `zigbee-groups-binding-scenes`
- cluster: smart-home

**SERP content gap to close.** Ranking tutorials list setup clicks without showing where state lives. The rewrite follows group tables, binding tables, scene records, coordinator outages, and replacement capacity.

**What ranking pages already do well.** Zigbee2MQTT shows direct group binding, Home Assistant distinguishes Zigbee groups, and Silicon Labs explains endpoint binding.

**Facts to build the page on.**

1. Group addressing lets one frame target multiple member endpoints.
2. Binding stores a destination relationship in a source device binding table.
3. Binding a remote to a group can preserve basic control without coordinator automation.
4. A Zigbee scene stores coordinated attribute values associated with a group and scene ID.
5. Partial group response can result from membership, endpoint, sleepy-device, or table-capacity issues.

**Sources reviewed.**

- https://www.zigbee2mqtt.io/guide/usage/binding.html
- https://www.zigbee2mqtt.io/information/groups.html
- https://www.home-assistant.io/integrations/zha/
- https://docs.silabs.com/zigbee/latest/zigbee-concepts-app-layer/

**Section outline.**

1. Unicast commands versus group addressing
2. Endpoint membership in a Zigbee group
3. Binding-table entries and their targets
4. Group binding for wall remotes
5. Scenes store coordinated attribute values
6. Coordinator dependence and offline behavior
7. Binding-table and group-table capacity
8. Replacing a bulb, remote, or coordinator
9. Diagnosing partial group response
10. Documenting a resilient lighting design

---

## Z-Wave S2, SmartStart, and Long Range Explained

- slug: `zwave-s2-smartstart-long-range`
- cluster: smart-home

**SERP content gap to close.** Competitors merge three independent ideas. The rewrite separates security class, provisioning method, and Long Range radio topology, then checks controller, device, region, and granted keys.

**What ranking pages already do well.** Z-Wave Alliance provides certification records, Alarm.com separates S2 from SmartStart, and Zooz shows a real inclusion flow.

**Facts to build the page on.**

1. S2 is a security framework with granted security classes.
2. SmartStart provisions a device-specific key so inclusion can begin when the device appears.
3. Z-Wave Long Range uses a star-style connection to the controller rather than classic mesh repeaters.
4. Long Range devices join through SmartStart and require compatible controller and regional frequency support.
5. A successful inclusion should be checked for the granted security class rather than assumed from a padlock icon.

**Sources reviewed.**

- https://www.z-wave.com/learn
- https://products.z-wavealliance.org/
- https://answers.alarm.com/Partner/Installation_and_Troubleshooting/Z_Wave/General_Z-Wave/What_is_the_difference_between_Z_Wave_Security_2_%28S2%29_and_SmartStart
- https://www.support.getzooz.com/kb/article/1874-how-to-add-your-zen52-double-relay-to-homeseer/

**Section outline.**

1. S2 security classes and authenticated inclusion
2. The device-specific key and QR code
3. How SmartStart provisioning works
4. Classic mesh routing versus Long Range star topology
5. Hub and device compatibility
6. Regional frequency requirements
7. Checking the granted security class
8. Exclusion and factory reset before transfer
9. Range testing without confusing repeaters
10. Adding locks and outdoor sensors safely

---

## Matter Commissioning, Fabrics, and Factory Reset Explained

- slug: `matter-commissioning-fabrics-factory-reset`
- cluster: smart-home

**Coordinator note.** OVERLAPS the published matter-fabrics-and-multi-admin-explained, which already covers fabrics, credentials and reset behaviour. Re-angle onto the COMMISSIONING FLOW only: the QR and numeric pairing codes, what the commissioner does versus the controller, why commissioning fails on a device already at its fabric limit, and the Thread or Wi-Fi prerequisites. Say in the intro what the sibling owns.

**SERP content gap to close.** Most guides reduce onboarding to scanning a QR code. The rewrite distinguishes discovery, PASE, operational credentials, fabrics, multi-admin, fabric removal, and ownership transfer.

**What ranking pages already do well.** CSA defines commissioning and reset requirements, Amazon documents user failure points, Espressif provides implementation commands, and a field checklist maps flows.

**Facts to build the page on.**

1. Bluetooth LE commonly carries initial rendezvous while operational traffic later uses Wi-Fi, Ethernet, or Thread.
2. Commissioning creates operational credentials and adds a node to an administrative fabric.
3. Multi-admin can add a device to more than one ecosystem through separate fabrics.
4. Removing one fabric does not necessarily erase other fabrics or all application state.
5. Factory reset must clear commissioned security and privacy material needed for ownership transfer.

**Sources reviewed.**

- https://csa-iot.org/developer-resource/specifications-download-request/
- https://developer.amazon.com/docs/alexaplus/smarthome/best-practices-commission-matter
- https://docs.espressif.com/projects/esp-matter/en/latest/esp32/developing.html
- https://www.theiotfieldguide.com/reference/matter-commissioning-checklist/

**Section outline.**

1. Bluetooth LE during onboarding
2. Discovery and operational credentials
3. What a Matter fabric represents
4. Multi-admin and sharing across ecosystems
5. Thread or Wi-Fi transport after commissioning
6. Removing a device from one fabric
7. Factory reset and ownership transfer
8. Bridges versus native Matter endpoints
9. Diagnosing a device stuck in commissioning
10. A clean migration between households or controllers
