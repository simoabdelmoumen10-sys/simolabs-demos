import xml.etree.ElementTree as ET
from pathlib import Path
from test_demo_regressions import DemoRegressions, expect

TOOLS = ("ad-spend-check", "discount-check", "stockout-check", "brow-price-check")
CANONICAL = "https://simoabdelmoumen10-sys.github.io/simolabs-demos/"

def assert_discovery(self):
    sitemap = Path(__file__).resolve().parents[1] / "sitemap.xml"
    urls = [el.text for el in ET.parse(sitemap).iter() if el.tag.endswith("}loc")]
    self.assertEqual(len(urls), len(set(urls)))
    for width, height in ((390, 844), (1440, 900)):
        for slug in TOOLS:
            with self.subTest(width=width, slug=slug):
                page = self.page(width, height)
                errors = []
                page.on("pageerror", lambda error: errors.append(str(error)))
                page.on("console", lambda msg: errors.append(msg.text) if "Content Security Policy" in msg.text else None)
                self.assertEqual(page.goto(self.base + "/").status, 200)
                page.locator(f'main a[href="{slug}/"]').first.click()
                expect(page).to_have_url(self.base + f"/{slug}/")
                self.assertIn(CANONICAL + slug + "/", urls)
                expect(page.locator('link[rel="canonical"]')).to_have_attribute('href', CANONICAL + slug + "/")
                expect(page.locator('meta[name="description"]')).to_have_attribute('content', __import__('re').compile(r".{40,}"))
                expect(page.locator('a[href^="https://payhip.com/"], a[href^="https://aitoolsos.gumroad.com/"]').first).to_be_visible()
                self.assertLessEqual(page.evaluate("document.documentElement.scrollWidth"), width)
                self.assertEqual(errors, [])
                page.close()

DemoRegressions.test_discovery_paths = assert_discovery
