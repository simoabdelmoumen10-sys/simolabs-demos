import functools
import http.server
import os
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
        channel = os.environ.get("SIMOLABS_BROWSER_CHANNEL")
        cls.browser = cls.playwright.chromium.launch(**({"channel": channel} if channel else {}))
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
                expect(page.locator("#winProb")).to_have_text("22")
                expect(page.locator("#vampRatio")).to_have_text("0.60%")
                expect(page.locator("#vampStatus")).to_contain_text("not a Visa compliance determination")
                expect(page.locator("#vampRatio")).to_have_css("color", "rgb(56, 189, 248)")
                transactions.fill("0")
                expect(page.locator("#vampRatio")).to_have_text("Unavailable", timeout=800)
                expect(page.locator("#vampStatus")).to_contain_text("positive")
                expect(page.locator("#vampRatio")).to_have_css("color", "rgb(148, 163, 184)")
                transactions.fill("")
                expect(page.locator("#vampRatio")).to_have_text("Unavailable")
                transactions.fill("1000")
                expect(page.locator("#vampRatio")).to_have_text("0.60%")
                expect(page.locator("#vampStatus")).to_contain_text("not a Visa compliance determination")
                expect(page.locator("#vampRatio")).to_have_css("color", "rgb(56, 189, 248)")
                events = page.locator("#monthlyDisputes")
                for invalid in ["", "-1", "1.5"]:
                    events.fill(invalid)
                    expect(page.locator("#vampRatio")).to_have_text("Unavailable")
                    expect(events).to_have_attribute("aria-invalid", "true")
                events.fill("0")
                expect(page.locator("#vampRatio")).to_have_text("0.00%")
                expect(events).to_have_attribute("aria-invalid", "false")
                events.fill("15")
                expect(page.locator("#vampRatio")).to_have_text("1.50%")
                expect(page.locator("#vampStatus")).to_contain_text("not a Visa compliance determination")
                expect(page.get_by_role("link", name="Visa VAMP reference")).to_have_count(1)
                self.assertNotIn("0.75%", page.locator("body").inner_text())
                self.assertNotIn("Win Probability", page.locator("body").inner_text())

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
                expect(close).to_have_accessible_name("Close")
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
                print(f"{width}x{height}: field entry, header Close/Save wrap, Escape/Cancel return, validation preserved")

    def test_invoice_enhancer_handles_absent_and_partial_markup(self):
        url = self.base + "/freelancer/invoice-dialog.js"
        for width, height in [(390, 844), (1440, 900)]:
            with self.subTest(width=width):
                page = self.page(width, height)
                errors = []
                page.on("pageerror", lambda error: errors.append(str(error)))
                page.goto(self.base + "/")
                page.set_content("<html lang='es'><body></body></html>")
                page.evaluate("(url) => import(url + '?no-root')", url)
                page.set_content("<html lang='es'><body><main id='root'></main></body></html>")
                page.evaluate("(url) => import(url + '?partial')", url)
                page.locator("#root").evaluate("""root => {
                  root.innerHTML = '<div class="fixed inset-0 z-50"><div><form>'
                    + '<input type="number" min="1"><input type="email"></form></div></div>';
                }""")
                expect(page.get_by_role("dialog")).to_have_count(0)
                page.locator("form").evaluate("""form => {
                  form.insertAdjacentHTML('beforebegin', '<h2>Factura</h2><button type="button">×</button>');
                }""")
                expect(page.get_by_role("button", name="Cerrar")).to_be_visible()
                self.assertEqual(errors, [])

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

    def test_missing_route_remains_missing(self):
        page = self.page(390, 844)
        self.assertEqual(page.goto(self.base + "/__regression_missing__/").status, 404)
