import functools
import http.server
import threading
import unittest
from pathlib import Path

from playwright.sync_api import expect, sync_playwright


class PagesHandler(http.server.SimpleHTTPRequestHandler):
    def translate_path(self, path):
        return super().translate_path(path.removeprefix("/simolabs-demos"))

    def log_message(self, *_args):
        pass


class DemoRegressions(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        root = Path(__file__).resolve().parents[1]
        handler = functools.partial(PagesHandler, directory=str(root))
        cls.server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), handler)
        threading.Thread(target=cls.server.serve_forever, daemon=True).start()
        cls.base = f"http://127.0.0.1:{cls.server.server_port}/simolabs-demos"
        cls.playwright = sync_playwright().start()
        cls.browser = cls.playwright.chromium.launch(channel="msedge")
        cls.addClassCleanup(cls.playwright.stop)
        cls.addClassCleanup(cls.browser.close)
        cls.addClassCleanup(cls.server.server_close)
        cls.addClassCleanup(cls.server.shutdown)

    def page(self, width, height):
        page = self.browser.new_page(viewport={"width": width, "height": height})
        self.addCleanup(page.close)
        page.route("**/*", lambda route: route.continue_()
                   if route.request.url.startswith(self.base + "/") else route.abort())
        return page

    def test_bilingual_guide(self):
        for width in (390, 1280):
            page = self.page(width, 844)
            errors = []
            page.on("pageerror", lambda exc: errors.append(str(exc)))
            for route in ("/", "/storefront/"):
                page.goto(self.base + route)
                guide = page.locator(".sl-guide")
                expect(guide).to_be_visible()
                if route == "/":
                    page.locator("#locale").press("Enter")
                    expect(page.locator('header a[href="storefront/"]')).to_have_text("Ver tienda")
                    expect(page.locator("header a").last).to_have_text("Catálogo Gumroad")
                    page.get_by_role("button", name="Operaciones", exact=True).click()
                    self.assertEqual(page.locator("article:visible").count(), 7)
                    page.get_by_role("button", name="Todo", exact=True).click()
                    self.assertEqual(page.locator("article:visible").count(), 19)
                else:
                    page.locator("header").get_by_role("button", name="ES", exact=True).click()
                expect(guide).to_have_attribute("lang", "es")
                guide.get_by_text("Disputas", exact=True).click()
                expect(guide.locator(".sl-links a").last).to_have_attribute(
                    "href", "https://buy.stripe.com/8x28wR5Nw1zl89Ya9b9bO0a")
                guide.get_by_text("Carga", exact=True).click()
                self.assertTrue(guide.locator(".sl-links a").last.get_attribute("href").endswith("freight-roi/#pilot"))
                self.assertTrue(page.evaluate("document.documentElement.scrollWidth <= innerWidth"))
                guide.get_by_text("Precios", exact=True).click()
                guide.locator(".sl-links a").first.click()
                expect(page.locator("html")).to_have_attribute("lang", "es")
                page.fill("#newPrice", "1")
                page.click("#single-example")
                expect(page.locator("#newPrice")).to_have_value("22")
                expect(page.locator("#count")).to_have_text("18.2%")
                expect(page.locator("#detail")).to_contain_text("4.00")
                expect(page.locator("#single-example")).to_contain_text("Probar")
            page.goto(self.base + "/chargeback/")
            page.click("#example-dispute")
            expect(page.locator("#vampRatio")).to_have_text("0.60%")
            self.assertFalse(errors)

    def test_csv_user_fields(self):
        import csv
        page = self.page(390, 844)
        for route in ("2027-planner", "beauty-pro"):
            page.goto(self.base + "/" + route + "/")
            if route == "2027-planner":
                page.fill("#taskInput", "=2+3")
                page.click("#addTaskBtn")
                with page.expect_download() as event:
                    page.click("#exportCsvBtn")
            else:
                page.evaluate("""localStorage.setItem("bp_loyalty", JSON.stringify([
                    {name: "=2+3", service: "Example, one", visits: 1, ltv: 1}]))""")
                with page.expect_download() as event:
                    page.evaluate("exportLoyaltyCSV()")
            with event.value.path().open(encoding="utf-8-sig", newline="") as f:
                rows = list(csv.reader(f))
            self.assertIn("'=2+3", rows[-1])
            self.assertEqual(len(rows[-1]), len(rows[0]))

    def test_freight_pilot_estimates(self):
        for width in (320, 1280):
            with self.subTest(width=width):
                page = self.page(width, 800)
                self.assertEqual(page.goto(self.base + "/freight-roi/").status, 200)
                self.assertEqual(page.inner_text("#kpiMonthly"), "$8,515.20")
                page.fill("#errRate", "0")
                page.fill("#autoPct", "0")
                self.assertEqual(page.inner_text("#kpiMonthly"), "-$510")
                self.assertEqual(page.inner_text("#ctaNet"), "-$7,620/yr")
                self.assertEqual(page.inner_text("#kpiPayback"), "No payback")
                page.fill("#errRate", "0.5")
                self.assertEqual(page.inner_text("#kpiMonthly"), "$0")
                self.assertEqual(page.inner_text("#kpiPayback"), "No payback")
                page.fill("#autoPct", "100")
                self.assertEqual(page.inner_text("#kpiMonthly"), "$5,040")
                self.assertEqual(page.inner_text("#kpiPayback"), "9 days")
                page.fill("#hourly", "0.00001")
                self.assertEqual(page.inner_text("#kpiMonthly"), "< $0.01")
                page.fill("#hourly", "28")
                page.fill("#autoPct", "101")
                self.assertEqual(page.inner_text("#ctaNet"), "—")
                page.fill("#autoPct", "")
                self.assertEqual(page.inner_text("#kpiMonthly"), "—")
                page.fill("#autoPct", "5")
                self.assertEqual(page.inner_text("#kpiMonthly"), "$252")
                self.assertTrue(page.evaluate("document.documentElement.scrollWidth <= innerWidth"))
                stripe = "https://buy.stripe.com/4gMbJ31xgem761Q1CF9bO0e"
                links = page.locator('a[href*="buy.stripe.com"]')
                self.assertEqual(links.count(), 2)
                self.assertEqual([a.get_attribute("href") for a in links.all()], [stripe, stripe])
                expect(page.locator('#pilot a')).to_be_visible()
                expect(page.locator('#executive-summary a')).to_be_hidden()

    def test_brow_price_check_from_demo_hub(self):
        for width, height in [(320, 750), (1280, 800)]:
            with self.subTest(width=width):
                page = self.page(width, height)
                self.assertEqual(page.goto(self.base + "/").status, 200)
                brow = page.locator("article").filter(has_text="Brow Price Check")
                brow.get_by_role("link", name="Check appointment pricing").press("Enter", timeout=1500)
                expect(page.locator("#left")).to_have_text("$14.00")
                page.get_by_label("Client price", exact=False).fill("15")
                expect(page.locator("#left")).to_have_text("-$6.00")
                page.get_by_label("Service + cleanup", exact=False).fill("0")
                expect(page.locator("#left")).to_have_text("—")
                page.get_by_label("Service + cleanup", exact=False).fill("45")
                expect(page.locator("#left")).to_have_text("-$6.00")
                expect(page.get_by_role("link", name="Brow Service Menu Studio", exact=False)).to_have_attribute(
                    "href", "https://aitoolsos.gumroad.com/l/brow-service-menu-studio?utm_source=brow_price_check"
                    "&utm_medium=referral&utm_campaign=brow_price_reality",
                )
                self.assertEqual(page.evaluate("document.documentElement.scrollWidth"), width)

    def test_market_rebook_from_demo_hub(self):
        for width, height in [(390, 844), (1280, 800)]:
            with self.subTest(width=width):
                page = self.page(width, height)
                errors = []
                page.on("pageerror", lambda error: errors.append(str(error)))
                self.assertEqual(page.goto(self.base + "/").status, 200)
                beauty = page.locator("article").filter(has_text="Beauty-Pro Business OS")
                expect(beauty.get_by_role("link", name="Ask about the kit")).to_have_attribute(
                    "href", "storefront/#/products/beauty-pro-os", timeout=1200
                )
                market = page.locator("article").filter(has_text="Market Rebook")
                market.get_by_role("link", name="Try the calculator").press("Enter")
                expect(page.locator("#result")).to_contain_text("40.75 per hour")
                page.get_by_role("button", name="Español").press("Enter")
                expect(page.locator("html")).to_have_attribute("lang", "es")
                expect(page.locator("#result")).to_contain_text("51.00 por hora")
                checkout = page.get_by_role("link", name="Obtener Market Rebook")
                expect(checkout).to_have_attribute(
                    "href",
                    "https://aitoolsos.gumroad.com/l/market-rebook?utm_source=simolabs"
                    "&utm_medium=sample&utm_campaign=market_rebook&utm_content=es",
                )
                self.assertEqual(page.evaluate("document.documentElement.scrollWidth"), width)
                self.assertEqual(errors, [])

    def test_chargeback_valid_and_zero_transaction_counts(self):
        for width, height in [(390, 844), (1440, 900)]:
            with self.subTest(width=width):
                page = self.page(width, height)
                self.assertEqual(page.goto(self.base + "/chargeback/").status, 200)
                page.locator("#reason").select_option("fraudulent")
                for signal in page.locator(".sig").all():
                    signal.uncheck()
                page.locator("#monthlyDisputes").fill("6")
                transactions = page.locator("#monthlyTx")
                transactions.fill("1000")
                expect(page.locator("#winProb")).to_have_text("22%")
                expect(page.locator("#vampRatio")).to_have_text("0.60%")
                expect(page.locator("#vampStatus")).to_contain_text("WATCHLIST")
                transactions.fill("0")
                expect(page.locator("#vampRatio")).to_have_text("Unavailable", timeout=800)
                expect(page.locator("#vampStatus")).to_contain_text("positive")
                transactions.fill("")
                expect(page.locator("#vampRatio")).to_have_text("Unavailable")
                transactions.fill("1000")
                expect(page.locator("#vampRatio")).to_have_text("0.60%")
                expect(page.locator("#vampStatus")).to_contain_text("WATCHLIST")
                print(f"{width}x{height}: 0.60% / WATCHLIST, zero and blank unavailable")

    def test_invoice_dialog_focus_and_validation(self):
        for width, height in [(390, 844), (1440, 900)]:
            with self.subTest(width=width):
                page = self.page(width, height)
                self.assertEqual(page.goto(self.base + "/freelancer/").status, 200)
                for name in ["Invoices & Chase", "New Invoice"]:
                    for _ in range(45):
                        page.keyboard.press("Tab")
                        if name in page.locator(":focus").inner_text(timeout=500):
                            break
                    else:
                        self.fail(f"Keyboard could not reach {name}")
                    page.keyboard.press("Enter")
                dialog = page.get_by_role("dialog", name="New Invoice")
                expect(dialog).to_be_visible(timeout=800)
                first_input = dialog.locator("input").first
                expect(first_input).to_be_focused()
                close = dialog.locator("h2 + button")
                expect(close).to_have_accessible_name("Cancel")
                save = dialog.get_by_role("button", name="Save")
                page.keyboard.press("Shift+Tab")
                expect(close).to_be_focused()
                page.keyboard.press("Shift+Tab")
                expect(save).to_be_focused()
                page.keyboard.press("Tab")
                expect(close).to_be_focused()
                amount = dialog.locator("input[type=number]")
                email = dialog.locator("input[type=email]")
                amount.fill("-5")
                email.fill("invalid")
                self.assertTrue(amount.evaluate("input => input.validity.rangeUnderflow"))
                self.assertTrue(email.evaluate("input => input.validity.typeMismatch"))
                page.keyboard.press("Escape")
                expect(dialog).to_have_count(0)
                trigger = page.get_by_role("button", name="New Invoice")
                expect(trigger).to_be_focused()
                page.keyboard.press("Enter")
                expect(first_input).to_be_focused()
                cancel = dialog.locator("form").get_by_role("button", name="Cancel")
                cancel.focus()
                page.keyboard.press("Enter")
                expect(dialog).to_have_count(0)
                expect(trigger).to_be_focused()
                print(f"{width}x{height}: field entry, header Cancel/Save wrap, Escape/Cancel return, validation preserved")

    def test_storefront_live_demos_uses_documented_coachos_target(self):
        for width, height in [(390, 844), (1440, 900)]:
            with self.subTest(width=width):
                page = self.page(width, height)
                response = page.goto(self.base + "/storefront/")
                self.assertEqual(response.status, 200)
                link = page.get_by_role("link", name="Live Demos", exact=True)
                expect(link).to_be_visible()
                expect(link).to_have_attribute("href", "https://coachos-pro.vercel.app", timeout=800)
                print(f"{width}x{height}: Live Demos points to the documented CoachOS demo")

    def test_freelancer_and_designtoken_gumroad_routes_from_hub(self):
        for width, height in [(390, 844), (1280, 800)]:
            with self.subTest(width=width):
                page = self.page(width, height)
                self.assertEqual(page.goto(self.base + "/").status, 200)
                freelancer = page.locator("article").filter(has_text="Freelancer Command OS")
                expect(freelancer.get_by_role("link", name="Get Solo OS ($29)")).to_have_attribute(
                    "href",
                    "https://aitoolsos.gumroad.com/l/freelancer-command-os?utm_source=simolabs"
                    "&utm_medium=demo_hub&utm_campaign=freelancer_command_os",
                )
                designtoken = page.locator("article").filter(has_text="DesignToken Pro")
                expect(designtoken.get_by_role("link", name="Get Kit ($19)")).to_have_attribute(
                    "href",
                    "https://aitoolsos.gumroad.com/l/designtoken-pro?utm_source=simolabs"
                    "&utm_medium=demo_hub&utm_campaign=designtoken_pro",
                )
                self.assertEqual(page.evaluate("document.documentElement.scrollWidth"), width)

    def test_bloom_fete_studio_from_demo_hub(self):
        for width, height in [(390, 844), (1280, 800)]:
            with self.subTest(width=width):
                page = self.page(width, height)
                errors = []
                page.on("pageerror", lambda error: errors.append(str(error)))
                self.assertEqual(page.goto(self.base + "/").status, 200)
                bloom = page.locator("article").filter(has_text="Bloom & Fête 30-Product Studio")
                bloom.get_by_role("link", name="Open 30-Tool Studio").press("Enter")
                expect(page.locator("#catalogGrid > *")).to_have_count(30, timeout=2000)
                studio = page.locator(".price-card.featured")
                expect(studio.locator(".price-amount")).to_have_text("$39")
                self.assertEqual(studio.locator("a, button, form, [onclick], [role=link]").count(), 0)
                expect(studio.get_by_text("Preview only · Checkout unavailable", exact=True)).to_be_visible()
                page.locator("[data-theme-btn='matcha-cream']").click()
                expect(page.locator("html")).to_have_attribute("data-theme", "matcha-cream")
                self.assertLessEqual(page.evaluate("document.documentElement.scrollWidth"), width)
                self.assertEqual(errors, [])

    def test_vault_100_studio_from_demo_hub(self):
        for width, height in [(320, 750), (390, 844), (1280, 800)]:
            with self.subTest(width=width):
                page = self.page(width, height)
                errors = []
                page.on("pageerror", lambda error: errors.append(str(error)))
                self.assertEqual(page.goto(self.base + "/").status, 200)
                vault = page.locator("article").filter(has_text="SimoLabs 100-Product Sovereign Vault")
                vault.get_by_role("link", name="Open 100-Tool Vault").press("Enter")
                expect(page.locator("#catalogGrid > *")).to_have_count(100, timeout=3000)
                page.locator("[data-theme-btn='obsidian-gold']").click()
                expect(page.locator("html")).to_have_attribute("data-theme", "obsidian-gold")
                page.locator("[data-product-id='DP-001'] button").click()
                dialog = page.get_by_role("dialog")
                expect(dialog).to_be_visible()
                dialog.locator("input[type=number]").first.fill("0")
                expect(page.locator("#modalOutput")).not_to_contain_text("NaN")
                page.keyboard.press("Escape")
                expect(dialog).to_be_hidden()
                self.assertLessEqual(page.evaluate("document.documentElement.scrollWidth"), width)
                self.assertEqual(errors, [])

    def test_vault_100_tool_query_param_auto_opens_modal(self):
        page = self.page(1280, 800)
        errors = []
        page.on("pageerror", lambda error: errors.append(str(error)))
        self.assertEqual(page.goto(self.base + "/vault-100/?tool=DP-001").status, 200)
        dialog = page.get_by_role("dialog")
        expect(dialog).to_be_visible()
        expect(page.locator("#modalMeta")).to_contain_text("DP-001")
        inquiry = dialog.get_by_role("link", name="Ask about buying this download")
        expect(inquiry).to_have_attribute(
            "href",
            "mailto:support@simolabs.studio?subject=SimoLabs%20purchase%20inquiry%20%E2%80%94%20DP-001%20%E2%80%94%20Lash%20Extension%20Time%20%26%20Fill%20Profit%20Calculator",
        )
        self.assertEqual(errors, [])

    def test_old_craft_fair_address(self):
        page = self.page(390, 844)
        page.goto(self.base + "/craft-fair-profit/")
        page.wait_for_url(self.base + "/market-rebook/", timeout=4000)
        expect(page.locator("h1").first).to_be_visible()

    def test_missing_route_remains_missing(self):
        page = self.page(390, 844)
        self.assertEqual(page.goto(self.base + "/__regression_missing__/").status, 404)
