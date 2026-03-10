/**
 * app.js — Shopping Cart Frontend
 * ─────────────────────────────────
 * Communicates with the FastAPI backend via fetch().
 * All cart state is driven by the backend (SQLite).
 *
 * Change API_BASE to your deployed backend URL when hosting remotely.
 */

// ── Configuration ────────────────────────────────────────────
const API_BASE = "http://127.0.0.1:8000";   // Change for deployment

// ── DOM References ────────────────────────────────────────────
const form        = document.getElementById("add-form");
const nameInput   = document.getElementById("product-name");
const priceInput  = document.getElementById("product-price");
const qtyInput    = document.getElementById("product-qty");
const tbody       = document.getElementById("cart-body");
const totalEl     = document.getElementById("total-value");
const countEl     = document.getElementById("item-count");
const clearBtn    = document.getElementById("clear-cart");
const statusDot   = document.getElementById("status-dot");
const statusLabel = document.getElementById("status-label");
const toast       = document.getElementById("toast");

// ── Toast Notification ────────────────────────────────────────
let toastTimer = null;

function showToast(msg, type = "success") {
  toast.textContent = msg;
  toast.className = `show ${type}`;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toast.className = ""; }, 2800);
}

// ── API Helpers ───────────────────────────────────────────────

async function apiFetch(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (!res.ok && res.status !== 204) {
    const err = await res.json().catch(() => ({ detail: "Unknown error" }));
    throw new Error(err.detail || `HTTP ${res.status}`);
  }
  if (res.status === 204) return null;
  return res.json();
}

async function fetchItems() { return apiFetch("/items"); }
async function fetchTotal() { return apiFetch("/total"); }

async function postItem(name, price, quantity) {
  return apiFetch("/items", {
    method: "POST",
    body: JSON.stringify({ name, price, quantity }),
  });
}

async function putItem(id, quantity) {
  return apiFetch(`/items/${id}`, {
    method: "PUT",
    body: JSON.stringify({ quantity }),
  });
}

async function deleteItem(id) {
  return apiFetch(`/items/${id}`, { method: "DELETE" });
}

async function clearCart() {
  return apiFetch("/items", { method: "DELETE" });
}

// ── API Status Check ──────────────────────────────────────────

async function checkApiStatus() {
  try {
    await fetch(`${API_BASE}/items`);
    statusDot.className   = "status-dot online";
    statusLabel.textContent = "API connected";
  } catch {
    statusDot.className   = "status-dot offline";
    statusLabel.textContent = "API offline — start the backend";
  }
}

// ── Render Cart Table ─────────────────────────────────────────

function renderCart(items) {
  tbody.innerHTML = "";

  if (!items || items.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="5">
          <div class="empty-state">
            <span class="empty-icon">🛒</span>
            <p>Your cart is empty. Add an item above.</p>
          </div>
        </td>
      </tr>`;
    countEl.textContent = "0 items";
    return;
  }

  items.forEach(item => {
    const tr = document.createElement("tr");
    tr.dataset.id = item.id;
    tr.innerHTML = `
      <td class="td-name">${escapeHtml(item.name)}</td>
      <td class="td-price">$${item.price.toFixed(2)}</td>
      <td class="td-qty">
        <div class="qty-wrapper">
          <button class="qty-btn" data-action="dec" data-id="${item.id}">−</button>
          <input
            type="number"
            class="qty-input"
            value="${item.quantity}"
            min="1"
            data-id="${item.id}"
            aria-label="Quantity for ${escapeHtml(item.name)}"
          />
          <button class="qty-btn" data-action="inc" data-id="${item.id}">+</button>
        </div>
      </td>
      <td class="td-subtotal">$${item.subtotal.toFixed(2)}</td>
      <td class="td-actions">
        <button class="btn btn-danger" data-action="delete" data-id="${item.id}">
          Remove
        </button>
      </td>
    `;
    tbody.appendChild(tr);
  });

  // Total item count
  const totalQty = items.reduce((sum, i) => sum + i.quantity, 0);
  countEl.textContent = `${items.length} product${items.length !== 1 ? "s" : ""} · ${totalQty} unit${totalQty !== 1 ? "s" : ""}`;
}

function renderTotal(total) {
  totalEl.textContent = `$${total.toFixed(2)}`;
}

// ── Refresh: fetch items + total, then render ─────────────────

async function refresh() {
  try {
    const [items, { total }] = await Promise.all([fetchItems(), fetchTotal()]);
    renderCart(items);
    renderTotal(total);
  } catch (err) {
    showToast("Cannot reach API. Is the backend running?", "error");
  }
}

// ── Form Submit: Add Item ─────────────────────────────────────

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const name     = nameInput.value.trim();
  const price    = parseFloat(priceInput.value);
  const quantity = parseInt(qtyInput.value, 10);

  if (!name)         { showToast("Please enter a product name.", "error"); return; }
  if (isNaN(price)  || price  <= 0) { showToast("Price must be greater than 0.", "error"); return; }
  if (isNaN(quantity) || quantity <= 0) { showToast("Quantity must be at least 1.", "error"); return; }

  try {
    await postItem(name, price, quantity);
    showToast(`"${name}" added to cart ✓`);
    form.reset();
    nameInput.focus();
    await refresh();
  } catch (err) {
    showToast(`Error: ${err.message}`, "error");
  }
});

// ── Table Actions (Event Delegation) ─────────────────────────

tbody.addEventListener("click", async (e) => {
  const btn = e.target.closest("[data-action]");
  if (!btn) return;

  const action = btn.dataset.action;
  const id     = parseInt(btn.dataset.id, 10);

  if (action === "delete") {
    try {
      await deleteItem(id);
      showToast("Item removed.");
      await refresh();
    } catch (err) {
      showToast(`Error: ${err.message}`, "error");
    }
    return;
  }

  // Increment / Decrement quantity
  const row     = tbody.querySelector(`tr[data-id="${id}"]`);
  const input   = row?.querySelector(".qty-input");
  if (!input) return;

  let current = parseInt(input.value, 10);
  if (action === "inc") current += 1;
  if (action === "dec") current  = Math.max(1, current - 1);

  input.value = current;
  await updateQuantity(id, current);
});

// Typing a new quantity directly
tbody.addEventListener("change", async (e) => {
  if (!e.target.classList.contains("qty-input")) return;
  const id  = parseInt(e.target.dataset.id, 10);
  const val = parseInt(e.target.value, 10);
  if (isNaN(val) || val < 1) {
    e.target.value = 1;
    await updateQuantity(id, 1);
  } else {
    await updateQuantity(id, val);
  }
});

async function updateQuantity(id, qty) {
  try {
    await putItem(id, qty);
    await refresh();
  } catch (err) {
    showToast(`Error: ${err.message}`, "error");
  }
}

// ── Clear Cart Button ─────────────────────────────────────────

clearBtn.addEventListener("click", async () => {
  if (!confirm("Clear the entire cart?")) return;
  try {
    await clearCart();
    showToast("Cart cleared.");
    await refresh();
  } catch (err) {
    showToast(`Error: ${err.message}`, "error");
  }
});

// ── Utility: Escape HTML ──────────────────────────────────────

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// ── Init ──────────────────────────────────────────────────────

(async function init() {
  await checkApiStatus();
  await refresh();
})();
