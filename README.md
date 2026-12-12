![SimoLabs — Offline business tools. Buy once, own forever.](assets/og/storefront-1280x640.png)

# SimoLabs — Offline Business Tools, Live Demos

**Free bilingual (EN · ES) demos in your browser. Paid kits are one-time downloads — no subscription, no account, your data never leaves the device.**

**Founding Sponsor — $29 once** → https://buy.stripe.com/eVqaEZgsa1zl1LA4OR9bO0h
Back the next batch of demos and get the Excel companion kit when it ships.

`EN` · `ES` — every flagship demo below has an English/Spanish toggle.

## Flagship live demos (60 seconds, sample data)

| Demo | What it answers | Try it |
|---|---|---|
| Discount Calculator | Will this price cut still clear your margin floor? Includes sensitivity table + CSV batch preflight. | https://simoabdelmoumen10-sys.github.io/simolabs-demos/discount-check/ |
| Chargeback Defense | What evidence does this dispute actually have? Sample Visa VAMP ratio + per-reason evidence checklist. | https://simoabdelmoumen10-sys.github.io/simolabs-demos/chargeback/ |
| Freight ROI | What do manual BOL / pedimento / invoice entry really cost per month? Sliders + 12-month payback chart. | https://simoabdelmoumen10-sys.github.io/simolabs-demos/freight-roi/ |
| 2027 Planner | Energy-based bilingual planning + cashflow tracker, focus timer, printable pages. | https://simoabdelmoumen10-sys.github.io/simolabs-demos/2027-planner/ |
| Beauty-Pro | Salon service margins with presets + printable client consent forms. | https://simoabdelmoumen10-sys.github.io/simolabs-demos/beauty-pro/ |
| Storefront | The full SimoLabs catalog hub. | https://simoabdelmoumen10-sys.github.io/simolabs-demos/storefront/ |

## Paid kits (one-time, verified checkout only)

| Kit | Price | Checkout |
|---|---|---|
| Founding Sponsor (SL-01) | $29 | https://buy.stripe.com/eVqaEZgsa1zl1LA4OR9bO0h |
| Chargeback Defense Desk (W28, templates EN/ES/FR + VAMP tracker) | $49 | https://buy.stripe.com/8x28wR5Nw1zl89Ya9b9bO0a |
| Failed-Payment Webhook Sprint (H10) | $125 | https://buy.stripe.com/3cIcN71xg91N3TIepr9bO0b |
| Done-With-You Pilot (H9, 14-day dispute + VAMP audit) | $490 | https://buy.stripe.com/14AaEZdfY3Ht61Q9579bO0c |
| Freight Document Pilot (RB-05, 14-day extraction pilot) | $1,500 | https://buy.stripe.com/4gMbJ31xgem761Q1CF9bO0e |
| Legal Contract Studio (RB-03) | $49 | https://buy.stripe.com/3cIeVf6RA3Ht61Q9579bO0g |
| 2027 Planner (Payhip, live) | $19 | https://payhip.com/b/K1k5v |
| Discount batch edition (Payhip, CSV preflight) | $49 | https://payhip.com/buy?s=1&cart_links%5B%5D=TyV7b&qty%5BTyV7b%5D=1 |

Offline vs. SaaS: a $49/mo subscription costs $588/year and takes your data
hostage. SimoLabs kits are paid once, work offline, and stay yours.

## All live demos

Merchant ops: [Ad Spend](https://simoabdelmoumen10-sys.github.io/simolabs-demos/ad-spend-check/) ·
[Brow Pricing](https://simoabdelmoumen10-sys.github.io/simolabs-demos/brow-price-check/) ·
[Stockout Check](https://simoabdelmoumen10-sys.github.io/simolabs-demos/stockout-check/) ·
[Craft Fair Profit](https://simoabdelmoumen10-sys.github.io/simolabs-demos/craft-fair-profit/) ·
[Market Rebook](https://simoabdelmoumen10-sys.github.io/simolabs-demos/market-rebook/) ·
[Chargeback Proof](https://simoabdelmoumen10-sys.github.io/simolabs-demos/chargeback-proof/)

Business: [Wealth OS](https://simoabdelmoumen10-sys.github.io/simolabs-demos/wealth-os/) ·
[WhatsApp Alerts](https://simoabdelmoumen10-sys.github.io/simolabs-demos/whatsapp-alerts/) ·
[Compliance Audit](https://simoabdelmoumen10-sys.github.io/simolabs-demos/compliance-audit/) ·
[Contract Studio](https://simoabdelmoumen10-sys.github.io/simolabs-demos/contract-studio/) ·
[Freelancer](https://simoabdelmoumen10-sys.github.io/simolabs-demos/freelancer/) ·
[Vault 100](https://simoabdelmoumen10-sys.github.io/simolabs-demos/vault-100/) ·
[DesignToken](https://simoabdelmoumen10-sys.github.io/simolabs-demos/designtoken/) ·
[Bloom & Fete](https://simoabdelmoumen10-sys.github.io/simolabs-demos/bloom-fete/)

Showcase (no checkout): CoachOS Pro → https://coachos-pro.vercel.app ·
School OS / EduCore → https://school-os.vercel.app

## About this repo

Static demo builds of the SimoLabs commercial catalog, served with GitHub Pages.
This repo contains **only compiled `dist` output** and the landing page, plus the
standalone HTML demos. Application source stays in the private working tree.
No API keys, no customer data.

Design law: `.agents/rules/simolabs-v27-design-law.md` (obsidian surfaces, SVG
icons, tabular numerals, WCAG AA, reduced-motion support).

Rebuild the storefront locally:

```powershell
cd C:\Users\Admin\Projects\Consolidated\Commercial-Studio\00-simolabs-storefront
npx vite build --base=/storefront/
```

Then mirror `dist\` into `storefront\` here and push.
