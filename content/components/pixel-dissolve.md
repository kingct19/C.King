A checkerboard dither for the bottom edge of a fixed band. The squares use the muted token, so the fade follows light and dark.

## Usage

```tsx
import { PixelDissolve } from "@/components/ui/pixel-dissolve";

<PixelDissolve height="40px" />
```

`height` sets the band. The mask steps through five alpha levels, and each step lines up with the 4px checker cell.
