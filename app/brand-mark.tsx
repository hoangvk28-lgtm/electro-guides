// Shared ElectroGuides marks. Written as ImageResponse-safe JSX
// (plain SVG primitives only, no CSS beyond fills).
//
// Both marks draw the same subject: a chip body with pins on each side and a
// power bolt cut through the middle. The large mark keeps the pins; the favicon
// glyph drops them, because at 16px in a browser tab four 2px pins turn to
// mush and only the bolt silhouette survives.

/** Two-tone mark for large placements (opengraph image, header logo). */
export function ElectroMark({ size, ink = "#16202E", accent = "#1E6FD9" }: { size: number; ink?: string; accent?: string }) {
  return (
    <svg width={size} height={size} viewBox="-18 -18 36 36" xmlns="http://www.w3.org/2000/svg">
      {/* pins, left */}
      <rect x="-16.5" y="-8" width="4" height="3" rx="1.2" fill={ink} />
      <rect x="-16.5" y="-1.5" width="4" height="3" rx="1.2" fill={ink} />
      <rect x="-16.5" y="5" width="4" height="3" rx="1.2" fill={ink} />
      {/* pins, right */}
      <rect x="12.5" y="-8" width="4" height="3" rx="1.2" fill={ink} />
      <rect x="12.5" y="-1.5" width="4" height="3" rx="1.2" fill={ink} />
      <rect x="12.5" y="5" width="4" height="3" rx="1.2" fill={ink} />
      {/* chip body */}
      <rect x="-13" y="-13" width="26" height="26" rx="6" fill={accent} />
      {/* power bolt */}
      <polygon points="1.5,-9 -5.5,1 -0.5,1 -2,9 5.5,-1.5 0,-1.5" fill="#FFFFFF" />
    </svg>
  );
}

/**
 * Favicon glyph: the bolt alone in ONE colour, with thicker members. A favicon
 * is read at 16px in a browser tab, where the chip outline and the pins
 * collapse into a grey square and the bolt is the only part that still reads.
 */
export function ElectroGlyph({ size, fill = "#F5F7FA" }: { size: number; fill?: string }) {
  return (
    <svg width={size} height={size} viewBox="-18 -18 36 36" xmlns="http://www.w3.org/2000/svg">
      <polygon points="4,-15 -9,2 -1.5,2 -4,15 9,-2 1.5,-2" fill={fill} />
    </svg>
  );
}
