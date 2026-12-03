"use client";

import { Sticker } from "trazo-stickers";

import { requireTrazoSticker } from "@/config/trazo";

const mascots = [
  "heart-cat",
  "flower-yellow",
  "starfish",
  "rocket",
  "red-crab",
] as const;

export function AboutMascots() {
  return (
    <ul className="flex items-end gap-3 px-6 pb-2" aria-label="Mascots">
      {mascots.map((id, index) => (
        <li key={id}>
          <Sticker
            def={requireTrazoSticker(id)}
            size={index === 0 ? 56 : 44}
            rotate={index % 2 === 0 ? -8 : 6}
          />
        </li>
      ))}
    </ul>
  );
}
