import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { buildMetadata } from "@/lib/seo";
import { CategoryArt, categoryArtColors } from "@/components/ui/CategoryArt";
import { categories } from "@/data/categories";
import { getPublicGuidesByCategory } from "@/lib/public-guides";
import { getPublicProductsForCategoryHub } from "@/lib/public-products";

export const revalidate = 604800;

export const metadata: Metadata = buildMetadata({
  title: "All Categories | ElectroGuides",
  description:
    "Browse every ElectroGuides category: audio and video, computers and laptops, networking and storage, smart home, home appliances and kitchen electronics.",
  path: "/categories",
});


export default async function CategoriesPage() {
  const categoryStats = await Promise.all(
    categories.map(async (cat) => {
      const [guides, products] = await Promise.all([
        getPublicGuidesByCategory(cat.slug),
        getPublicProductsForCategoryHub(cat),
      ]);
      return { slug: cat.slug, guideCount: guides.length, productCount: products.length };
    })
  );
  const statsBySlug = new Map(categoryStats.map((s) => [s.slug, s]));

  return (
    <Container className="py-12">
      <Breadcrumbs
        crumbs={[{ label: "Categories", href: "/categories" }]}
      />

      <div className="mt-6 mb-10 max-w-2xl">
        <h1 className="text-4xl font-bold text-ink tracking-tight mb-3">All Categories</h1>
        <p className="text-ink-secondary leading-relaxed text-lg">
          Browse buying guides by category. Each one compares products on measured performance, features, build and what they cost to own.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((cat) => {
          const stats = statsBySlug.get(cat.slug);
          return (
            <Link prefetch={false}
              key={cat.slug}
              href={`/categories/${cat.slug}`}
              className="group flex flex-col bg-white rounded-card border border-border overflow-hidden hover:border-brand/40 hover:shadow-card-hover transition-all"
            >
              <div
                className="flex items-center justify-center h-40 border-b border-border"
                style={{ backgroundColor: categoryArtColors(cat.slug).bg, color: categoryArtColors(cat.slug).ink }}
              >
                <CategoryArt slug={cat.slug} className="h-32 w-auto transition-transform duration-300 group-hover:scale-105" />
              </div>

              <div className="flex flex-col gap-4 p-6 flex-1">
              <h2 className="font-bold text-ink text-base group-hover:text-brand transition-colors">
                {cat.name}
              </h2>

              <p className="text-sm text-ink-secondary leading-relaxed flex-1">
                {cat.shortDescription}
              </p>

              <div className="flex items-center justify-between pt-2 border-t border-border">
                <span className="text-xs text-ink-muted">
                  {stats?.guideCount ?? 0} {stats?.guideCount === 1 ? "guide" : "guides"}
                  {stats && stats.productCount > 0 ? ` · ${stats.productCount} products` : ""}
                </span>
                <span className="text-xs font-semibold text-brand group-hover:text-brand-dark transition-colors">
                  Browse &rarr;
                </span>
              </div>
              </div>
            </Link>
          );
        })}
      </div>
    </Container>
  );
}
