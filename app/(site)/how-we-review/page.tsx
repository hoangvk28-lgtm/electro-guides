import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { buildMetadata } from "@/lib/seo";
import { RATING_CRITERIA } from "@/lib/brand";

export const metadata: Metadata = buildMetadata({
  title: "How We Rate Products",
  description:
    "How ElectroGuides evaluates electronics: the Performance Score weighting, the specs we verify, and how we handle affiliate links and corrections.",
  path: "/how-we-review",
});

const detail: Record<string, string> = {
  "Measured Performance": "The figures that come with a stated test condition: sustained throughput after the cache fills, full-screen brightness rather than a peak window, airflow against room size with the air changes per hour named, battery life at a stated volume or screen brightness.",
  "Features and Connectivity": "What the ports, codecs, protocols and ecosystems actually cover: whether an HDMI port runs full bandwidth, which hi-res codecs a device negotiates, which assistants and standards a smart device joins, and what needs a subscription before it works.",
  "Build Quality and Materials": "Chassis and housing materials, hinge and gasket construction, cooling design, cable and connector quality, and the capacity or load the manufacturer is willing to warrant.",
  "Daily Usability": "How the device behaves after the first week: setup time, app quality, controls you can reach without the phone, noise at each speed, and whether settings survive a power cut or a firmware update.",
  "Support Life and Repairability": "The firmware and security update window, whether filters, gaskets, baskets, batteries and brushes are sold separately, and whether a worn part makes the unit disposable.",
  "Value for Money": "What the device delivers relative to the other picks in the same comparison, over its expected service life and support window, not just on day one.",
};

export default function HowWeReviewPage() {
  return (
    <>
      <section className="bg-brand text-ink-inverse relative overflow-hidden">
        <div className="absolute inset-0 mf-grid-bg" aria-hidden="true" />
        <Container className="relative py-16 max-w-4xl">
          <p className="mf-spec uppercase text-cta mb-3">Methodology</p>
          <h1 className="text-white mb-4">How we rate products</h1>
          <p className="text-lg text-white/70 max-w-2xl">
            Every guide follows the same documented process. Here is what we look at, how much each factor counts, and what our Performance Score does and does not mean.
          </p>
        </Container>
      </section>
      <Container className="py-14 max-w-4xl">
        <h2 className="mb-6">The Performance Score</h2>
        <div className="space-y-4 mb-14">
          {RATING_CRITERIA.map((c) => (
            <div key={c.label} className="rounded-card border border-border bg-surface p-5">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-lg">{c.label}</h3>
                <span className="mf-spec text-cta text-sm">{c.weight}%</span>
              </div>
              <div className="h-1.5 rounded-full bg-bg mb-3"><div className="h-1.5 rounded-full bg-cta" style={{ width: `${c.weight * 3.33}%` }} /></div>
              <p className="text-sm text-ink-secondary leading-relaxed">{detail[c.label]}</p>
            </div>
          ))}
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="rounded-card border border-border bg-surface p-5">
            <h3 className="text-lg mb-2">Our sources</h3>
            <p className="text-sm text-ink-secondary leading-relaxed">Time with the products themselves, logged by our in-house team, alongside manufacturer spec sheets, user and service manuals, firmware release notes and warranty documents, any named standard the seller cites (Energy Star, AHAM CADR, HDMI 2.1 and the like, checked for what it actually covers), owner feedback patterns, and side-by-side comparison of competing models.</p>
          </div>
          <div className="rounded-card border border-border bg-surface p-5">
            <h3 className="text-lg mb-2">What it is not</h3>
            <p className="text-sm text-ink-secondary leading-relaxed">The Performance Score is an editorial judgement that combines what our team found in use with the published specification. It is not a laboratory result, we only publish a reading where someone on the team actually took it, and we never publish fake star ratings or prices.</p>
          </div>
          <div className="rounded-card border border-border bg-surface p-5">
            <h3 className="text-lg mb-2">Affiliate independence</h3>
            <p className="text-sm text-ink-secondary leading-relaxed">We earn commissions through Amazon links. Rankings are never sold, and commission rates play no part in which product we recommend.</p>
          </div>
          <div className="rounded-card border border-border bg-surface p-5">
            <h3 className="text-lg mb-2">Corrections</h3>
            <p className="text-sm text-ink-secondary leading-relaxed">Specifications and firmware change between production runs. If you spot an error, tell us through the contact page and we will verify and update the guide.</p>
          </div>
        </div>
      </Container>
    </>
  );
}
