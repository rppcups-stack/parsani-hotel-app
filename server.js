const http = require("http");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const vm = require("vm");

const port = process.env.PORT || 3000;
const storeFile = path.join(__dirname, "data.json");
const publicFiles = new Set(["/", "/index.html", "/styles.css", "/script.js", "/menu-data.js"]);

function getMenuCatalog() {
  try {
    const context = { window: {} };
    vm.runInNewContext(fs.readFileSync(path.join(__dirname, "menu-data.js"), "utf8"), context);
    return context.window.PARSANI_MENU.items;
  } catch {
    return [];
  }
}

function readStore() {
  try { return JSON.parse(fs.readFileSync(storeFile, "utf8")); }
  catch {
    const tables = Array.from({ length: 16 }, (_, i) => {
      const number = i + 1;
      return { id: crypto.createHash("sha256").update(`parsani-table-${number}`).digest("hex").slice(0, 16), number, capacity: number % 5 === 0 ? 8 : 4, status: "Available", staff: "Unassigned", customers: 0 };
    });
    const initial = { tables, orders: [], reservations: [], inventory: [
      { name: "Basmati Rice", quantity: 18, unit: "kg", purchasePrice: 180, supplier: "Danta Grains", minimum: 5, expiry: "2027-03-01" },
      { name: "Paneer", quantity: 4, unit: "kg", purchasePrice: 320, supplier: "Fresh Dairy", minimum: 6, expiry: "2026-12-30" },
      { name: "Fresh Cream", quantity: 3, unit: "litre", purchasePrice: 210, supplier: "Fresh Dairy", minimum: 5, expiry: "2026-12-28" }
    ] };
    fs.writeFileSync(storeFile, JSON.stringify(initial, null, 2));
    return initial;
  }
}
function writeStore(store) { fs.writeFileSync(storeFile, JSON.stringify(store, null, 2)); }
function send(res, status, body, type = "application/json") {
  res.writeHead(status, { "Content-Type": type, "Cache-Control": "no-store" });
  if (Buffer.isBuffer(body)) res.end(body);
  else res.end(typeof body === "string" ? body : JSON.stringify(body));
}
function jsonBody(req) {
  return new Promise((resolve, reject) => {
    let data = "";
    req.on("data", chunk => { data += chunk; if (data.length > 1e6) req.destroy(); });
    req.on("end", () => { try { resolve(data ? JSON.parse(data) : {}); } catch { reject(new Error("Invalid JSON")); } });
  });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  if (req.method === "GET" && publicFiles.has(url.pathname)) {
    const file = url.pathname === "/" ? "index.html" : url.pathname.slice(1);
    const full = path.join(__dirname, file);
    fs.readFile(full, (err, data) => {
      if (err) return send(res, 404, "Not found", "text/plain");
      const type = file.endsWith(".css") ? "text/css" : file.endsWith(".js") ? "application/javascript" : "text/html";
      send(res, 200, data, type);
    });
    return;
  }
  if (req.method === "GET" && url.pathname === "/api/store") return send(res, 200, readStore());
  if (req.method === "GET" && url.pathname === "/api/table") {
    const store = readStore();
    const table = store.tables.find(t => t.id === url.searchParams.get("id"));
    return table ? send(res, 200, { valid: true, table }) : send(res, 404, { valid: false, message: "Invalid table QR" });
  }
  if (req.method === "POST" && url.pathname === "/api/orders") {
    try {
      const body = await jsonBody(req);
      const store = readStore();
      const table = store.tables.find(t => t.id === body.tableId);
      if (!table) return send(res, 400, { error: "The table identifier is invalid." });
      if (!Array.isArray(body.items) || body.items.length === 0) return send(res, 400, { error: "Order must contain at least one item." });
      const menuMatch = /not-needed/;
      const catalog = getMenuCatalog();
      const validatedItems = body.items.map(item => {
        const dish = catalog.find(d => d.id === item.id) || catalog.find(d => d.name === item.name);
        if (!dish) throw new Error("One or more dishes are not valid.");
        const quantity = Number(item.quantity);
        if (!Number.isInteger(quantity) || quantity < 1 || quantity > 20) throw new Error("Quantity must be between 1 and 20.");
        return { name: dish.name, price: dish.price, quantity, notes: item.notes || "" };
      });
      const order = {
        id: `PH-${Date.now().toString(36).toUpperCase()}`,
        tableNumber: table.number,
        tableId: table.id,
        items: validatedItems,
        status: "Order Received",
        createdAt: new Date().toISOString(),
        subtotal: 0,
        tax: 0,
        service: 0,
        total: 0,
        notes: body.notes || ""
      };
      order.subtotal = order.items.reduce((sum, i) => sum + i.price * i.quantity, 0);
      order.tax = Math.round(order.subtotal * 0.05);
      order.service = Math.round(order.subtotal * 0.05);
      order.total = order.subtotal + order.tax + order.service;
      store.orders.push(order);
      table.status = "Order Pending";
      table.customers = body.customers || table.customers;
      writeStore(store);
      return send(res, 201, order);
    } catch (error) { return send(res, 400, { error: error.message }); }
  }
  if (req.method === "PATCH" && url.pathname.startsWith("/api/orders/")) {
    try {
      const body = await jsonBody(req);
      const store = readStore();
      const order = store.orders.find(o => o.id === url.pathname.split("/").pop());
      if (!order) return send(res, 404, { error: "Order not found" });
      if (body.status) order.status = body.status;
      writeStore(store);
      return send(res, 200, order);
    } catch (error) { return send(res, 400, { error: error.message }); }
  }
  if (req.method === "POST" && url.pathname === "/api/reservations") {
    try {
      const body = await jsonBody(req);
      const store = readStore();
      if (!body.date || !body.time || !body.name || !body.phone) return send(res, 400, { error: "Complete the required reservation fields." });
      const conflict = store.reservations.find(r => r.date === body.date && r.time === body.time && r.status !== "Cancelled");
      if (conflict) return send(res, 409, { error: "That time is already reserved. Please choose another." });
      const reservation = { id: `RS-${Date.now().toString(36).toUpperCase()}`, ...body, status: "Pending", createdAt: new Date().toISOString() };
      store.reservations.push(reservation);
      writeStore(store);
      return send(res, 201, reservation);
    } catch (error) { return send(res, 400, { error: error.message }); }
  }
  if (req.method === "PATCH" && url.pathname.startsWith("/api/tables/")) {
    try {
      const body = await jsonBody(req);
      const store = readStore();
      const id = url.pathname.split("/").pop();
      const table = store.tables.find(t => t.id === id);
      if (!table) return send(res, 404, { error: "Table not found" });
      Object.assign(table, body);
      writeStore(store);
      return send(res, 200, table);
    } catch (error) { return send(res, 400, { error: error.message }); }
  }
  send(res, 404, { error: "Not found" });
});

server.listen(port, () => console.log(`Parsani Hotel running at http://localhost:${port}`));
