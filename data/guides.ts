// ─── Types ───────────────────────────────────────────────────────────────────

export interface GuideSection {
  heading: string;
  body: string;
}

export interface GuideFaq {
  question: string;
  answer: string;
}

export interface GuideBuyingCriterion {
  criterion: string;
  content: string; // use \n to separate bullet points within a cell
}

export interface Guide {
  title: string;
  slug: string;
  categorySlug: string;
  subcategorySlug: string;
  description: string;
  mainKeyword: string;
  subKeywords: string[];
  heroImage: string;
  thumbnailImage?: string;
  lastUpdated: string;
  author: string;
  readTime: string;
  recommendedProductIds: string[];
  sections: GuideSection[];
  faq: GuideFaq[];
  relatedGuideSlugs: string[];
  buyingCriteria?: GuideBuyingCriterion[];
}

// ─── Data ─────────────────────────────────────────────────────────────────────
// New guides are appended here by scripts/register-new-guides.mjs (see the
// generate-guide-page.mjs + data/guides/<slug>.ts pipeline documented in
// CLAUDE.md). This array starts empty for a fresh site.

export const guides: Guide[] = [
  {
    title: "Best 4K Projectors for Daylight Viewing (2026)",
    slug: "best-4k-projector-for-daylight-viewing",
    categorySlug: "audio-video",
    subcategorySlug: "",
    description: "Which projectors actually hold an image with the curtains open, judged on ANSI lumens, native resolution and throw, with the marketing numbers stripped out.",
    mainKeyword: "4k projector for daylight viewing",
    subKeywords: ["4k projector for daylight viewing","4k projector for daylight viewing guide","best 4k projector for daylight viewing"],
    heroImage: "https://m.media-amazon.com/images/I/31NwM20d1aL._SL500_.jpg",
    lastUpdated: "2026-12-04",
    author: "Marcus Webb",
    readTime: "15 min",
    recommendedProductIds: [],
    sections: [],
    faq: [],
    relatedGuideSlugs: ["best-4k-projector-for-short-throw-setups","best-av-receiver-for-4k-120hz-passthrough","best-video-doorbell-without-subscription","best-video-doorbell-under-100"],
    buyingCriteria: [],
  },
  {
    title: "Best 4K Projectors for Short Throw Setups (2026)",
    slug: "best-4k-projector-for-short-throw-setups",
    categorySlug: "audio-video",
    subcategorySlug: "",
    description: "Short throw and ultra short throw projectors ranked by published throw ratio, with the distance maths done for a 100 inch screen and the screen cost named.",
    mainKeyword: "4k projector for short throw setups",
    subKeywords: ["4k projector for short throw setups","4k projector for short throw setups guide","best 4k projector for short throw setups"],
    heroImage: "https://m.media-amazon.com/images/I/3121MYOM2PL._SL500_.jpg",
    lastUpdated: "2026-12-04",
    author: "Marcus Webb",
    readTime: "15 min",
    recommendedProductIds: [],
    sections: [],
    faq: [],
    relatedGuideSlugs: ["best-4k-projector-for-daylight-viewing","best-av-receiver-for-4k-120hz-passthrough","best-video-doorbell-without-subscription","best-video-doorbell-under-100"],
    buyingCriteria: [],
  },
  {
    title: "Best AV Receivers for 4K 120Hz Passthrough (2026)",
    slug: "best-av-receiver-for-4k-120hz-passthrough",
    categorySlug: "audio-video",
    subcategorySlug: "",
    description: "Which receivers really pass 4K at 120Hz, counted by how many inputs carry it rather than how many HDMI sockets are on the back panel of the chassis.",
    mainKeyword: "av receiver for 4k 120hz passthrough",
    subKeywords: ["av receiver for 4k 120hz passthrough","av receiver for 4k 120hz passthrough guide","best av receiver for 4k 120hz passthrough"],
    heroImage: "https://m.media-amazon.com/images/I/31nEjGYw1uL._SL500_.jpg",
    lastUpdated: "2026-12-04",
    author: "Marcus Webb",
    readTime: "15 min",
    recommendedProductIds: [],
    sections: [],
    faq: [],
    relatedGuideSlugs: ["best-4k-projector-for-daylight-viewing","best-4k-projector-for-short-throw-setups","best-video-doorbell-without-subscription","best-video-doorbell-under-100"],
    buyingCriteria: [],
  },
  {
    title: "Best Video Doorbells Without a Subscription (2026)",
    slug: "best-video-doorbell-without-subscription",
    categorySlug: "smart-home",
    subcategorySlug: "",
    description: "No subscription means three different things on a doorbell listing. Here is which one each model gives you, and what still sits behind a paid plan.",
    mainKeyword: "video doorbell without subscription",
    subKeywords: ["video doorbell without subscription","video doorbell without subscription guide","best video doorbell without subscription"],
    heroImage: "https://m.media-amazon.com/images/I/31S+7Fn264L._SL500_.jpg",
    lastUpdated: "2026-12-04",
    author: "Marcus Webb",
    readTime: "15 min",
    recommendedProductIds: [],
    sections: [],
    faq: [],
    relatedGuideSlugs: ["best-4k-projector-for-daylight-viewing","best-4k-projector-for-short-throw-setups","best-av-receiver-for-4k-120hz-passthrough","best-video-doorbell-under-100"],
    buyingCriteria: [],
  },
  {
    title: "Best Video Doorbells Under $100 (2026)",
    slug: "best-video-doorbell-under-100",
    categorySlug: "smart-home",
    subcategorySlug: "",
    description: "Under $100 buys good hardware and almost never buys free recording. Here is which doorbells keep their footage without a plan and which quietly do not.",
    mainKeyword: "video doorbell under $100",
    subKeywords: ["video doorbell under $100","video doorbell under $100 guide","best video doorbell under $100"],
    heroImage: "https://m.media-amazon.com/images/I/41CG141hLBL._SL500_.jpg",
    lastUpdated: "2026-12-04",
    author: "Marcus Webb",
    readTime: "15 min",
    recommendedProductIds: [],
    sections: [],
    faq: [],
    relatedGuideSlugs: ["best-4k-projector-for-daylight-viewing","best-4k-projector-for-short-throw-setups","best-av-receiver-for-4k-120hz-passthrough","best-video-doorbell-without-subscription"],
    buyingCriteria: [],
  },
];

