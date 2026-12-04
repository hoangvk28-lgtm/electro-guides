import type {
  GlobalSettings,
  AffiliateSettings,
  FooterSettings,
} from "@/lib/site-settings";
import {
  BRAND_NAME,
  BRAND_TAGLINE,
  DISCLOSURE_SHORT,
  DISCLOSURE_FULL,
  AMAZON_ASSOCIATE_TAG,
} from "@/lib/brand";

// ── Defaults ─────────────────────────────────────────────────────────────────
// Static-export build: these ARE the live settings. Edit them here.

export const DEFAULT_GLOBAL_SETTINGS: GlobalSettings = {
  siteName: BRAND_NAME,
  siteTagline: BRAND_TAGLINE,
  header: {
    logoText: BRAND_NAME,
    showDealsButton: false,
    dealsButtonText: "",
  },
};

export const DEFAULT_AFFILIATE_SETTINGS: AffiliateSettings = {
  disclosureShort: DISCLOSURE_SHORT,
  disclosureFull: DISCLOSURE_FULL,
  disclosureBannerText:
    "We may earn a commission when you buy through Amazon links. Our recommendations are based on published specs, manufacturer documentation and clear comparison criteria.",
  amazonTag: AMAZON_ASSOCIATE_TAG,
};

export const DEFAULT_FOOTER_SETTINGS: FooterSettings = {
  description:
    "Independent, spec-driven buying guides for audio, video, computing, networking, smart home and appliances. No sponsored rankings.",
  copyrightText: `${BRAND_NAME}. All rights reserved.`,
  showAffiliateDisclosure: true,
};

// ── Public helpers ───────────────────────────────────────────────────────────

export async function getPublicGlobalSettings(): Promise<GlobalSettings> {
  return DEFAULT_GLOBAL_SETTINGS;
}

export async function getPublicAffiliateSettings(): Promise<AffiliateSettings> {
  return DEFAULT_AFFILIATE_SETTINGS;
}

export async function getPublicFooterSettings(): Promise<FooterSettings> {
  return DEFAULT_FOOTER_SETTINGS;
}
