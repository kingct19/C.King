import { PixelDissolve } from "@/components/ui/pixel-dissolve";

export function PixelDissolveDemo() {
  return (
    <div className="relative h-48 w-full max-w-lg overflow-hidden rounded-lg border bg-card">
      <div className="space-y-2 p-6">
        <p className="text-sm font-medium">Scroll content</p>
        <p className="max-w-sm text-xs leading-relaxed text-muted-foreground">
          The checkerboard thickens toward the bottom edge, so the panel fades
          into the page instead of ending on a hard line.
        </p>
      </div>
      <PixelDissolve height="72px" />
    </div>
  );
}
