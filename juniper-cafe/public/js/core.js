/* Juniper shared logic. The same rules run in the browser (demo mode) and on the server. */
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.Core = factory();
})(this, () => {
  "use strict";

  const SIZE_EXTRA = { Regular: 0, Large: 50 };
  const MILK_EXTRA = { Whole: 0, Oat: 40, Almond: 40 };
  const EXTRA_SHOT_PRICE = 60;
  const CATEGORIES = ["Combos", "Coffee", "Tea", "Cold drinks", "Food", "Dessert"];
  const KINDS = ["drink-milk", "drink-black", "food", "dessert", "combo"];
  const ORDER_STEPS = ["New", "Preparing", "Ready", "Completed"];
  const BOOKING_STATUS = ["Pending", "Confirmed", "Seated", "Cancelled"];
  const PAY_METHODS = ["UPI / QR", "Card at Table", "Cash"];
  const SERVICE_TYPES = ["Water Refill", "Napkins & Cutlery", "Clean Table", "Bill & Card Machine", "Call Server"];
  const SLOTS = ["9:30 AM", "11:00 AM", "12:30 PM", "2:00 PM", "4:30 PM", "6:00 PM", "7:30 PM"];

  const DEFAULT_SETTINGS = {
    cafeName: "juniper",
    address: "24 Garden Lane, City Centre",
    phone: "+91 98765 43210",
    hours: "9:00 AM – 9:00 PM",
    gstRate: 5,
    tableCount: 12,
    accepting: true,
  };

  const DEFAULT_PROMOS = [
    { code: "FIRST10", type: "percent", value: 10, min: 0, active: true },
    { code: "COFFEE50", type: "flat", value: 50, min: 250, active: true },
    { code: "JUNIPER20", type: "percent", value: 20, min: 500, active: true },
  ];

  const DEFAULT_MENU = [
    {
      id: "c1",
      name: "Morning Brew Duo",
      category: "Combos",
      kind: "combo",
      price: 349,
      compareAt: 400,
      description: "Honey Oat Latte paired with a warm, flaky Brown Butter Croissant.",
      image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=800&q=80",
      prepTime: "5–7 min",
      kcal: 520,
      bestseller: true,
      vegan: false,
      eggless: true,
      available: true,
    },
    {
      id: "c2",
      name: "Avocado Brunch Set",
      category: "Combos",
      kind: "combo",
      price: 419,
      compareAt: 480,
      description: "Avocado Sourdough Toast served alongside a velvety Classic Cappuccino.",
      image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=800&q=80",
      prepTime: "10 min",
      kcal: 470,
      bestseller: true,
      vegan: false,
      eggless: true,
      available: true,
    },
    {
      id: "c3",
      name: "Afternoon Unwind",
      category: "Combos",
      kind: "combo",
      price: 439,
      compareAt: 500,
      description: "Iced Matcha Cloud matched with a rich slice of Burnt Basque Cheesecake.",
      image: "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=800&q=80",
      prepTime: "5 min",
      kcal: 565,
      bestseller: false,
      vegan: false,
      eggless: true,
      available: true,
    },
    {
      id: "c4",
      name: "Duo Table Feast",
      category: "Combos",
      kind: "combo",
      price: 599,
      compareAt: 715,
      description: "Mushroom Melt Tartine, Cold Brew Tonic, and Warm Banana Walnut Loaf to share.",
      image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=800&q=80",
      prepTime: "12 min",
      kcal: 795,
      bestseller: true,
      vegan: false,
      eggless: true,
      available: true,
    },
    {
      id: "m1",
      name: "Honey Oat Latte",
      category: "Coffee",
      kind: "drink-milk",
      price: 220,
      description: "Double espresso poured over silky steamed oat milk with a drizzle of wildflower honey.",
      image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=800&q=80",
      prepTime: "5–7 min",
      kcal: 190,
      bestseller: true,
      vegan: false,
      eggless: true,
      available: true,
    },
    {
      id: "m2",
      name: "Iced Matcha Cloud",
      category: "Tea",
      kind: "drink-milk",
      price: 240,
      description: "First-harvest ceremonial matcha layered over chilled milk and soft vanilla cold foam.",
      image: "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=800&q=80",
      prepTime: "5 min",
      kcal: 175,
      bestseller: true,
      vegan: false,
      eggless: true,
      available: true,
    },
    {
      id: "m3",
      name: "Avocado Sourdough Toast",
      category: "Food",
      kind: "food",
      price: 290,
      description: "Country sourdough topped with smashed Hass avocado, lemon zest, toasted sesame, and chilli flakes.",
      image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=800&q=80",
      prepTime: "10 min",
      kcal: 340,
      bestseller: true,
      vegan: true,
      eggless: true,
      available: true,
    },
    {
      id: "m4",
      name: "Burnt Basque Cheesecake",
      category: "Dessert",
      kind: "dessert",
      price: 260,
      description: "Caramelised crust outside, velvety custard centre inside — baked fresh every morning.",
      image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=800&q=80",
      prepTime: "Ready now",
      kcal: 390,
      bestseller: true,
      vegan: false,
      eggless: true,
      available: true,
    },
    {
      id: "m5",
      name: "Brown Butter Croissant",
      category: "Food",
      kind: "food",
      price: 180,
      description: "Hand-laminated flaky pastry with nutty cultured brown butter and delicate golden layers.",
      image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=80",
      prepTime: "3–5 min",
      kcal: 330,
      bestseller: true,
      vegan: false,
      eggless: true,
      available: true,
    },
    {
      id: "m6",
      name: "Cold Brew Tonic",
      category: "Cold drinks",
      kind: "drink-black",
      price: 210,
      description: "18-hour slow-steeped cold brew poured over crisp botanical tonic water and fresh orange peel.",
      image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=800&q=80",
      prepTime: "3 min",
      kcal: 95,
      bestseller: false,
      vegan: true,
      eggless: true,
      available: true,
    },
    {
      id: "m7",
      name: "Classic Cappuccino",
      category: "Coffee",
      kind: "drink-milk",
      price: 190,
      description: "House-blend espresso balanced with equal parts textured steamed milk and airy microfoam.",
      image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=800&q=80",
      prepTime: "5 min",
      kcal: 130,
      bestseller: false,
      vegan: false,
      eggless: true,
      available: true,
    },
    {
      id: "m8",
      name: "Spiced Chai Latte",
      category: "Tea",
      kind: "drink-milk",
      price: 175,
      description: "Assam black tea slow-simmered with crushed cardamom, ginger, cinnamon, and steamed milk.",
      image: "https://images.unsplash.com/photo-1561336313-0bd5e0b27ec8?auto=format&fit=crop&w=800&q=80",
      prepTime: "6 min",
      kcal: 165,
      bestseller: false,
      vegan: false,
      eggless: true,
      available: true,
    },
    {
      id: "m9",
      name: "Yuzu Espresso Fizz",
      category: "Cold drinks",
      kind: "drink-black",
      price: 225,
      description: "Bright Japanese yuzu citrus, sparkling soda, and a double pull of fruity single-origin espresso.",
      image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80",
      prepTime: "4 min",
      kcal: 105,
      bestseller: false,
      vegan: true,
      eggless: true,
      available: true,
    },
    {
      id: "m10",
      name: "Mushroom Melt Tartine",
      category: "Food",
      kind: "food",
      price: 310,
      description: "Garlic-thyme roasted mushrooms layered with aged cheddar and caramelized onions on crisp toast.",
      image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=800&q=80",
      prepTime: "12 min",
      kcal: 420,
      bestseller: false,
      vegan: false,
      eggless: true,
      available: true,
    },
    {
      id: "m11",
      name: "Warm Banana Walnut Loaf",
      category: "Dessert",
      kind: "dessert",
      price: 195,
      description: "Moist brown-sugar banana cake studded with toasted Kashmiri walnuts and a hint of nutmeg.",
      image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=80",
      prepTime: "3 min",
      kcal: 280,
      bestseller: false,
      vegan: false,
      eggless: true,
      available: true,
    },
    {
      id: "m12",
      name: "Tiramisu Cold Foam Cup",
      category: "Dessert",
      kind: "dessert",
      price: 280,
      description: "Espresso-soaked ladyfingers crowned with whipped mascarpone mousse and Dutch cocoa dusting.",
      image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=800&q=80",
      prepTime: "Ready now",
      kcal: 360,
      bestseller: true,
      vegan: false,
      eggless: false,
      available: true,
    },
  ];

  /* ---------- helpers ---------- */
  const clone = (x) => JSON.parse(JSON.stringify(x));
  const text = (v, max = 120) => String(v ?? "").trim().slice(0, max);
  const num = (v, min, max, fallback = min) => {
    const n = Number(v);
    return v === "" || v === null || !Number.isFinite(n) ? fallback : Math.min(max, Math.max(min, n));
  };
  const int = (v, min, max, fallback) => Math.round(num(v, min, max, fallback));
  const fail = (message) => {
    throw new Error(message);
  };
  const pad = (n) => String(n).padStart(2, "0");
  const localDate = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const fmtTable = (t) => `Table ${pad(t)}`;

  function slotMinutes(label) {
    const m = String(label).match(/(\d+):(\d+) (AM|PM)/);
    return m ? ((Number(m[1]) % 12) + (m[3] === "PM" ? 12 : 0)) * 60 + Number(m[2]) : 0;
  }

  /* ---------- pricing ---------- */
  const baseMilk = (item) => (/\boat\b/i.test(item.name) ? "Oat" : "Whole");
  const milkExtra = (item, milk) => (milk === baseMilk(item) ? 0 : MILK_EXTRA[milk] || 0);
  const defaultOpts = (item) => ({ size: "Regular", milk: baseMilk(item), sweet: "Regular", temp: "Standard", extraShot: false, prep: "Served fresh", cutlery: true });

  function cleanOpts(item, o = {}) {
    const d = defaultOpts(item);
    const pick = (v, list, fallback) => (list.includes(v) ? v : fallback);
    return {
      size: pick(o.size, ["Regular", "Large"], d.size),
      milk: pick(o.milk, Object.keys(MILK_EXTRA), d.milk),
      sweet: pick(o.sweet, ["Zero", "Less", "Regular", "Extra"], d.sweet),
      temp: pick(o.temp, ["Standard", "Less ice"], d.temp),
      extraShot: o.extraShot === true,
      prep: pick(o.prep, ["Served fresh", "Gently warmed", "Extra toasted", "No chilli flakes"], d.prep),
      cutlery: o.cutlery !== false,
    };
  }

  function unitPriceFor(item, state) {
    let price = Number(item.price) || 0;
    if (item.kind === "drink-milk" || item.kind === "drink-black") {
      price += SIZE_EXTRA[state.size] || 0;
      if (item.kind === "drink-milk") price += milkExtra(item, state.milk);
      if (state.extraShot) price += EXTRA_SHOT_PRICE;
    } else if (item.kind === "combo") {
      price += SIZE_EXTRA[state.size] || 0;
    }
    return price;
  }

  function lineSummary(item, state) {
    const parts = [];
    if (item.kind === "drink-milk" || item.kind === "drink-black") {
      parts.push(state.size);
      if (item.kind === "drink-milk") parts.push(`${state.milk} milk`);
      parts.push(`${state.sweet} sweet`);
      if (state.temp !== "Standard") parts.push(state.temp);
      if (state.extraShot) parts.push("Extra shot");
    } else {
      if (item.kind === "combo") parts.push(state.size === "Large" ? "Large drink upgrade" : "Regular drink");
      else parts.push(state.prep);
      parts.push(state.cutlery ? "With cutlery" : "No cutlery");
    }
    return parts.join(" · ");
  }

  const promoLabel = (p) => `${p.type === "percent" ? `${p.value}% off` : `₹${p.value} off`}${p.min ? ` on ₹${p.min}+` : ""}`;

  function calcTotals(items, promo, tip, rate) {
    const subtotal = items.reduce((s, l) => s + l.unitPrice * l.qty, 0);
    let discount = 0;
    if (promo && subtotal >= promo.min) {
      discount = Math.min(subtotal, promo.type === "percent" ? Math.round((subtotal * promo.value) / 100) : promo.value);
    }
    const taxable = subtotal - discount;
    const gst = Math.round((taxable * rate) / 100);
    const cgst = Math.floor(gst / 2);
    const appliedTip = subtotal > 0 ? Number(tip) || 0 : 0;
    return { subtotal, discount, promoApplied: discount > 0 ? promo.code : "", taxable, gst, cgst, sgst: gst - cgst, rate, tip: appliedTip, total: taxable + gst + appliedTip };
  }

  /* ---------- state ---------- */
  function createState() {
    return {
      settings: { ...DEFAULT_SETTINGS },
      menu: clone(DEFAULT_MENU),
      promos: clone(DEFAULT_PROMOS),
      orders: [],
      alerts: [],
      bookings: [],
      bills: [],
      seq: { order: 1000, bill: 0, id: 0 },
    };
  }

  const inKitchen = (o) => ["New", "Preparing", "Ready"].includes(o.status);

  // Which unpaid bill an order belongs to
  const billKey = (o) => (o.mode === "Dine-in" ? `T${o.table}` : `C${o.clientId}`);
  const openOrders = (state, key) => state.orders.filter((o) => !o.settled && billKey(o) === key);
  const nextId = (state, prefix) => `${prefix}-${Date.now().toString(36)}${++state.seq.id}`;

  function billTotals(orders, extraDiscount = 0) {
    const live = orders.filter((o) => o.status !== "Cancelled");
    const sum = (k) => live.reduce((s, o) => s + (o[k] || 0), 0);
    const subtotal = sum("subtotal");
    const discount = sum("discount");
    const before = subtotal - discount;
    const extra = Math.min(before, Math.max(0, Math.round(extraDiscount)));
    // The extra discount comes off before tax, at the average rate of these orders
    const gst = before > 0 ? Math.round((sum("gst") * (before - extra)) / before) : 0;
    const tip = sum("tip");
    return { subtotal, discount, extraDiscount: extra, gst, tip, total: before - extra + gst + tip };
  }

  function recalcOrder(o) {
    const t = calcTotals(o.items, o.promoRule, o.tip, o.gstRate);
    Object.assign(o, { subtotal: t.subtotal, discount: t.discount, promo: t.promoApplied, gst: t.gst, tip: t.tip, total: t.total });
  }

  // What one customer device is allowed to see
  function publicView(state, q = {}) {
    const key = q.mode === "Takeaway" ? `C${q.clientId}` : `T${Number(q.table)}`;
    return clone({
      settings: state.settings,
      menu: state.menu,
      promos: state.promos.filter((p) => p.active),
      orders: openOrders(state, key).map(({ clientId, ...o }) => ({ ...o, mine: clientId === q.clientId })),
      alerts: state.alerts.filter((a) => !a.resolved && a.clientId === q.clientId).map(({ clientId, ...a }) => a),
    });
  }

  /* ---------- actions ---------- */
  const PUBLIC = {
    placeOrder(state, p, ctx) {
      const s = state.settings;
      if (!s.accepting && !ctx.staff) fail("Ordering is paused right now.");
      const mode = p.mode === "Takeaway" ? "Takeaway" : "Dine-in";
      const table = int(p.table, 1, s.tableCount, 1);
      if (!Array.isArray(p.items) || !p.items.length || p.items.length > 40) fail("Your bag is empty or too large.");
      const items = p.items.map((l) => {
        const item = state.menu.find((m) => m.id === l.itemId);
        if (!item || !item.available) fail(`${item ? item.name : "An item"} is no longer available.`);
        const opts = cleanOpts(item, l.opts);
        return { itemId: item.id, name: item.name, qty: int(l.qty, 1, 50, 1), unitPrice: unitPriceFor(item, opts), summary: lineSummary(item, opts), note: text(l.note), opts };
      });
      const rule = state.promos.find((x) => x.active && x.code === text(p.promo, 20).toUpperCase());
      const t = calcTotals(items, rule, int(p.tip, 0, 5000, 0), s.gstRate);
      if (p.expectedTotal !== undefined && Number(p.expectedTotal) !== t.total) fail("Prices or offers changed. Please check your bag and send again.");
      const order = {
        id: `ORD-${++state.seq.order}`,
        mode,
        table,
        clientId: ctx.staff ? `staff${state.seq.order}` : ctx.clientId,
        source: ctx.staff ? "staff" : "guest",
        guestName: text(p.guestName, 40),
        status: "New",
        createdAt: new Date().toISOString(),
        settled: false,
        items,
        promoRule: t.promoApplied ? { ...rule } : null,
        promo: t.promoApplied,
        subtotal: t.subtotal,
        discount: t.discount,
        gstRate: t.rate,
        gst: t.gst,
        tip: t.tip,
        total: t.total,
      };
      const open = openOrders(state, billKey(order));
      // A table with only cancelled rounds starts fresh
      if (open.every((o) => o.status === "Cancelled")) open.forEach((o) => (o.settled = true));
      order.round = open.filter((o) => !o.settled).length + 1;
      state.orders.unshift(order);
      return { id: order.id, round: order.round };
    },

    cancelOrder(state, p, ctx) {
      const o = state.orders.find((x) => x.id === p.id && x.clientId === ctx.clientId);
      if (!o) fail("Order not found.");
      if (o.status !== "New") fail("The kitchen has already started. Please call staff.");
      o.status = "Cancelled";
    },

    callStaff(state, p, ctx) {
      if (!SERVICE_TYPES.includes(p.type)) fail("Unknown request.");
      const mode = p.mode === "Takeaway" ? "Takeaway" : "Dine-in";
      const table = int(p.table, 1, state.settings.tableCount, 1);
      const note = text(p.note);
      if (state.alerts.some((a) => !a.resolved && a.clientId === ctx.clientId && a.type === p.type && a.table === table && a.note === note)) {
        return { duplicate: true };
      }
      if (state.alerts.filter((a) => !a.resolved && a.clientId === ctx.clientId).length >= 8) fail("Staff already have your requests.");
      state.alerts.unshift({ id: nextId(state, "AL"), mode, table, type: p.type, note, clientId: ctx.clientId, resolved: false, createdAt: new Date().toISOString() });
      state.alerts.length = Math.min(state.alerts.length, 500);
      return {};
    },

    reserve(state, p, ctx) {
      const name = text(p.name, 60);
      const phone = text(p.phone, 20);
      if (!name || !/^[+0-9 ()-]{10,16}$/.test(phone)) fail("Please enter your name and a valid phone number.");
      if (!/^\d{4}-\d{2}-\d{2}$/.test(p.date) || !SLOTS.includes(p.time)) fail("Please pick a date and time.");
      const now = new Date();
      const nowMin = now.getHours() * 60 + now.getMinutes();
      if (p.date < localDate(now) || (p.date === localDate(now) && slotMinutes(p.time) <= nowMin)) fail("That time has already passed.");
      if (!ctx.staff && state.bookings.filter((b) => b.phone === phone && b.date >= localDate(now) && b.status !== "Cancelled").length >= 3) {
        fail("This number already has 3 upcoming bookings. Please phone us.");
      }
      state.bookings.unshift({
        id: nextId(state, "BK"), name, phone, date: p.date, time: p.time,
        guests: int(p.guests, 1, 30, 2), area: text(p.area, 40), note: text(p.note, 200),
        status: ctx.staff ? "Confirmed" : "Pending", createdAt: now.toISOString(),
      });
    },
  };

  const STAFF = {
    setOrderStatus(state, p) {
      const o = state.orders.find((x) => x.id === p.id && (!x.settled || inKitchen(x)));
      if (!o) fail("Order not found.");
      if (![...ORDER_STEPS, "Cancelled"].includes(p.status)) fail("Unknown status.");
      o.status = p.status;
    },

    voidItem(state, p) {
      const o = state.orders.find((x) => x.id === p.id && !x.settled);
      if (!o || !o.items[p.index]) fail("Item not found.");
      const line = o.items[p.index];
      if (line.qty > 1) line.qty -= 1;
      else o.items.splice(p.index, 1);
      if (!o.items.length) o.status = "Cancelled";
      recalcOrder(o);
    },

    settleBill(state, p) {
      const orders = openOrders(state, p.key);
      const live = orders.filter((o) => o.status !== "Cancelled");
      if (!live.length) fail("Nothing to bill.");
      const method = PAY_METHODS.includes(p.method) ? p.method : "Cash";
      const t = billTotals(orders, num(p.discount, 0, 1e6, 0));
      // The amount collected must match what staff saw on screen
      if (p.expectedTotal !== undefined && Number(p.expectedTotal) !== t.total) fail("The bill changed. Please check it again.");
      const first = live[0];
      const bill = {
        id: `INV-${String(++state.seq.bill).padStart(4, "0")}`,
        label: first.mode === "Dine-in" ? fmtTable(first.table) : `Takeaway${first.guestName ? ` · ${first.guestName}` : ""}`,
        ...t,
        method,
        paidAt: new Date().toISOString(),
        items: live.flatMap((o) => o.items.map(({ name, qty, unitPrice }) => ({ name, qty, unitPrice }))),
      };
      state.bills.unshift(bill);
      // Paying doesn't change kitchen progress: food still cooking stays on the kitchen screen
      orders.forEach((o) => (o.settled = true));
      if (first.mode === "Dine-in") {
        state.alerts.forEach((a) => {
          if (a.mode === "Dine-in" && a.table === first.table) a.resolved = true;
        });
      }
      return bill;
    },

    moveTable(state, p) {
      const to = int(p.to, 1, state.settings.tableCount, 0);
      const from = int(p.from, 1, 99, 0);
      if (!to || to === from) fail("Pick a different table.");
      openOrders(state, `T${from}`).forEach((o) => (o.table = to));
      state.alerts.forEach((a) => {
        if (!a.resolved && a.mode === "Dine-in" && a.table === from) a.table = to;
      });
    },

    resolveAlert(state, p) {
      const a = state.alerts.find((x) => x.id === p.id);
      if (a) a.resolved = true;
    },

    saveItem(state, p) {
      const data = {
        name: text(p.name, 60),
        price: int(p.price, 1, 100000, 0),
        compareAt: int(p.compareAt, 0, 100000, 0),
        category: CATEGORIES.includes(p.category) ? p.category : "Food",
        kind: KINDS.includes(p.kind) ? p.kind : "food",
        prepTime: text(p.prepTime, 20) || "5 min",
        kcal: int(p.kcal, 0, 10000, 0),
        image: /^https?:\/\/[^\s"'<>\\]+$/.test(p.image || "") ? p.image.slice(0, 600) : "",
        description: text(p.description, 240),
        eggless: p.eggless === true,
        vegan: p.vegan === true,
        bestseller: p.bestseller === true,
      };
      if (!data.name || !data.price) fail("Name and price are required.");
      const item = state.menu.find((m) => m.id === p.id);
      if (item) Object.assign(item, data);
      else state.menu.unshift({ id: nextId(state, "m"), available: true, ...data });
    },

    toggleItem(state, p) {
      const m = state.menu.find((x) => x.id === p.id);
      if (m) m.available = !m.available;
    },

    deleteItem(state, p) {
      state.menu = state.menu.filter((m) => m.id !== p.id);
    },

    savePromo(state, p) {
      const code = text(p.code, 20).toUpperCase().replace(/[^A-Z0-9]/g, "");
      const type = p.type === "flat" ? "flat" : "percent";
      const value = int(p.value, 1, type === "percent" ? 100 : 100000, 0);
      if (!code || !value) fail("Enter a code and a discount value.");
      const data = { code, type, value, min: int(p.min, 0, 100000, 0), active: p.active !== false };
      const i = state.promos.findIndex((x) => x.code === code);
      if (i >= 0) state.promos[i] = data;
      else state.promos.push(data);
    },

    deletePromo(state, p) {
      state.promos = state.promos.filter((x) => x.code !== p.code);
    },

    setBookingStatus(state, p) {
      const b = state.bookings.find((x) => x.id === p.id);
      if (b && BOOKING_STATUS.includes(p.status)) b.status = p.status;
    },

    deleteBooking(state, p) {
      state.bookings = state.bookings.filter((b) => b.id !== p.id);
    },

    saveSettings(state, p) {
      const s = state.settings;
      s.cafeName = text(p.cafeName, 40) || "juniper";
      s.address = text(p.address, 120);
      s.phone = text(p.phone, 20);
      s.hours = text(p.hours, 40);
      s.gstRate = num(p.gstRate, 0, 28, 5);
      s.tableCount = int(p.tableCount, 1, 60, 12);
      s.accepting = p.accepting === true;
    },

    setAccepting(state, p) {
      state.settings.accepting = p.accepting === true;
    },

    restore(state, p) {
      const d = p.data;
      const lists = ["menu", "promos", "orders", "alerts", "bookings", "bills"];
      if (!d || !d.settings || !d.seq || !lists.every((k) => Array.isArray(d[k]))) fail("That file is not a Juniper backup.");
      lists.forEach((k) => (state[k] = d[k]));
      state.seq = d.seq;
      state.settings = { ...DEFAULT_SETTINGS, ...d.settings };
    },

    reset(state) {
      Object.assign(state, createState());
    },
  };

  const isPublic = (name) => Object.prototype.hasOwnProperty.call(PUBLIC, name);

  // Finished orders are dropped after two days; paid bills keep the permanent record
  function prune(state) {
    const cutoff = Date.now() - 2 * 86400000;
    state.orders = state.orders.filter((o) => !o.settled || inKitchen(o) || Date.parse(o.createdAt) > cutoff);
  }

  // Runs one action on a copy, so a failed action changes nothing
  function apply(state, name, payload, ctx) {
    const action = isPublic(name) ? PUBLIC[name] : Object.prototype.hasOwnProperty.call(STAFF, name) ? STAFF[name] : null;
    if (!action) fail("Unknown action.");
    if (!isPublic(name) && !ctx.staff) fail("Staff sign-in required.");
    if (!ctx.staff && !/^[A-Za-z0-9-]{8,40}$/.test(ctx.clientId || "")) fail("Please reload the page.");
    const draft = clone(state);
    const result = action(draft, payload || {}, ctx);
    prune(draft);
    return { state: draft, result: result || {} };
  }

  return {
    SIZE_EXTRA, MILK_EXTRA, EXTRA_SHOT_PRICE, CATEGORIES, ORDER_STEPS, BOOKING_STATUS, PAY_METHODS, SERVICE_TYPES, SLOTS,
    DEFAULT_SETTINGS, createState, apply, isPublic, publicView, calcTotals, billTotals, billKey, inKitchen,
    baseMilk, milkExtra, defaultOpts, unitPriceFor, lineSummary, promoLabel, localDate, slotMinutes, fmtTable,
  };
});
