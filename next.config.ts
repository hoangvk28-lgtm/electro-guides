import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // ── Cloudflare Pages ───────────────────────────────────────────────────────
  // The whole site is content held in data/*.ts, so it exports to plain HTML.
  // `output: "export"` writes that to ./out, which is what Pages serves.
  //
  // Consequences to remember:
  //  - next.config headers()/redirects()/rewrites() are NOT applied. Use
  //    public/_headers and public/_redirects instead (Cloudflare reads them).
  //  - No ISR, no `revalidate`, no API routes, no server actions, no
  //    middleware. Every dynamic route needs generateStaticParams().
  //  - next/image optimisation is off; images are served as-is.
  // Pin the workspace root so Next does not pick up a lockfile from a parent
  // directory when inferring it.
  turbopack: { root: process.cwd() },

  output: "export",
  trailingSlash: false,

  images: {
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "m.media-amazon.com" },
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "images.pexels.com" },
    ],
  },

  // Fail the build on type errors rather than shipping a broken export.
  typescript: { ignoreBuildErrors: false },
};

export default nextConfig;
