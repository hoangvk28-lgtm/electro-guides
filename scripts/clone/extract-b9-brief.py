import re,csv,glob,os,html,collections
B='guide infor/New 8.12/ElectroGuides_Batch9_30_SERP_Researched_Rewrite_FINAL/'
DROPPED={
 # Dropped on 2026-12-08: each duplicates a page already published.
 'nas-snapshot-replication-vs-backup',        # vs nas-snapshots-explained, nas-raid-vs-backup-3-2-1, nas-3-2-1-backup-snapshots-sync
 'matter-commissioning-fabrics-factory-reset',# vs matter-fabrics-and-multi-admin-explained
}
rows=[r for r in csv.DictReader(open(B+'Content-summary.csv',encoding='utf-8')) if r['Slug'] not in DROPPED]
gap={r['Slug']:r for r in csv.DictReader(open(B+'SERP-content-gap-and-rewrite-action.csv',encoding='utf-8'))}
DROP_BOILER={'What the current SERP explains well','Where this guide goes deeper','Evidence matrix for this topic',
 'Repeatable verification workflow','Common wrong turns','Decision checklist','Sources reviewed'}
NOTES={
 'nas-snapshot-replication-vs-backup':"DO NOT WRITE AS PLANNED. Three published pages already argue this: nas-snapshots-explained ('why snapshots are not backups'), nas-raid-vs-backup-3-2-1 and nas-3-2-1-backup-snapshots-sync. Either drop the topic or re-angle it onto REPLICATION only: remote target choice, replication schedule versus snapshot schedule, retention asymmetry between source and target, and what a replicated snapshot cannot recover. Read all three published pages first.",
 'matter-commissioning-fabrics-factory-reset':"OVERLAPS the published matter-fabrics-and-multi-admin-explained, which already covers fabrics, credentials and reset behaviour. Re-angle onto the COMMISSIONING FLOW only: the QR and numeric pairing codes, what the commissioner does versus the controller, why commissioning fails on a device already at its fabric limit, and the Thread or Wi-Fi prerequisites. Say in the intro what the sibling owns.",
 'cpu-pl1-pl2-tau-power-limits':"Sibling: the published laptop-tdp-tgp-cpu-gpu-power-limits owns the laptop side. This page owns desktop PL1, PL2 and Tau specifically, including motherboard defaults that ignore Intel's values.",
 'phantom-power-48v-condenser-dynamic-ribbon-mics':"Sibling: the published dynamic-vs-condenser-microphones mentions phantom power as one facet. This page owns ribbon safety, miswired XLR, patchbays, adapters and hot-plug transients.",
 'vpn-mtu-mss-fragmentation':"Sibling: jumbo-frames-and-mtu-explained (just published) owns MTU on the LAN and NAS throughput. This page owns the tunnel: encapsulation overhead, MSS clamping, and why PMTUD fails across a VPN.",
}
# Corrections to the bundle's own claims, found by the writers and verified here.
# The bundle's facts are not authoritative: keep correcting them in place.
FACT_FIXES={
 'dishwasher-drying-condensation-fan-heated-door-open':[(
  'Plastics have low thermal mass and often retain pooled droplets even when glass and ceramic dry.',
  'Plastic items are light and thin, so they store little heat in total and bead water rather than '
  'sheeting it, which is why they stay wet after glass and ceramic have dried. Do not write that '
  'plastic has low thermal mass: per gram it holds more heat than ceramic does.')],
}

by=collections.defaultdict(list)
for r in rows: by[r['Cluster']].append(r)

os.makedirs('docs/research',exist_ok=True)
files=glob.glob(B+'*.html')
for cluster,items in by.items():
    out=[f"# Batch 9 research brief: {cluster}",""]
    out+=["Extracted by scripts/clone/extract-b9-brief.py from the",
          "ElectroGuides_Batch9_30_SERP_Researched_Rewrite_FINAL bundle.","",
          "The bundle's PROSE is not usable: 18 sentences appear on all 30 of its pages and",
          "208 sentences on two or more, so cross-dupe cannot reach zero. Its research is",
          "usable, and that is what this file holds: the verified claims, the reviewed",
          "sources, the SERP content gap and the section outline for each topic. Write the",
          "copy from these, in the voice CLAUDE.md section 4 describes, at the length the",
          "published info guides run (about 1,800 to 2,250 rendered words).","",
          "Never copy a sentence out of the bundle. Use the claims as facts and the outline",
          "as a sequence, and write the sentences yourself.",""]
    for r in items:
        slug=r['Slug']
        f=[x for x in files if os.path.basename(x)[:-5].endswith('-'+slug)][0]
        t=open(f,encoding='utf-8').read()
        heads=[html.unescape(re.sub('<[^>]+>','',h)) for h in re.findall(r'<h2>(.*?)</h2>',t)]
        heads=[h for h in heads if h not in DROP_BOILER]
        fixes=dict(FACT_FIXES.get(slug,[]))
        claims=list(dict.fromkeys(html.unescape(re.sub('<[^>]+>','',c)).strip() for c in re.findall(r'Claim to verify: (.*?) Evidence:',t)))
        claims=[fixes.get(c,c) for c in claims]
        srcs=list(dict.fromkeys(re.findall(r'href="(http[^"]+)"',t)))
        g=gap.get(slug,{})
        out+= [ "---","",f"## {r['Title']}","",f"- slug: `{slug}`",
                f"- cluster: {cluster}","" ]
        if slug in NOTES: out+=[f"**Coordinator note.** {NOTES[slug]}",""]
        out+=["**SERP content gap to close.** "+(g.get('Content gap','') or 'not recorded'),"",
              "**What ranking pages already do well.** "+(g.get('What ranking pages do well','') or 'not recorded'),"",
              "**Facts to build the page on.**",""]
        out+=[f"{i}. {c}" for i,c in enumerate(claims,1)]
        out+=["","**Sources reviewed.**",""]
        out+=[f"- {u}" for u in srcs]
        out+=["","**Section outline.**",""]
        out+=[f"{i}. {h}" for i,h in enumerate(heads,1)]
        out+=[""]
    p=f'docs/research/batch9-{cluster}.md'
    open(p,'w',encoding='utf-8').write("\n".join(out))
    print(f'{p}  {len(items)} topics')
