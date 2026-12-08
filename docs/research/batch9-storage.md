# Batch 9 research brief: storage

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

## NAS Snapshot Replication vs Backup: Recovery Design Explained

- slug: `nas-snapshot-replication-vs-backup`
- cluster: storage

**Coordinator note.** DO NOT WRITE AS PLANNED. Three published pages already argue this: nas-snapshots-explained ('why snapshots are not backups'), nas-raid-vs-backup-3-2-1 and nas-3-2-1-backup-snapshots-sync. Either drop the topic or re-angle it onto REPLICATION only: remote target choice, replication schedule versus snapshot schedule, retention asymmetry between source and target, and what a replicated snapshot cannot recover. Read all three published pages first.

**SERP content gap to close.** Vendor pages describe features separately. The rewrite models failure domains, deletion propagation, credential separation, retention, restore time, and source-loss testing.

**What ranking pages already do well.** Synology maps tools to destinations, QNAP compares independence, and CISA emphasizes isolated recovery copies.

**Facts to build the page on.**

1. A local snapshot is a point-in-time filesystem reference that still depends on its storage system.
2. Replication can move snapshot history to another system but may also propagate unwanted changes.
3. A remote replica becomes stronger when the destination has separate credentials and retention controls.
4. An offline or immutable copy protects against failure of both live administration planes.
5. Restore testing must include the case where the source NAS and its configuration are unavailable.

**Sources reviewed.**

- https://kb.synology.com/en-af/DSM/tutorial/How_to_back_up_your_Synology_NAS
- https://www.qnap.com/en-us/reference/snapshots-or-backups-the-difference-between-snapshots-and-backups
- https://kb.synology.com/en-uk/DSM/tutorial/What_tools_can_I_use_to_replicate_data_on_my_Synology_NAS
- https://www.cisa.gov/stopransomware/ransomware-guide

**Section outline.**

1. What a filesystem snapshot preserves
2. Incremental replication between systems
3. Why replication can copy deletion and corruption
4. Retention schedules and recovery points
5. Credentials and isolation from ransomware
6. Local snapshots, remote replicas, and offline copies
7. Sizing changed data and replication windows
8. File restore versus full-system recovery
9. Testing a destination after source loss
10. A layered recovery design for a home NAS

---

## ZFS Compression vs Deduplication: Space Savings and Resource Cost

- slug: `zfs-compression-vs-deduplication`
- cluster: storage

**SERP content gap to close.** Ranking pages compare ratios without migration consequences. The rewrite adds preflight estimation, memory and random-I/O cost, dataset scope, and why turning dedup off affects only new writes.

**What ranking pages already do well.** OpenZFS documents properties and cost, workload tuning explains records and DDT behavior, and FreeBSD provides operational warnings.

**Facts to build the page on.**

1. Compression reduces each logical record before storage with comparatively low overhead for LZ4.
2. Dedup hashes blocks and consults a deduplication table.
3. DDT pressure can consume memory and add random I/O when it does not fit.
4. Zdb estimates can help assess duplicate blocks before enabling dedup.
5. Disabling dedup does not automatically expand already deduplicated blocks into independent copies.

**Sources reviewed.**

- https://openzfs.github.io/openzfs-docs/Basic%20Concepts/Data%20Storage/Compression.html
- https://openzfs.github.io/openzfs-docs/Basic%20Concepts/Data%20Storage/Deduplication.html
- https://openzfs.github.io/openzfs-docs/Performance%20and%20Tuning/Workload%20Tuning.html
- https://docs.freebsd.org/en/books/handbook/zfs/

**Section outline.**

1. Compression happens before blocks are stored
2. Block-level deduplication and the DDT
3. Memory and I/O cost of deduplication
4. Compressibility by data type
5. Record size and workload effects
6. How to estimate a dedup ratio before enabling it
7. Why disabling dedup does not rewrite old blocks
8. Snapshots and clones are not deduplication
9. Migration paths for a poor configuration
10. Dataset-level recommendations for common workloads

---

## NAS Encryption at Rest and Key Recovery Planning

- slug: `nas-encryption-at-rest-key-recovery`
- cluster: storage

**SERP content gap to close.** Most articles end after enabling AES. The rewrite treats key custody, unattended unlock, external vault failure, hardware replacement, encrypted replication, and handover as one recovery design.

**What ranking pages already do well.** Synology describes vault and recovery keys, QNAP provides a theft-focused decision guide, and TrueNAS explains key and passphrase recovery behavior.

**Facts to build the page on.**

1. Encryption at rest primarily protects data when drives or the appliance are stolen or accessed offline.
2. A key stored and auto-unlocked on the same stolen device changes the threat coverage.
3. The only recovery key must never live solely on the encrypted NAS.
4. Key-vault availability and vault credentials need a documented failure path.
5. A recovery drill should import or unlock on replacement hardware without exposing the production key in routine notes.

**Sources reviewed.**

- https://kb.synology.com/en-eu/WP/Synology_Volume_Encryption_White_Paper/4
- https://www.qnap.com/en-uk/how-to/faq/article/which-encryption-settings-help-prevent-data-disclosure-if-nas-stolen
- https://www.truenas.com/docs/core/coretutorials/storage/pools/storageencryption/
- https://kb.synology.com/index.php/en-us/DSM/help/DSM/StorageManager/volume_create_volume

**Section outline.**

1. Threats addressed by encryption at rest
2. Dataset keys, key formats, and key locations
3. What pool metadata may remain visible
4. Boot-time unlock and unattended services
5. Encrypted replication to an untrusted destination
6. Key rotation versus data re-encryption
7. Recovery if the NAS hardware fails
8. Protecting backups of keys and configuration
9. Testing import and unlock on another system
10. An administrator handover checklist
