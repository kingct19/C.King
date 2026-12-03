import { findSticker, type StickerDef } from "trazo-stickers/svg";

import type { ComponentIcon } from "@/config/types";

const STACK_STICKER_IDS = [
  "iced-coffee",
  "mechanical-keyboard",
  "paper-plane",
  "rocket",
  "heart-cat",
] as const;

const ACTIVITY_STICKER_IDS = [
  "iced-coffee",
  "mechanical-keyboard",
  "paper-plane",
  "rocket",
  "starfish",
  "book-stack",
  "trophy",
  "headphones",
] as const;

function requireSticker(id: string): StickerDef {
  const sticker = findSticker(id);
  if (!sticker) {
    throw new Error(`Unknown Trazo sticker: ${id}`);
  }
  return sticker;
}

export const stackStickers: readonly StickerDef[] =
  STACK_STICKER_IDS.map(requireSticker);

export const activityStickers: readonly StickerDef[] =
  ACTIVITY_STICKER_IDS.map(requireSticker);

export function requireTrazoSticker(id: string): StickerDef {
  return requireSticker(id);
}

/** Every illustrated mark on the site points at a Trazo sticker id. */
export const componentStickerIds = {
  "press-button": "asterisk",
  usage: "trophy",
  bookshelf: "book-stack",
  home: "solid-star",
  testimonial: "speech-bubble",
  reactions: "heart-burst",
  todo: "checkmark",
  globe: "earth",
  terminal: "crt-monitor",
  git: "floppy-disk",
  folder: "school-backpack",
  blur: "puffy-cloud",
  slider: "dotted-trail",
  carousel: "vinyl-record",
  theme: "crescent-moon",
  appearance: "sun-burst",
  pills: "game-coin-stack",
  channels: "speech-bubble",
  rail: "wooden-ruler",
  bars: "game-xp-badge",
  stack: "stacked-cats",
  command: "mechanical-keyboard",
  sparkles: "sparkle-four",
  prompt: "yellow-pencil",
  models: "wired-mouse",
  status: "checkmark",
  snake: "sleepy-fox",
  rolodex: "spiral-notebook",
  overlay: "corner-brackets",
  banner: "torn-masking-tape",
  alert: "exclamation-mark",
  webcam: "instant-camera",
  transition: "paper-plane",
} as const satisfies Record<ComponentIcon, string>;
