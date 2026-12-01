# Design System: Minimalist Bilingual Portfolio
**Skill Basis:** `taste-design` (Google Labs Stitch Skills)
**Languages:** English (default) and Spanish (`en` / `es`)
**Themes:** Light (default editorial) and Dark (architectural charcoal)

---

## Configuration — Taste Dials

| Dial | Level | Rationale |
|---|---|---|
| **Creativity** | `6` | Refined architectural minimalism with editorial typographic contrast, asymmetric spatial balance, and restrained craft |
| **Density** | `3` | Gallery-airy breathing room so copy, work samples, and contact paths command quiet focus |
| **Variance** | `6` | Asymmetric Hero split, featured-plus-split project showcase, and hairline-divided experience rows — no repetitive card grids |
| **Motion Intent** | `5` | Calm spring-curve micro-interactions, subtle availability indicator pulse, and staggered entrance reveals using GPU-only properties |

---

## 1. Visual Theme & Atmosphere

A quiet, architectural portfolio designed like a curated studio monograph. Generous negative space, razor-sharp 1px structural hairlines, and crisp typographic contrast establish immediate professional credibility without visual noise. Both light and dark themes share a single unified Zinc-neutral axis so the transition between modes feels seamless in tone, never jarring.

---

## 2. Color Palette & Roles

### Light Mode (Default)
- **Gallery Alabaster** (`#FAF9F6`) — Primary canvas background. Warm, subtle off-white that avoids harsh clinical glare.
- **Pure Paper** (`#FFFFFF`) — Elevated surface for cards, modal drawers, and interactive controls.
- **Soft Stone** (`#F4F3EF`) — Secondary container fill for tags, subtle hover states, and placeholders.
- **Charcoal Ink** (`#18181B`) — Primary headings, wordmark, and high-emphasis copy (Zinc-900 depth; never pure black).
- **Graphite Secondary** (`#52525B`) — Long-form body copy and project summaries.
- **Stone Muted** (`#71717A`) — Metadata, timestamps, index numbers, and subtle captions.
- **Hairline Divider** (`rgba(24, 24, 27, 0.10)`) — 1px structural dividers and subtle surface outlines.

### Dark Mode
- **Obsidian Slate** (`#111113`) — Primary dark canvas background (never `#000000`).
- **Elevated Charcoal** (`#18181B`) — Elevated card surfaces and sticky navigation glass fill.
- **Deep Graphite** (`#222226`) — Hover surfaces, chips, and subtle visual frames.
- **Bone White** (`#F4F4F5`) — Primary headings and interactive labels.
- **Silver Muted** (`#A1A1AA`) — Body copy and secondary narrative text.
- **Ash Tertiary** (`#71717A`) — Metadata, roles, and index labels.
- **Dark Hairline** (`rgba(244, 244, 245, 0.11)`) — 1px borders and section separators.

### Singular Accent (Saturation < 80%)
- **Architectural Bronze / Muted Gold** (`#9A7B3E` in Light / `#D4B46A` in Dark) — Matched to VICREA Digital Labs' brand identity; reserved exclusively for the live motto dot, focus-visible rings, subtle brand sub-labels, and restrained interactive accents.

---

## 3. Typography Rules

- **Primary Sans (`Geist`):** Used for headings, navigation, UI controls, and body copy. Headings use tight letter-spacing (`-0.03em`) and compressed line-height (`1.08–1.15`). Body copy uses `1rem`–`1.0625rem` with relaxed leading (`1.68`) and a strict `65ch` maximum line measure.
- **Editorial Accent Serif (`Instrument Serif`):** Used sparingly in italic for a single emphasized phrase in the Hero display statement to give unmistakable editorial personality.
- **Technical Monospace (`Geist Mono`):** Used for numbered indices (`01`, `02`), years, language switcher (`EN / ES`), tech tags, and email copy confirmation.
- **Fluid Scale:**
  - Hero Headline: `clamp(2.35rem, 5.2vw, 4.25rem)`
  - Section Heading: `clamp(1.65rem, 2.8vw, 2.35rem)`
  - Body Text: `1rem` (16px minimum; never below 14px)
  - Mono Metadata: `0.8125rem` (13px)
- **Banned Fonts:** `Inter`, `Times New Roman`, `Georgia`, `Garamond`, `Palatino`.

---

## 4. Component Stylings

- **Sticky Header:** Translucent backdrop-blur bar (`height: 72px`) with left monogram/name, center-right anchor links, and right utility cluster: segmented `EN | ES` language switcher + Light/Dark theme toggle. Collapses into a clean full-width drawer on mobile with explicit labeled controls (`>= 44px` tap targets).
- **Buttons:** Flat geometry with subtle rounded corners (`0.625rem` / `10px`) or crisp pill contours for compact toggles. Primary button uses solid Charcoal Ink (`#18181B`) in Light / Bone White (`#F4F4F5`) in Dark with inverted text and tactile `translateY(-1px)` hover / `scale(0.98)` active feedback. Zero neon outer glows.
- **Project Showcases:** Hairline-bordered architectural containers (`border-radius: 1.25rem`) with generous internal padding (`1.75rem`–`2.25rem`), clean typographic preview blocks or project visual frames, tags in `Geist Mono`, and subtle hover elevation (`0 20px 40px -24px rgba(24, 24, 27, 0.14)`).
- **Experience / Capabilities Rows:** Border-top hairline divisions (`1px`) instead of nested boxes, keeping visual rhythm light and editorial.
- **Contact & Copy-Email Action:** Clean direct email display with one-click copy-to-clipboard button (with immediate bilingual feedback in `Geist Mono`) plus direct `mailto:` link and social links.

---

## 5. Layout Principles

- **Max-Width Containment:** `1160px` centered container with responsive horizontal padding (`1.25rem` mobile, `2rem` tablet, `3rem` desktop).
- **Asymmetric Hero:** Left-aligned 12-column grid (8 columns headline + single primary CTA, 4 columns structured profile summary & availability status). Zero centered hero layout. Zero filler scroll indicators.
- **Selected Work Grid:** Asymmetric featured layout — first project spans full 12 columns (2-column internal split: visual preview + editorial notes), followed by an asymmetric 7/5 split pair below. Never 3 equal cards in a single row.
- **About & Focus Section:** Asymmetric 5/7 split with section index + concise portrait/identity slot on the left and the personal *About Me* narrative + core disciplines on the right.
- **Responsive Hard Rules:** Strict single-column collapse below `768px`, zero horizontal overflow, full-width primary CTA on mobile, minimum `44px` interactive targets.

---

## 6. Motion & Interaction

- **Curve:** Spring-inspired cubic-bezier (`cubic-bezier(0.22, 1, 0.36, 1)`) for entrances and hover transitions (`220ms`–`550ms`). Zero linear easing.
- **Staggered Reveals:** Sequential opacity + subtle `14px` upward translation (`transform`, `opacity` only) on initial load and scroll intersection, respecting `prefers-reduced-motion`.
- **Perpetual Micro-Loop:** Quiet pulsing signal ring on the availability indicator dot, isolated in a tiny leaf element so it never triggers layout recalculation.

---

## 7. Anti-Patterns (Strictly Banned)

- No emojis anywhere in UI, icons, or code (use `lucide-react` crisp stroke icons).
- No `Inter` font or generic serif fonts.
- No pure black (`#000000`) or AI purple/blue neon gradients.
- No 3-equal-column feature card grids or centered hero layouts.
- No filler prompts ("Scroll to explore", bouncing chevrons).
- No fabricated metrics, percentages, or fake testimonials.
- No `LABEL // YEAR` clichés or AI buzzwords ("Elevate", "Seamless", "Unleash", "Next-Gen").
- No `h-screen` (use `min-h-[100dvh]` where full height is needed).
