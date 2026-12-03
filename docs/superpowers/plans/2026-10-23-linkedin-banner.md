# LinkedIn Banner (Footer-Inspired) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a deterministic headless-Chrome generator script (`scripts/generate-linkedin-banner.mjs`) that renders Dark and Light mode LinkedIn banners (`1584 × 396` 1x and `3168 × 792` 2x Retina) matching the portfolio's `FooterScene` aesthetic.

**Architecture:** A self-contained Node.js script (`scripts/generate-linkedin-banner.mjs`) embeds the local WebP artwork (`/images/footer-pine-forest.webp` and `/images/chandler-cowboy-doodle.webp`) as data URLs, loads `Instrument Serif`, `DM Sans`, and `Geist Mono` from Google Fonts, and uses headless Google Chrome (`--screenshot`, `--window-size`, `--force-device-scale-factor`) to output pixel-exact PNGs into `public/images/linkedin-banner/`.

**Tech Stack:** Node.js (`node:child_process`, `node:fs`, `node:path`), Headless Google Chrome, HTML/CSS/SVG.

## Global Constraints

- Exact LinkedIn banner aspect ratio (`4:1`): `1584 × 396` (1x) and `3168 × 792` (2x Retina).
- Left-side avatar safe zone (`x: 0–420px`, `y: 160–396px` at 1x) kept free of primary text/UI so LinkedIn's circular profile picture never obscures copy.
- Use exact portfolio fonts (`Instrument Serif`, `DM Sans`, `Geist Mono`) and design tokens (`#141414` dark background, `#ffffff` light background, dashed grid lines, radial dot gutters, `.liquid-glass` pill, `DiscordStatus` card).

---

### Task 1: Create LinkedIn Banner Generator Script & Render Dark + Light PNGs

**Files:**
- Create: `scripts/generate-linkedin-banner.mjs`
- Modify: `package.json` (add `"banner:linkedin": "node scripts/generate-linkedin-banner.mjs"`)
- Create: `public/images/linkedin-banner/linkedin-banner-dark.png`
- Create: `public/images/linkedin-banner/linkedin-banner-light.png`
- Create: `public/images/linkedin-banner/linkedin-banner-dark-1x.png`
- Create: `public/images/linkedin-banner/linkedin-banner-light-1x.png`

- [ ] **Step 1: Inspect `footer-pine-forest.webp` alpha/background and build `scripts/generate-linkedin-banner.mjs`**
- [ ] **Step 2: Run `node scripts/generate-linkedin-banner.mjs` to generate all 4 PNG files**
- [ ] **Step 3: Visually inspect the rendered PNG files using `Read` tool and refine spacing/contrast if needed**
