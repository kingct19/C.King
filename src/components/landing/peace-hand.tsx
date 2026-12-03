import Image from "next/image";
import type { CSSProperties } from "react";

import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export function PeaceHand({
  size = 32,
  className,
  style,
}: {
  size?: number | string;
  loading?: "eager" | "lazy";
  className?: string;
  style?: CSSProperties;
  "aria-hidden"?: boolean | "true" | "false";
}) {
  return (
    <Image
      alt=""
      src={siteConfig.personal.avatar.src}
      width={259}
      height={435}
      draggable={false}
      aria-hidden
      className={cn("block max-w-none select-none object-contain", className)}
      style={{ width: "auto", height: size, maxWidth: "none", ...style }}
    />
  );
}
