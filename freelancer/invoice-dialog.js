const root = document.getElementById("root");
let active;

function invoicePanel() {
  const modal = root.querySelector("div.fixed.inset-0.z-50 form");
  if (!modal?.querySelector('input[type="number"][min="1"]') ||
      !modal.querySelector('input[type="email"]')) return null;
  return modal.parentElement;
}

function focusable(panel) {
  return [...panel.querySelectorAll("button, input, select, textarea, a[href]")]
    .filter(control => !control.disabled && control.tabIndex >= 0 &&
      control.getClientRects().length > 0);
}

function open(panel) {
  const opener = document.activeElement;
  const heading = panel.querySelector("h2");
  const close = panel.querySelector('button[type="button"]');
  const cancel = panel.querySelector('form button[type="button"]');
  heading.id = "demo-invoice-dialog-title";
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-modal", "true");
  panel.setAttribute("aria-labelledby", heading.id);
  close.setAttribute("aria-label", cancel.textContent.trim());

  const background = [];
  for (let node = panel; node !== root; node = node.parentElement) {
    for (const sibling of node.parentElement.children) {
      if (sibling instanceof HTMLElement && sibling !== node && !sibling.inert) {
        sibling.inert = true;
        background.push(sibling);
      }
    }
  }

  panel.querySelector("input").focus();
  function onKey(event) {
    if (event.key === "Escape") {
      event.preventDefault();
      close.click();
      return;
    }
    if (event.key !== "Tab") return;
    const controls = focusable(panel);
    const first = controls[0];
    const last = controls.at(-1);
    if (event.shiftKey ? document.activeElement === first : document.activeElement === last) {
      event.preventDefault();
      (event.shiftKey ? last : first).focus();
    }
  }

  panel.addEventListener("keydown", onKey);
  return () => {
    panel.removeEventListener("keydown", onKey);
    for (const element of background) element.inert = false;
    if (opener instanceof HTMLElement && opener.isConnected) opener.focus();
  };
}

// The Pages repo ships the Freelancer application as a compiled snapshot.
// Enhance only its mounted invoice form without rewriting the React bundle.
new MutationObserver(() => {
  const panel = invoicePanel();
  if (panel === active?.panel) return;
  active?.cleanup();
  active = panel ? { panel, cleanup: open(panel) } : undefined;
}).observe(root, { childList: true, subtree: true });
