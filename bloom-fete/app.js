import { CATEGORIES, PRODUCTS } from "./catalog.js";

const state = {
  category: "All",
  search: "",
  theme: localStorage.getItem("bf_theme") || "rose-quartz",
  activeProduct: null
};

const els = {
  html: document.documentElement,
  themeBtns: document.querySelectorAll("[data-theme-btn]"),
  searchInput: document.getElementById("searchInput"),
  filterPills: document.getElementById("filterPills"),
  catalogGrid: document.getElementById("catalogGrid"),
  modal: document.getElementById("studioModal"),
  closeModalBtn: document.getElementById("closeModalBtn"),
  modalCategory: document.getElementById("modalCategory"),
  modalTitle: document.getElementById("modalTitle"),
  modalSummary: document.getElementById("modalSummary"),
  modalInputs: document.getElementById("modalInputs"),
  modalOutput: document.getElementById("modalOutput"),
  modalChecklist: document.getElementById("modalChecklist"),
  whatsappShareBtn: document.getElementById("whatsappShareBtn"),
  printCardBtn: document.getElementById("printCardBtn"),
  resetToolBtn: document.getElementById("resetToolBtn")
};

function applyTheme(theme) {
  state.theme = theme;
  els.html.setAttribute("data-theme", theme);
  localStorage.setItem("bf_theme", theme);
  els.themeBtns.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.themeBtn === theme);
  });
}

function renderPills() {
  els.filterPills.innerHTML = "";
  CATEGORIES.forEach((cat) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `pill ${state.category === cat ? "active" : ""}`;
    btn.textContent = cat;
    btn.addEventListener("click", () => {
      state.category = cat;
      renderPills();
      renderCatalog();
    });
    els.filterPills.appendChild(btn);
  });
}

function renderCatalog() {
  const q = state.search.trim().toLowerCase();
  const filtered = PRODUCTS.filter((p) => {
    const matchCat = state.category === "All" || p.category === state.category;
    const matchQ =
      !q ||
      p.title.toLowerCase().includes(q) ||
      p.summary.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  els.catalogGrid.innerHTML = "";
  if (filtered.length === 0) {
    const empty = document.createElement("p");
    empty.style.gridColumn = "1 / -1";
    empty.style.textAlign = "center";
    empty.style.color = "var(--text-muted)";
    empty.textContent = `No tools match "${state.search}". Try another keyword.`;
    els.catalogGrid.appendChild(empty);
    return;
  }

  filtered.forEach((product) => {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <div class="card-top">
        <span class="card-cat">${product.category}</span>
        <span class="card-price">${product.priceLabel}</span>
      </div>
      <h3 class="serif">${product.title}</h3>
      <p>${product.summary}</p>
      <div class="card-hook">${product.pinterestHook}</div>
      <button class="btn btn-primary" type="button">Open Live Studio</button>
    `;
    card.querySelector("button").addEventListener("click", () => openModal(product));
    els.catalogGrid.appendChild(card);
  });
}

function getSavedState(product) {
  const raw = localStorage.getItem(`bf_tool_${product.id}`);
  if (raw) {
    try {
      return JSON.parse(raw);
    } catch {
      // ignore corrupt storage
    }
  }
  const values = {};
  product.inputs.forEach((inp) => {
    values[inp.key] = inp.default;
  });
  return { values, checks: product.checklist.map(() => false) };
}

function saveToolState(productId, data) {
  localStorage.setItem(`bf_tool_${productId}`, JSON.stringify(data));
}

function openModal(product) {
  state.activeProduct = product;
  const saved = getSavedState(product);

  els.modalCategory.textContent = `${product.category} • ${product.priceLabel}`;
  els.modalTitle.textContent = product.title;
  els.modalSummary.textContent = product.summary;

  const updateOutput = () => {
    const result = product.compute(saved.values);
    els.modalOutput.textContent = result;
    const waText = encodeURIComponent(`${product.title}\n\n${result}`);
    els.whatsappShareBtn.href = `https://wa.me/?text=${waText}`;
    saveToolState(product.id, saved);
  };

  els.modalInputs.innerHTML = "";
  product.inputs.forEach((inp) => {
    const wrap = document.createElement("div");
    wrap.className = "field";
    const id = `inp_${product.id}_${inp.key}`;
    wrap.innerHTML = `<label for="${id}">${inp.label}</label>`;
    const inputEl = document.createElement("input");
    inputEl.id = id;
    inputEl.type = inp.type;
    inputEl.value = saved.values[inp.key] ?? inp.default;
    inputEl.addEventListener("input", (e) => {
      saved.values[inp.key] = e.target.value;
      updateOutput();
    });
    wrap.appendChild(inputEl);
    els.modalInputs.appendChild(wrap);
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

  updateOutput();
  els.modal.classList.add("open");
}

function closeModal() {
  els.modal.classList.remove("open");
  state.activeProduct = null;
}

els.themeBtns.forEach((btn) => {
  btn.addEventListener("click", () => applyTheme(btn.dataset.themeBtn));
});

els.searchInput.addEventListener("input", (e) => {
  state.search = e.target.value;
  renderCatalog();
});

els.closeModalBtn.addEventListener("click", closeModal);
els.modal.addEventListener("click", (e) => {
  if (e.target === els.modal) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && els.modal.classList.contains("open")) closeModal();
});

els.printCardBtn.addEventListener("click", () => window.print());
els.resetToolBtn.addEventListener("click", () => {
  if (!state.activeProduct) return;
  localStorage.removeItem(`bf_tool_${state.activeProduct.id}`);
  openModal(state.activeProduct);
});

applyTheme(state.theme);
renderPills();
renderCatalog();
