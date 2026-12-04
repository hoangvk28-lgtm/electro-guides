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
};

export const dynamicGuideSlugs: string[] = Object.keys(dynamicGuideLoaders);
