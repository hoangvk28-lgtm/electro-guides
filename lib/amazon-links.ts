import { AMAZON_ASSOCIATE_TAG as TAG } from "@/lib/brand";

const search = (q: string) =>
  `https://www.amazon.com/s?k=${encodeURIComponent(q)}&tag=${TAG}`;

export const amazonSearchLinks: Record<string, string> = {
  "audio-video": search("wireless headphones soundbar"),
  "computers-laptops": search("laptop monitor"),
  "networking-storage": search("mesh wifi router"),
  "smart-home": search("smart home plug camera"),
  "home-appliances": search("air purifier"),
  "kitchen-electronics": search("air fryer blender"),
};

export const heroChipLinks = [
  { label: "Audio & Video", href: amazonSearchLinks["audio-video"] },
  { label: "Computers", href: amazonSearchLinks["computers-laptops"] },
  { label: "Smart Home", href: amazonSearchLinks["smart-home"] },
  { label: "Kitchen", href: amazonSearchLinks["kitchen-electronics"] },
];
