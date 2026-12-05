# SimoLabs — Product Demos

Static demo builds of the SimoLabs commercial catalog, served with GitHub Pages.

| Path | Product |
|---|---|
| `/storefront/` | SimoLabs Storefront (catalog + pricing) |
| `/freelancer/` | Freelancer Command OS |
| `/designtoken/` | DesignToken Pro playground |
| — | CoachOS Pro → https://coachos-pro.vercel.app |
| — | School OS / EduCore → https://school-os.vercel.app |

This repo contains **only compiled `dist` output** and the landing page. Application source stays in the private working tree. No API keys, no customer data.

Rebuild locally:

```powershell
cd C:\Users\Admin\projects\active\commercial-studio\00-simolabs-storefront
npm run build -- --base=./ --mode pages
```

From this Pages checkout, verify the canonical Hero target against both the
current Pages entry bundle and the rebuilt output before mirroring:

```powershell
$source = 'C:\Users\Admin\projects\active\commercial-studio\00-simolabs-storefront'
python tests/check_storefront_demo.py "$source/src/components/Hero.tsx"
python tests/check_storefront_demo.py "$source/src/components/Hero.tsx" "$source/dist/index.html"
```

Stop if either check fails. Only mirror the verified output through the
approved release procedure. Browser regression tests use Playwright's
default Chromium; set OMEGA_BROWSER_CHANNEL to chrome or msedge to
use an installed browser.
