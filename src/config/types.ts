import type { MetadataRoute } from "next";
import type { ComponentType, SVGProps } from "react";

export type SectionId =
  | "socials"
  | "skills"
  | "components"
  | "about"
  | "testimonials"
  | "projects"
  | "experience"
  | "services"
  | "workflow"
  | "github"
  | "bookmarks"
  | "bookshelf"
  | "certifications"
  | "sponsors"
  | "insights"
  | "contact";

export interface SectionFlags {
  [key: string]: boolean;
}

export interface InsightPoint {
  date: string;
  visitors: number;
  pageviews: number;
}

export interface InsightSummary {
  visitors: number;
  sessions: number;
  pageviews: number;
  averageEngagedSeconds: number | null;
}

export interface InsightReport {
  points: InsightPoint[];
  summary: InsightSummary;
  previous: InsightSummary;
}

export interface SectionNoteConfig {
  text: string;
  side: "left" | "right";
}

export interface SiteMetaConfig {
  url: string;
  title: string;
  titleTemplate: string;
  shortTitle: string;
  description: string;
  keywords: string[];
  authors: Array<{ name: string; url: string }>;
  creator: string;
  publisher: string;
  classification: string;
  category: string;
  locale: string;
  ogImage: {
    url: string;
    width: number;
    height: number;
    alt: string;
  };
  twitterCreator: string;
  icon: string;
  appleIcon: string;
  googleVerification: string;
  manifest?: MetadataRoute.Manifest;
  robots?: MetadataRoute.Robots;
}

export interface PersonalInfo {
  fullName: string;
  firstName: string;
  avatar: {
    src: string;
    alt: string;
    fallback: string;
  };
  location: {
    label: string;
    timeZone: string;
  };
  githubUsername: string;
}

export interface HeroConfig {
  greeting: string;
  waveEmoji: string | React.ElementType;
  headlineBefore: string;
  highlightedPhrases: [string, string];
  headlineAfter: string;
  description: string;
  descriptionHighlight: string;
}

export interface ProfileBannerSticker {
  id: "notebook" | "keyboard" | "plane" | "coffee";
  src: string;
  alt: string;
  label: string;
  tilt: number;
  order: number;
  soundSrc?: string;
}

export interface AboutConfig {
  title: string;
  body: string;
}

export interface FooterConfig {
  quote: string;
  attribution: string;
  credit: string;
  artwork: {
    src: string;
    width: number;
    height: number;
  };
}

export type AboutGreetings = Record<"morning" | "afternoon" | "evening", string>;

export interface AboutItem {
  id: string;
  lead: string;
  illustration: "browser" | "notebook" | "plane";
  body: string;
}

export type SkillCategory =
  | "language"
  | "frontend"
  | "backend"
  | "workflow-ai";

export interface SkillCategoryConfig {
  id: SkillCategory;
  label: string;
}

export interface SkillItem {
  id: string;
  name: string;
  icon: SkillIcon;
  category: SkillCategory;
  order: number;
  enabled?: boolean;
}

export type SkillIcon =
  | "nextjs"
  | "react"
  | "typescript"
  | "javascript"
  | "tailwind"
  | "ai-sdk"
  | "shadcn"
  | "better-auth"
  | "prisma"
  | "trpc"
  | "tanstack"
  | "claude"
  | "cursor";

export interface SocialLink {
  id: string;
  platform: string;
  handle: string;
  href?: string;
  icon: SocialIcon;
  order: number;
  enabled?: boolean;
  action?: "copy" | "external" | "mailto";
  copyValue?: string;
  shortcutKey?: string;
  tooltipDefault?: string;
}

export type SocialIcon =
  | "github"
  | "x"
  | "peerlist"
  | "discord"
  | "gmail"
  | "reddit"
  | "linkedin"
  | "instagram"
  | "globe"
  | "google-meet";

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  avatar: string;
  image: string;
  href?: string;
  order: number;
  enabled?: boolean;
}

export interface ProjectMetric {
  icon: "users" | "chart";
  label: string;
}

/** Stored lifecycle. "new" is not stored — it is shown for the first 30 days after createdAt. */
export type ProjectLifecycle = "building" | "shipped";

export type ProjectStatus = ProjectLifecycle | "new";

export interface Project {
  id: string;
  title: string;
  description: string;
  content?: string;
  image: string;
  imageAlt: string;
  href?: string;
  liveUrl?: string;
  githubUrl?: string;
  /** ISO date (YYYY-MM-DD). Work is sorted by this, and the "new" badge expires 30 days later. */
  createdAt: string;
  year: number;
  status: ProjectLifecycle;
  category: string;
  tags: string[];
  metrics?: ProjectMetric[];
  /** Tiebreaker when two projects share a createdAt date. Lower comes first. */
  order: number;
  enabled?: boolean;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  companyUrl?: string;
  period: string;
  summary: string;
  highlights?: string[];
  skills?: string[];
  order: number;
  enabled?: boolean;
}

export interface ListSectionConfig {
  title: string;
  items: string[];
}

export type WorkflowIcon = "scope" | "communication" | "handoff";

export interface WorkflowItem {
  label: string;
  description: string;
  icon?: WorkflowIcon;
}

export interface PricingAnchor {
  label: string;
  value: string;
  note: string;
}

export interface ContactConfig {
  title: string;
  description: string;
  pricing: PricingAnchor[];
  channels: SocialLink[];
}

export type LinkCardIcon = ComponentType<
  SVGProps<SVGSVGElement> & {
    size?: number | string;
    color?: string;
  }
>;

export interface BookmarksConfig {
  title: string;
  items: Bookmark[];
}

export interface CertificationsConfig {
  title: string;
  items: Certification[];
}

export interface Bookmark {
  id: string;
  url: string;
  title: string;
  domain: string;
  icon?: LinkCardIcon;
}

export interface Book {
  id: string;
  title: string;
  author: string;
  cover: { src: string; width: number; height: number; alt: string };
  sourceUrl: string;
  coverSourceUrl: string;
  spine: {
    src: string;
    height: number;
    width: number;
    sourceUrl?: string;
  };
  order: number;
  enabled?: boolean;
}

export interface Certification {
  id: string;
  url: string;
  title: string;
  domain: string;
  date?: string;
  icon?: LinkCardIcon;
}

export interface Sponsor {
  id: string;
  name: string;
  date?: string;
  url?: string;
  logo?: string;
  /** Hover note, used for credits that are not paid seats. */
  note?: string;
  seat?: number;
  order: number;
  enabled?: boolean;
  paymentId?: string;
  claimed?: boolean;
}

export interface SponsorTier {
  id: string;
  name: string;
  price: number;
  duration: string;
  description: string;
  perks: string[];
  featured?: boolean;
  order: number;
  enabled?: boolean;
}

export interface SponsorsSectionConfig {
  label: string;
  heading: string;
  description: string;
  thanks: string;
  supportLabel: string;
  supportNote: string;
  tiers: SponsorTier[];
}

export interface SponsorSupportLink {
  id: string;
  label: string;
  href: string;
  icon: "mail" | "github" | "coffee";
  order: number;
  enabled?: boolean;
}

export interface SponsorPagePoint {
  label: string;
  description: string;
}

export interface SponsorPageConfig {
  title: string;
  tagline: string;
  description: string;
  mascotCaption: string;
  whyHeading: string;
  why: SponsorPagePoint[];
  tierHeading: string;
  stepsHeading: string;
  steps: SponsorPagePoint[];
  ctaHeading: string;
  ctaDescription: string;
}

export type ComponentIcon =
  | "press-button"
  | "usage"
  | "bookshelf"
  | "home"
  | "testimonial"
  | "reactions"
  | "todo"
  | "globe"
  | "terminal"
  | "git"
  | "folder"
  | "blur"
  | "slider"
  | "carousel"
  | "theme"
  | "appearance"
  | "pills"
  | "channels"
  | "rail"
  | "bars"
  | "command"
  | "sparkles"
  | "prompt"
  | "models"
  | "stack"
  | "status"
  | "snake"
  | "rolodex"
  | "overlay"
  | "banner"
  | "alert"
  | "webcam"
  | "transition";

export interface ComponentDoc {
  id: string;
  title: string;
  description: string;
  summary?: string;
  icon: ComponentIcon;
  demoPath: string;
  docPath: string;
  order: number;
  enabled?: boolean;
  new?: boolean;
}

export interface PlaygroundPalette {
  id: string;
  label: string;
  colors: string[];
}

export type PlaygroundControl =
  | {
      kind: "palette";
      key: string;
      label?: string;
      default: string;
    }
  | {
      kind: "slider";
      key: string;
      label: string;
      min: number;
      max: number;
      step: number;
      default: number;
      format?: (value: number) => string;
    }
  | {
      kind: "toggle";
      key: string;
      label: string;
      description?: string;
      default: boolean;
    }
  | {
      kind: "segmented";
      key: string;
      label: string;
      options: Array<{ value: string; label: string }>;
      default: string;
    };

export type PlaygroundValues = Record<string, string | number | boolean>;

export interface PlaygroundSchema {
  componentName: string;
  controls: PlaygroundControl[];
  omitFromSnippet?: string[];
  resolve: (
    values: PlaygroundValues,
    palette: PlaygroundPalette,
  ) => Record<string, unknown>;
}

export interface SiteNavigationItem {
  id: string;
  label: string;
  href: string;
  icon: ComponentIcon;
  order: number;
}

export interface PortfolioConfig {
  meta: SiteMetaConfig;
  personal: PersonalInfo;
  sectionOrder: SectionId[];
  sectionFlags: Record<SectionId, boolean>;
  bookmarks: BookmarksConfig;
  certifications: CertificationsConfig;
  banner: {
    imageSrc: string;
    imageAlt: string;
    openSourceUrl: string;
    openSourceTooltip: string;
    themeToggleLabel: string;
    themeShortcut: string;
    themeTooltip: string;
    switchAudioSrc: string;
  };
  about: AboutConfig;
  services: ListSectionConfig;
  workflow: {
    title: string;
    items: WorkflowItem[];
  };
  contact: ContactConfig;
}
