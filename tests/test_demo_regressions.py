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
        cls.addClassCleanup(cls.server.server_close)
        cls.addClassCleanup(cls.server.shutdown)
        cls.addClassCleanup(cls.playwright.stop)
        channel = os.environ.get("OMEGA_BROWSER_CHANNEL")
        cls.browser = cls.playwright.chromium.launch(**({"channel": channel} if channel else {}))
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
                ratio = page.locator("#vampRatio")
                valid_color = ratio.evaluate("(el) => getComputedStyle(el).color")
                transactions.fill("0")
                expect(page.locator("#vampRatio")).to_have_text("Unavailable", timeout=800)
                expect(page.locator("#vampStatus")).to_contain_text("positive")
                self.assertEqual(ratio.evaluate("(el) => el.style.color"), "var(--muted)")
                self.assertNotEqual(ratio.evaluate("(el) => getComputedStyle(el).color"), valid_color)
                transactions.fill("")
                expect(page.locator("#vampRatio")).to_have_text("Unavailable")
                transactions.fill("1000")
                expect(page.locator("#vampRatio")).to_have_text("0.60%")
                expect(page.locator("#vampStatus")).to_contain_text("WATCHLIST")
                self.assertEqual(ratio.evaluate("(el) => getComputedStyle(el).color"), valid_color)
                print(f"{width}x{height}: 0.60% WATCHLIST, zero/blank muted, valid style restored")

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
                expect(close).to_have_accessible_name("Close invoice dialog")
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

    def test_invoice_enhancer_ignores_incomplete_markup(self):
        for width, height in [(390, 844), (1440, 900)]:
            with self.subTest(width=width):
                page = self.page(width, height)
                errors = []
                page.on("pageerror", lambda error: errors.append(str(error)))
                page.goto(self.base + "/chargeback/")
                script = Path(__file__).resolve().parents[1] / "freelancer" / "invoice-dialog.js"
                page.set_content("<main>No root present</main>")
                page.add_script_tag(path=str(script))
                page.reload()
                page.set_content('<main id="root"><div class="fixed inset-0 z-50"><section>'
                                 '<form><input min="1" type="number"><input type="email">'
                                 '</form></section></div></main>')
                page.add_script_tag(path=str(script))
                expect(page.get_by_role("dialog")).to_have_count(0)
                self.assertEqual(errors, [])

    def test_missing_route_remains_missing(self):
        page = self.page(390, 844)
        self.assertEqual(page.goto(self.base + "/__regression_missing__/").status, 404)
