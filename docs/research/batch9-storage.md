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
