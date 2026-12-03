import type { AboutItem } from "@/config/types";
import { requireTrazoSticker } from "@/config/trazo";
import { Sticker } from "trazo-stickers";

const illustrationStickers = {
  browser: "crt-monitor",
  notebook: "spiral-notebook",
  plane: "paper-plane",
} as const satisfies Record<AboutItem["illustration"], string>;

/** Small Trazo stickers that sit on the text baseline. */
export function AboutIllustration({
  kind,
}: {
  kind: AboutItem["illustration"];
}) {
  return (
    <span className="mx-0.5 inline-flex h-8 w-8 align-[-0.55em]">
      <Sticker
        def={requireTrazoSticker(illustrationStickers[kind])}
        size={32}
      />
    </span>
  );
}
