(() => {
  "use strict";
  const { items: menuItems, chefRecipes } = window.PARSANI_MENU;
  const categoryLabels = ["Starters", "Main Courses", "Drinks", "Desserts", "Fast Foods"];
  let activeCategory = "Starters";
  let activeDiet = "All";
  let visibleCount = 10;
  let cart = [];
  let tableId = new URLSearchParams(location.search).get("table");
  let currentTable = null;

  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
  const money = value => `₹${Number(value).toLocaleString("en-IN")}`;
  const toast = (message, type = "success") => {
    const el = $("#toast");
    el.textContent = message;
    el.className = `toast show ${type}`;
    setTimeout(() => el.className = "toast", 3200);
  };

  async function api(path, options = {}) {
    const response = await fetch(path, { headers: { "Content-Type": "application/json" }, ...options });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Request failed");
    return data;
  }

  function menuCard(item) {
    return `<article class="menu-card">
      <div class="menu-image"><img src="${item.image}" alt="${item.name}" loading="lazy" decoding="async" width="900" height="600">
        ${item.bestseller ? '<span class="dish-badge">Bestseller</span>' : ""}
        ${item.chefRecommended ? '<span class="chef-badge"><i class="fas fa-star"></i> Chef</span>' : ""}
      </div>
      <div class="menu-card-body">
        <div class="dish-title"><h3>${item.name}</h3><b>${money(item.price)}</b></div>
        <p>${item.description}</p>
        <div class="dish-meta"><span class="diet ${item.diet === "Vegan" ? "vegan" : item.diet === "Vegetarian" ? "veg" : "nonveg"}">${item.diet}</span><span>${item.prepTime} min</span><span><i class="fas fa-star"></i> ${item.rating}</span></div>
        <button class="add-dish" data-id="${item.id}"><i class="fas fa-plus"></i> Add to order</button>
      </div>
    </article>`;
  }

  document.addEventListener("error", event => {
    if (event.target instanceof HTMLImageElement) {
      event.target.src = "data:image/svg+xml," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="900" height="600"><rect width="100%" height="100%" fill="#ebe5d8"/><circle cx="450" cy="260" r="90" fill="#c8a96a" opacity=".7"/><text x="450" y="360" text-anchor="middle" fill="#171717" font-family="Georgia" font-size="38">PARSANI HOTEL</text></svg>`);
    }
  }, true);

  function renderMenu() {
    const search = $("#menuSearch").value.trim().toLowerCase();
    const maxPrice = Number($("#priceFilter").value);
    let filtered = menuItems.filter(item =>
      item.category === activeCategory &&
      (activeDiet === "All" || item.diet === activeDiet) &&
      item.price <= maxPrice &&
      (!search || `${item.name} ${item.description} ${item.cuisine}`.toLowerCase().includes(search))
    );
    $("#menuGrid").innerHTML = filtered.slice(0, visibleCount).map(menuCard).join("") ||
      `<div class="empty-state"><i class="fas fa-utensils"></i><h3>No dishes found</h3><p>Try another category or filter.</p></div>`;
    $("#loadMore").style.display = filtered.length > visibleCount ? "block" : "none";
  }

  function buildMenuTabs() {
    $("#menuTabs").innerHTML = categoryLabels.map((category, i) =>
      `<button class="${i === 0 ? "active" : ""}" data-category="${category}">${category}</button>`
    ).join("");
  }

  function renderRecipes() {
    const featured = chefRecipes[0];
    $("#featuredRecipe").innerHTML = `<img src="${featured.image}" alt="${featured.name}" loading="lazy">
      <div class="featured-copy"><p class="eyebrow dark">FEATURED CHEF’S RECIPE</p><h3>${featured.name}</h3><p>${featured.description}</p>
      <div class="recipe-meta"><span><i class="fas fa-clock"></i> ${featured.prepTime}</span><span><i class="fas fa-fire"></i> ${featured.cookTime}</span><span><i class="fas fa-users"></i> ${featured.servings} servings</span></div>
      <button class="text-link" data-recipe="${featured.id}">View the recipe <i class="fas fa-arrow-right"></i></button></div>`;
    $("#recipeGrid").innerHTML = chefRecipes.slice(1).map(recipe =>
      `<article class="recipe-card"><img src="${recipe.image}" alt="${recipe.name}" loading="lazy"><div><p class="eyebrow dark">${recipe.origin}</p><h3>${recipe.name}</h3><p>${recipe.description.slice(0, 130)}…</p><button class="text-link" data-recipe="${recipe.id}">Explore <i class="fas fa-arrow-right"></i></button></div></article>`
    ).join("");
  }

  function openRecipe(id) {
    const recipe = chefRecipes.find(r => r.id === id);
    if (!recipe) return;
    $("#recipeModalCard").innerHTML = `<button class="modal-close" data-close-modal><i class="fas fa-xmark"></i></button>
      <img class="recipe-modal-image" src="${recipe.image}" alt="${recipe.name}">
      <div class="recipe-modal-copy"><p class="eyebrow dark">${recipe.origin} · ${recipe.chef}</p><h2>${recipe.name}</h2><p class="recipe-description">${recipe.description}</p>
      <div class="recipe-facts"><span><b>Prep</b>${recipe.prepTime}</span><span><b>Cook</b>${recipe.cookTime}</span><span><b>Difficulty</b>${recipe.difficulty}</span><span><b>Serves</b>${recipe.servings}</span></div>
      <div class="recipe-columns"><div><h3>Ingredients</h3><ul>${recipe.ingredients.map(i => `<li>${i}</li>`).join("")}</ul></div><div><h3>Chef’s guidance</h3><p>${recipe.tip}</p><h3>Presentation</h3><p>${recipe.presentation}</p></div></div></div>`;
    $("#recipeModal").classList.add("open");
  }

  function openCart(open = true) {
    $("#cartDrawer").classList.toggle("open", open);
    $("#cartBackdrop").classList.toggle("open", open);
    $("#cartDrawer").setAttribute("aria-hidden", String(!open));
  }

  function updateCart() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    $("#cartCount").textContent = count;
    $("#cartItems").innerHTML = cart.length ? cart.map(item => `<div class="cart-item"><div><h4>${item.name}</h4><span>${money(item.price)}</span></div><div class="qty"><button data-qty="-1" data-id="${item.id}">−</button><b>${item.quantity}</b><button data-qty="1" data-id="${item.id}">+</button></div></div>`).join("") : `<div class="empty-cart"><i class="fas fa-bag-shopping"></i><p>Your order is empty</p></div>`;
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const tax = Math.round(subtotal * 0.05);
    const service = Math.round(subtotal * 0.05);
    $("#subtotal").textContent = money(subtotal);
    $("#tax").textContent = money(tax);
    $("#service").textContent = money(service);
    $("#cartTotal").textContent = money(subtotal + tax + service);
  }

  async function loadTable() {
    if (!tableId) return;
    try {
      const result = await api(`/api/table?id=${encodeURIComponent(tableId)}`);
      currentTable = result.table;
      $("#cartTable").textContent = String(currentTable.number).padStart(2, "0");
      toast(`Welcome to Table ${String(currentTable.number).padStart(2, "0")}`, "success");
    } catch (error) { toast(error.message, "error"); }
  }

  async function placeOrder() {
    if (!cart.length) return toast("Add at least one dish", "error");
    if (!currentTable) return toast("Scan a valid table QR to place an order", "error");
    try {
      const order = await api("/api/orders", { method: "POST", body: JSON.stringify({
        tableId: currentTable.id,
        items: cart.map(item => ({ name: item.name, price: item.price, quantity: item.quantity })),
        notes: $("#orderNotes").value
      }) });
      cart = [];
      updateCart();
      openCart(false);
      showOrderConfirmation(order);
    } catch (error) { toast(error.message, "error"); }
  }

  function showOrderConfirmation(order) {
    const modal = $("#recipeModal");
    $("#recipeModalCard").innerHTML = `<button class="modal-close" data-close-modal><i class="fas fa-xmark"></i></button><div class="order-confirm"><div class="confirm-icon"><i class="fas fa-check"></i></div><p class="eyebrow dark">ORDER RECEIVED</p><h2>${order.id}</h2><p>Table ${String(order.tableNumber).padStart(2, "0")} · Estimated preparation 25–35 minutes</p><div class="status-steps"><b class="active">Received</b><b>Confirmed</b><b>Preparing</b><b>Ready</b><b>Served</b></div><div class="confirm-actions"><button class="btn btn-ghost dark-btn" id="assistanceBtn">Request assistance</button><button class="btn btn-gold" id="billBtn">Request bill</button></div></div>`;
    modal.classList.add("open");
  }

  async function renderPortalView(view) {
    $("#portalTitle").textContent = view === "kds" ? "Kitchen Display" : view[0].toUpperCase() + view.slice(1);
    const store = await api("/api/store");
    if (view === "dashboard") {
      const revenue = store.orders.reduce((sum, o) => sum + o.total, 0);
      const active = store.orders.filter(o => !["Completed", "Cancelled", "Served"].includes(o.status)).length;
      $("#portalView").innerHTML = `<div class="metric-grid"><article><span>Today’s revenue</span><h3>${money(revenue)}</h3></article><article><span>Total orders</span><h3>${store.orders.length}</h3></article><article><span>Active orders</span><h3>${active}</h3></article><article><span>Occupied tables</span><h3>${store.tables.filter(t => t.status !== "Available").length}</h3></article></article></div><div class="portal-chart"><div class="chart-bars">${[42,68,54,82,76,91,63].map(v => `<i style="height:${v}%"></i>`).join("")}</div><div class="chart-labels"><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span></div></div>`;
    } else if (view === "tables") {
      $("#portalView").innerHTML = `<div class="table-grid">${store.tables.map(t => `<article class="table-card ${t.status.toLowerCase().replaceAll(" ", "-")}"><div class="table-plate">${t.number}</div><h3>Table ${String(t.number).padStart(2, "0")}</h3><p>${t.capacity} seats · ${t.status}</p><div class="table-actions"><button data-table-status="${t.id}" data-status="${t.status === "Available" ? "Occupied" : "Available"}">${t.status === "Available" ? "Seat guests" : "Mark available"}</button><button data-print-qr="${t.id}">QR</button></div></article>`).join("")}</div>`;
    } else if (view === "pos") {
      $("#portalView").innerHTML = `<div class="pos-layout"><div class="pos-menu">${menuItems.slice(0, 30).map(i => `<button class="pos-dish" data-pos-id="${i.id}"><span>${i.name}</span><b>${money(i.price)}</b></button>`).join("")}</div><div class="pos-bill"><h3>Current sale</h3><div id="posItems"></div><button class="btn btn-gold" id="posCheckout">Print receipt</button></div></div>`;
    } else if (view === "kds") {
      const activeOrders = store.orders.filter(o => o.status !== "Completed" && o.status !== "Cancelled");
      $("#portalView").innerHTML = `<div class="kds-grid">${activeOrders.length ? activeOrders.map(o => `<article class="kds-card"><header><div><b>${o.id}</b><span>Table ${String(o.tableNumber).padStart(2, "0")}</span></div><em>${o.status}</em></header><div class="kds-items">${o.items.map(i => `<p><b>${i.quantity}×</b> ${i.name}</p>`).join("")}</div><footer><button data-order-status="${o.id}" data-status="Preparing">Accept & prepare</button><button data-order-status="${o.id}" data-status="Ready">Mark ready</button></footer></article>`).join("") : `<div class="empty-state"><i class="fas fa-check-double"></i><h3>Kitchen clear</h3></div>`}</div>`;
    } else if (view === "reservations") {
      $("#portalView").innerHTML = `<div class="data-table"><div class="data-row head"><b>Name</b><b>Date</b><b>Time</b><b>Guests</b><b>Status</b></div>${store.reservations.map(r => `<div class="data-row"><span>${r.name}</span><span>${r.date}</span><span>${r.time}</span><span>${r.guests}</span><span class="status-pill">${r.status}</span></div>`).join("") || '<div class="empty-state">No reservations yet</div>'}</div>`;
    } else if (view === "inventory") {
      $("#portalView").innerHTML = `<div class="data-table"><div class="data-row head"><b>Ingredient</b><b>Stock</b><b>Supplier</b><b>Expiry</b><b>Alert</b></div>${store.inventory.map(i => `<div class="data-row"><span>${i.name}</span><span>${i.quantity} ${i.unit}</span><span>${i.supplier}</span><span>${i.expiry}</span><span class="${i.quantity < i.minimum ? "alert" : "status-ok"}">${i.quantity < i.minimum ? "Low stock" : "Healthy"}</span></div>`).join("")}</div>`;
    }
  }

  document.addEventListener("click", async event => {
    const target = event.target;
    const category = target.closest("[data-category]");
    if (category) {
      $$(".menu-tabs button").forEach(b => b.classList.remove("active"));
      category.classList.add("active");
      activeCategory = category.dataset.category;
      visibleCount = 10;
      renderMenu();
    }
    const diet = target.closest("[data-diet]");
    if (diet) {
      $$(".filter-chip").forEach(b => b.classList.remove("active"));
      diet.classList.add("active");
      activeDiet = diet.dataset.diet;
      visibleCount = 10;
      renderMenu();
    }
    const add = target.closest("[data-id]");
    if (add && add.classList.contains("add-dish")) {
      const item = menuItems.find(i => i.id === add.dataset.id);
      const existing = cart.find(i => i.id === item.id);
      existing ? existing.quantity++ : cart.push({ ...item, quantity: 1 });
      updateCart();
      toast(`${item.name} added`);
      openCart(true);
    }
    const qty = target.closest("[data-qty]");
    if (qty) {
      const item = cart.find(i => i.id === qty.dataset.id);
      item.quantity += Number(qty.dataset.qty);
      if (item.quantity <= 0) cart = cart.filter(i => i.id !== item.id);
      updateCart();
    }
    const recipe = target.closest("[data-recipe]");
    if (recipe) openRecipe(recipe.dataset.recipe);
    if (target.closest("[data-close-modal]")) $("#recipeModal").classList.remove("open");
    const portalNav = target.closest("[data-view]");
    if (portalNav) {
      $$("#portalNav button").forEach(b => b.classList.remove("active"));
      portalNav.classList.add("active");
      renderPortalView(portalNav.dataset.view).catch(error => toast(error.message, "error"));
    }
    const tableStatus = target.closest("[data-table-status]");
    if (tableStatus) {
      try {
        await api(`/api/tables/${tableStatus.dataset.tableStatus}`, { method: "PATCH", body: JSON.stringify({ status: tableStatus.dataset.status }) });
        renderPortalView("tables");
      } catch (error) { toast(error.message, "error"); }
    }
    const printQr = target.closest("[data-print-qr]");
    if (printQr) {
      const store = await api("/api/store");
      const table = store.tables.find(t => t.id === printQr.dataset.printQr);
      const qrUrl = `${location.origin}/?table=${table.id}`;
      window.open(`https://api.qrserver.com/v1/create-qr-code/?size=500x500&data=${encodeURIComponent(qrUrl)}`, "_blank", "noopener");
    }
    const orderStatus = target.closest("[data-order-status]");
    if (orderStatus) {
      try {
        await api(`/api/orders/${orderStatus.dataset.orderStatus}`, { method: "PATCH", body: JSON.stringify({ status: orderStatus.dataset.status }) });
        renderPortalView("kds");
      } catch (error) { toast(error.message, "error"); }
    }
    if (target.closest("#cartToggle")) openCart(true);
    if (target.closest("#cartClose") || target.closest("#cartBackdrop")) openCart(false);
    if (target.closest("#placeOrder")) placeOrder();
    if (target.closest("[data-open-reservation]")) $("#reservation").scrollIntoView({ behavior: "smooth" });
    if (target.closest("#portalBtn")) {
      $("#portalModal").classList.add("open");
      renderPortalView("dashboard").catch(error => toast(error.message, "error"));
    }
    if (target.closest("#portalClose")) $("#portalModal").classList.remove("open");
    if (target.closest("#supportBtn")) toast("A team member has been notified");
    if (target.closest("#assistanceBtn")) toast("Assistance requested");
    if (target.closest("#billBtn")) toast("Your bill request has been sent");
  });

  let searchTimer;
  $("#menuSearch").addEventListener("input", () => { clearTimeout(searchTimer); searchTimer = setTimeout(() => { visibleCount = 10; renderMenu(); }, 220); });
  $("#priceFilter").addEventListener("input", renderMenu);
  $("#loadMore").addEventListener("click", () => { visibleCount += 10; renderMenu(); });
  $("#navToggle").addEventListener("click", () => $("#navLinks").classList.toggle("open"));
  $$(".nav-links a").forEach(link => link.addEventListener("click", () => $("#navLinks").classList.remove("open")));

  $("#themeToggle").addEventListener("click", () => {
    document.body.classList.toggle("dark");
    $("#themeToggle").innerHTML = document.body.classList.contains("dark") ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
  });

  $("#reservationForm").addEventListener("submit", async event => {
    event.preventDefault();
    const body = Object.fromEntries(new FormData(event.currentTarget));
    try {
      await api("/api/reservations", { method: "POST", body: JSON.stringify(body) });
      toast("Reservation confirmed");
      event.currentTarget.reset();
    } catch (error) { toast(error.message, "error"); }
  });

  window.addEventListener("scroll", () => $("#navbar").classList.toggle("scrolled", scrollY > 40));
  window.addEventListener("click", event => {
    if (event.target.classList.contains("modal")) event.target.classList.remove("open");
  });

  buildMenuTabs();
  renderMenu();
  renderRecipes();
  updateCart();
  loadTable();
})();
