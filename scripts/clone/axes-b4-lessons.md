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
