import { CATEGORIES, PRODUCTS } from "./src/catalog/index.js";

const state = {
  category: "All",
  search: "",
  priceTier: "all",
  sortBy: "featured",
  theme: localStorage.getItem("sl100_theme") || "editorial-ivory",
  activeProduct: null,
  lastTrigger: null,
};

const els = {
  html: document.documentElement,
  themeBtns: document.querySelectorAll("[data-theme-btn]"),
  searchInput: document.getElementById("searchInput"),
  priceFilter: document.getElementById("priceFilter"),
  sortFilter: document.getElementById("sortFilter"),
  categoryPills: document.getElementById("categoryPills"),
  resultsCount: document.getElementById("resultsCount"),
  catalogGrid: document.getElementById("catalogGrid"),
  bundleToolCount: document.getElementById("bundleToolCount"),
  bundleCountLabel: document.getElementById("bundleCountLabel"),
  bundleCalcMetrics: document.getElementById("bundleCalcMetrics"),
  bundleCalcRec: document.getElementById("bundleCalcRec"),
  modal: document.getElementById("toolModal"),
  closeModalBtn: document.getElementById("closeModalBtn"),
  modalMeta: document.getElementById("modalMeta"),
  modalTitle: document.getElementById("modalTitle"),
  modalSummary: document.getElementById("modalSummary"),
  modalInputs: document.getElementById("modalInputs"),
  modalHeadline: document.getElementById("modalHeadline"),
  modalMetrics: document.getElementById("modalMetrics"),
  modalOutput: document.getElementById("modalOutput"),
  modalChecklist: document.getElementById("modalChecklist"),
  copySummaryBtn: document.getElementById("copySummaryBtn"),
  exportCsvBtn: document.getElementById("exportCsvBtn"),
  exportMdBtn: document.getElementById("exportMdBtn"),
  printCardBtn: document.getElementById("printCardBtn"),
  whatsappShareBtn: document.getElementById("whatsappShareBtn"),
  resetToolBtn: document.getElementById("resetToolBtn"),
};

function applyTheme(theme) {
  state.theme = theme;
  els.html.setAttribute("data-theme", theme);
  localStorage.setItem("sl100_theme", theme);
  els.themeBtns.forEach((btn) => {
    const isActive = btn.dataset.themeBtn === theme;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-pressed", String(isActive));
  });
}

function matchesPriceTier(product) {
  if (state.priceTier === "all") return true;
  if (state.priceTier === "free") return product.priceUsd === 0;
  if (state.priceTier === "9-12") return product.priceUsd >= 9 && product.priceUsd <= 12;
  if (state.priceTier === "15-19") return product.priceUsd >= 15 && product.priceUsd <= 19;
  if (state.priceTier === "29") return product.priceUsd >= 29;
  return true;
}

function renderPills() {
  els.categoryPills.innerHTML = "";
  CATEGORIES.forEach((cat) => {
    const count = cat === "All" ? PRODUCTS.length : PRODUCTS.filter((p) => p.category === cat).length;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.setAttribute("role", "tab");
    btn.setAttribute("aria-selected", String(state.category === cat));
    btn.className = `pill ${state.category === cat ? "active" : ""}`;
    btn.textContent = `${cat} (${count})`;
    btn.addEventListener("click", () => {
      state.category = cat;
      renderPills();
      renderCatalog();
    });
    els.categoryPills.appendChild(btn);
  });
}

function defaultValues(product) {
  const values = {};
  product.inputs.forEach((inp) => {
    values[inp.key] = inp.default;
  });
  return values;
}

function renderCatalog() {
  const q = state.search.trim().toLowerCase();
  const filtered = PRODUCTS.filter((p) => {
    const matchCat = state.category === "All" || p.category === state.category;
    const matchPrice = matchesPriceTier(p);
    const matchQ =
      !q ||
      p.id.toLowerCase().includes(q) ||
      p.title.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.summary.toLowerCase().includes(q) ||
      p.hook.toLowerCase().includes(q);
    return matchCat && matchPrice && matchQ;
  });

  if (state.sortBy === "price-asc") {
    filtered.sort((a, b) => a.priceUsd - b.priceUsd || a.id.localeCompare(b.id));
  } else if (state.sortBy === "price-desc") {
    filtered.sort((a, b) => b.priceUsd - a.priceUsd || a.id.localeCompare(b.id));
  } else if (state.sortBy === "title-asc") {
    filtered.sort((a, b) => a.title.localeCompare(b.title));
  }

  els.resultsCount.textContent = `Showing ${filtered.length} of ${PRODUCTS.length} digital products`;
  els.catalogGrid.innerHTML = "";

  if (filtered.length === 0) {
    els.catalogGrid.innerHTML = `<p style="grid-column:1/-1;text-align:center;color:var(--text-muted);">No tools match "${state.search}". Try another keyword.</p>`;
    return;
  }

  filtered.forEach((product) => {
    const preview = product.compute(defaultValues(product));
    const card = document.createElement("article");
    card.className = "tool-card";
    card.setAttribute("data-product-id", product.id);
    card.innerHTML = `
      <div>
        <div class="card-top">
          <span class="card-cat">${product.id} &bull; ${product.category}</span>
          <span class="card-price">${product.priceLabel}</span>
        </div>
        <h3 class="serif">${product.title}</h3>
        <p>${product.summary}</p>
      </div>
      <div>
        <div class="card-preview">${preview.headline}</div>
        <button class="btn btn-primary" type="button" style="width:100%;margin-top:10px;">Open Live Tool</button>
      </div>
    `;
    const btn = card.querySelector("button");
    btn.addEventListener("click", () => openModal(product, btn));
    els.catalogGrid.appendChild(card);
  });
}

function getSavedState(product) {
  const raw = localStorage.getItem(`sl100_tool_${product.id}`);
  if (raw) {
    try {
      return JSON.parse(raw);
    } catch {
      // ignore corrupt storage
    }
  }
  return { values: defaultValues(product), checks: product.checklist.map(() => false) };
}

function saveToolState(productId, data) {
  localStorage.setItem(`sl100_tool_${productId}`, JSON.stringify(data));
}

function downloadFile(filename, content, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

function openModal(product, triggerEl = null) {
  state.activeProduct = product;
  state.lastTrigger = triggerEl;
  const saved = getSavedState(product);

  els.modalMeta.textContent = `${product.id} • ${product.category} • ${product.priceLabel}`;
  els.modalTitle.textContent = product.title;
  els.modalSummary.textContent = product.summary;

  const updateOutput = () => {
    const res = product.compute(saved.values);
    els.modalHeadline.textContent = res.headline;
    els.modalOutput.textContent = res.summaryText;
    els.modalMetrics.innerHTML = res.metrics
      .map(
        (m) => `<div class="metric-tile"><span class="metric-label">${m.label}</span><span class="metric-val">${m.value}</span></div>`
      )
      .join("");
    els.whatsappShareBtn.href = `https://wa.me/?text=${encodeURIComponent(`${product.title}\n${res.summaryText}`)}`;
    saveToolState(product.id, saved);
  };

  els.modalInputs.innerHTML = "";
  product.inputs.forEach((inp, idx) => {
    const wrap = document.createElement("div");
    wrap.className = "field";
    const id = `inp_${product.id}_${inp.key}`;
    const label = document.createElement("label");
    label.setAttribute("for", id);
    label.textContent = inp.label;
    const inputEl = document.createElement("input");
    inputEl.id = id;
    inputEl.type = inp.type;
    if (inp.min !== undefined) inputEl.min = String(inp.min);
    if (inp.step !== undefined) inputEl.step = String(inp.step);
    inputEl.value = saved.values[inp.key] ?? inp.default;
    inputEl.addEventListener("input", (e) => {
      saved.values[inp.key] = e.target.value;
      updateOutput();
    });
    wrap.appendChild(label);
    wrap.appendChild(inputEl);
    els.modalInputs.appendChild(wrap);
    if (idx === 0) setTimeout(() => inputEl.focus(), 10);
  });

  els.modalChecklist.innerHTML = "";
  product.checklist.forEach((item, idx) => {
    const li = document.createElement("li");
    const label = document.createElement("label");
    const cb = document.createElement("input");
    cb.type = "checkbox";
    cb.checked = Boolean(saved.checks[idx]);
    cb.addEventListener("change", () => {
      saved.checks[idx] = cb.checked;
      saveToolState(product.id, saved);
    });
    const span = document.createElement("span");
    span.textContent = item;
    label.appendChild(cb);
    label.appendChild(span);
    li.appendChild(label);
    els.modalChecklist.appendChild(li);
  });

  els.copySummaryBtn.onclick = async () => {
    const res = product.compute(saved.values);
    try {
      await navigator.clipboard.writeText(`${product.title}\n${res.summaryText}`);
      els.copySummaryBtn.textContent = "Copied!";
      setTimeout(() => { els.copySummaryBtn.textContent = "Copy Summary"; }, 1200);
    } catch {
      els.copySummaryBtn.textContent = "Copy Failed";
    }
  };

  els.exportCsvBtn.onclick = () => {
    const res = product.compute(saved.values);
    const rows = [["Metric", "Value"], ...res.metrics.map((m) => [m.label, m.value])];
    const csv = rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(",")).join("\n");
    downloadFile(`${product.id}-${product.slug}.csv`, csv, "text/csv;charset=utf-8");
  };

  els.exportMdBtn.onclick = () => {
    const res = product.compute(saved.values);
    const md = `# ${product.title} (${product.id})\n\n- **Category:** ${product.category}\n- **Result:** ${res.headline}\n- **Summary:** ${res.summaryText}\n\n## Checklist\n${product.checklist.map((c, i) => `- [${saved.checks[i] ? "x" : " "}] ${c}`).join("\n")}\n`;
    downloadFile(`${product.id}-${product.slug}.md`, md, "text/markdown;charset=utf-8");
  };

  els.resetToolBtn.onclick = () => {
    localStorage.removeItem(`sl100_tool_${product.id}`);
    openModal(product, state.lastTrigger);
  };

  updateOutput();
  els.modal.hidden = false;

  if (els.whatsappShareBtn && els.whatsappShareBtn.parentElement) {
    let buyBtn = document.getElementById("modalBuyBtn");
    if (!buyBtn) {
      buyBtn = document.createElement("a");
      buyBtn.id = "modalBuyBtn";
      buyBtn.className = "btn btn-primary";
      buyBtn.target = "_blank";
      buyBtn.rel = "noopener noreferrer";
      buyBtn.href = "https://aitoolsos.gumroad.com";
      els.whatsappShareBtn.parentElement.appendChild(buyBtn);
    }
    buyBtn.textContent = `Get Full Standalone ZIP / Buy (${product.priceLabel})`;
  }

  const url = new URL(window.location.href);
  url.searchParams.set("tool", product.id);
  history.replaceState(null, "", url.pathname + url.search + url.hash);
}

function closeModal() {
  els.modal.hidden = true;
  const url = new URL(window.location.href);
  if (url.searchParams.has("tool")) {
    url.searchParams.delete("tool");
    history.replaceState(null, "", url.pathname + url.search + url.hash);
  }
  if (state.lastTrigger && typeof state.lastTrigger.focus === "function") {
    state.lastTrigger.focus();
  }
  state.activeProduct = null;
}

function updateBundleCalculator() {
  if (!els.bundleToolCount || !els.bundleCalcMetrics || !els.bundleCalcRec) return;
  const count = Math.max(1, Math.min(PRODUCTS.length, Number(els.bundleToolCount.value) || 15));
  els.bundleCountLabel.textContent = String(count);

  const avgPrice = PRODUCTS.reduce((sum, p) => sum + Number(p.priceUsd || 0), 0) / PRODUCTS.length;
  const retailEst = Math.round(count * avgPrice);
  const nichePackCost = Math.ceil(count / 10) * 29;
  const vaultCost = 99;
  const bestOptionCost = Math.min(retailEst, nichePackCost, vaultCost);
  const savingsVsRetail = Math.max(0, retailEst - bestOptionCost);
  const savingsPct = retailEst > 0 ? Math.round((savingsVsRetail / retailEst) * 100) : 0;

  let recommendation = `Individual tools (~$${retailEst}) are cheapest for ${count} tool(s).`;
  if (vaultCost <= nichePackCost && vaultCost < retailEst) {
    recommendation = `Best Deal: Sovereign 100 Master Vault ($99) — save $${retailEst - vaultCost} (${Math.round(((retailEst - vaultCost) / retailEst) * 100)}% off individual pricing) and unlock all 100 tools.`;
  } else if (nichePackCost < retailEst) {
    recommendation = `Best Deal: ${Math.ceil(count / 10)} Niche 10-Pack(s) ($${nichePackCost}) — save $${retailEst - nichePackCost} vs individual pricing.`;
  }

  els.bundleCalcMetrics.innerHTML = `
    <div class="metric-tile"><span class="metric-label">Avg Individual Retail (${count})</span><span class="metric-val">$${retailEst.toLocaleString("en-US")}</span></div>
    <div class="metric-tile"><span class="metric-label">Niche 10-Packs ($29 ea)</span><span class="metric-val">$${nichePackCost}</span></div>
    <div class="metric-tile"><span class="metric-label">Master Vault (All 100)</span><span class="metric-val">$99</span></div>
    <div class="metric-tile"><span class="metric-label">You Save Up To</span><span class="metric-val">$${savingsVsRetail.toLocaleString("en-US")} (${savingsPct}%)</span></div>
  `;
  els.bundleCalcRec.textContent = recommendation;
}

els.themeBtns.forEach((btn) => btn.addEventListener("click", () => applyTheme(btn.dataset.themeBtn)));
els.searchInput.addEventListener("input", (e) => {
  state.search = e.target.value;
  renderCatalog();
});
els.priceFilter.addEventListener("change", (e) => {
  state.priceTier = e.target.value;
  renderCatalog();
});
if (els.sortFilter) {
  els.sortFilter.addEventListener("change", (e) => {
    state.sortBy = e.target.value;
    renderCatalog();
  });
}
if (els.bundleToolCount) {
  els.bundleToolCount.addEventListener("input", updateBundleCalculator);
}
els.closeModalBtn.addEventListener("click", closeModal);
els.modal.addEventListener("click", (e) => { if (e.target === els.modal) closeModal(); });
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !els.modal.hidden) {
    closeModal();
    return;
  }
  if (e.key === "/" && els.modal.hidden && !["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName)) {
    e.preventDefault();
    els.searchInput.focus();
    return;
  }
  if (e.key === "Tab" && !els.modal.hidden) {
    const focusables = [...els.modal.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])')];
    if (focusables.length > 0) {
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  }
});
els.printCardBtn.addEventListener("click", () => window.print());

applyTheme(state.theme);
renderPills();
renderCatalog();
updateBundleCalculator();

const initialToolId = new URLSearchParams(window.location.search).get("tool");
if (initialToolId) {
  const matched = PRODUCTS.find((p) => p.id.toLowerCase() === initialToolId.trim().toLowerCase());
  if (matched) openModal(matched);
}
