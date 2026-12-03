"use client";

import dynamic from "next/dynamic";
import type { ComponentType } from "react";
import { Skeleton } from "@/components/ui/skeleton";

/**
 * One chunk per demo. These used to be static imports, which meant every
 * detail page and the card-view catalog downloaded all of them, so viewing
 * "mode-toggler" also pulled in matter-js, cmdk, react-markdown and every
 * other demo's dependency graph.
 *
 * Server rendering stays on: the demos are client components that are already
 * SSR'd on first paint, so this only moves their JavaScript into separate
 * chunks and keeps the loading fallback for when a chunk is still in flight.
 */
const DEMOS: Record<string, ComponentType<Record<string, unknown>>> = {
  "pixel-dissolve": demoChunk(() =>
    import("@/app/(site)/components/[id]/demos/pixel-dissolve-demo").then(
      (m) => m.PixelDissolveDemo as ComponentType<Record<string, unknown>>,
    ),
  ),
  "braille-loader": demoChunk(() =>
    import("@/app/(site)/components/[id]/demos/braille-loader-demo").then(
      (m) => m.BrailleLoaderDemo as ComponentType<Record<string, unknown>>,
    ),
  ),
};

/**
 * Loads one demo as its own chunk, with the shared placeholder.
 *
 * The demos that take playground props declare a narrower prop type than the
 * map's `Record<string, unknown>`, so the channel is widened here rather than
 * narrowing every demo to an index signature.
 */
function demoChunk(load: () => Promise<ComponentType<Record<string, unknown>>>) {
  return dynamic(load, { loading: DemoFallback });
}

/**
 * Placeholder while a demo chunk is still in flight, either during a
 * client-side navigation or when the card view mounts its demos. Shaped like
 * the demos themselves: a centered block with a bar under it.
 */
function DemoFallback() {
  return (
    <div
      aria-hidden
      className="flex min-h-[180px] w-full flex-col items-center justify-center"
    >
      <div className="flex w-full max-w-[18rem] flex-col items-center gap-3">
        <Skeleton className="h-24 w-full rounded-lg" />
        <Skeleton className="h-2.5 w-24 rounded-full" />
      </div>
    </div>
  );
}

/**
 * Renders one demo. `props` is the live channel used by the detail page's
 * props panel; the home teaser omits it, so the demo keeps the defaults baked
 * into its own signature.
 */
export function ComponentDemo({
  id,
  props,
}: {
  id: string;
  props?: Record<string, unknown>;
}) {
  const Demo = DEMOS[id];

  if (!Demo) {
    return (
      <div className="text-sm text-muted-foreground">
        No demo registered for &ldquo;{id}&rdquo;.
      </div>
    );
  }

  return <Demo {...props} />;
}
