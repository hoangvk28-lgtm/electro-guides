import { AMAZON_ASSOCIATE_TAG, DISCLOSURE_SHORT, DISCLOSURE_FULL } from "@/lib/brand";

export const AMAZON_TAG = AMAZON_ASSOCIATE_TAG;

/**
 * Central Amazon URL builder. ASIN is the 10-character product identifier.
 */
export function buildAmazonUrl(asin: string): string {
  return `https://www.amazon.com/dp/${asin}?tag=${AMAZON_TAG}`;
}

export { DISCLOSURE_SHORT, DISCLOSURE_FULL };
