// ─── Site settings types ──────────────────────────────────────────────────────
// Static-export build: there is no CMS. These are plain types for the default
// settings objects in lib/public-settings.ts. Edit the defaults there to change
// homepage / header / footer copy.

export interface GlobalSettings {
  siteName: string;
  siteTagline: string;
  header: { logoText: string; showDealsButton: boolean; dealsButtonText: string };
}

export interface AffiliateSettings {
  disclosureShort: string;
  disclosureFull: string;
  disclosureBannerText: string;
  amazonTag: string;
}

export interface FooterSettings {
  description: string;
  copyrightText: string;
  showAffiliateDisclosure: boolean;
}
