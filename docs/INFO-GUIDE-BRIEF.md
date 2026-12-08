# Writing an informational guide for ElectroGuides

Read this file and your own `docs/research/batch9-<cluster>.md` briefs. Read
nothing else unless this file tells you to.

An informational guide is an explainer, not a product roundup. It has no
lineup, no picks, no scores and no affiliate links. Do not read
`docs/BEST-GUIDE-BRIEF-LEAN.md`: that is the roundup brief and its rules do
not apply here.

## Do not open the source bundle

`guide infor/New 8.12/ElectroGuides_Batch9_30_SERP_Researched_Rewrite_FINAL`
holds the generator output these briefs were extracted from. Do not read it.
Its prose puts 18 identical sentences on all 30 of its pages, and reading it
is how you would end up reproducing them. Everything usable from it is
already in your brief files.

## What you produce

For each topic in your list, two things:

1. `<bundle>/NN-<slug>.html`, the article body, where `NN` is the topic's
   number in your list, zero padded, and `<slug>` is the slug from the brief,
   copied exactly.
2. One row in `<bundle>/SEO-metadata.csv`.

Your coordinator gives you the `<bundle>` path. Do not write anywhere else.
Do not run the importer, do not touch `data/`, do not register anything, do
not commit.

### The CSV

Create it with exactly this header, then one row per article:

```
#,Title,Slug,Category,Short title,Meta description
```

- `Title`: the full page title. May refine the brief's wording. No dashes.
- `Slug`: exactly as the brief gives it.
- `Category`: one of `Audio & Video`, `Computers & Laptops`,
  `Networking & Storage`, `Smart Home`, `Home Appliances`,
  `Kitchen Electronics`. Nothing else parses.
- `Short title`: 48 characters or fewer, a real title and not a truncation.
- `Meta description`: 120 to 160 characters, a sentence about THIS topic.
  Quote any field containing a comma.

Count the characters. Do not estimate them.

## The shape of the body

Match the published guides. Open the file with a paragraph, not a heading:
there is no `<h1>` and no `<!doctype>`, because the page renders the title
itself.

```html
<p>Opening paragraph: the concrete situation a reader is in when they search
this. Name the symptom or the decision. No heading above it.</p>

<h2>A specific claim as a heading</h2>
<p>One or two short paragraphs.</p>
<p>A second one only when it adds a mechanism, a limit or a consequence.</p>

...

<h2>Research references</h2>
<ul>
<li><a href="https://..." rel="nofollow noopener">Source: what it covers</a></li>
</ul>
```

Only these tags: `p`, `h2`, `ul`, `li`, `a`. No `h3`, no tables, no images,
no `div`, no inline styles.

- 18 to 28 `h2` sections. Each heading is a claim or a question, not a label:
  "Why upload saturation is common", not "Upload".
- One or two paragraphs per section, two to four sentences each. These pages
  are read in a hurry on a phone.
- 1,800 to 2,250 rendered words. The renderer counts lower than a naive word
  count, so aim for about 2,000 to 2,400 words as your editor counts them. A
  guide within 50 words of either limit is brittle; move it inward.
- End with `Research references` listing the brief's sources, each with a few
  words saying what that source covers.

## What goes in it

Your brief gives you, per topic: the facts to build on, the SERP content gap
to close, the sources, and a section outline. Use all four.

- **The facts are the spine.** Every section should be doing something with
  one of them: explaining the mechanism behind it, giving its limit, or
  turning it into a decision. A section that uses none of them is filler.
- **Close the stated content gap.** It is the reason this page can outrank the
  pages already there. If the gap says ranking pages stop at lower-buffer
  advice, the arithmetic and the measurement procedure are the page.
- **Follow the outline, but edit it.** It is a sequence that works, not a
  contract. Merge two sections that say one thing, drop one you cannot fill
  with substance, add one the facts demand.
- **Use arithmetic.** A fact plus a calculation the reader can repeat is the
  most useful thing on the page: 128 samples at 48 kHz is 2.67 ms, and a
  reader can redo that for their own buffer.
- **Say who the advice is wrong for.** Every page has a reader it does not
  suit. Name them, in a different kind of sentence each time.

## The line that does not move

- **Never invent a measurement.** You have no test data. "We measured 47 dB",
  "our unit pulled 312 Mbps", "in our testing it ran nine hours" are
  fabrications. Judgement that follows from a published figure is the point:
  "at 2.67 ms a drummer is still hearing themselves late" is fine.
- **Never invent a test rig, a room, a duration or an incident.**
- **Never invent a standard, a certification or a statistic.**
- **A published specification is a fact, so state it as one.** You do not need
  a citation line for the per-lane rate of a PCIe generation or the size of an
  EDID base block, any more than for the boiling point of water. Attribute
  only a claim you are disputing, and then name the brand or the standards
  body, not a document. What is banned is INVENTING a figure, not stating a
  known one.
  This rule was tightened too far once, to "nothing stays on the page
  unsourced", and two writers correctly followed it by deleting about fifteen
  true and well documented figures, because a writer has no way to fetch a URL
  and confirm one. If you cannot source a figure you are confident is real,
  state it plainly and flag it in your report. Let the coordinator, who can
  check, decide. Deleting a true fact is the more expensive mistake: it turns
  a gap into a false impression.
- **Never invent a reference URL.** Every entry in Research references comes
  from your brief's source list. If you want to cite something the brief does
  not give you, say so in your report instead of writing a URL from memory. A
  link that does not support the sentence beside it is worse than no link.
- **Never narrate where a number came from.** These are banned: the listing,
  according to the listing, per the listing, published specs, the
  manufacturer claims, the spec sheet, the record, in the record, the data
  shows, the product page, the brief, the research file.
  The fix is never a synonym. Assert the absence in your own voice, or name
  the brand when you are disputing it. Write "no sustained figure is
  published, so treat the peak as a ceiling" or "TP-Link does not say which
  radio carries the backhaul". Never write a sentence about our files.
- **No prices**, no dollar figures, no Amazon star ratings or review counts.
- **No em dashes and no en dashes**, anywhere. Use a period, a comma, a colon,
  or rewrite.
- Write in plain third person. These pages explain a mechanism; they are not
  the place for a first-person test narrative.

## Accuracy rules for this subject matter

- **A figure needs its measurement condition.** Sustained rather than peak
  throughput, full-screen rather than peak brightness, noise at a named fan
  speed, coverage with its air changes per hour.
- **Quote a range where the spec is a range.** A single number hides whether
  the thing fits the reader's situation.
- Do not call a repeater mesh, an edge-lit LCD OLED, an ioniser a HEPA stage,
  or a shared band a dedicated backhaul.
- Say what a label actually covers on the thing in question. "WiFi 6E" on a
  router with one 2.5 Gbps port is a different product from one with four.
- Do not claim a named standard unless a source in your brief names that
  specific one, and say what it covers if it does.
- Separate a hardware warranty from a software support window.
- Say plainly when a feature needs a subscription, a cloud account or an app
  before it works at all.

## The failure that gets this work sent back

The previous attempt at these 30 topics was rejected for one reason: it put
the same sentences on every page. 18 sentences appeared on all 30 of its
pages and 208 on two or more. It passed its own quality check because that
check looked at whole paragraphs and the duplication was at sentence level.

Three rules follow, and they are the ones your work will be measured on:

1. **No sentence may appear in two of your articles.** This is checked across
   your list and across all 400+ published guides, and it has to reach zero.
2. **No sentence SKELETON may repeat either.** Swapping a noun is not a fix:
   it is what produces the failure in a form the first check cannot see. If
   you find yourself writing "The central mistake around X is to read a
   capability statement as proof of active behavior" for the second time,
   the thought needs a different sentence, not a different X.
3. **Do not give every article the same section set.** A fixed frame of
   "Evidence matrix", "Verification workflow", "Common wrong turns" and
   "Decision checklist" on every page is the same failure one level up. Let
   each topic's outline differ, because the topics differ.

A corollary, and it is the one writers get wrong: **a sentence that is true,
useful, and names nothing specific fits any guide and belongs to none.**
"Prices move, so treat the cap as a ceiling." "A second pass confirms the
first result." Those are the sentences that collide with a page from another
wave. Every closing line, every caveat, every "how to test this" sentence
must name something in THIS topic.

## Before you report back

Run this over your own output and fix what it finds:

```bash
python3 -I - <<'PY'
import re,glob,collections
docs={f:open(f,encoding='utf-8').read() for f in glob.glob('<bundle>/*.html')}
c=collections.defaultdict(set)
for f,t in docs.items():
    x=re.sub(r'<[^>]+>',' ',t); x=re.sub(r'\s+',' ',x)
    for s in re.split(r'(?<=[.!?]) ',x):
        s=s.strip()
        if len(s)>60: c[s].add(f)
d=sorted(((len(v),s) for s,v in c.items() if len(v)>1),reverse=True)
print('cross-file duplicate sentences:',len(d))
for n,s in d[:20]: print(' ',n,'|',s[:110])
for f,t in sorted(docs.items()):
    w=len(re.sub(r'<[^>]+>',' ',t).split())
    print(f'{w:6}  {f}')
PY
```

Then report: your word counts, the duplicate count (it must be 0), which
sections you dropped or added against the outline and why, and anything in a
brief you could not support from its sources. If a fact in a brief looks
wrong, say so rather than writing around it.

A gate that prints nothing has answered. Silence is a pass, not a failed
measurement.
