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
cd C:\Users\Admin\Projects\Consolidated\Commercial-Studio\00-simolabs-storefront
npx vite build --base=/storefront/
```

Then mirror `dist\` into `storefront\` here and push.

## Demo browser regressions

Install the Python test dependency and Playwright Chromium, then run:

```sh
python -m pip install -r tests/requirements.txt
python -m playwright install chromium
python -B -m unittest discover -s tests -p test_demo_regressions.py
```

To use an already installed browser, set `PLAYWRIGHT_BROWSER_CHANNEL` to a
Playwright Chromium channel such as `msedge` or `chrome` before running the tests.
The suite serves this checkout on loopback and uses synthetic data without
submitting an invoice or entering checkout.
