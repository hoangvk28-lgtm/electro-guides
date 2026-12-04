// Per-category device illustrations.
//
// These are drawn here rather than sourced as photos on purpose. The free
// photo pools for this niche (Wikimedia Commons, Openverse/Flickr) return
// press renders, trade-show shots and catalogue scans, most of them under
// CC BY or CC BY-SA, which would mean an attribution line under every card and
// a visually inconsistent grid. A drawn set stays on-brand, loads as inline
// SVG with no extra request, and reads at any size.
//
// To swap in real photos later, give the category an `image` in
// data/categories.ts; the card falls back to this art only when there is none.

const ART: Record<string, React.ReactNode> = {
  // ── Over-ear headphones, front view ──────────────────────────────────────
  "audio-video": (
    <>
      <path d="M50 92V74a50 50 0 0 1 100 0v18" />
      <rect x="34" y="84" width="28" height="44" rx="12" className="fill-[color:var(--color-surface)]" />
      <rect x="34" y="84" width="28" height="44" rx="12" />
      <rect x="138" y="84" width="28" height="44" rx="12" className="fill-[color:var(--color-surface)]" />
      <rect x="138" y="84" width="28" height="44" rx="12" />
      <path d="M42 96v20M158 96v20" strokeOpacity="0.45" />
      <path d="M62 74a40 40 0 0 1 76 0" strokeOpacity="0.4" />
    </>
  ),

  // ── Open laptop, three-quarter front ────────────────────────────────────
  "computers-laptops": (
    <>
      <path d="M62 26h76a6 6 0 0 1 6 6v62H56V32a6 6 0 0 1 6-6Z" className="fill-[color:var(--color-surface)]" />
      <path d="M62 26h76a6 6 0 0 1 6 6v62H56V32a6 6 0 0 1 6-6Z" />
      <path d="M68 40h64M68 52h64M68 64h44" strokeOpacity="0.45" />
      <path d="M38 94h124l10 22H28Z" className="fill-[color:var(--color-surface)]" />
      <path d="M38 94h124l10 22H28Z" />
      <path d="M84 108h32" strokeOpacity="0.6" />
      <path d="M24 116h152" />
    </>
  ),

  // ── Router with antennas and signal arcs ────────────────────────────────
  "networking-storage": (
    <>
      <path d="M72 62 60 24M128 62l12-38" />
      <circle cx="59" cy="21" r="4" />
      <circle cx="141" cy="21" r="4" />
      <rect x="46" y="62" width="108" height="34" rx="10" className="fill-[color:var(--color-surface)]" />
      <rect x="46" y="62" width="108" height="34" rx="10" />
      <path d="M62 86h12M84 86h12M106 86h12" strokeOpacity="0.5" />
      <circle cx="136" cy="74" r="3.5" />
      <path d="M78 116a32 32 0 0 1 44 0" strokeOpacity="0.55" />
      <path d="M64 130a52 52 0 0 1 72 0" strokeOpacity="0.35" />
    </>
  ),

  // ── House outline with a connected hub inside ───────────────────────────
  "smart-home": (
    <>
      <path d="m100 20 62 44v62a6 6 0 0 1-6 6H44a6 6 0 0 1-6-6V64Z" className="fill-[color:var(--color-surface)]" />
      <path d="m100 20 62 44v62a6 6 0 0 1-6 6H44a6 6 0 0 1-6-6V64Z" />
      <circle cx="100" cy="92" r="9" />
      <path d="M82 74a26 26 0 0 1 36 0M70 62a42 42 0 0 1 60 0" strokeOpacity="0.45" />
      <path d="M78 118h44" strokeOpacity="0.5" />
    </>
  ),

  // ── Tower air purifier with airflow lines ───────────────────────────────
  "home-appliances": (
    <>
      <rect x="72" y="18" width="56" height="110" rx="20" className="fill-[color:var(--color-surface)]" />
      <rect x="72" y="18" width="56" height="110" rx="20" />
      <path d="M84 48h32M84 62h32M84 76h32M84 90h32" strokeOpacity="0.45" />
      <circle cx="100" cy="112" r="5" />
      <path d="M62 34c-10 4-14 10-14 18M138 34c10 4 14 10 14 18" strokeOpacity="0.6" />
      <path d="M50 70c-10 4-14 10-14 18M150 70c10 4 14 10 14 18" strokeOpacity="0.4" />
    </>
  ),

  // ── Air fryer with a pull basket and a dial ─────────────────────────────
  "kitchen-electronics": (
    <>
      <path d="M62 24h76a10 10 0 0 1 10 10v58H52V34a10 10 0 0 1 10-10Z" className="fill-[color:var(--color-surface)]" />
      <path d="M62 24h76a10 10 0 0 1 10 10v58H52V34a10 10 0 0 1 10-10Z" />
      <circle cx="124" cy="46" r="10" />
      <path d="M124 40v6" />
      <path d="M68 40h36M68 54h24" strokeOpacity="0.45" />
      <path d="M52 92h96v24a10 10 0 0 1-10 10H62a10 10 0 0 1-10-10Z" className="fill-[color:var(--color-surface)]" />
      <path d="M52 92h96v24a10 10 0 0 1-10 10H62a10 10 0 0 1-10-10Z" />
      <path d="M86 108h28" />
    </>
  ),
};

export function CategoryArt({ slug, className }: { slug: string; className?: string }) {
  const art = ART[slug];
  if (!art) return null;
  return (
    <svg
      viewBox="0 0 200 150"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={3}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {art}
    </svg>
  );
}

export const categoryArtSlugs = Object.keys(ART);

/**
 * Panel tint and line colour per category, so the grid reads as one set while
 * each card still has its own identity. All values stay inside the brand
 * palette (slate navy, blues, cool neutrals, one warm accent).
 */
export const categoryArtTheme: Record<string, { bg: string; ink: string }> = {
  "audio-video":         { bg: "#E4EDFB", ink: "#1E6FD9" },
  "computers-laptops":   { bg: "#E6EAF0", ink: "#27384D" },
  "networking-storage":  { bg: "#E2EFF6", ink: "#1D6C8C" },
  "smart-home":          { bg: "#E8EAF6", ink: "#44499C" },
  "home-appliances":     { bg: "#E3F1EF", ink: "#1F7A6E" },
  "kitchen-electronics": { bg: "#FBEEDC", ink: "#A96309" },
};

export function categoryArtColors(slug: string) {
  return categoryArtTheme[slug] ?? { bg: "#E8EDF4", ink: "#1E6FD9" };
}
