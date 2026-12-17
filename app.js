/* Gupta Sandwich & Snacks Corner - Central Application Logic */

const OUTLET_NUMBERS = {
  Nerul: {
    primary: "919920294267",
    secondary: "917738602425",
    display: "+91 99202 94267 / +91 77386 02425",
    area: "Nerul, Navi Mumbai"
  },
  Kharghar: {
    primary: "9702942672", // Replace XXXXXXXXXX with Kharghar's 10-digit WhatsApp number
    display: "9702942672",
    area: "Kharghar, Navi Mumbai"
  },
  Ulwe: {
    primary: "919136464267",
    secondary: "919136464268",
    display: "+91 91364 64267 / +91 91364 64268",
    area: "Ulwe, Navi Mumbai"
  }
};

const PAYMENT_OPTIONS = ["Cash on Delivery"];

const MENU_CATALOG = [
  // Sandwiches & Toasts
  { id: "dish-01", code: "#01", name: "Veg Sandwich", price: 50, category: "Sandwiches & Toasts", img: "assets/dishes/dish-01.jpg" },
  { id: "dish-02", code: "#02", name: "Veg Toast Sandwich", price: 65, category: "Sandwiches & Toasts", img: "assets/dishes/dish-02.jpg" },
  { id: "dish-03", code: "#03", name: "Cheese Sandwich", price: 75, category: "Sandwiches & Toasts", img: "assets/dishes/dish-03.jpg" },
  { id: "dish-04", code: "#04", name: "Cheese Toast Sandwich", price: 90, category: "Sandwiches & Toasts", img: "assets/dishes/dish-04.jpg" },
  { id: "dish-05", code: "#05", name: "Veg Cheese Toast Sandwich", price: 105, category: "Sandwiches & Toasts", img: "assets/dishes/dish-05.jpg" },
  { id: "dish-06", code: "#06", name: "Chutney Cheese Toast Sandwich", price: 95, category: "Sandwiches & Toasts", img: "assets/dishes/dish-06.jpg" },
  { id: "dish-07", code: "#07", name: "Aloo Mattar Toast Sandwich", price: 85, category: "Sandwiches & Toasts", img: "assets/dishes/dish-07.jpg" },
  { id: "dish-08", code: "#08", name: "Aloo Cheese Toast Sandwich", price: 105, category: "Sandwiches & Toasts", img: "assets/dishes/dish-08.jpg" },
  { id: "dish-09", code: "#09", name: "Jam Toast Sandwich", price: 70, category: "Sandwiches & Toasts", img: "assets/dishes/dish-09.jpg" },
  { id: "dish-10", code: "#10", name: "Chocolate Toast Sandwich", price: 85, category: "Sandwiches & Toasts", img: "assets/dishes/dish-10.jpg" },

  // Grilled Sandwiches
  { id: "dish-11", code: "#11", name: "Veg Grill Sandwich", price: 110, category: "Grilled Sandwiches", img: "assets/dishes/dish-11.jpg" },
  { id: "dish-12", code: "#12", name: "Veg Cheese Grill Sandwich", price: 135, category: "Grilled Sandwiches", img: "assets/dishes/dish-12.jpg" },
  { id: "dish-13", code: "#13", name: "Paneer Cheese Grill Sandwich", price: 150, category: "Grilled Sandwiches", img: "assets/dishes/dish-13.jpg" },
  { id: "dish-14", code: "#14", name: "Corn Cheese Grill Sandwich", price: 140, category: "Grilled Sandwiches", img: "assets/dishes/dish-14.jpg" },
  { id: "dish-15", code: "#15", name: "Mushroom Cheese Grill Sandwich", price: 145, category: "Grilled Sandwiches", img: "assets/dishes/dish-15.jpg" },
  { id: "dish-16", code: "#16", name: "Schezwan Cheese Grill Sandwich", price: 140, category: "Grilled Sandwiches", img: "assets/dishes/dish-16.jpg" },
  { id: "dish-17", code: "#17", name: "Masala Grill Sandwich", price: 120, category: "Grilled Sandwiches", img: "assets/dishes/dish-17.jpg" },
  { id: "dish-18", code: "#18", name: "Gupta Special Jain Grill", price: 145, category: "Grilled Sandwiches", img: "assets/dishes/dish-18.jpg" },
  { id: "dish-19", code: "#19", name: "Gupta Special Maharaja Grill", price: 175, category: "Grilled Sandwiches", img: "assets/dishes/dish-19.jpg" },

  // Street Snacks & Sips
  { id: "dish-20", code: "#20", name: "Masala Toast", price: 70, category: "Street Snacks & Sips", img: "assets/dishes/dish-20.jpg" },
  { id: "dish-21", code: "#21", name: "Cheese Masala Toast", price: 95, category: "Street Snacks & Sips", img: "assets/dishes/dish-21.jpg" },
  { id: "dish-22", code: "#22", name: "Crispy French Fries", price: 80, category: "Street Snacks & Sips", img: "assets/dishes/dish-22.jpg" },
  { id: "dish-23", code: "#23", name: "Peri Peri French Fries", price: 95, category: "Street Snacks & Sips", img: "assets/dishes/dish-23.jpg" },
  { id: "dish-24", code: "#24", name: "Cheese Loaded Fries", price: 120, category: "Street Snacks & Sips", img: "assets/dishes/dish-24.jpg" },
  { id: "dish-25", code: "#25", name: "Cold Coffee", price: 75, category: "Street Snacks & Sips", img: "assets/dishes/dish-25.jpg" },
  { id: "dish-26", code: "#26", name: "Cold Coffee with Ice Cream", price: 95, category: "Street Snacks & Sips", img: "assets/dishes/dish-26.jpg" },
  { id: "dish-27", code: "#27", name: "KitKat Shake", price: 105, category: "Street Snacks & Sips", img: "assets/dishes/dish-27.jpg" },
  { id: "dish-28", code: "#28", name: "Fresh Lime Soda / Mojito", price: 60, category: "Street Snacks & Sips", img: "assets/dishes/dish-28.jpg" }
];

const STORAGE_KEYS = {
  location: "gupta_selected_location",
  cart: "gupta_cart_items",
  rating: "gupta_last_rating"
};

function normalizeLocation(loc) {
  if (!loc) return "Kharghar";
  const cleaned = String(loc).trim().toLowerCase();
  if (cleaned.includes("nerul")) return "Nerul";
  if (cleaned.includes("ulwe")) return "Ulwe";
  if (cleaned.includes("kharghar")) return "Kharghar";
  return "Kharghar";
}

function getSelectedLocation() {
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.location);
    if (stored) return normalizeLocation(stored);
  } catch (_) {}
  return "Kharghar";
}

function setSelectedLocation(loc) {
  const valid = normalizeLocation(loc);
  try {
    localStorage.setItem(STORAGE_KEYS.location, valid);
  } catch (_) {}
  syncLocationUI();
  updateStickyBar();
}

function getCart() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.cart);
    const parsed = raw ? JSON.parse(raw) : {};
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch (_) {
    return {};
  }
}

function saveCart(cart) {
  try {
    localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
  } catch (_) {}
  updateDishStepperDisplays();
  updateStickyBar();
}

function updateItemQty(dishId, delta) {
  const dish = MENU_CATALOG.find((item) => item.id === dishId);
  if (!dish) return;
  const cart = getCart();
  const currentQty = Number(cart[dishId] || 0);
  const nextQty = Math.max(0, currentQty + delta);

  if (nextQty === 0) {
    delete cart[dishId];
  } else {
    cart[dishId] = nextQty;
  }
  saveCart(cart);
}

function getOrderSummary() {
  const cart = getCart();
  let totalItems = 0;
  let totalAmount = 0;
  const lines = [];

  MENU_CATALOG.forEach((dish) => {
    const qty = Number(cart[dish.id] || 0);
    if (qty > 0) {
      const lineTotal = qty * dish.price;
      totalItems += qty;
      totalAmount += lineTotal;
      lines.push(`${dish.code} ${dish.name} x${qty} = ₹${lineTotal}`);
    }
  });

  return { totalItems, totalAmount, lines };
}

function getOutletPhone(location = getSelectedLocation()) {
  const key = normalizeLocation(location);
  const info = OUTLET_NUMBERS[key] || OUTLET_NUMBERS.Kharghar;
  const digits = String(info.primary || "").replace(/\D/g, "");
  return digits.length >= 10 ? digits : "919920294267";
}

function buildWhatsAppUrl(extraDetails = {}) {
  const location = normalizeLocation(extraDetails.location || getSelectedLocation());
  const phone = getOutletPhone(location);
  const { lines, totalAmount } = getOrderSummary();

  const customerName = (extraDetails.customerName || "").trim();
  const customerAddress = (extraDetails.customerAddress || "").trim();
  const customerNote = (extraDetails.customerNote || "").trim();

  const parts = [
    `Hello Gupta Sandwich & Snacks Corner (${location}),`,
    "I would like to place an order:",
    lines.length ? lines.join("\n") : "Inquiry / Custom Order",
    totalAmount > 0 ? `Order Total: ₹${totalAmount}` : "",
    "Payment Method: Cash on Delivery",
    customerName ? `Name: ${customerName}` : "",
    customerAddress ? `Address: ${customerAddress}` : "",
    customerNote ? `Note: ${customerNote}` : ""
  ].filter(Boolean);

  return `https://wa.me/${phone}?text=${encodeURIComponent(parts.join("\n"))}`;
}

function syncLocationUI() {
  const current = getSelectedLocation();
  document.querySelectorAll("[data-location-btn], .loc-btn").forEach((btn) => {
    const btnLoc = normalizeLocation(btn.dataset.location || btn.textContent);
    btn.classList.toggle("active", btnLoc === current);
    btn.setAttribute("aria-pressed", String(btnLoc === current));
  });

  document.querySelectorAll("[data-active-outlet-label]").forEach((el) => {
    el.textContent = current;
  });

  document.querySelectorAll("[data-active-outlet-phone]").forEach((el) => {
    const info = OUTLET_NUMBERS[current] || OUTLET_NUMBERS.Kharghar;
    el.textContent = info.display;
  });

  const locationSelect = document.getElementById("contact-outlet");
  if (locationSelect && !locationSelect.dataset.userTouched) {
    locationSelect.value = current;
  }
}

function updateDishStepperDisplays() {
  const cart = getCart();
  MENU_CATALOG.forEach((dish) => {
    const countEl = document.querySelector(`[data-qty-for="${dish.id}"]`);
    if (countEl) {
      countEl.textContent = String(Number(cart[dish.id] || 0));
    }
  });
}

function renderMenuSections() {
  const container = document.getElementById("menu-dynamic-container");
  if (!container) return;

  const categories = [...new Set(MENU_CATALOG.map((item) => item.category))];
  container.innerHTML = categories
    .map((category) => {
      const items = MENU_CATALOG.filter((item) => item.category === category);
      const cardsHtml = items
        .map(
          (dish) => `
          <article class="dish-price-card" data-dish-id="${dish.id}">
            <div class="dish-info">
              <div class="veg-dish-name">
                <span class="veg-dot" aria-label="Pure Veg"></span>
                <span>${dish.code} ${dish.name}</span>
              </div>
              <div class="dish-price-tag">₹${dish.price}</div>
            </div>
            <div class="qty-stepper" aria-label="Quantity for ${dish.name}">
              <button type="button" class="qty-btn minus" data-action="dec" data-id="${dish.id}" aria-label="Decrease ${dish.name}">−</button>
              <span class="qty-count" data-qty-for="${dish.id}">0</span>
              <button type="button" class="qty-btn plus" data-action="inc" data-id="${dish.id}" aria-label="Increase ${dish.name}">+</button>
            </div>
          </article>
        `
        )
        .join("");

      return `
        <section class="menu-section-block">
          <h3 class="menu-category-heading">${category}</h3>
          <div class="dish-price-grid">${cardsHtml}</div>
        </section>
      `;
    })
    .join("");

  updateDishStepperDisplays();
}

function renderGalleryGrid() {
  const gallery = document.getElementById("gallery-28-grid");
  if (!gallery) return;

  gallery.innerHTML = MENU_CATALOG.map(
    (dish) => `
      <div class="photo-tile">
        <img src="${dish.img}" alt="${dish.code} ${dish.name}" loading="lazy" onerror="this.src='assets/logo.jpg'" />
      </div>
    `
  ).join("");
}

function updateStickyBar() {
  const bar = document.getElementById("sticky-order-bar");
  if (!bar) return;

  const location = getSelectedLocation();
  const { totalItems, totalAmount } = getOrderSummary();

  const summaryEl = document.getElementById("sticky-order-summary");
  const waBtn = document.getElementById("sticky-whatsapp-btn");

  if (summaryEl) {
    summaryEl.textContent =
      totalItems > 0
        ? `${location} • ${totalItems} item${totalItems > 1 ? "s" : ""} • ₹${totalAmount} • Cash on Delivery`
        : `${location} • Select items or order via WhatsApp • Cash on Delivery`;
  }

  if (waBtn) {
    waBtn.href = buildWhatsAppUrl({ location });
  }
}

function initReviewModal() {
  const modal = document.getElementById("quick-review-modal");
  const openBtns = document.querySelectorAll("[data-open-review-modal]");
  const closeBtn = document.getElementById("close-review-modal");
  const stars = document.querySelectorAll("[data-star-value]");
  const ratingText = document.getElementById("review-rating-status");
  const submitBtn = document.getElementById("submit-review-btn");

  if (!modal) return;

  let selectedRating = Number(localStorage.getItem(STORAGE_KEYS.rating) || 5);

  const paintStars = (val) => {
    selectedRating = val;
    stars.forEach((btn) => {
      const n = Number(btn.dataset.starValue);
      btn.classList.toggle("active", n <= val);
    });
    if (ratingText) {
      ratingText.textContent = `Selected rating: ${val} out of 5 stars`;
    }
  };

  paintStars(selectedRating);

  openBtns.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener("click", () => {
      modal.classList.remove("open");
      modal.setAttribute("aria-hidden", "true");
    });
  }

  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.classList.remove("open");
      modal.setAttribute("aria-hidden", "true");
    }
  });

  stars.forEach((btn) => {
    btn.addEventListener("click", () => {
      paintStars(Number(btn.dataset.starValue));
    });
  });

  if (submitBtn) {
    submitBtn.addEventListener("click", () => {
      try {
        localStorage.setItem(STORAGE_KEYS.rating, String(selectedRating));
      } catch (_) {}
      const noteInput = document.getElementById("review-quick-note");
      const note = noteInput ? noteInput.value.trim() : "";
      const loc = getSelectedLocation();
      const phone = getOutletPhone(loc);
      const msg = [
        `Hello Gupta Sandwich & Snacks Corner (${loc}),`,
        `Rating: ${selectedRating}/5 Stars`,
        note ? `Feedback: ${note}` : ""
      ]
        .filter(Boolean)
        .join("\n");

      window.open(`https://wa.me/${phone}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
      modal.classList.remove("open");
      modal.setAttribute("aria-hidden", "true");
    });
  }
}

function initContactForm() {
  const form = document.getElementById("whatsapp-order-form");
  const outletSelect = document.getElementById("contact-outlet");

  if (outletSelect) {
    outletSelect.value = getSelectedLocation();
    outletSelect.addEventListener("change", () => {
      outletSelect.dataset.userTouched = "true";
      setSelectedLocation(outletSelect.value);
    });
  }

  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const chosenOutlet = normalizeLocation(outletSelect ? outletSelect.value : getSelectedLocation());
    setSelectedLocation(chosenOutlet);

    const customerName = document.getElementById("customer-name")?.value || "";
    const customerAddress = document.getElementById("customer-address")?.value || "";
    const customerNote = document.getElementById("customer-note")?.value || "";

    const url = buildWhatsAppUrl({
      location: chosenOutlet,
      customerName,
      customerAddress,
      customerNote
    });

    window.open(url, "_blank", "noopener");
  });
}

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("[data-location-btn], .loc-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const loc = normalizeLocation(btn.dataset.location || btn.textContent);
      setSelectedLocation(loc);
    });
  });

  document.addEventListener("click", (e) => {
    const actionBtn = e.target.closest("[data-action][data-id]");
    if (!actionBtn) return;
    const id = actionBtn.dataset.id;
    const action = actionBtn.dataset.action;
    if (action === "inc") updateItemQty(id, 1);
    if (action === "dec") updateItemQty(id, -1);
  });

  renderMenuSections();
  renderGalleryGrid();
  syncLocationUI();
  updateStickyBar();
  initReviewModal();
  initContactForm();
});
