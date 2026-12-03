"use client";

import { BrailleLoader } from "@/components/ui/braille-loader";

export function BrailleLoaderDemo() {
  return (
    <div className="flex w-full max-w-lg items-center justify-center gap-10 py-6">
      <BrailleLoader variant="breathe" label="Loading" />
      <BrailleLoader variant="orbit" label="Loading" />
    </div>
  );
}
