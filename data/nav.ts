export interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string; description?: string }[];
}

export const mainNav: NavItem[] = [
  { label: "Audio & Video", href: "/categories/audio-video" },
  { label: "Computers", href: "/categories/computers-laptops" },
  { label: "Networking", href: "/categories/networking-storage" },
  { label: "Smart Home", href: "/categories/smart-home" },
  { label: "Appliances", href: "/categories/home-appliances" },
  { label: "Kitchen", href: "/categories/kitchen-electronics" },
  { label: "How We Rate", href: "/how-we-review" },
];

export const footerNav = {
  categories: [
    { label: "Audio & Video", href: "/categories/audio-video" },
    { label: "Computers & Laptops", href: "/categories/computers-laptops" },
    { label: "Networking & Storage", href: "/categories/networking-storage" },
    { label: "Smart Home", href: "/categories/smart-home" },
    { label: "Home Appliances", href: "/categories/home-appliances" },
    { label: "Kitchen Electronics", href: "/categories/kitchen-electronics" },
  ],
  company: [
    { label: "How We Rate", href: "/how-we-review" },
    { label: "About", href: "/about-us" },
    { label: "All Guides", href: "/guide" },
    { label: "Contact", href: "/contact" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Affiliate Disclosure", href: "/affiliate-disclosure" },
    { label: "Terms of Use", href: "/terms-of-use" },
  ],
};
