"use client";

import { Sticker } from "trazo-stickers";

import { requireTrazoSticker } from "@/config/trazo";

const stickers = [
  requireTrazoSticker("flower-yellow"),
  requireTrazoSticker("starfish"),
  requireTrazoSticker("red-crab"),
] as const;

export function TrazoColophon() {
  return (
    <a
      href="https://trazo.akoder.xyz"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Stickers by Trazo, opens in a new tab"
      className="group/trazo inline-flex h-9 items-center gap-2 rounded-full border border-dashed bg-muted/40 pr-3.5 pl-2.5 text-[13px] font-medium"
    >
      <span aria-hidden="true" className="flex items-center -space-x-1.5">
        {stickers.map((sticker, index) => (
          <Sticker
            key={sticker.id}
            def={sticker}
            size={18}
            rotate={index === 0 ? -12 : index === 2 ? 12 : 0}
          />
        ))}
      </span>
      Stickers by Trazo
    </a>
  );
}
