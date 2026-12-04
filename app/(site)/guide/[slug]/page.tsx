import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { getPublicGuides } from "@/lib/public-guides";
import { buildMetadata } from "@/lib/seo";
import { formatDate } from "@/lib/utils";
import { categories, getCategoryBySlug } from "@/data/categories";
import { dynamicGuideSlugs, dynamicGuideLoaders } from "@/data/dynamic-guides-registry";
import { RichGuidePage, type RichGuideModule } from "@/components/guide/RichGuidePage";
import { InfoGuidePage, type InfoGuideModule } from "@/components/guide/InfoGuidePage";

type Props = { params: Promise<{ slug: string }> };

// ─── Static generation ────────────────────────────────────────────────────────
// Static export: every URL this route can serve must be listed here, and
// dynamicParams must stay false so an unknown slug 404s instead of trying to
// render at request time (there is no server).

export const dynamicParams = false;

export async function generateStaticParams() {
  const categorySlugs = categories.map((c) => c.slug);
  const all = [...new Set([...dynamicGuideSlugs, ...categorySlugs])];
  return all.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;

  // Rich data-file guide
  if (dynamicGuideSlugs.includes(slug)) {
    const mod = (await dynamicGuideLoaders[slug]()) as unknown as RichGuideModule;
    return buildMetadata({
      title: mod.metaTitle,
      description: mod.metaDescription,
      path: `/guide/${slug}`,
      image: mod.heroImage,
      type: "article",
    });
  }

  // Category listing page
  const category = getCategoryBySlug(slug);
  if (category) {
    return buildMetadata({
      title: `${category.name} Buying Guides`,
      description: category.description.slice(0, 157).replace(/[\s,]+$/, "") + ".",
      path: `/guide/${slug}`,
    });
  }

  return {};
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default async function BuyingGuidePage({ params }: Props) {
  const { slug } = await params;

  // ── Rich static-data-backed guide, served dynamically (no literal route dir) ──
  if (dynamicGuideSlugs.includes(slug)) {
    const mod = (await dynamicGuideLoaders[slug]()) as unknown as RichGuideModule | InfoGuideModule;
    if ("kind" in mod && mod.kind === "info") return <InfoGuidePage slug={slug} guide={mod} />;
    return <RichGuidePage slug={slug} guide={mod as RichGuideModule} />;
  }

  // ── Category listing page ─────────────────────────────────────────────────
  const category = getCategoryBySlug(slug);
  if (category) {
    const allGuides = await getPublicGuides();
    const categoryGuides = allGuides.filter((g) => g.categorySlug === slug);

    return (
      <Container className="py-10">
        <Breadcrumbs crumbs={[{ label: "Buying Guides", href: "/guide" }, { label: category.name }]} />

        <header className="mt-6 mb-10 max-w-3xl">
          <span className="text-xs font-bold uppercase tracking-widest text-brand">{category.name}</span>
          <h1 className="text-3xl sm:text-4xl font-bold text-ink mt-2 mb-3 tracking-tight">
            {category.name} Buying Guides
          </h1>
          <p className="text-lg text-ink-secondary leading-relaxed">{category.description}</p>
        </header>

        {categoryGuides.length === 0 ? (
          <div className="py-16 text-center text-ink-muted">
            <p className="text-lg font-medium mb-2">No guides yet in this category.</p>
            <p className="text-sm">Check back soon - we&apos;re working on it.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {categoryGuides.map((guide) => {
              const cover = (guide as { thumbnailImage?: string }).thumbnailImage || guide.heroImage;
              return (
                <Link prefetch={false}
                  key={guide.slug}
                  href={`/guide/${guide.slug}`}
                  className="group flex flex-col bg-white rounded-card border border-border hover:shadow-card-hover hover:border-brand/20 transition-all overflow-hidden"
                >
                  {/* Thumbnail */}
                  <div className="relative w-full h-44 overflow-hidden bg-bg">
                    {(cover?.startsWith("http") || cover?.startsWith("/")) ? (
                      <Image
                        src={cover}
                        alt={guide.title}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                        unoptimized
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <svg className="w-12 h-12 text-ink-muted/20" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/></svg>
                      </div>
                    )}
                  </div>

                  {/* Card body */}
                  <div className="flex flex-col gap-2 p-5 flex-1">
                    <div className="flex items-center gap-2 text-xs text-ink-muted">
                      <span>{guide.readTime} read</span>
                      <span aria-hidden="true">·</span>
                      <span>Updated {formatDate(guide.lastUpdated)}</span>
                    </div>
                    <h3 className="font-bold text-ink group-hover:text-brand transition-colors text-base leading-snug">
                      {guide.title}
                    </h3>
                    <p className="text-sm text-ink-secondary leading-relaxed line-clamp-2 flex-1">
                      {guide.description}
                    </p>
                    <div className="pt-3 mt-auto">
                      <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand group-hover:gap-2.5 transition-all">
                        Read guide
                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="m9 18 6-6-6-6"/></svg>
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}

        {/* Link back to all guides */}
        <div className="mt-12 pt-8 border-t border-border">
          <Link prefetch={false} href="/guide" className="text-sm font-semibold text-brand hover:text-brand-dark transition-colors flex items-center gap-1">
            ← View all buying guides
          </Link>
        </div>
      </Container>
    );
  }

  // Not a registered guide and not a category: nothing to render.
  notFound();
}
