import { clsx } from "@/lib/utils";

type BadgeVariant = "default" | "primary" | "success" | "warning" | "info" | "muted";

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const variantStyles: Record<BadgeVariant, string> = {
  default:  "bg-border text-ink-secondary",
  primary:  "bg-brand-light text-brand",       // Deep Navy, Best Overall
  success:  "bg-cta-light text-cta-dark",       // Calm Teal, Easiest to Use / Best Simple Controls
  warning:  "bg-accent-light text-accent-dark", // Warm Amber, Best Value only
  info:     "bg-cta-light text-cta-dark",
  muted:    "bg-bg text-ink-muted border border-border",
};

// ElectroGuides badge colour rules: navy = Best Overall, blue = performance /
// comfort awards, amber = value awards only. No Amazon-style gold stars.
const autoVariantMap: Record<string, BadgeVariant> = {
  "Best Overall":             "primary",
  "Editor's Choice":          "primary",
  "Best Ergonomics":          "success",
  "Best for Long Sessions":   "success",
  "Best for Back Support":    "success",
  "Most Adjustable":          "success",
  "Best Value":               "warning",
  "Best Budget":              "warning",
  "Performance Score":            "primary",
};

export function Badge({ children, variant, className }: BadgeProps) {
  const resolved = variant ?? autoVariantMap[String(children)] ?? "default";

  return (
    <span
      className={clsx(
        "inline-flex items-center px-2.5 py-0.5 rounded-badge text-xs font-semibold tracking-wide",
        variantStyles[resolved],
        className
      )}
    >
      {children}
    </span>
  );
}
