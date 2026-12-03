"use client";

import type { ComponentType } from "react";
import { Sticker } from "trazo-stickers";

import { componentStickerIds, requireTrazoSticker } from "@/config/trazo";
import type { ComponentIcon } from "@/config/types";

interface TrazoIconProps {
  size?: number | string;
  className?: string;
}

function trazoIcon(id: string): ComponentType<TrazoIconProps> {
  const def = requireTrazoSticker(id);
  function TrazoIcon({ size = 36, className }: TrazoIconProps) {
    const px = typeof size === "number" ? size : 36;
    return (
      <span className={className}>
        <Sticker def={def} size={px} />
      </span>
    );
  }
  TrazoIcon.displayName = `Trazo${id}`;
  return TrazoIcon;
}

const icons = Object.fromEntries(
  Object.entries(componentStickerIds).map(([name, id]) => [name, trazoIcon(id)]),
) as Record<ComponentIcon, ComponentType<TrazoIconProps>>;

export function getComponentIcon(name: ComponentIcon) {
  return icons[name];
}

export function getStickerIcon(id: string) {
  return trazoIcon(id);
}

export function TrazoIcon({
  name,
  size = 36,
  className,
}: TrazoIconProps & { name: ComponentIcon }) {
  const Icon = icons[name];
  return <Icon size={size} className={className} />;
}
