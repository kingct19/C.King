"use client";

import { useState } from "react";
import { Sticker } from "trazo-stickers";

import { stackStickers } from "@/config/trazo";

export function StackSticker() {
  const [index, setIndex] = useState(0);
  const current = stackStickers[index];
  const next = stackStickers[(index + 1) % stackStickers.length];

  return (
    <button
      type="button"
      className="inline-flex items-center gap-2 rounded-full border border-dashed bg-background px-2 py-1 text-muted-foreground outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-primary"
      aria-label={`Swap the ${current.name} sticker for the ${next.name}`}
      onClick={() => setIndex((value) => (value + 1) % stackStickers.length)}
    >
      <Sticker def={current} size={22} rotate={-8} title={current.name} />
      <span className="font-mono text-[11px] tracking-wide">Swap</span>
    </button>
  );
}
