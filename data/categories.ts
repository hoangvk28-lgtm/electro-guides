export interface Category {
  slug: string;
  name: string;
  description: string;
  shortDescription: string;
  icon: string;
  color: string;
  subcategories: string[];
}

export const categories: Category[] = [
  {
    slug: "audio-video",
    name: "Audio & Video",
    description:
      "Headphones, earbuds, soundbars, bookshelf speakers, TVs and projectors, compared on driver size and frequency range, measured battery life, codec and HDMI version support, panel type and real brightness rather than the dynamic figure on the box.",
    shortDescription: "Headphones, earbuds, soundbars, speakers, TVs and projectors.",
    icon: "Audio",
    color: "#1E6FD9",
    subcategories: [],
  },
  {
    slug: "computers-laptops",
    name: "Computers & Laptops",
    description:
      "Laptops, desktops, monitors, keyboards and mice, judged on sustained performance rather than peak clocks, panel resolution and refresh rate, port selection, upgradeable memory and storage, and how long the chassis and battery stay serviceable.",
    shortDescription: "Laptops, desktops, monitors, keyboards and mice.",
    icon: "Computer",
    color: "#16202E",
    subcategories: [],
  },
  {
    slug: "networking-storage",
    name: "Networking & Storage",
    description:
      "Routers, mesh systems, switches, external drives, SSDs and NAS boxes, explained in terms of real coverage area and backhaul, wired port speed, sustained write rates after cache, firmware support window and what the warranty actually covers.",
    shortDescription: "Routers, mesh WiFi, switches, SSDs, drives and NAS.",
    icon: "Network",
    color: "#1E6FD9",
    subcategories: [],
  },
  {
    slug: "smart-home",
    name: "Smart Home",
    description:
      "Smart plugs, cameras, video doorbells, hubs, smart lighting and robot vacuums, compared on which ecosystems and protocols they join, whether they work without a subscription or a cloud account, local storage options and power requirements.",
    shortDescription: "Plugs, cameras, doorbells, hubs, lighting and robot vacuums.",
    icon: "SmartHome",
    color: "#16202E",
    subcategories: [],
  },
  {
    slug: "home-appliances",
    name: "Home Appliances",
    description:
      "Air purifiers, fans, humidifiers, dehumidifiers, vacuums and irons, rated on airflow and coverage figures against room size, filter and consumable cost over a year, measured noise at each speed, and the parts a buyer can replace.",
    shortDescription: "Purifiers, fans, humidifiers, dehumidifiers and vacuums.",
    icon: "Appliance",
    color: "#1E6FD9",
    subcategories: [],
  },
  {
    slug: "kitchen-electronics",
    name: "Kitchen Electronics",
    description:
      "Air fryers, blenders, coffee makers, kettles, toaster ovens and food processors, compared on usable capacity rather than marketing capacity, motor and element wattage, how the parts clean, and whether the gasket, carafe and basket can be bought separately.",
    shortDescription: "Air fryers, blenders, coffee makers and food processors.",
    icon: "Kitchen",
    color: "#16202E",
    subcategories: [],
  },
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}
