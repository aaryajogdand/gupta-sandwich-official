const OUTLET_META = {
  Nerul: {
    label: "Nerul",
    menuGroup: "kharghar",
    pdfFile: "assets/menu-kharghar.pdf",
    menuNote: "Nerul & Kharghar Menu",
    phone: "9702942672",
    address: "Sector 20, Nerul, Navi Mumbai"
  },
  Kharghar: {
    label: "Kharghar",
    menuGroup: "kharghar",
    pdfFile: "assets/menu-kharghar.pdf",
    menuNote: "Nerul & Kharghar Menu",
    phone: "9702942672",
    address: "Sector 12, Kharghar, Navi Mumbai"
  },
  Ulwe: {
    label: "Ulwe",
    menuGroup: "ulwe",
    pdfFile: "assets/menu-ulwe.pdf",
    menuNote: "Ulwe Menu",
    phone: "9702942672",
    address: "Sector 19, Ulwe, Navi Mumbai"
  }
};

// Replace or expand items with exact names & prices from each outlet's menu
const MENUS_BY_GROUP = {
  kharghar: [
    {
      category: "Sandwiches & Toasts",
      items: [
        { id: "nk-1", name: "Veg Sada Sandwich", price: 60 },
        { id: "nk-2", name: "Veg Toast Sandwich", price: 65 },
        { id: "nk-3", name: "Diet Toast Sandwich", price: 70 },
        { id: "nk-4", name: "Masala Toast Sandwich", price: 80 },
        { id: "nk-5", name: "Chocolate Toast Sandwich", price: 80 },
        { id: "nk-6", name: "Chilli Cheese Toast Sandwich", price: 110 }
      ]
    },
    {
      category: "Grilled Specials & Beverages",
      items: [
        { id: "nk-7", name: "Mini Veg Cheese Grilled Sandwich", price: 140 },
        { id: "nk-8", name: "Mini Veg Mayo Cheese Grilled Sandwich", price: 150 },
        { id: "nk-9", name: "Mini Chilli Cheese Grill Sandwich", price: 150 },
        { id: "nk-10", name: "Mini Veg Masala Cheese Grilled Sandwich", price: 150 },
        { id: "nk-11", name: "Mini Mushroom Cheese Grill Sandwich", price: 160 },
        { id: "nk-12", name: "Mini Corn Cheese Grill Sandwich", price: 160 },
        { id: "nk-13", name: "Veg Cheese Grilled Sandwich", price: 170 },
        { id: "nk-14", name: "Cold Coffee", price: 150 }
      ]
    }
  ],
  ulwe: [
    {
      category: "Sandwiches & Toasts (Ulwe)",
      items: [
        { id: "ul-1", name: "Veg Sada Sandwich", price: 60 },
        { id: "ul-2", name: "Veg Toast Sandwich", price: 65 },
        { id: "ul-3", name: "Masala Toast Sandwich", price: 80 },
        { id: "ul-4", name: "Chocolate Toast Sandwich", price: 80 },
        { id: "ul-5", name: "Chilli Cheese Toast Sandwich", price: 110 }
      ]
    },
    {
      category: "Grilled Specials & Snacks (Ulwe)",
      items: [
        { id: "ul-6", name: "Mini Veg Cheese Grilled Sandwich", price: 140 },
        { id: "ul-7", name: "Mini Chilli Cheese Grill Sandwich", price: 150 },
        { id: "ul-8", name: "Mini Corn Cheese Grill Sandwich", price: 160 },
        { id: "ul-9", name: "Veg Cheese Grilled Sandwich", price: 170 },
        { id: "ul-10", name: "Cold Coffee", price: 150 }
      ]
    }
  ]
};

const STORAGE_LOCATION_KEY = "gupta_selected_location";
const STORAGE_CART_KEY = "gupta_cart_by_location";

function getSelectedLocation() {
  const saved = localStorage.getItem(STORAGE_LOCATION_KEY);
  return OUTLET_META[saved] ? saved : "Nerul";
}

function setSelectedLocation(loc) {
  if (!OUTLET_META[loc]) return;
  localStorage.setItem(STORAGE_LOCATION_KEY, loc);
  syncLocationUI();
}

function getAllCarts() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_CART_KEY) || "{}");
  } catch {
    return {};
  }
}

function getLocationCart(loc = getSelectedLocation()) {
  const all = getAllCarts();
  return all[loc] || {};
}

function updateItemQty(itemId, delta, loc = getSelectedLocation()) {
  const all = getAllCarts();
  if (!all[loc]) all[loc] = {};
  const nextQty = (all[loc][itemId] || 0) + delta;
  if (nextQty <= 0) {
    delete all[loc][itemId];
  } else {
    all[loc][itemId] = nextQty;
  }
  localStorage.setItem(STORAGE_CART_KEY, JSON.stringify(all));
  renderMenuItems();
  updateOrderSummaryBar();
}

function findItemById(groupKey, itemId) {
  const cats = MENUS_BY_GROUP[groupKey] || [];
  for (const cat of cats) {
    const found = cat.items.find((it) => it.id === itemId);
    if (found) return found;
  }
  return null;
}

function getCartBreakdown(loc = getSelectedLocation()) {
  const meta = OUTLET_META[loc];
  const cart = getLocationCart(loc);
  const items = [];
  let totalCount = 0;
  let totalAmount = 0;

  Object.entries(cart).forEach(([id, qty]) => {
    const dish = findItemById(meta.menuGroup, id);
    if (dish && qty > 0) {
      const subtotal = dish.price * qty;
      items.push({ id: dish.id, name: dish.name, price: dish.price, qty, subtotal });
      totalCount += qty;
      totalAmount += subtotal;
    }
  });

  return { location: loc, meta, items, totalCount, totalAmount };
}

function renderMenuItems() {
  const container = document.getElementById("menu-items-container");
  if (!container) return;

  const loc = getSelectedLocation();
  const meta = OUTLET_META[loc];
  const cart = getLocationCart(loc);
  const categories = MENUS_BY_GROUP[meta.menuGroup] || [];

  container.innerHTML = "";

  categories.forEach((cat) => {
    const block = document.createElement("div");
    block.className = "menu-section-block";

    const heading = document.createElement("h3");
    heading.className = "menu-category-heading";
    heading.textContent = cat.category;
    block.appendChild(heading);

    const grid = document.createElement("div");
    grid.className = "dish-price-grid";

    cat.items.forEach((dish) => {
      const qty = cart[dish.id] || 0;
      const card = document.createElement("div");
      card.className = "dish-price-card";
      card.innerHTML = `
        <div class="dish-info">
          <div class="veg-dish-name">
            <span class="veg-dot" aria-hidden="true"></span>
            <span>${dish.name}</span>
          </div>
          <div class="dish-price-tag">₹${dish.price}</div>
        </div>
        <div class="qty-stepper" aria-label="Quantity for ${dish.name}">
          <button type="button" class="qty-btn" onclick="updateItemQty('${dish.id}', -1)" aria-label="Decrease ${dish.name}">−</button>
          <span class="qty-count">${qty}</span>
          <button type="button" class="qty-btn plus" onclick="updateItemQty('${dish.id}', 1)" aria-label="Increase ${dish.name}">+</button>
        </div>
      `;
      grid.appendChild(card);
    });

    block.appendChild(grid);
    container.appendChild(block);
  });
}

function syncPdfViewer() {
  const loc = getSelectedLocation();
  const meta = OUTLET_META[loc];

  const iframe = document.getElementById("menu-pdf-frame");
  const openLink = document.getElementById("open-pdf-direct");
  const label = document.getElementById("active-pdf-outlet");

  if (iframe) iframe.src = meta.pdfFile;
  if (openLink) openLink.href = meta.pdfFile;
  if (label) label.textContent = `${meta.label} (${meta.menuNote})`;
}

function updateOrderSummaryBar() {
  const barText = document.getElementById("bar-order-summary");
  const loc = getSelectedLocation();
  const meta = OUTLET_META[loc];
  const { totalCount, totalAmount } = getCartBreakdown(loc);

  if (barText) {
    barText.innerHTML = `<strong>${meta.label}</strong> • ${totalCount} item${totalCount === 1 ? "" : "s"} • <strong>₹${totalAmount}</strong>`;
  }
}

function buildWhatsAppMessage({ loc, customerName = "", customerAddress = "", paymentNote = "" }) {
  const meta = OUTLET_META[loc];
  const { items, totalAmount } = getCartBreakdown(loc);

  const lines = [`*New Order — Gupta Sandwich (${meta.label} Outlet)*`, ""];

  if (items.length > 0) {
    items.forEach((it) => {
      lines.push(`• ${it.qty}x ${it.name} — ₹${it.subtotal}`);
    });
    lines.push("", `*Total Bill: ₹${totalAmount}*`);
  } else {
    lines.push("• (No items selected yet — please confirm items)");
  }

  if (paymentNote) lines.push(`Payment Mode: ${paymentNote}`);
  lines.push(`Customer Name: ${customerName}`);
  lines.push(`Delivery Address / Pickup: ${customerAddress}`);

  return lines.join("\n");
}

function sendWhatsAppOrder(customOptions = {}) {
  const loc = customOptions.loc || getSelectedLocation();
  const meta = OUTLET_META[loc];
  const message = buildWhatsAppMessage({ ...customOptions, loc });
  const url = `https://wa.me/${meta.phone}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

function syncLocationUI() {
  const loc = getSelectedLocation();

  document.querySelectorAll("[data-select-location]").forEach((btn) => {
    const isCurrent = btn.getAttribute("data-select-location") === loc;
    btn.classList.toggle("active", isCurrent);
    btn.setAttribute("aria-pressed", String(isCurrent));
  });

  const activeLocSpan = document.getElementById("current-location-label");
  if (activeLocSpan) activeLocSpan.textContent = loc;

  renderMenuItems();
  syncPdfViewer();
  updateOrderSummaryBar();
}

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("[data-select-location]").forEach((btn) => {
    btn.addEventListener("click", () => {
      setSelectedLocation(btn.getAttribute("data-select-location"));
    });
  });
  syncLocationUI();
});
