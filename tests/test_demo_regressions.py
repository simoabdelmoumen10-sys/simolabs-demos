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
        cls.addClassCleanup(cls.server.server_close)
        cls.addClassCleanup(cls.server.shutdown)
        cls.playwright = sync_playwright().start()
        cls.addClassCleanup(cls.playwright.stop)
        cls.browser = cls.playwright.chromium.launch(
            channel=os.environ.get("PLAYWRIGHT_BROWSER_CHANNEL") or None
        )
        cls.addClassCleanup(cls.browser.close)

    def page(self, width, height):
        page = self.browser.new_page(viewport={"width": width, "height": height})
        self.addCleanup(page.close)
        page.route("**/*", lambda route: route.continue_()
                   if route.request.url.startswith(self.base + "/") else route.abort())
        return page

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
                self.assertEqual(
                    page.locator("#vampRatio").evaluate("element => element.style.color"),
                    "var(--muted)",
                )
                self.assertEqual(
                    page.locator("#vampStatus").evaluate("element => element.style.background"),
                    "",
                )
                transactions.fill("")
                expect(page.locator("#vampRatio")).to_have_text("Unavailable")
                transactions.fill("1000")
                expect(page.locator("#vampRatio")).to_have_text("0.60%")
                expect(page.locator("#vampStatus")).to_contain_text("WATCHLIST")
                self.assertEqual(
                    page.locator("#vampRatio").evaluate("element => element.style.color"),
                    "var(--accent)",
                )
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
                print(f"{width}x{height}: field entry, Close/Save wrap, Escape/Cancel return, validation preserved")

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

    def test_spanish_invoice_close_is_translated(self):
        page = self.page(1440, 900)
        page.goto(self.base + "/freelancer/")
        page.get_by_role("button", name="ES", exact=True).click()
        invoice_nav = page.get_by_role("button", name="Facturas y Cobros", exact=False).first
        invoice_nav.click()
        page.get_by_role("button", name="Nueva Factura", exact=True).click()
        dialog = page.get_by_role("dialog")
        expect(dialog.get_by_role("button", name="Cerrar", exact=True)).to_be_visible()
        page.keyboard.press("Escape")
        expect(dialog).to_have_count(0)

    def test_portfolio_demo_routes_render_expected_identity(self):
        routes = {
            "freight-roi": "Omega Freight Intelligence",
            "compliance-audit": "HIPAA & GDPR Compliance Audit Studio",
            "contract-studio": "Legal Contract Studio",
            "whatsapp-alerts": "WhatsApp GitHub Alert Bot Pro",
        }
        for width, height in [(390, 844), (1440, 900)]:
            page = self.page(width, height)
            for route, title in routes.items():
                with self.subTest(width=width, route=route):
                    self.assertEqual(page.goto(f"{self.base}/{route}/").status, 200)
                    self.assertIn(title, page.title())
                    self.assertLessEqual(
                        page.evaluate("document.documentElement.scrollWidth"), width
                    )

    def test_invoice_enhancement_tolerates_missing_markup(self):
        page = self.page(390, 844)
        errors = []
        page.on("pageerror", lambda error: errors.append(str(error)))
        url = self.base + "/freelancer/fixture"
        for body in [
            "",
            '<div id="root"><div class="fixed inset-0 z-50"></div></div>',
        ]:
            with self.subTest(body=body):
                page.route(url, lambda route: route.fulfill(
                    content_type="text/html",
                    body=body + '<script type="module" src="./invoice-dialog.js"></script>',
                ))
                with page.expect_response(lambda response: response.url.endswith("/invoice-dialog.js")):
                    page.goto(url)
                if body:
                    page.locator("#root .fixed").evaluate(
                        "(element) => { element.innerHTML = '<div><form>"
                        '<input type="number" min="1"><input type="email">'
                        "</form></div>'; }"
                    )
                page.evaluate("() => new Promise(requestAnimationFrame)")
                self.assertEqual(errors, [])
                page.unroute(url)

    def test_missing_route_remains_missing(self):
        page = self.page(390, 844)
        self.assertEqual(page.goto(self.base + "/__regression_missing__/").status, 404)
