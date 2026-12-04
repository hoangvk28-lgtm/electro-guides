import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { buildMetadata, SITE_URL } from "@/lib/seo";
import { categories } from "@/data/categories";

export const metadata: Metadata = buildMetadata({
  title: "About ElectroGuides",
  description:
    "ElectroGuides publishes spec-driven buying guides for audio, video, computing, networking, smart home and appliances. Here is who we are and how we work.",
  path: "/about-us",
});

const principles = [
  ["Measurements before slogans", "Every guide starts from the published figures: sustained read and write speed, full-screen nits, driver size and frequency range, coverage area and air changes per hour, wattage, decibels at each speed. We explain what each one means and which ones sellers quote selectively."],
  ["Mechanism over marketing", "We explain how a device works, a true mesh backhaul versus a repeater, HEPA filtration versus an ioniser, an OLED panel versus an edge-lit LCD calling itself QLED, so you can judge any model, not just the ones we list."],
  ["Fit is situational, so we say who fits", "A mesh kit rated for 5,500 square feet in an open plan house struggles through three plaster walls. Our picks name the rooms, networks and workloads each device actually suits, instead of calling one model best for everyone."],
  ["Ownership, not unboxing", "Electronics are a multi-year purchase. We weigh setup, replaceable filters and batteries, the firmware support window and what the warranty genuinely covers as heavily as day-one impressions."],
  ["We use the gear", "A verdict here comes from an in-house team that lives with products rather than reading about them, and the copy says what that was actually like. Where a figure is a published specification rather than something we took a reading of, we say so."],
  ["No paid rankings", "Brands cannot buy a position on ElectroGuides. Affiliate commissions fund the site and never change the order of our picks."],
];

const orgSchema = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  name: "About ElectroGuides",
  url: `${SITE_URL}/about-us`,
  publisher: { "@type": "Organization", name: "ElectroGuides", url: SITE_URL },
};

export default function AboutPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }} />
      <section className="bg-brand text-ink-inverse relative overflow-hidden">
        <div className="absolute inset-0 mf-grid-bg" aria-hidden="true" />
        <Container className="relative py-16 max-w-4xl">
          <p className="mf-spec uppercase text-cta mb-3">About us</p>
          <h1 className="text-white mb-4">We read the spec sheet so you do not have to.</h1>
          <p className="text-lg text-white/70 max-w-2xl">
            ElectroGuides is an independent buying guide site for anyone who wants to understand a device before paying for it: remote workers kitting out a desk, families upgrading a living room, and anyone tired of a number with no measurement behind it.
          </p>
        </Container>
      </section>
      <Container className="py-14 max-w-4xl">
        <section className="mb-14 space-y-4 text-[17px] text-ink-secondary leading-relaxed">
          <p>
            Most product roundups stop at a feature list. We think that is where the useful part begins. A listing says &ldquo;4K HDR&rdquo;, but the figure that decides whether HDR does anything in a bright room is sustained full-screen brightness, and a 350 nit panel is a different purchase from a 1,000 nit one. A listing says &ldquo;WiFi 6E&rdquo;, but what matters is whether the backhaul is wired, dedicated or shared with your laptops. We write guides that make those differences obvious.
          </p>
          <p>
            ElectroGuides is not a store. We do not sell, stock or ship anything. When you click a product link you go to a retailer, usually Amazon, and we may earn a small commission at no extra cost to you. That commission is how the site is funded, and it never decides which product we recommend.
          </p>
        </section>
        <section className="mb-14">
          <h2 className="mb-6">How we work</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {principles.map(([t, d], i) => (
              <div key={t} className="rounded-card border border-border bg-surface p-5">
                <span className="mf-spec text-cta">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="text-lg mt-1 mb-2">{t}</h3>
                <p className="text-sm text-ink-secondary leading-relaxed">{d}</p>
              </div>
            ))}
          </div>
        </section>
        <section className="mb-14 rounded-card border border-border bg-surface p-6">
          <h2 className="text-2xl mb-3">Who writes this, and what we claim</h2>
          <p className="text-ink-secondary leading-relaxed">
            Our guides are edited by <Link prefetch={false} href="/author/marcus-webb" className="font-semibold text-cta">Marcus Webb</Link>, our Lead Electronics Editor, and written with an in-house team that puts products through real use before a verdict goes up. That time with the gear sits alongside manufacturer specifications, user and service manuals, firmware notes, warranty documents, owner feedback patterns and comparison against competing models. Our Performance Score is an editorial judgement built from both, not a laboratory measurement, and we publish a reading only where someone on the team took it.
          </p>
        </section>
        <section>
          <h2 className="text-2xl mb-4">What we cover</h2>
          <div className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <Link prefetch={false} key={c.slug} href={`/categories/${c.slug}`} className="px-4 py-2 rounded-btn border border-border bg-surface hover:border-cta hover:text-cta text-sm font-semibold">
                {c.name}
              </Link>
            ))}
            <Link prefetch={false} href="/how-we-review" className="px-4 py-2 rounded-btn bg-cta text-white text-sm font-semibold hover:bg-cta-dark">How we rate products →</Link>
          </div>
        </section>
      </Container>
    </>
  );
}
