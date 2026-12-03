import Link from "next/link";

import { TrazoIcon } from "@/components/showcase/trazo-component-icon";
import type { ComponentDoc } from "@/config/types";

export function ComponentsCatalog({
  components,
}: {
  components: ComponentDoc[];
}) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2">
      {components.map((component) => {
        return (
          <Link
            key={component.id}
            href={`/components/${component.id}`}
            className="group/component-card relative flex items-stretch border-b sm:border-b-0"
          >
            <div className="relative z-10 flex h-full w-full items-center gap-4 px-4 py-5 transition-colors hover:bg-muted/10">
              <TrazoIcon
                name={component.icon}
                size={36}
                className="micro-transition size-9 shrink-0 motion-safe:pointer-fine:group-hover/component-card:[transform:translateY(-2px)_rotate(6deg)]"
              />
              <div className="flex min-w-0 grow flex-col">
                <div className="flex items-center gap-1.5">
                  <h3 className="truncate text-sm font-medium tracking-tight text-foreground">
                    {component.title}
                  </h3>
                  {component.new ? (
                    <span className="shrink-0 rounded-full bg-primary px-1.5 py-0.5 font-mono text-[9px] leading-3 font-medium text-primary-foreground">
                      New
                    </span>
                  ) : null}
                </div>
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                  {component.summary ?? component.description}
                </p>
              </div>
            </div>
            <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-muted-foreground/5" />
            <div className="blueprint-bg pointer-events-none absolute inset-0 opacity-50 transition-opacity group-hover/component-card:opacity-100" />
          </Link>
        );
      })}
    </div>
  );
}
