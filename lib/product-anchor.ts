// The in-page anchor for a guide's product review section.
//
// Every guide built by the clone pipeline ships its products with an EMPTY
// `id`: 1,440 of them across 244 guide files. That broke every jump link on a
// guide page. The At a Glance table and the Bottom line list rendered
// href="#", the spec comparison table did too, the review sections rendered
// id="", the ItemList JSON-LD carried a dead fragment, every product shared
// the same React key, and the mobile CTA could not find a section to track.
//
// Deriving the anchor from the rank fixes every built guide at once and keeps
// working if a guide ever does set a real id. Rank is 1..N and unique within a
// guide, which is all an in-page fragment needs.
//
// Keep this in one place: RichGuidePage renders the targets and
// SpecComparisonTable renders links to them, so a second copy would drift.
export const productAnchor = (p: { id?: string; rank: number }) =>
  p.id || `pick-${p.rank}`;
