# LinkedIn Banner (Footer-Inspired) — Design Spec

**Date:** 2026-10-23
**Status:** Approved for review

## 1. Goal & Context
Create a high-resolution LinkedIn profile banner based on the portfolio's signature `FooterScene` (`src/components/landing/footer-scene.tsx`), delivering both **Dark Mode** (`#141414`) and **Light Mode** (`#ffffff`) PNG exports at standard (`1584 × 396`) and 2x Retina (`3168 × 792`) resolutions under `public/images/linkedin-banner/`.

## 2. Visual & Structural Architecture (Approach 1: Asymmetric Right-Weighted Stage)

LinkedIn's profile avatar overlaps the bottom-left zone of the banner (`x: 0–420px`, `y: 160–396px` at 1x). To keep every typographic and UI element 100% legible on both desktop and mobile while preserving the portfolio's architectural framing:

### A. Canvas & Architectural Framing
- **Dimensions:** `1584 × 396 px` (rendered at `3168 × 792 px` @2x).
- **Frame Gutters (`FrameGutters` motif):**
  - Left gutter (`0–100px`) and right gutter (`1484–1584px`) filled with radial dot-matrix pattern (`14px` grid, subtle muted-foreground dots with a subtle Cobalt Blue `#0095f6` radial glow near the stage).
  - Vertical dashed border lines (`1px dashed`) separating the gutters from the main stage at `x = 100px` and `x = 1484px`, plus a subtle horizontal dashed top rule at `y = 28px`.

### B. Full-Bleed Halftone Pine Forest Panorama (Bottom Layer)
- **Artwork:** `/images/footer-pine-forest.webp` (woodcut/halftone evergreen treeline in deep forest green, cobalt blue, and golden yellow with a thick cream die-cut sticker outline).
- **Placement:** Anchored across the bottom of the stage (`height ~175px` at 1x), seamlessly spanning the width so the left side frames the LinkedIn profile photo naturally while the right side grounds the typography and glass pill.
- **Liquid-Glass Pill Overlay:** Centered within the right-weighted stage over the pine forest (`x ≈ 920px`, `y ≈ 318px` at 1x):
  - `.liquid-glass` treatment: frosted backdrop blur, specular top/bottom inset highlights, drop shadow, and `Geist Mono` (`11px`, `tracking-[0.15em]`) reading:
    `chandlerking.dev  ·  Kansas City, MO` (with a subtle green/blue accent dot).

### C. Right-Weighted Editorial Stage (`x: 440px → 1440px`, `y: 44px → 235px`)
- **Left Safe Zone (`x: 100px → 420px`):**
  - Top-left above the avatar safe zone (`y: 48px`): subtle `Geist Mono` (`10px`, `tracking-[0.12em]`, muted) coordinate / quote watermark: `"Carve that warmth into me." — Vinland Saga` so the signature footer quote remains part of the piece without competing with the headline or being covered by the profile picture.
- **Editorial Headline (Instrument Serif Italic + Geist Mono Eyebrow):**
  - Eyebrow (`Geist Mono`, `11px`, uppercase, `tracking-[0.14em]`, muted):
    `CHANDLER KING  ·  FULL-STACK · MOBILE · AI`
  - Main Headline (`Instrument Serif`, italic, `44px` at 1x, tight leading):
    *Software Engineer & Founder*
  - Sub-caption (`Geist Mono`, `11.5px`, muted-foreground):
    `React · Next.js · React Native · TypeScript · PostgreSQL`
- **Dashed Status Card (`DiscordStatus` replica from footer):**
  - Positioned to the right of the headline (`x ≈ 980px → 1430px`) or aligned in a balanced horizontal lockup inside the right stage:
  - Dashed rounded container (`rounded-lg border border-dashed bg-background/75 backdrop-blur-sm px-4 py-3`):
    - Cowboy doodle sticker avatar (`/images/chandler-cowboy-doodle.webp`) in a `36×36` rounded square + emerald-500 online status indicator dot (`#10b981`).
    - Primary line (`DM Sans` medium): `Building AnglerIQ & The Sozo CRM`
    - Secondary line (`DM Sans` muted): `Open to software engineering roles`
    - Email pill badge (`Geist Mono` `10.5px`): `chandler@studiosozo.dev`

## 3. Themes & Deliverables
1. `public/images/linkedin-banner/linkedin-banner-dark.png` (`3168 × 792` @2x Retina)
2. `public/images/linkedin-banner/linkedin-banner-light.png` (`3168 × 792` @2x Retina)
3. `public/images/linkedin-banner/linkedin-banner-dark-1x.png` (`1584 × 396` standard)
4. `public/images/linkedin-banner/linkedin-banner-light-1x.png` (`1584 × 396` standard)
5. A deterministic rendering script (`scripts/generate-linkedin-banner.mjs`) using Playwright/Chromium with the exact Google Fonts (`Instrument Serif`, `DM Sans`, `Geist Mono`) and local assets so the banner can be tweaked and re-generated anytime with one command.
