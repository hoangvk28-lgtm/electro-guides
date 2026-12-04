// ─── Registry of guides served via app/(site)/guide/[slug]/page.tsx ──────────
// Every slug listed here has a rich data/guides/<slug>.ts file (the same
// shape used by the static per-slug pipeline) but does NOT get its own
// literal app/(site)/guide/<slug>/page.tsx route generated. Instead
// [slug]/page.tsx looks up the slug in dynamicGuideLoaders and renders it via
// <RichGuidePage>. This keeps new guides at full content depth (products[],
// buyingCriteria[], howWeEvaluated[], howToChoose[]) without adding a new
// compiled route per guide, which is what was driving up build time as the
// site grew past ~900 static routes.
//
// IMPORTANT: each entry MUST be a literal, statically-analyzable import()
// call (e.g. () => import("./guides/exact-slug")) — never a template-literal
// expression built from a variable. An expression-based dynamic import
// (import(`./guides/${slug}`)) forces the bundler to treat the entire
// data/guides/ directory (900+ files) as a glob of candidates, which was
// measured to exhaust the build's heap (~2GB) during `next build`'s
// TypeScript pass. Explicit per-slug entries avoid that entirely.
//
// Appended to by scripts/register-dynamic-guide.mjs — do not hand-edit,
// other than the comment above if the mechanism changes.
export const dynamicGuideLoaders: Record<string, () => Promise<Record<string, unknown>>> = {
  "best-4k-projector-for-daylight-viewing": () => import("./guides/best-4k-projector-for-daylight-viewing"),
  "best-4k-projector-for-short-throw-setups": () => import("./guides/best-4k-projector-for-short-throw-setups"),
  "best-av-receiver-for-4k-120hz-passthrough": () => import("./guides/best-av-receiver-for-4k-120hz-passthrough"),
  "best-video-doorbell-without-subscription": () => import("./guides/best-video-doorbell-without-subscription"),
  "best-video-doorbell-under-100": () => import("./guides/best-video-doorbell-under-100"),
  "best-battery-video-doorbell": () => import("./guides/best-battery-video-doorbell"),
  "best-video-doorbell-for-apartments-without-existing-wiring-under-50": () => import("./guides/best-video-doorbell-for-apartments-without-existing-wiring-under-50"),
  "best-video-doorbell-for-apartments-without-existing-wiring-under-75": () => import("./guides/best-video-doorbell-for-apartments-without-existing-wiring-under-75"),
  "best-video-doorbell-for-homes-without-a-chime": () => import("./guides/best-video-doorbell-for-homes-without-a-chime"),
  "best-video-doorbell-for-packages-on-the-porch": () => import("./guides/best-video-doorbell-for-packages-on-the-porch"),
  "best-video-doorbell-for-packages-on-the-porch-under-50": () => import("./guides/best-video-doorbell-for-packages-on-the-porch-under-50"),
  "best-video-doorbell-for-packages-on-the-porch-under-75": () => import("./guides/best-video-doorbell-for-packages-on-the-porch-under-75"),
  "best-video-doorbell-under-150": () => import("./guides/best-video-doorbell-under-150"),
  "best-video-doorbell-under-50": () => import("./guides/best-video-doorbell-under-50"),
  "best-video-doorbell-under-75": () => import("./guides/best-video-doorbell-under-75"),
  "best-video-doorbell-with-existing-wiring": () => import("./guides/best-video-doorbell-with-existing-wiring"),
  "best-video-doorbell-with-head-to-toe-view": () => import("./guides/best-video-doorbell-with-head-to-toe-view"),
  "best-video-doorbell-with-head-to-toe-view-under-50": () => import("./guides/best-video-doorbell-with-head-to-toe-view-under-50"),
  "best-video-doorbell-with-head-to-toe-view-under-75": () => import("./guides/best-video-doorbell-with-head-to-toe-view-under-75"),
  "best-video-doorbell-with-local-storage": () => import("./guides/best-video-doorbell-with-local-storage"),
  "best-video-doorbell-without-wifi": () => import("./guides/best-video-doorbell-without-wifi"),
  "best-wired-video-doorbell": () => import("./guides/best-wired-video-doorbell"),
  "best-4k-projector-for-120-inch-screens": () => import("./guides/best-4k-projector-for-120-inch-screens"),
  "best-4k-projector-for-daylight-viewing-under-1000": () => import("./guides/best-4k-projector-for-daylight-viewing-under-1000"),
  "best-4k-projector-for-daylight-viewing-under-500": () => import("./guides/best-4k-projector-for-daylight-viewing-under-500"),
  "best-4k-projector-for-gaming-with-low-input-lag": () => import("./guides/best-4k-projector-for-gaming-with-low-input-lag"),
  "best-4k-projector-for-low-ceilings": () => import("./guides/best-4k-projector-for-low-ceilings"),
  "best-4k-projector-for-low-ceilings-under-1000": () => import("./guides/best-4k-projector-for-low-ceilings-under-1000"),
  "best-4k-projector-for-low-ceilings-under-500": () => import("./guides/best-4k-projector-for-low-ceilings-under-500"),
  "best-4k-projector-for-short-throw-setups-under-1000": () => import("./guides/best-4k-projector-for-short-throw-setups-under-1000"),
  "best-4k-projector-for-short-throw-setups-under-500": () => import("./guides/best-4k-projector-for-short-throw-setups-under-500"),
  "best-4k-projector-under-1000": () => import("./guides/best-4k-projector-under-1000"),
  "best-4k-projector-under-1500": () => import("./guides/best-4k-projector-under-1500"),
  "best-4k-projector-under-500": () => import("./guides/best-4k-projector-under-500"),
  "best-4k-projector-with-lens-shift": () => import("./guides/best-4k-projector-with-lens-shift"),
  "best-av-receiver-for-4k-120hz-passthrough-under-300": () => import("./guides/best-av-receiver-for-4k-120hz-passthrough-under-300"),
  "best-av-receiver-for-4k-120hz-passthrough-under-500": () => import("./guides/best-av-receiver-for-4k-120hz-passthrough-under-500"),
  "best-av-receiver-for-5-1-setups": () => import("./guides/best-av-receiver-for-5-1-setups"),
  "best-av-receiver-for-5-1-setups-under-300": () => import("./guides/best-av-receiver-for-5-1-setups-under-300"),
  "best-av-receiver-for-5-1-setups-under-500": () => import("./guides/best-av-receiver-for-5-1-setups-under-500"),
  "best-av-receiver-for-atmos-in-a-small-room": () => import("./guides/best-av-receiver-for-atmos-in-a-small-room"),
  "best-av-receiver-for-difficult-speaker-loads": () => import("./guides/best-av-receiver-for-difficult-speaker-loads"),
  "best-av-receiver-for-two-zone-audio": () => import("./guides/best-av-receiver-for-two-zone-audio"),
  "best-av-receiver-for-two-zone-audio-under-300": () => import("./guides/best-av-receiver-for-two-zone-audio-under-300"),
  "best-av-receiver-for-two-zone-audio-under-500": () => import("./guides/best-av-receiver-for-two-zone-audio-under-500"),
  "best-av-receiver-under-300": () => import("./guides/best-av-receiver-under-300"),
  "best-av-receiver-under-500": () => import("./guides/best-av-receiver-under-500"),
  "best-av-receiver-under-800": () => import("./guides/best-av-receiver-under-800"),
  "best-av-receiver-with-phono-input": () => import("./guides/best-av-receiver-with-phono-input"),
  "best-docking-station-for-dual-4k-monitors": () => import("./guides/best-docking-station-for-dual-4k-monitors"),
  "best-docking-station-for-ethernet-and-power-in-one-cable": () => import("./guides/best-docking-station-for-ethernet-and-power-in-one-cable"),
  "best-docking-station-that-does-not-overheat": () => import("./guides/best-docking-station-that-does-not-overheat"),
  "best-portable-projector-for-backyard-movie-nights": () => import("./guides/best-portable-projector-for-backyard-movie-nights"),
  "best-portable-projector-for-bright-rooms": () => import("./guides/best-portable-projector-for-bright-rooms"),
  "best-portable-projector-for-bright-rooms-under-100": () => import("./guides/best-portable-projector-for-bright-rooms-under-100"),
  "best-portable-projector-for-bright-rooms-under-200": () => import("./guides/best-portable-projector-for-bright-rooms-under-200"),
  "best-portable-projector-for-camping": () => import("./guides/best-portable-projector-for-camping"),
  "best-portable-projector-for-camping-under-100": () => import("./guides/best-portable-projector-for-camping-under-100"),
  "best-portable-projector-for-camping-under-200": () => import("./guides/best-portable-projector-for-camping-under-200"),
  "best-portable-projector-for-ceiling-projection-in-bedroom": () => import("./guides/best-portable-projector-for-ceiling-projection-in-bedroom"),
  "best-portable-projector-for-ceiling-projection-in-bedroom-under-100": () => import("./guides/best-portable-projector-for-ceiling-projection-in-bedroom-under-100"),
  "best-portable-projector-for-ceiling-projection-in-bedroom-under-200": () => import("./guides/best-portable-projector-for-ceiling-projection-in-bedroom-under-200"),
  "best-portable-projector-for-iphone-mirroring": () => import("./guides/best-portable-projector-for-iphone-mirroring"),
  "best-portable-projector-for-short-throw-distances": () => import("./guides/best-portable-projector-for-short-throw-distances"),
  "best-portable-projector-under-100": () => import("./guides/best-portable-projector-under-100"),
  "best-portable-projector-under-200": () => import("./guides/best-portable-projector-under-200"),
  "best-portable-projector-under-300": () => import("./guides/best-portable-projector-under-300"),
  "best-portable-projector-under-500": () => import("./guides/best-portable-projector-under-500"),
  "best-portable-projector-with-netflix-built-in": () => import("./guides/best-portable-projector-with-netflix-built-in"),
};

export const dynamicGuideSlugs: string[] = Object.keys(dynamicGuideLoaders);
