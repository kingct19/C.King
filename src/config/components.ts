import type { ComponentDoc } from "./types";

/** Home page teaser for the /components showcase. */
export const componentsSectionConfig = {
  title: "Components",
  /** How many registry entries the home page previews before "See all". */
  previewCount: 4,
  seeMoreLabel: "See all",
  /** Copy for the suggestion entry point, dialog, and submit feedback. */
  suggestion: {
    cardTitle: "Suggest a component",
    cardDescription: "The next block lands in this slot. Tell it what to be.",
    title: "Suggest a component",
    description:
      "Describe the component you want. References and images help it get built.",
    ideaLabel: "Component idea",
    ideaPlaceholder:
      "A command menu with nested pages, recent actions and keyboard navigation.",
    ideaTooShortMessage: "Describe the component in at least 20 characters.",
    referencesLabel: "References",
    referencesPlaceholder:
      "Links to similar components, docs, or demos. One per line.",
    imagesLabel: "Images",
    imagesButton: "Add images or drop them here",
    imagesHint: "PNG, JPG, or WebP. Up to 3 files, 1.5 MB each.",
    removeImageLabel: "Remove image",
    nameLabel: "X handle",
    namePlaceholder: "yourhandle",
    nameRequiredMessage: "Add your X handle so we can reach you about progress.",
    submitLabel: "Send suggestion",
    submittingLabel: "Sending suggestion...",
    successTitle: "Suggestion received",
    successDescription: "It is on the bench for review.",
    successFollowUp: "We will contact you about progress at @{handle}.",
    errorDescription: "The suggestion could not be sent. Try again.",
    rateLimitMessage: "Too many suggestions right now. Try again later.",
    unavailableMessage: "The suggestion box is not set up yet.",
    cancelLabel: "Cancel",
    doneLabel: "Done",
  },
};

export const componentsPageBenefits = [
  {
    icon: "heart",
    title: "Built for interaction",
    description: "Try the motion and details in the live demos.",
  },
  {
    icon: "terminal",
    title: "Install with shadcn",
    description: "Add a component from this registry with one command.",
  },
  {
    icon: "code",
    title: "Source you can edit",
    description: "Edit the component files directly in your project.",
  },
  {
    icon: "sparkle",
    title: "Docs for your agent",
    description: "Copy the Markdown docs or a prompt for your agent.",
  },
] as const;

export const componentRegistry: ComponentDoc[] = [
  {
    id: "pixel-dissolve",
    title: "Pixel dissolve",
    summary: "A dithered fade where content dissolves into the edge of the page.",
    description:
      "A checkerboard dither that follows the muted token in light and dark. Place it on the bottom edge of a fixed band.",
    icon: "blur",
    demoPath: "src/app/(site)/components/[id]/demos/pixel-dissolve-demo.tsx",
    docPath: "content/components/pixel-dissolve.md",
    order: 0,
    enabled: true,
  },
  {
    id: "braille-loader",
    title: "Braille loader",
    summary: "A text loader that cycles braille patterns.",
    description:
      "A braille pattern loader with breathe, orbit, and other variants. Reduced motion keeps the first frame.",
    icon: "terminal",
    demoPath: "src/app/(site)/components/[id]/demos/braille-loader-demo.tsx",
    docPath: "content/components/braille-loader.md",
    order: 1,
    enabled: true,
  },
];

export function findComponent(id: string): ComponentDoc | undefined {
  return componentRegistry
    .filter((c) => c.enabled !== false)
    .find((c) => c.id === id);
}

export function getEnabledComponents(): ComponentDoc[] {
  return [...componentRegistry]
    .filter((c) => c.enabled !== false)
    .sort((a, b) => a.order - b.order);
}
