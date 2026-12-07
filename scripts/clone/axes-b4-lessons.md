# Wave 4: lessons paid for by writer J, read before you write

Writer J wrote 4 of its 53 slugs and spent its whole context doing it: 177k
tokens and 29 tool calls for four guides. Everything below is what it learned,
and it is why your list is shorter than its was. Read this file in full. It will
save you most of that cost.

## Context: the thing that actually stopped the last writer

- **Never read a whole cluster's compact digests.** That is what emptied writer
  J's context. Open one slug's `work/<slug>.compact.json` at a time, and when
  you need an overview trim it to 2 or 3 features per item before reading.
- Do not re-read a research file you have already read. Read it once per cluster.
- Do not read `data/guides/*.ts` except the one published guide your brief names.

## Word budget: the last writer drafted UNDER the floor, not over

This reverses the usual failure and it cost writer J three extra `finish.mjs`
rounds per article. Its four first drafts came in at 4,385, 4,059, 3,968 and
4,040 naive words, so three of four were BELOW the 4,200 gate floor.

- **Budget about 15% above the lean brief's per-section figures from the first
  draft.** Concretely, what writer J found actually lands: **270-word product
  descriptions, 5-sentence buyingCriteria entries, 4-sentence FAQ answers.**
- Still 9 sentences per description, not 10. Longer sentences, not more of them.
- Target band after that: 4,400 to 5,200 gate words. Writer J's four landed
  4,283 to 4,434, which passed but left thin margin on one.

## finish.mjs and the spec JSON

- **`finish.mjs` rewrites the spec JSON with its own formatting, so editing by
  exact string match fails on the second pass.** Load the JSON in Python, change
  the field, write it back, then re-run `finish.mjs`.
- Never hand-edit `data/guides/<slug>.ts`. The spec is the source of truth.

## Gate rules that are easy to trip

- **`howToChoose` passes only if the row or card text contains the brand word,
  or the first two words of the product name.** A label alone fails, and "The
  Amazon Basics" without the rest of the name is not enough: the brand must be
  in the text.
- **Write every `pros` and `cons` bullet at 60 characters or more up front.**
  Nearly every length failure writer J hit was a short bullet missing by one or
  two characters.
- **`selfcheck` rejects a sentence repeated three times**, so never pad several
  guides or sections with one filler sentence. Writer J did this once and had to
  undo it.
- **`relatedGuides` targets must already exist under `data/guides/`.** Until the
  coordinator registers this wave, the only surge protector guides you may link
  to are the published `behind-a-desk` family (plain, under-20, under-30),
  `home-theatre` and `with-usb-c-ports`. Verify any target with `ls` first.

## Voice and compliance traps that the records themselves set

- **"published specification" and every "published spec" form is banned.** The
  gate catches it. Writer J used "what each maker prints" instead, which is
  fine, but do not reuse that exact phrase across guides or it becomes a frame.
- **Never write a dollar figure.** The records contain them: one surge protector
  prints a "$300,000 connected equipment guarantee". Write "a connected
  equipment guarantee" with no figure. Only a slug ending `-under-N` may name
  the cap `$N`.
- **"UL certified" or "ETL listed" with no standard number is not a standard
  claim.** Amazon records for this category print it constantly. Say that no
  standard number follows, in our own voice, and judge the product on what is
  published.
- A contaminated record is a reason to drop a product, not to guess. Writer J
  dropped a Philips unit whose feature text carried an unrelated television HDR
  bullet, on the grounds that its other figures could not be trusted either.
  That is the right call: say so in your report rather than using the figures.

## What writer J's four surge protector guides already argue

If your list holds surge protector slugs, these four are written and registered
to the same cluster, so do not rebuild their arguments. Read the spec JSON, not
the guide, when you need the detail:

- `best-surge-protector-for-gaming-setups` owns total connected load and
  wide-spaced outlets, and says RGB is not a specification.
- `best-surge-protector-for-outdoor-use` owns the enclosure argument, and
  established that a unit with no stated weather rating is an indoor unit.
- `best-surge-protector-with-flat-plug` owns plug depth and cord exit, and it
  owns the **clamping voltage** content gap, because the GE unit at 500V VPR was
  the only product in that pool publishing a clamping figure at all.
- `best-wall-mounted-surge-protector` owns the wall tap and outlet extender
  sub-class, and established that a 12-outlet strip with screw holes is a strip.

So the bare `under-20 / -30 / -50` caps and the family caps must find their own
angles. Clamping voltage is taken; which picks publish no joule figure at all,
what a spent protector does, and the protection indicator are not.

---

# Added by writer K, which wrote 7 surge protector slugs

Writer K confirmed writer J's context finding and added the following. Where it
contradicts writer J, writer K is later and measured more cases.

## The draft still lands short, and the fix is NOT a longer description

Writer K's seven first drafts came in at 3,584 to 4,790 gate words, so four of
seven were below the 4,200 floor again even after reading writer J's warning.
Its measured conclusion, which is more precise than writer J's:

- **A 9-sentence description comes out around 230 words.** You cannot close a
  400-word gap inside the descriptions without breaking the sentence cap.
- **Raise every OTHER section instead.** What reliably worked: **2 extra
  `buyingCriteria` entries at about 110 words each, one more sentence on each
  existing criterion, and a 7th FAQ entry.**
- **Write each description as exactly 3 paragraphs of 3 sentences.**
  Four-sentence paragraphs produced an 11 or 12 sentence count against the cap
  of 10 on every single draft. Three by three never failed.

## More gate traps

- **A `howToChoose` card must name a pick.** A card that states a category fact
  with no product name in its text fails the gate. Writer J said the brand must
  be in the row text; writer K confirms it for cards too.
- **An ASIN whose title carries no brand cannot borrow one from a nearby item.**
  Writer K wrote "Addtam 10-in-1" for B0GG8YKX5K, whose own title names no
  brand, while the real Addtam strips are different ASINs. It caught this by
  re-reading. **Check that every product name you write matches its own ASIN.**
- **When you write a count, check it against the pool.** Writer K wrote "four of
  the six print ETL" wrongly once. A sentence like that is a claim about the
  lineup and the gates do not check it.
- **Frames appear at exactly 4 on the excluded-user sentence.** Writer K had to
  rewrite three: two were "wrong buy for" and "wrong choice for" variants. Vary
  the KIND of that sentence from the first guide, not after the gate complains.
- `opening-repeat` caught "It does not suit" opening 5 descriptions, against a
  limit of 6. That is the excluded-user sentence migrating to the front of the
  paragraph. Vary where it sits as well as how it reads.

## Equipment warranty figures are everywhere in these records

Writer K found dollar sums on most surge protector records: $200,000, $300,000,
$350,000, $150,000, $15,000, $20,000 and $25k. **Never write any of them.**
Write "a connected equipment warranty" and stop. This is the compliance trap
most likely to reach a published page in this wave.

## The off-class pick rule has no exception, and writer K found the edge

Writer K ranked B0DCBG714D last in `gaming-setups-under-20`, a 10 ft strip with
no joule rating and mismatched printed ratings, and flagged it in the copy as an
extension cord with an overload switch. It then said plainly that this deviates
from the rule and offered to drop it for five picks.

**The rule has no exception: a lineup slot goes to a product that does the thing
in the slug, or the lineup is shorter.** Labelling an off-class pick honestly
does not discharge the problem, because a reader scanning six picks reads six
recommendations. This is the third time on this project that a writer has filled
a slot with a real product from the wrong class and believed the label was the
fix. Five picks plus an intro sentence saying why the field is thin is the
correct answer every time.

## Review your own near-duplicates before you report

Writer K left 2 near-dupe pairs at 0.92 unreviewed and said so, which is honest
and still leaves the job undone. The coordinator cannot judge them as cheaply as
you can, because you hold the context for both guides. **Open each pair, decide
whether it is a standard's scope or a product fact two capped siblings
legitimately share, and say which in your report.**

---

# Added by writer I, which wrote 13 wired headphone slugs

## It templated the mandated sentences, caught itself, and still left 9 frames

Writer I is the clearest demonstration on this site that **a rule which
mandates a sentence invites a skeleton for it.** It templated the Performance
Score disclosure, the excluded-user sentence (40 instances of one shape) and the
`howWeEvaluated` closer, then repaired all 40 by hand, correctly refusing to use
a noun-swap script. Its frame count still only fell from 14 to 9 at threshold 4,
against a bar of 3, because a hand-written replacement reused across guides is
still a shared skeleton.

The lesson is about WHEN, not how: **vary the kind of these four sentences from
the first guide you write, not after a gate names them.** The four that
templated, with the window the gate caught:

- the excluded-user sentence, "and a buyer who wants a", 6 guides
- the wear point, "and a dirty contact is the", 6 guides
- the warranty line, "covers manufacturing faults and not a", 6 guides
- the comparison, "and against the it gives up", 5 guides
- the comfort note, "press on the ears and tire", 5 guides

Rotate the grammatical subject, the clause order and the sentence count, and
anchor each to a product and a figure from THAT guide.

## Word budget, a third measurement

Writer I: first drafts 3,774 to 4,350 gate words, and **8 of 13 failed the
4,200 floor.** Three writers have now undershot. Its own additions:
- **Draft every pros and cons bullet at 62 characters or more**, not 60.
- **Count description sentences with a script before you run finish.mjs.**
- **Add one number-bearing sentence to each `buyingCriteria` entry.**

## Records that contradict themselves are a reason to drop, not to guess

Writer I dropped a Philips SHP9500CY whose feature bullets were wireless on-ear
text contradicting its own title, and refused to use any of its figures. Writer
K dropped a Philips unit for the same reason. **Two writers independently hit a
contaminated Philips record.** When a record's bullets describe a different
product from its title, drop it and say so in your report.

## relatedGuides cannot point at siblings that are not registered yet

Writer I's 13 guides link to published audio and computer guides rather than to
their own siblings, because the siblings did not exist when it wrote them. That
is correct behaviour and the coordinator re-points them with `relink.mjs` at
registration. Do not invent a link to a slug that is not in `data/guides/`.

---

# Added by writer N, which wrote 3 laptop cooling pad slugs

## Unbranded titles break the intro gate, and this cluster is full of them

This is new and it is specific to pools where generic sellers dominate.

- **A product whose `name` starts with the word "Laptop" makes every intro that
  uses the word laptop fail the "names <Product>" check.** Start the name with a
  count or a descriptor instead: "6 Fan Slim Cooling Pad, 12 to 17.3 inch".
  `howToChoose` rows then need that same first-two-words form.
- **An intro must carry no digit**, so do not write "17 inch" in the intro of a
  17-inch guide. Say the size in words or move the figure into a criterion.

## The bullet floor is 55 characters, and a natural bullet lands at 52

Writer N measured its own first drafts at about 52 characters average against a
floor of 55. Three writers now agree on the remedy: **write every bullet at 62
or more up front.**

## The fourth word-budget measurement, and the most precise remedy yet

A first draft written to the lean brief's section sizes lands at **3,850 to
4,300 gate words**, under the 4,200 floor. What closed it, and what you should
draft in from the start rather than bolt on:

> one extra sentence appended to EACH of the 8 buyingCriteria, EACH of the 7 FAQ
> answers and EACH of the 5 howWeEvaluated entries, every one naming a pick and
> a figure.

That is 20 sentences, which is the gap. Never append the same sentence twice and
never append filler: `selfcheck` rejects a sentence repeated three times.

## relatedGuides and the ordering problem

`finish.mjs` REJECTS a `relatedGuides` target that does not exist yet, so early
guides in a wave cannot link to their own siblings. Use existing published slugs
as placeholders and say so in your report; the coordinator re-points them with
`relink.mjs` at registration. Do not invent a slug.

## Real figures this cluster publishes, so nobody invents one

Writer N found these in the records and used them. 51 CFM with 17 to 35 dBA on
B0GXB72BVS, 89 CFM and 28 dBA on B0H1VFQ6ML, 85 CFM on B0H8B1HR37, 42 CFM on
B09ZXTQ2LD, 28 CFM on B0GLWVGZ72, a 3-year warranty on B00J0NZYOK, and
B0GK9D98F1 stating "do not use if no grilles underneath". llano states 70 dB or
less alongside a 44 degree drop, and that drop is the brand's claim and should
be disputed rather than repeated.

## Two soft claims were flagged and both cleared on reading the record

Writer N honestly reported two noise remarks it had not re-audited. The
coordinator audited them, and **both are supported**, which is worth recording
because the pattern repeats every wave:

- "Two turbo fans at 6300 RPM make the Everest Plus the loudest-by-design pad
  here" rests on the record's own "Dual 6300 RPM turbo fans". A practitioner
  reading a real figure is the voice, and the sentence goes on to assert the
  absence correctly: nothing in that record promises a quiet mode.
- "The fan only gets loud when the machine is hot, and a manual override is
  available" rests on the Thermaltake record's "Dual 120mm temperature regulated
  fans allowing manual/automatic adjust the fan speed".

**A flag is a question, not a verdict.** Read the record before you delete a
sentence, because a false positive turns a true statement into a gap.

---

# Added by writer R, which finished the cooling pad cluster

## The naive-to-gate word ratio, finally measured

Writer R is the fifth writer to undershoot the floor and the first to give the
conversion: **a gate word count is about 0.72 of a naive count, so draft at
about 6,000 naive words, not 5,000.** Its first drafts ran 3,046 to 4,587 gate
words and 10 of 11 were under the floor. On top of the per-section additions
earlier writers found, it recommends drafting `buyingCriteria` at 6 or more
sentences, FAQ answers at 4 or more, and a 6th `howToChoose` subsection.

## Every extension pass invites a new frame, and position is the tell

Writer R's structure of 3 paragraphs of 3 sentences, with the excluded-user
sentence last, put ONE opener at the head of the third paragraph in all 11
guides, and `opening-repeat` failed at 11 against a limit of 6. **Vary where
that sentence sits in the paragraph as well as how it reads.** Three paragraphs
of three sentences is still the right shape; the excluded-user sentence does not
have to be the ninth one every time.

## Never append one helper sentence to several guides

Writer R appended the same short upkeep sentence to several guides while
closing the word gap and `cross-dupe` caught it. An extension sentence is
written once, for that guide, naming that guide's pick and figure. Padding is
what turns a word-count fix into a dupe.

## The price-cap cross-reference trap

**A guide slugged `-under-30` may not name `$20`, and the reverse.** Writer R
tripped this twice by comparing a guide to its cheaper sibling by number. Say
"the cheaper tier". The only money figure allowed on a page is the cap in its
own slug.

## Grep for "listing" before the first finish.mjs

The banned-phrase gate matches "the listing" inside a loose sentence such as
"on the listing", not only in the set phrases. Grep your draft for the word
`listing` and for `spec sheet` before you run `finish.mjs`, not after.

## Both provenance gates now read a European comma decimal

Writer R was flagged on a 17.3 inch figure and pushed back with the record
cited, and it was right: the KLIM Wind record prints "17,3 18 and 19 inches".
Both gates have been taught the comma decimal, so the flag is gone. **If a
provenance gate flags a figure you copied off a record, say so with the record
quoted rather than deleting it.** That is the ninth gate bug of the same shape
and every one was the gate, not the writer.

---

# Added by writer U, the cooling pad frame repair. Read this before writing, not after.

Writer U took that cluster from 23 template frames to **0 at thresholds 4, 5, 6
and 8**, and from an `opening-repeat` failure at 12 guides to a top opening of
4. It is the first clean frame sweep on a list over 20 guides in this project's
history, and the four things it learned are cheaper to use than to rediscover.

## 1. A frame is counted per GUIDE, not per sentence

**Rewriting every instance of a skeleton inside one guide changes the count by
nothing.** To clear a frame you find which guides share it and rewrite it in
enough of them to bring the count to 3 or fewer. Writer U wasted effort before
it understood this.

## 2. Frames come from the short fields as much as from descriptions

`cons` bullets, `pros` bullets, `bestFor` lines, `howToChoose` intros and
`specDecoder` text all feed `template-frame`. **Most of the last 15 frames were
short bullets sharing one shape**, the "No X, Y or Z is stated for the N fans"
construction. The fix is to change the construction, not to swap a word:
"Fan size, RPM and CFM are all left unpublished" is a different sentence;
"No size, RPM or CFM is stated" is the same one wearing different nouns.

## 3. Move the excluded-user sentence as well as varying it

This is writer R's structural finding and writer U's proof. Write that sentence
**first in some paragraphs and second in others, from guide one**, and give it a
different subject each time: a product, a room, a person, a negative
construction. Doing that clears `opening-repeat` and the frame in one pass.
Writer U rewrote about 70 of them by hand and left the original shape standing
in only 3 guides, which is inside the bar.

## 4. A repair pass is the best chance you get to check a number

While rewriting around a sentence, writer U found a pad described as having six
fans when its record states ten, and a stray "this listing". **Neither gate
catches either.** Whenever you touch a sentence, check its figures against the
record.

## What the voice gate correctly does NOT catch, so leave it alone

Three cooling pad sentences tell the reader to check **their own laptop's** spec
sheet before buying a pad rated to an upper bound. That is advice about the
reader's machine, not a narration of where we got a figure, and the rules permit
it explicitly. Do not "fix" a sentence like that. The ban is on telling the
reader where WE found a number.

---

# Added by writer V, toaster ovens. Two of these are about COST, not quality.

Writer V spent its whole context on 3 guides at **12 to 14 tool calls each**,
against 5 to 7 for the writers before it, and it diagnosed why. Read these two
before you open a single pool.

## 1. Print a pool NARROW. A full pool view costs about 7,000 tokens.

That one habit is the difference between 3 guides and 12. Never print a pool
with all its features. Print asin, title and dimensions, then grep the features
for only the terms your guide turns on:

```
python3 -c "import json;d=json.load(open('scripts/clone/work/<slug>.compact.json'));[print(i['asin'],i['title'][:60]) for i in d['items']]"
```

then grep features for something like `pizza|inch|qt|watt|timer|fan|db|cfm`.

## 2. An ASIN must be in THAT slug's own pool

`finish.mjs` rejects an ASIN that is not in the slug's `.compact.json`. Writer
V's first pizza lineup used three ASINs that existed in sibling toaster-oven
pools but not that one, and the rewrite cost it a whole article's budget. **List
the slug's own ASINs before you choose a lineup**, not after.

Pools in one cluster genuinely differ: the Breville BOV800XL, Midea Flexify and
Panasonic Family Size sit in some toaster-oven pools and not in the 12-inch
pizza pool, where the BOV845BSS appears instead with the same 13.5 x 11.5 x 5.5
inch interior and a 13 inch pan in the box.

## 3. A shared anchor product needs a different reason in every guide

The Cuisinart TOA-55 anchors three of writer V's guides legitimately. Keep the
shared-pick count at 3 or fewer for any PAIR of guides to stay under the
`lineup-overlap` trigger of 4, and give each guide its own reason for the
ranking, because each ranks it on a different axis.

## 4. The portable closer turns up as a near-duplicate first

Writer V's "a bigger oven draws more power, so check the circuit" closer landed
as a 0.92 near-dupe pair across two guides. A sentence that is true, useful and
names no product and no number fits any guide and belongs to none. It rewrote
one around a named pick, which is the right fix. Re-run `near-dupe` after any
such edit; writer V did not, and the coordinator's re-run confirmed 0.

## 5. Plan the extension sentences in, do not bolt them on

Its three first drafts landed at 3,780 to 3,850 gate words. What clears the
floor from the start: **5 or more sentences in each `howWeEvaluated` and FAQ
entry, each naming a pick and a figure, plus 2 extra `buyingCriteria`.**

---

# Added by writer S, which wrote all 17 NVMe guides

Writer S is the first writer in this wave to finish its whole cluster, at about
6.5 tool calls an article. It also left the wave's largest open frame count, and
its own account of why is the most useful thing here.

## The frame failure it walked into with its eyes open

> "I repeated the failure the lessons file warned about. I wrote the wrong-drive-
> for sentence in about three stock shapes before running the gate. I reworded
> roughly 110 sentences by hand, with no script, and frames only fell 54 to 40."

**Reading the warning is not the same as acting on it.** The instruction is to
vary these sentences from the first guide, and "three stock shapes across 17
guides" is a template with three slots. Decide the variation BEFORE drafting.

## A thin-record cluster templates the "no figure is printed" family

This is the specific trap and it will recur in any cluster where records are
sparse. Writer S's surviving frames are almost all this shape:

```
"type or cache detail is printed"   "figure or warranty term is printed"
"mb s write are printed for"        "and a five year limited warranty"
"for a buyer who wants a"           "so the trade off is honest"
```

**Plan three or four genuinely different constructions for a missing figure
before you draft, and rotate them by guide**: "is not given", "stays unstated",
"the maker leaves out", "nothing in the specification covers". A missing-figure
sentence is mandatory on this site, so it needs its variation planned like any
other mandated sentence.

## Bullets: the gate range is 55 to 90 characters

Writer S missed it by 1 to 8 characters on about 60 bullets. **Check every
bullet with a script before `finish.mjs`,** not after. Writing at 62 or more is
the target; measuring is the only thing that catches the stragglers.

## Check specList values against the SPECIFIC record

A sibling product's "DC 3.3V" slipped onto a different drive's chip and only
`asin-provenance` caught it. A pool of near-identical products invites exactly
this. The same gate caught a Kingston chip carrying "5500 MB", which is Sony's
recommendation and not that drive's figure.

## Records that print a family's figures on one member's page

Writer S found three and flagged them in the copy rather than using them:
SANDISK Optimus 5100 printing 1,200 TBW for its 4TB model on the 500GB and 1TB
pages, INLAND TN320 printing its family top's TBW, and WD_Black SN7100 printing
1TB and 2TB speeds on the 500GB page. **Capacity changes the figures, so a
number on a page is not necessarily that capacity's number.** Treat a
suspiciously round family-wide figure as unverified.

## Use a PRIVATE scratchpad subfolder

Two writers had helper scripts overwritten mid-run by another agent working in
the shared scratchpad. Put your helpers in your own subfolder.

## When records are thin, plan about 9 buyingCriteria

Writer S's first drafts landed 400 to 800 gate words under the floor on
thin-record pools, worse than the usual shortfall, because there is simply less
to say per product. Nine criteria up front is the remedy it recommends.

---

# THE `underCap` FLAG. Read this before you choose a single pick.

**This is a coordinator failure, not a writer's.** Every cluster brief in this
wave told writers to read the compact file and none of them named the one field
that decides whether a capped guide is honest. Two writers asked about prices;
writer W said plainly "I cannot verify any pick is actually under its cap,
please confirm this is acceptable". It is not, and it was my omission.

## The rule

Every `scripts/clone/work/<slug>.compact.json` for a slug ending `-under-N`
carries **`underCap`** on each item, and it is computed from the record's own
real price against N. It is the only trustworthy signal.

```
underCap: true       the price is at or under the cap. ONLY these may be ranked.
underCap: false      the price is over the cap. Never rank one.
underCap: "unknown"  no price in the record. Treat as unrankable in a capped
                     guide unless you have no alternative, and say so.
```

## `priceTier` is NOT a cap signal and reading it as one is the bug

`priceTier` is `lower`, `mid` or `upper` **relative to that pool only**, and the
pool was never price-filtered: it is just the keyword's search result. An
"upper" item in a cheap pool can be under the cap, and a "lower" item in an
expensive pool can be far over it. `priceTier` exists so a writer can say "the
most affordable pick here" without printing a figure. That is all it is for.

## What it cost when it was missed

Writer O did not check prices and nine picks across six guides shipped over
their caps, one at 276 per cent over. Writer W and writer S then did the same,
and an audit found **41 over-cap picks across 11 more guides**. In the worst,
`best-toaster-oven-for-12-inch-pizza-under-50`, all six picks were over a $50
cap. None of those pools was thin: every one held 7 to 12 genuinely under-cap
items, so the right picks were there and unused.

A guide titled under $50 whose lineup is over $50 is wrong in the one way a
reader checks immediately, and no gate on this project catches it. Run the audit
yourself before you report a capped list as done:

```
node --input-type=module -e "
import {readFileSync} from 'node:fs';
const slug=process.argv[1];
const s=JSON.parse(readFileSync('scripts/clone/specs/'+slug+'.json','utf8'));
const d=JSON.parse(readFileSync('scripts/clone/work/'+slug+'.compact.json','utf8'));
const f=new Map((d.items||d.products||[]).map(i=>[i.asin,i.underCap]));
for(const p of s.products) console.log(p.rank, p.asin, f.get(p.asin));
" <slug>
```

## A money figure in `relatedGuides` is NOT a violation

A sibling guide's own title legitimately names its own cap, so a `relatedGuides`
entry reading "Best Toaster Oven Under $75" is correct and must be left alone.
A coordinator audit that did not exclude `relatedGuides` reported 28 guides with
illegal money figures; excluding it, the real count across the whole wave is
**zero**. That is section 4b's recorded `selfcheck` bug arriving again from the
audit side. Check the prose, not the links.

---

# Added by writer X, robot mops. The first writing agent to finish with EVERY gate clean.

Writer X wrote 8 guides and ended with **0 template frames at thresholds 4, 5
and 6**, 0 near-dupe pairs, 0 cross-dupe, both provenance gates clean and
opening-repeat passing. No writing agent before it managed that. The reason is
one instruction it was given and followed:

## Run template-frame EARLY, after about four guides

It found 2 frames at 4 guides and 6 at 8 guides, all at exactly 4, and fixed
each by rewriting the construction in two or more guides while it still held the
context. **That is the whole difference** between this and the cluster that
finished with 40 frames and needs a repair round. Run the gate at four guides,
not at the end.

## Check pool MEMBERSHIP before you write the guide, not before the lineup

Writer X picked lineups from a cross-pool union view, and two ASINs turned out
not to be in their own slug's pool. One swap meant rewriting about 14 passages
in a guide already finished. **Print membership per slug first.** That is the
third writer to lose work to this; it is now the most expensive recurring
mistake in the wave.

## Trim by explicit index, never shortest-first

Its descriptions came out at 11 to 14 sentences every time against a cap of 10.
It trimmed with a helper that drops sentences **by index chosen by hand**, and
no excluded-user sentence was lost. That is the method; a shortest-first script
is what deleted 35 of 155 products' excluded-user sentences on a sibling site.

## Read the RAW feature text, not a stripped terminal view

A dock's raw feature reads "167℉" with the single-character degree-Fahrenheit
glyph, and a terminal view dropped it to a bare "167". **Read raw before you
decide what a unit is.** Same class as every other gate and reading bug here:
the record states the figure in a form the reader cannot parse.

## `dimensions` is packaging, again

Writer X dropped two sentences that leaned on a box size and a shipping weight.
Three writers have now hit this. The bullets are the specification.

## Same-brand lineups need distinct product facts

A station's own wording and a "full bag cuts suction" line were what
frame-counted across its capped siblings. When one brand anchors several guides,
its product facts are the frames to watch, not the mandated sentences.

---

# Added by writer AC, the second cap repair. The count is not the lineup.

Writer AC repaired 4 of its 7 guides and refused the other 3, correctly, with
the evidence. Its first lesson is the sharpest correction a writer has made to a
coordinator brief in this wave.

## "The pool holds 7 to 13 under-cap items" was a COUNT, not a lineup

My brief gave that figure as proof no pool was thin. Writer AC checked what
those items actually were. In the NVMe pools most of the `underCap: true` items
were **heatsink covers, screw kits, Xbox expansion cards, 2230-to-2280 adapters
and Gen3 drives** that fail the guide's own class test.

**Before you brief or accept a capped lineup, count the under-cap items that
pass the guide's class test, not the raw `underCap: true` count.** The two
figures can differ by everything: one pool had 7 under-cap items and 0 rankable
drives.

A later keyword retry grew those pools to 46 and 41 items and the rankable count
stayed at zero, which is what turned a repair into a recorded skip.

## A pool can be honestly empty of the product its slug names

Sony requires PCIe Gen4 x4 and recommends 5,500 MB/s, and requires cooling
rather than suggesting it. In this corpus that puts every qualifying drive above
$75. No swap fixes that. **The answer is a re-search and then a skip, not a
weaker pick**, and both PS5 caps plus the Steam Deck under-50 cap were skipped
on exactly that evidence.

## `selfcheck`'s five-pick floor can conflict with a thin capped pool

`best-nvme-ssd-for-steam-deck-under-50` had four rankable 2230 drives against a
floor of five. The floor is not the thing to relax: a Steam Deck ships with 64GB
to 512GB, so a guide recommending a 64GB upgrade is bad advice whatever the gate
says. **When the floor and the market disagree, the slug goes.**

## Two smaller ones worth having

- **In a rewrite, bullets are the recurring cost.** Write them at 70 or more
  characters, not 62: a rewritten bullet shrinks as you tighten it.
- **A "ships with" claim must come from the feature bullets.** The Amazon
  features list often names only a crumb tray, so "ships a rack" needs the
  bullet that says so.
- Reusing one `howToChoose` note, `howWeEvaluated` filler or `bestFor` line
  across sibling guides is what trips `cross-dupe`. Vary those at drafting time,
  not after the gate complains.

---

# Added by writer AB, pet cameras. The ban catches more than the set phrases.

## The "record" ban matches a heading and an innocent verb

`selfcheck`'s banned-phrase check also matches the word in a heading such as
"Where the record lives", and inside an ordinary sentence such as "plans that
record only on motion", where it is a verb and perfectly fine. **Grep with
`\b(the|its|that|this) record\b` over the whole joined spec, then READ each hit
before changing it.** Some are real and some are the verb. A coordinator audit
made the mirror-image mistake and reported 17 hits that were all "the
recording", the central noun of the doorbell class.

## Drafting thin and padding costs more than drafting full

Writer AB's thinnest first draft came in at 3,245 gate words and cost more in
rework than any guide it drafted properly the first time. Heavy per-product
comparison tables also burn context fast. **Draft full, once.**

## Shared product facts frame at exactly 4, per cluster

In the pet camera pools it was the Tapo's 512GB card limit, the 128GB and 256GB
card ceilings, "the card is not in the box" and "5GHz only router". Each one is
a true fact several guides must state. **Phrase each differently in each guide
from the start**; they are the frames that survive every other repair.

## A record carrying its own price

The Sirwu pet camera record prints a dollar figure in its own feature text.
Never copy a record's price into copy, whatever the field it sits in.

---

# Added by writer AD, the toaster repair. The second clean frame sweep, and a correction to CLAUDE.md.

Writer AD cleared 21 frames to 0 at thresholds 4, 5, 6 and 8 AND cleared three
`lineup-overlap` pairs, on a 16-guide cluster. Four of its findings are new.

## A frame is a 6-WORD WINDOW, and the headline count understates the work

`template-frame` collapses overlapping windows, so "21 frames" was really **52
windows across about 134 sentences in 14 guides**. The gate names a frame but
never the sentences carrying it.

**Writer AD wrote the tool that fixes this**, at
`/tmp/claude-1000/s/773143827586/scratchpad/ad/tf.mjs`. It prints, per guide,
the exact sentences carrying each shared window, plus a greedy hitting set
showing which guides must be cleared. Use it or rewrite it before you start:
hunting sentences by the headline phrase is what made this slow for everyone.
The hitting set matters, because the first two guides cleared did most of the
work.

## A rewrite can MINT a new frame

Writer AD's first replacement phrase, "a warm hold" for "keep warm", rebuilt a
fresh shared window in two other guides. **Re-run the sweep after each guide,
not once at the end.**

## A pool can be too thin to swap within, and then the lineup shrinks

The brief told writer AD to fix three overlap pairs by swapping picks. That was
impossible: `small-kitchens-under-50` has only 6 on-class under-cap items, and 3
of its 8 under-cap items are off-class pop-up toasters. So it **brute-forced
every legal lineup across all three sibling pools at once** and took the
cheapest fix, dropping one pick from each of two guides to five picks and
rewriting both around the gap.

Two rules out of that: **count ON-CLASS under-cap items per pool before
promising a swap**, because off-class items inflate the raw count. And **solve
the overlap constraint across all sibling pools together**, because fixing one
pair by borrowing a sibling's pick re-creates another pair.

## Dropping a product costs about 300 gate words plus every cross-reference

Budget a replacement `buyingCriteria` in the same edit. And **grep for the
removed product's model number, its weight AND its capacity figure in every
field**: `howToChoose` table cells and cards are where the stragglers hide.

## Two mechanical traps

- **`finish.mjs` does not rebuild `data/guides/<slug>.ts` when selfcheck
  fails.** Confirm every run prints ok, or you are reading stale output.
- **`lineup-overlap.mjs` reads the built `.ts`, NOT the specs.** CLAUDE.md
  section 4b says it reads the specs; that is wrong for this script, verified by
  reading it. So it keeps reporting a stale pair until a `finish.mjs` succeeds.
- **A replacement sentence that adds a full stop pushes a description past the
  10-sentence cap. Join with a comma, not a period.**

---

# MEASURE FRAMES OVER THE WAVE'S LIST, NOT PER CLUSTER. This cost three repair rounds.

Three cluster repairs took their own clusters to 0 frames at every threshold and
reported it honestly. Measured over the WAVE's 94-guide list, the same wave had
**62 frames at threshold 4**, with single windows on 13 and 12 guides.

Both measurements were correct. Each cluster held 3 or fewer instances of a
window, which passes. **The frames are CROSS-CLUSTER**, because every writer
read the same brief and reached for the same sentence for the same mandated
thought, and per-cluster measurement cannot see that by construction.

The seven worst were all mandated sentences, not product facts:

```
x13  "it is the wrong choice for"        the excluded-user sentence
x12  "should look at the or the"         the buy-this-instead sentence
x8   "i would hand to someone who"       the first-person recommendation
x8   "is only as good as the"            the dependency caveat
x8   "is the one pick here that"         the sole-pick claim
x7   "claim with no figure behind it"    the unsupported-claim sentence
x6   "is the only pick here that"        the SAME sole-pick claim, reworded
```

Note the last pair: one thought in two shapes on 14 guides between them.
Rewriting one into the other raises the other's count. **When you plan
replacement shapes, write the assignment down per guide first**, or two writers
and two clusters converge on the same new shape and you have moved the frame
rather than removed it.

Two standing rules out of this:

- **The gate to run before registering is `template-frame` over the WAVE's own
  list**, which is what CLAUDE.md actually asks for. A per-cluster run is a
  useful progress check and is not the gate.
- **A sentence this project MANDATES is a frame generator at wave scale.** The
  excluded-user sentence, the alternative-pick sentence, the missing-figure
  sentence and the Performance Score disclosure are required on every guide, so
  every writer writes them, so they template across clusters even when no
  cluster fails. The variation has to be planned across the wave, in the brief,
  before any writer drafts.

---

# Added by writer AG: the wave-wide repair, and the THIRD synonym

Writer AG took the wave from **62 frames to 0 at thresholds 4, 5, 6 and 8**, and
also found `opening-repeat` failing at 17 guides and fixed that too. That was 80
shared windows and about 175 rewritten sentences across 74 specs. Four things
come out of it.

## `opening-repeat` is a SEPARATE gate and clearing frames reshuffles it

The frame count looked like the whole job; `opening-repeat` was failing at 17 on
the excluded-user sentence's opener, and clearing frames moves openings around.
**Run `opening-repeat` alongside `template-frame` after every batch.** Writer AG
needed 57 further opening rewrites on top of the frame work. Openings now
clustered at exactly 6, so avoid adding any more of: "Anyone who ...",
"It does not suit", "A buyer who wants", "A household that wants", "We began
with the". Subject-first openings such as "For a long roast, ..." are the way
out.

## Shapes already spent across this wave, so do not reuse them

For the excluded-user sentence: subject-first refusals ("One-person kitchens
should skip it"), "X is out", "rules it out", "will be let down", "will outgrow
it", "is beyond it", "is off the table", "Skip it for", "look elsewhere",
"shop higher". For the alternative-pick sentence: "is better off with", "is
better matched by", "shortlist", "is covered by X and Y", "points to", "is the
better route". For the dependency caveat: "depends on", "means little without",
"matters only for", "comes down to", "lives or dies by". For the sole-pick
claim: "alone", "the lone X", "the sole pick stating both", "no other unit in
this lineup", "Only this pair". For the missing-figure family: "goes unquoted",
"is left out", "is silent", "never quoted", "an assertion that goes
unquantified", "a design pitch the maker never quantifies".

## Never run `git stash` while another writer is active

Writer AG ran `git stash` and `git stash pop` to compare against the old state,
which reverted the whole working tree, including a concurrently running writer's
files, for about two seconds. Nothing was lost and the stash list is empty, but
it is pure luck. **To compare against an earlier state use `git show
<rev>:<path>` or `git diff`, never stash, when any agent is running.**

## "feature text" was the third synonym for the same banned construction

A frame-repair writer found it, not the voice gate. **48 occurrences across 22
guides**, concentrated in nvme-ssd and toaster-oven and reaching back into two
guides already published in waves 1 to 3.

So the sequence on this project is now: "the listing" was banned, writers were
offered "the record" and shipped 456 of it, the gate learned "the record", and
writers reached for "feature text". Section 4c's rule is proven three times:
**ban the CONSTRUCTION, not the noun, and add the next synonym to the gate the
day you first see it in a draft.** `selfcheck.mjs` now also matches "feature
text", "feature bullet", "product listing", "in the features", "its own
listing" and "the maker's listing", and deliberately NOT a bare "features",
because a real product has features and telling a reader to check a page is
allowed.

**Expect a fourth synonym.** When a writer needs to say a figure is missing, the
honest sentence has no source in it at all: the figure is simply not published.

---

# Added by writers AE and AH, closing wave 4's writing

## Writer AE: the word-budget guidance is STILL not enough

Even drafting at the "6,000 naive words" target, writer AE's first drafts landed
at 3,300 to 4,200 gate words, short of the floor every time, and the usual cause
was short bullets. Its remedy, the seventh independent measurement of this:
**7 or more criteria sentences each carrying a figure, plus one extra sentence
in every eval entry and FAQ answer, and bullets written at 70 characters or
more from the start.**

## Writer AE: research files keep being wrong, and the corpus is the authority

Three corrections this run, which is the pattern now:
- No mop lift figure appears at any price under the $250 cap. Already recorded.
- **The research file called the 10000rpm mini mops scrubbers. The 10000rpm is a
  MOTOR speed and no pad speed is printed anywhere.** A motor figure is not a
  mopping figure, the same error as ranking mops by Pa.
- TKENPRO's cloud is not wholly paid: 7 days of cycle recording is free and the
  30 day history is the upgrade. A subscription claim needs reading per SKU.

**A research file is a hypothesis. Report what the corpus falsifies.** Four
writers have now corrected one, which is the system working.

## Writer AH: the voice ban is a BARE STRING match with no carve-out

The widened gate matches "feature text" and "product listing" literally, so it
also catches:
- **Reader advice**: "read the feature text for the sentence that says how the
  air moves" is advice about a page the reader is browsing, which the rules
  permit in principle, but the gate will fail it. **Keep the advice and drop the
  source word**: "Look for the sentence that says how the air moves."
- **A certification mark**: "ETL is a product listing" means a safety listing,
  not our sourcing. Reworded to "a safety mark from a test lab".
- `(its|their) own listings?` also catches "consistent across its own listings".

So a hit is still a question, not a verdict, but with this gate the answer is
almost always to rewrite rather than to keep, because `selfcheck` will fail it
either way and `finish.mjs` then leaves a stale `.ts`.

## Writer AH: the method for a bulk phrase repair

**A Python table of (old substring, new substring) pairs that asserts each old
string occurs EXACTLY ONCE.** A wrong match prints an error instead of silently
editing the wrong place. All 48 pairs matched once. That is the safe shape for
any repair touching dozens of specs, and it is not a noun-swap script: every
replacement was written individually first.

## Writer AH: "the maker's own listing" has one recurring job

It is how a "a newer model replaced this one" note gets sourced. **Name the
brand instead**: "SanDisk says a newer drive replaced it."
