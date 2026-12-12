---
name: simolabs-anti-slop
description: Enforce SimoLabs v27 anti-slop design law and 7-axis >= 8.5/10 visual quality gate before shipping any demo or storefront change.
---

# SimoLabs Anti-Slop Checklist

1. **No Slop:** Verify 0 raw emoji icons, 0 purple-blue gradients, 0 fake logos, 0 nested cards-in-cards.
2. **Tokens & Type:** Confirm Obsidian Dark or Editorial Light CSS variables, `tabular-nums` on all KPIs/prices, and `<= 68ch` body width.
3. **Interactive States:** Every button/input/link has `:hover`, `:focus-visible`, `:active`, and `:disabled`.
4. **Motion & Hierarchy:** `0ms` instant calc updates, `150ms` micro-interactions, 1 primary + max 3 secondary actions above the fold.
5. **Playwright Gate:** Run `scratch/v27-audit.mjs` at `1440x900`, `1280x800`, `390x844` — require `0px` horizontal overflow, `0` console/CSP errors, `0` broken images, and `>= 8.5/10` average (`>= 8.0` per axis).
