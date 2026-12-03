"use client";

import { siteConfig } from "@/config/site";
import { requireTrazoSticker } from "@/config/trazo";
import type { WorkflowIcon } from "@/config/types";
import { AccordionSection } from "@/components/ui/accordion-section";
import { Sticker } from "trazo-stickers";

const workStickerIds = {
  scope: "crosshair-burst",
  communication: "speech-bubble",
  handoff: "paper-plane",
} as const satisfies Record<WorkflowIcon, string>;

const workIcons: Record<WorkflowIcon, React.ReactElement> = {
  scope: <Sticker def={requireTrazoSticker(workStickerIds.scope)} size={28} />,
  communication: (
    <Sticker def={requireTrazoSticker(workStickerIds.communication)} size={28} />
  ),
  handoff: <Sticker def={requireTrazoSticker(workStickerIds.handoff)} size={28} />,
};

export function HowIWork() {
  return (
    <AccordionSection title={siteConfig.workflow.title}>
      <div className="px-6 flex flex-col gap-4">
        <ul className="space-y-2.5 text-sm text-muted-foreground">
          {siteConfig.workflow.items.map((item) => (
            <li key={item.label} className="flex items-start gap-3">
              {item.icon && (
                <span className="mt-0.5 shrink-0" aria-hidden="true">
                  {workIcons[item.icon]}
                </span>
              )}
              <span>
                <span className="font-medium text-foreground font-sans">
                  {item.label}:
                </span>{" "}
                {item.description}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </AccordionSection>
  );
}
