# SimoLabs v27 Design Law (Anti-AI-Slop & 7-Axis >= 8.5/10 Gate)

Every web app, storefront, cover, and landing page MUST achieve Linear x Stripe x Vercel x Raycast craft.

## 1. Hard AI-Slop Ban List (Automatic Reject)
- ZERO generic purple-to-blue gradients or floating 3D AI blobs.
- ZERO raw emojis (🚀, 🔥, 💡, 📊, ✅) as UI icons — replace 100% with crisp `1.5px`-stroke inline SVG icons.
- ZERO nested cards-inside-cards, unstyled browser `<input>`/`<select>`/`<table>`, or fake grey "trusted by" logos.
- ZERO missing states: every interactive element requires `:hover`, `:focus-visible` (2px contrast ring), `:active { transform: scale(0.97); }`, and `:disabled`.

## 2. Exact CSP-Safe CSS Tokens
- **Obsidian Studio Dark (B2B/Ops/Dev):**
  `--bg-canvas: #090C12; --bg-surface: #111622; --bg-elevated: #171E2E; --border-hairline: rgba(255,255,255,0.08); --ink-primary: #F8FAFC; --ink-secondary: #94A3B8; --accent-primary: #3B82F6; --accent-positive: #10B981; --accent-warn: #F59E0B; --accent-danger: #F43F5E;`
- **Editorial Light (Beauty-Pro / 2027 Planner / Print):**
  `--bg-canvas: #F8FAFC; --bg-surface: #FFFFFF; --bg-elevated: #F1F5F9; --border-hairline: #E2E8F0; --ink-primary: #0F172A; --accent-primary: #0F766E;`

## 3. Typography, Geometry & Motion
- `Plus Jakarta Sans` / `Inter` + `JetBrains Mono` with `font-variant-numeric: tabular-nums` on every dollar/percent/KPI.
- Body `<= 68ch`; strict `4px/8pt` spacing grid; nested radius math: `R_inner = max(0, R_outer - padding)`.
- Motion: `0ms` for frequent calculations/filters; `150ms cubic-bezier(0.23, 1, 0.32, 1)` for micro-interactions; honor `prefers-reduced-motion`.
- **1-to-3 UX Hierarchy:** 1 primary action + max 3 secondary actions per viewport; live working tool + 1-click preset above the fold.

## 4. 7-Axis Playwright + Lighthouse Gate (`1440x900`, `1280x800`, `390x844`)
- DOM: `scrollWidth <= clientWidth` (`0px` overflow), `0` console/CSP errors, `0` broken images/links, WCAG 2.1 AA contrast (`>= 4.5:1`), Lighthouse Perf/A11y/SEO `>= 90`.
- Vision Axes (1-10): (1) Anti-Slop Purity, (2) UX Speed & 1-to-3 Hierarchy, (3) Typographic Discipline, (4) Spacing & Geometric Math, (5) Visual Data Output & Micro-Interactions, (6) Mobile Ergonomics, (7) 3-Second Conversion Clarity.
- **Reject Rule:** `< 8.5 / 10` avg OR `< 8.0` on any axis = REJECT & ITERATE.
