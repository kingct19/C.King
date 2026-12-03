A text loader that cycles braille patterns. Pass `variant` (`breathe`, `orbit`, `wave-rows`, and others) and `speed` (`slow`, `normal`, `fast`).

## Usage

```tsx
import { BrailleLoader } from "@/components/ui/braille-loader";

<BrailleLoader variant="breathe" speed="normal" label="Loading" />
```

When the visitor prefers reduced motion, the loader stays on the first frame.
