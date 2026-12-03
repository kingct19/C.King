import type {
  Sponsor,
  SponsorPageConfig,
  SponsorSupportLink,
  SponsorTier,
  SponsorsSectionConfig,
} from "@/config/types";
import { OVERVIEW, SITE } from "@/config/site";

export const sponsorTiers: SponsorTier[] = [
  {
    id: "seat",
    name: "Supporter spot",
    price: 5,
    duration: "one-time, permanent",
    description:
      "Five dollars, once. Your name or logo joins the supporters and stays there.",
    perks: [
      "Your name and logo in the supporter list",
      "Link to your site, repo, or profile",
      "Permanent, never rotated out",
    ],
    order: 1,
    enabled: true,
  },
];

export const sponsorsSectionConfig: SponsorsSectionConfig = {
  label: "Supporter",
  heading: "Sponsors",
  description:
    "This site, the components, and the case studies are built in public. The people who back the work show up here.",
  thanks: "Thank you.",
  supportLabel: "Become a supporter",
  supportNote: "Once. Here for good.",
  tiers: sponsorTiers,
};

export const sponsorPageConfig: SponsorPageConfig = {
  title: "Sponsor the work.",
  tagline: "A little support goes a long way.",
  description:
    "The registry, the writeups, and the experiments on this site are built and paid for out of pocket. Five dollars, once, and your name stays with the supporters.",
  mascotCaption: SITE.name,
  whyHeading: "What a seat does",
  why: [
    {
      label: "Keeps it free",
      description:
        "The registry, the writeups, the demos. Seats keep all of it open.",
    },
    {
      label: "Pays the bills",
      description:
        "Domain, hosting, and the tools behind the site. Boring costs, covered on time.",
    },
    {
      label: "Funds the next component",
      description:
        "New blocks and experiments land because someone backed them early.",
    },
  ],
  tierHeading: "One tier, one price",
  stepsHeading: "How it works",
  steps: [
    {
      label: "Take a seat",
      description: "Checkout takes about a minute. $5 once, nothing recurring.",
    },
    {
      label: "Make it yours",
      description: "After payment, add your name, link, and logo.",
    },
    {
      label: "Join the supporters",
      description:
        "Your name joins the supporters on the home page and stays there.",
    },
  ],
  ctaHeading: "Ready when you are.",
  ctaDescription:
    "Checkout opens once a payment key is connected. Until then, email is the direct line.",
};

export const orbitSeatProductId = process.env.DODO_ORBIT_SEAT_PRODUCT_ID ?? "";

export const sponsorSupportLinks: SponsorSupportLink[] = [
  {
    id: "buy-me-a-coffee",
    label: "Buy me a coffee",
    href: "https://buymeacoffee.com/kingchandlz",
    icon: "coffee",
    order: 0,
    enabled: true,
  },
  {
    id: "email",
    label: "Email Chandler",
    href: `mailto:${OVERVIEW.email}`,
    icon: "mail",
    order: 1,
    enabled: true,
  },
  {
    id: "github",
    label: "GitHub",
    href: `https://github.com/${SITE.github.username}`,
    icon: "github",
    order: 2,
    enabled: true,
  },
];

export const sponsorsConfig: Sponsor[] = [
  {
    id: "talvess",
    name: "Talvess",
    url: "https://talvess.app/onboarding?websiteId=9fa93aa6-33ef-4b4b-b48d-5e7cae49251c&step=visit",
    logo: "/sponsors/talvess.svg",
    order: 0,
    enabled: true,
  },
  {
    id: "trazo",
    name: "Trazo",
    url: "https://trazo.akoder.xyz/",
    logo: "/sponsors/trazo.png",
    order: 1,
    enabled: true,
  },
  {
    id: "akoder",
    name: "akoder.xyz",
    url: "https://www.akoder.xyz",
    logo: "/sponsors/akoder.svg",
    note: "Inspiration",
    order: 2,
    enabled: true,
  },
];

export function getAllSponsors(): Sponsor[] {
  return [...sponsorsConfig].sort((a, b) => a.order - b.order);
}

export function getEnabledSponsors(): Sponsor[] {
  return getAllSponsors().filter((sponsor) => sponsor.enabled !== false);
}

export function getEnabledSupportLinks(): SponsorSupportLink[] {
  return sponsorSupportLinks
    .filter((link) => link.enabled !== false)
    .sort((a, b) => a.order - b.order);
}
