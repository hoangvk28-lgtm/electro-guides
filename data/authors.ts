export interface Author {
  slug: string;
  name: string;
  role: string;
  bio: string;
  longBio: string[];
  avatarUrl?: string;
  coverUrl?: string;
  isPerson?: boolean; // true -> Person schema; false/undefined -> Organization
  expertise: string[];
  focus: { label: string; value: string }[];
  social: { platform: string; url: string; label: string }[];
  editorial: {
    process: string;
    independence: string;
  };
}

// NOTE: every statement here must be factual. Authority on this page comes from
// showing the method in specific detail, not from claimed years of experience,
// certifications, employers or awards. Do not add any of those unless the site
// owner supplies them and they are true: invented credentials are an E-E-A-T
// and FTC risk, and a single unverifiable claim undermines the whole page.
//
// avatarUrl is intentionally empty until the owner supplies a real photo at
// public/authors/<slug>.webp. AuthorAvatar falls back to initials.
export const authors: Author[] = [
  {
    slug: "marcus-webb",
    name: "Marcus Webb",
    role: "Lead Electronics Editor",
    avatarUrl: "",
    coverUrl: "",
    isPerson: true,
    bio: "Marcus Webb leads ElectroGuides' buying guides and the in-house team that puts products through real use. He pairs that time with the gear against manufacturer spec sheets, service manuals, firmware release notes and patterns in verified owner feedback, to turn vague electronics claims into something a buyer can check against their own room, desk and network.",
    longBio: [
      "Marcus Webb is the lead editor behind ElectroGuides' buying guides and runs the in-house team that uses the products before a verdict goes up. Living with a device answers the questions a specification never does: which app logs you out every fortnight, which fan speed is the one you can actually sleep through, which hinge loosens by month six. The other half of the job is reading the parts of a product listing most buyers skip: the sustained write speed after the cache fills rather than the headline sequential figure, which codecs a \"Hi-Res\" badge actually covers, whether an HDMI port is 2.1 at full bandwidth or 2.1 in name only, the real nits a panel holds across a full screen, and the battery life measured at a stated volume rather than the one on the box.",
      "Every guide starts from two questions: what will this device actually do in the room or on the desk it is going into, and how long will it keep doing it? Answering the first means putting published coverage areas, wattages, airflow ratings, resolutions and refresh rates against the space and the hardware a reader already owns, because a mesh system rated for 5,500 square feet in an open plan house behaves very differently through three plaster walls. Answering the second means separating a firmware support window from a hardware warranty, a replaceable filter from a sealed one, and an upgradeable memory slot from soldered memory.",
      "He treats ownership cost as part of the purchase, not an afterthought. That means checking whether filters, gaskets, baskets, carafes and batteries are sold separately or make the unit disposable, whether a camera needs a subscription before it will record anything, what a \"lifetime\" software promise is attached to, and what the warranty excludes: a five-year warranty that covers the compressor while the electronics carry one year is a different promise from one that covers both.",
      "Where a listing is inconsistent or silent, the guides say so rather than filling the gap with a plausible guess. A missing decibel figure, a coverage area quoted with no air changes per hour, or an energy rating that names no specific programme gets flagged in the copy, because an unverifiable number is information the reader needs about the seller, not about the product.",
    ],
    expertise: [
      "Headphones, speakers and home audio",
      "TVs, projectors and monitors",
      "Laptops, desktops and peripherals",
      "Routers, mesh WiFi and storage",
      "Smart home devices and ecosystems",
      "Air treatment, vacuums and kitchen electronics",
    ],
    focus: [
      { label: "Role", value: "Lead Electronics Editor" },
      { label: "Covers", value: "Audio, video, computing, networking, smart home and appliances" },
      { label: "Method", value: "Hands-on use by the in-house team, read against spec sheets and manuals" },
      { label: "Standard", value: "Published measurement conditions over marketing labels" },
    ],
    social: [],
    editorial: {
      process:
        "Each guide starts with the team using the products, then compares current models side by side on their published measurements, materials, connectivity and documentation, and maps every pick to the rooms, networks, workloads and budgets it genuinely suits. Picks are ranked against fixed criteria that are the same in every guide, and any claim a listing cannot support is flagged in the copy rather than repeated.",
      independence:
        "Rankings are never sold and no brand sees a guide before it publishes. ElectroGuides earns affiliate commissions through Amazon links, and commission rates play no part in which product is recommended, how it is ranked, or what its drawbacks section says.",
    },
  },
];

export const DEFAULT_AUTHOR_SLUG = "marcus-webb";
export const DEFAULT_AUTHOR_NAME = "Marcus Webb";

export function getAuthorBySlug(slug: string): Author | undefined {
  return authors.find((a) => a.slug === slug);
}

export function getAuthorByName(name: string): Author | undefined {
  return authors.find((a) => a.name.toLowerCase() === name.toLowerCase());
}

export function getDefaultAuthor(): Author {
  return authors.find((a) => a.slug === DEFAULT_AUTHOR_SLUG)!;
}

export function authorToSlug(name: string): string {
  const match = getAuthorByName(name);
  if (match) return match.slug;
  return name.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "");
}
