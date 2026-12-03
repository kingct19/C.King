import type { SiteNavigationItem } from "@/config/types";

export const navigationConfig = {
  label: "Site navigation",
  menu: "Menu",
  close: "Close navigation",
  search: "Open command palette",
  backToTop: "Back to top",
  githubLabel: "View source on GitHub (opens in a new tab)",
};

export const navigationItems: SiteNavigationItem[] = [
  { id: "home", label: "Home", href: "/", icon: "home", order: 0 },
  { id: "components", label: "Components", href: "/components", icon: "stack", order: 1 },
  { id: "sponsor", label: "Sponsor", href: "/sponsor", icon: "sparkles", order: 2 },
  { id: "projects", label: "Work", href: "/projects", icon: "folder", order: 3 },
  { id: "resume", label: "Resume", href: "/resume", icon: "prompt", order: 4 },
];
