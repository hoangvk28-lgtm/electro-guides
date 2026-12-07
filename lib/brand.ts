// ─── Central brand configuration ──────────────────────────────────────────────
export const BRAND_NAME = "ElectroGuides";
export const BRAND_TAGLINE = "Electronics, judged on the specs that decide performance.";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ?? "https://www.electroguides.com";

export const SITE_DESCRIPTION =
  "Independent buying guides for audio, TVs, computers, networking, smart home and home appliances. ElectroGuides compares measured specs, connectivity, build and support life.";

export const CONTACT_EMAIL = "hello@electroguides.com";
export const SOCIAL_LINKS: { platform: string; url: string }[] = [];

// The tag written into every published affiliate link. Every other place that
// needs the tag imports this constant: lib/amazon-links.ts, lib/affiliate.ts,
// lib/public-settings.ts, the privacy policy, the affiliate disclosure and
// RichGuidePage. The build scripts read SITE_AMAZON_TAG from .env.local and
// fall back to this same string. AMAZON_PARTNER_TAG is a different tag on
// purpose: it belongs to the account that issued the Creators API credentials
// and must not be changed here.
export const AMAZON_ASSOCIATE_TAG = "electroguides-amz-20";

export const AUDIENCE_DESCRIPTION =
  "People who want to know what a spec sheet actually means before they spend: remote workers kitting out a desk, families upgrading a living room, and anyone tired of marketing numbers with no measurement behind them.";

export const CONTENT_PILLARS = [
  { label: "Audio & Video", slug: "audio-video" },
  { label: "Computers & Laptops", slug: "computers-laptops" },
  { label: "Networking & Storage", slug: "networking-storage" },
  { label: "Smart Home", slug: "smart-home" },
  { label: "Home Appliances", slug: "home-appliances" },
  { label: "Kitchen Electronics", slug: "kitchen-electronics" },
] as const;

// ─── ElectroGuides Performance Score methodology ─────────────────────────────
export const RATING_CRITERIA = [
  { label: "Measured Performance", weight: 30 },
  { label: "Features and Connectivity", weight: 20 },
  { label: "Build Quality and Materials", weight: 20 },
  { label: "Daily Usability", weight: 15 },
  { label: "Support Life and Repairability", weight: 10 },
  { label: "Value for Money", weight: 5 },
] as const;

export const DISCLOSURE_SHORT =
  "ElectroGuides is reader-supported. When you buy through links on our site, we may earn an affiliate commission at no additional cost to you.";

export const DISCLOSURE_FULL =
  "ElectroGuides participates in affiliate programs, including the Amazon Services LLC Associates Program, an affiliate advertising program designed to provide a means for sites to earn advertising fees by advertising and linking to Amazon.com. When you click a product link and make a purchase, we may earn a small commission at no additional cost to you. Our recommendations are based on hands-on use by our in-house team, read against published specifications, manufacturer documentation and patterns in verified buyer feedback. Our editorial opinions are independent and are never influenced by affiliate relationships.";
