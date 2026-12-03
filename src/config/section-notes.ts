import type { SectionId, SectionNoteConfig } from "@/config/types";

export const sectionNotes: Partial<Record<SectionId, SectionNoteConfig>> = {
  insights: {
    text: "Visitors and\nviews, plus GitHub",
    side: "right",
  },
  components: {
    text: "Copy, paste,\nmake it yours",
    side: "right",
  },
  projects: {
    text: "Shipped from zero\nto production",
    side: "right",
  },
  about: {
    text: "Ask the AI\nanything below",
    side: "left",
  },
  testimonials: {
    text: "Words I keep\nin mind",
    side: "left",
  },
  bookshelf: {
    text: "Books I keep\ncoming back to",
    side: "right",
  },
};
