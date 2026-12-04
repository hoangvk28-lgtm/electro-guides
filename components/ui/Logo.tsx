interface LogoProps {
  className?: string;
  /** Use on dark backgrounds (header, footer). */
  inverse?: boolean;
  showWordmark?: boolean;
}

/**
 * ElectroGuides mark: a chip body with pins on each side and a power bolt cut
 * through it, plus a two-tone "Electro" / "Guides" wordmark. Pure SVG, no
 * image asset. Keep it in step with app/brand-mark.tsx, which draws the same
 * subject for the favicon and the OG image.
 */
export function Logo({ className, inverse = false, showWordmark = true }: LogoProps) {
  const ink = inverse ? "#F5F7FA" : "#16202E";
  const accent = inverse ? "#5B9DF0" : "#1E6FD9";

  return (
    <svg
      viewBox={showWordmark ? "0 0 200 36" : "0 0 36 36"}
      className={className}
      role="img"
      aria-label="ElectroGuides"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g transform="translate(18 18)">
        <rect x="-16.5" y="-8" width="4" height="3" rx="1.2" fill={ink} />
        <rect x="-16.5" y="-1.5" width="4" height="3" rx="1.2" fill={ink} />
        <rect x="-16.5" y="5" width="4" height="3" rx="1.2" fill={ink} />
        <rect x="12.5" y="-8" width="4" height="3" rx="1.2" fill={ink} />
        <rect x="12.5" y="-1.5" width="4" height="3" rx="1.2" fill={ink} />
        <rect x="12.5" y="5" width="4" height="3" rx="1.2" fill={ink} />
        <rect x="-13" y="-13" width="26" height="26" rx="6" fill={accent} />
        <polygon points="1.5,-9 -5.5,1 -0.5,1 -2,9 5.5,-1.5 0,-1.5" fill={inverse ? "#16202E" : "#FFFFFF"} />
      </g>
      {showWordmark && (
        <text x="44" y="25" fontFamily="Space Grotesk, system-ui, sans-serif" fontWeight="700" fontSize="20" letterSpacing="-0.02em">
          <tspan fill={ink}>Electro</tspan>
          <tspan fill={accent}>Guides</tspan>
        </text>
      )}
    </svg>
  );
}
