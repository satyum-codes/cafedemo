/* ==========================================================================
   Juniper — Coffee, Kitchen & Good Days
   QR Table-Side Digital Ordering · Vanilla JavaScript
   Features: Two-column menu, value combos, customizer, persistent bag,
   multi-round table tracker, split bill & printable invoice, staff calls,
   table reservations, and Staff KDS / Manager portal (localStorage).
   ========================================================================== */

(() => {
  "use strict";

  /* ---------------- Uniform Stroke SVG Icons (Zero Emojis) ---------------- */
  const ICONS = {
    qr: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zm4 4h3v3h-3zm0-4h3v1m-4 5h1"/>',
    bell: '<path d="M6 8a6 6 0 1 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
    receipt: '<path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><path d="M8 7h8M8 11h8M8 15h5"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    layout: '<rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/>',
    utensils: '<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>',
    tag: '<path d="M12 2H2v10l9.29 9.29c.94.94 2.48.94 3.42 0l6.58-6.58c.94-.94.94-2.48 0-3.42L12 2Z"/><circle cx="7.5" cy="7.5" r="1.2" fill="currentColor" stroke="none"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    plus: '<path d="M5 12h14M12 5v14"/>',
    minus: '<path d="M5 12h14"/>',
    heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
    clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    flame: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
    bag: '<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>',
    chevronRight: '<path d="m9 18 6-6-6-6"/>',
    printer: '<path d="M6 9V2h12v7"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>',
    alert: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4M12 17h.01"/>',
    lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    trash: '<path d="M3 6h18M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',
    edit: '<path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    droplet: '<path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/>',
    sparkles: '<path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/>',
    creditCard: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/>',
    sliders: '<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>',
    more: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M20 21a8 8 0 0 0-16 0"/>',
  };

  function iconSVG(name, filled = false) {
    const body = ICONS[name] || ICONS.utensils;
    const fillAttr = filled ? 'currentColor' : 'none';
    return `<svg viewBox="0 0 24 24" fill="${fillAttr}" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
  }

  function hydrateIcons(root = document) {
    root.querySelectorAll("[data-icon]").forEach((el) => {
      const name = el.getAttribute("data-icon");
      el.innerHTML = iconSVG(name, el.hasAttribute("data-filled"));
    });
  }

  /* ---------------- Constants & Default Data ---------------- */
  const FALLBACK_IMAGE =
    "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80";

  const KEYS = {
    menu: "juniper_qr_menu_v3",
    orders: "juniper_qr_orders_v3",
    cart: "juniper_qr_cart_v3",
    favs: "juniper_qr_favs_v3",
    bookings: "juniper_qr_bookings_v3",
    alerts: "juniper_qr_alerts_v3",
    settings: "juniper_qr_settings_v3",
    session: "juniper_qr_session_v3",
    promo: "juniper_qr_promo_v3",
    tip: "juniper_qr_tip_v3",
    adminAuth: "juniper_qr_admin_auth_v3",
  };

  const DEFAULT_SETTINGS = {
    cafeName: "juniper",
    tagline: "Coffee · Kitchen",
    address: "24 Garden Lane, City Centre",
    phone: "+91 98765 43210",
    hours: "9:00 AM – 9:00 PM",
    gstRate: 5,
    accepting: true,
    demoPin: "1234",
  };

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

  const SEED_ORDERS = [
    {
      id: "ORD-2041",
      table: 2,
      round: 1,
      mode: "Dine-in",
      guestName: "Rohan",
      status: "Preparing",
      createdAt: new Date(Date.now() - 8 * 60000).toISOString(),
      subtotal: 410,
      discount: 0,
      promo: "",
      gst: 21,
      tip: 0,
      total: 431,
      items: [
        { name: "Classic Cappuccino", qty: 1, unitPrice: 190, summary: "Regular · Whole · Regular sweet", note: "Extra hot" },
        { name: "Honey Oat Latte", qty: 1, unitPrice: 220, summary: "Regular · Oat · Less sweet", note: "" },
      ],
    },
  ];

  const SEED_BOOKINGS = [
    {
      id: "BK-101",
      name: "Meera Nair",
      phone: "+91 98200 11223",
      date: localDate(),
      time: "6:00 PM",
      guests: "4",
      area: "Garden Courtyard",
      note: "Quiet table preferred",
      status: "Confirmed",
    },
  ];

  const PROMO_CODES = {
    FIRST10: { type: "percent", value: 10, min: 0, label: "10% off order" },
    COFFEE50: { type: "flat", value: 50, min: 250, label: "₹50 off ₹250+" },
    JUNIPER20: { type: "percent", value: 20, min: 500, label: "20% off ₹500+" },
  };

  const CATEGORIES = ["All", "Combos", "Coffee", "Tea", "Cold drinks", "Food", "Dessert", "Saved"];
  const SERVICE_OPTIONS = [
    { id: "Water Refill", icon: "droplet", desc: "Chilled still water for the table" },
    { id: "Napkins & Cutlery", icon: "utensils", desc: "Extra forks, spoons, or tissues" },
    { id: "Clean Table", icon: "sparkles", desc: "Clear empty plates or cups" },
    { id: "Bill & Card Machine", icon: "creditCard", desc: "Bring POS card terminal or receipt" },
    { id: "Call Server", icon: "user", desc: "Quick help with your order" },
  ];

  const SIZE_EXTRA = { Regular: 0, Large: 50 };
  const MILK_EXTRA = { Whole: 0, Oat: 40, Almond: 40 };
  const EXTRA_SHOT_PRICE = 60;
  const TABLE_COUNT = 24;
  const ORDER_STEPS = ["New", "Preparing", "Ready", "Completed"];
  const STEP_LABELS = ["Sent", "Preparing", "Ready", "Served"];

  /* ---------------- Helpers ---------------- */
  const readJSON = (key, fallback) => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  };

  const writeJSON = (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage quota restrictions
    }
  };

  const esc = (str) =>
    String(str ?? "").replace(/[&<>"']/g, (ch) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]
    );

  const money = (n) => `₹${Math.round(Number(n) || 0).toLocaleString("en-IN")}`;
  const fmtTable = (t) => `Table ${String(t).padStart(2, "0")}`;
  const $ = (id) => document.getElementById(id);

  function prepMinutes(label) {
    const s = String(label || "").toLowerCase();
    if (s.includes("ready")) return 0;
    const match = s.match(/\d+/);
    return match ? Number(match[0]) : 10;
  }

  function minsAgo(iso) {
    const diff = Math.max(0, Math.floor((Date.now() - new Date(iso).getTime()) / 60000));
    if (diff < 1) return "Just now";
    if (diff === 1) return "1 min ago";
    if (diff < 60) return `${diff} mins ago`;
    if (diff < 1440) return `${Math.floor(diff / 60)} hr ago`;
    return new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short" });
  }

  // Calendar date in the device's own time zone (toISOString would give the UTC date)
  function localDate(d = new Date()) {
    const pad = (n) => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  }

  function gstRate() {
    const rate = Number(settings.gstRate);
    return Number.isFinite(rate) && rate >= 0 ? rate : 5;
  }

  // The milk a drink is priced with, so choosing it costs nothing extra
  const baseMilk = (item) => (/\boat\b/i.test(item.name) ? "Oat" : "Whole");
  const milkExtra = (item, milk) => (milk === baseMilk(item) ? 0 : MILK_EXTRA[milk] || 0);

  /* ---------------- App State ---------------- */
  let settings = { ...DEFAULT_SETTINGS, ...readJSON(KEYS.settings, {}) };
  let menu = readJSON(KEYS.menu, null);
  if (!Array.isArray(menu) || menu.length === 0) {
    menu = DEFAULT_MENU.map((x) => ({ ...x }));
    writeJSON(KEYS.menu, menu);
  }

  let orders = readJSON(KEYS.orders, null);
  if (!Array.isArray(orders)) {
    orders = SEED_ORDERS.map((x) => ({ ...x }));
    writeJSON(KEYS.orders, orders);
  }

  let bookings = readJSON(KEYS.bookings, null);
  if (!Array.isArray(bookings)) {
    bookings = SEED_BOOKINGS.map((x) => ({ ...x }));
    writeJSON(KEYS.bookings, bookings);
  }

  let alerts = Array.isArray(readJSON(KEYS.alerts, [])) ? readJSON(KEYS.alerts, []) : [];
  let cart = Array.isArray(readJSON(KEYS.cart, [])) ? readJSON(KEYS.cart, []) : [];
  let favorites = new Set(Array.isArray(readJSON(KEYS.favs, [])) ? readJSON(KEYS.favs, []) : []);

  let session = { table: 4, mode: "Dine-in", guestName: "", ...readJSON(KEYS.session, {}) };
  // Read ?table=N from QR scan URL if provided
  try {
    const urlTable = Number(new URLSearchParams(window.location.search).get("table"));
    if (urlTable >= 1 && urlTable <= TABLE_COUNT) {
      session.table = urlTable;
      session.mode = "Dine-in";
      writeJSON(KEYS.session, session);
    }
  } catch {
    // Ignore URL parsing errors
  }

  let activePromo = String(readJSON(KEYS.promo, "") || "");
  let promoFeedback = { text: "", ok: true };
  let selectedTip = Number(readJSON(KEYS.tip, 0)) || 0;
  let splitCount = 2;
  let payMethod = "UPI / QR";

  let activeCategory = "All";
  let activeFilter = "all";
  let searchQuery = "";
  let sortMode = "featured";

  let selectedService = SERVICE_OPTIONS[0].id;
  let tempTable = session.table;
  let tempMode = session.mode;

  let adminAuthed = Boolean(readJSON(KEYS.adminAuth, false));
  let adminTab = "kds";
  let kdsFilter = "All";

  let customState = {
    editIndex: -1,
    item: null,
    size: "Regular",
    milk: "Whole",
    sweet: "Regular",
    temp: "Standard",
    extraShot: false,
    prep: "Served fresh",
    cutlery: true,
    note: "",
    qty: 1,
  };

  let toastTimer = null;

  /* ---------------- UI Helpers ---------------- */
  function showToast(msg) {
    const el = $("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  function syncScrollLock() {
    const drawerOpen = $("cartDrawer").classList.contains("open");
    const modalOpen = Boolean(document.querySelector(".modal-shell.visible"));
    document.body.classList.toggle("no-scroll", drawerOpen || modalOpen);
    syncHistory();
  }

  function openModal(id) {
    const el = $(id);
    if (!el) return;
    el.classList.add("visible");
    syncScrollLock();
  }

  function closeModal(id) {
    const el = $(id);
    if (!el) return;
    el.classList.remove("visible");
    syncScrollLock();
  }

  function openDrawer() {
    $("cartDrawer").classList.add("open");
    $("cartDrawer").setAttribute("aria-hidden", "false");
    $("backdrop").classList.add("visible");
    syncScrollLock();
    renderBag();
  }

  function closeDrawer() {
    $("cartDrawer").classList.remove("open");
    $("cartDrawer").setAttribute("aria-hidden", "true");
    $("backdrop").classList.remove("visible");
    syncScrollLock();
  }

  /* ---------------- Pricing Math ---------------- */
  function calcTotals(items = cart, promoCode = activePromo, tip = selectedTip) {
    const subtotal = items.reduce((sum, line) => sum + line.unitPrice * line.qty, 0);
    let discount = 0;
    const upper = String(promoCode || "").toUpperCase();
    const rule = PROMO_CODES[upper];
    if (rule && subtotal >= rule.min) {
      discount = rule.type === "percent" ? Math.round((subtotal * rule.value) / 100) : rule.value;
      discount = Math.min(discount, subtotal);
    }
    const taxable = Math.max(0, subtotal - discount);
    const rate = gstRate();
    const gst = Math.round((taxable * rate) / 100);
    const cgst = Math.floor(gst / 2);
    const sgst = gst - cgst;
    const appliedTip = subtotal > 0 ? Number(tip) || 0 : 0;
    const total = taxable + gst + appliedTip;
    return { subtotal, discount, promoApplied: discount > 0 ? upper : "", taxable, gst, cgst, sgst, rate, tip: appliedTip, total };
  }

  function lineSummary(item, state) {
    const parts = [];
    if (item.kind === "drink-milk") {
      parts.push(state.size, `${state.milk} milk`, `${state.sweet} sweet`);
      if (state.temp !== "Standard") parts.push(state.temp);
      if (state.extraShot) parts.push("Extra shot");
    } else if (item.kind === "drink-black") {
      parts.push(state.size, `${state.sweet} sweet`);
      if (state.temp !== "Standard") parts.push(state.temp);
      if (state.extraShot) parts.push("Extra shot");
    } else if (item.kind === "combo") {
      parts.push(state.size === "Large" ? "Large drink upgrade" : "Regular drink");
      parts.push(state.cutlery ? "With cutlery" : "No cutlery");
    } else {
      parts.push(state.prep);
      parts.push(state.cutlery ? "With cutlery" : "No cutlery");
    }
    return parts.join(" · ");
  }

  function unitPriceFor(item, state) {
    let price = Number(item.price) || 0;
    if (item.kind === "drink-milk") {
      price += SIZE_EXTRA[state.size] || 0;
      price += milkExtra(item, state.milk);
      if (state.extraShot) price += EXTRA_SHOT_PRICE;
    } else if (item.kind === "drink-black") {
      price += SIZE_EXTRA[state.size] || 0;
      if (state.extraShot) price += EXTRA_SHOT_PRICE;
    } else if (item.kind === "combo") {
      price += SIZE_EXTRA[state.size] || 0;
    }
    return price;
  }

  function itemQtyInCart(itemId) {
    return cart.filter((line) => line.itemId === itemId).reduce((sum, l) => sum + l.qty, 0);
  }

  // Keep the bag in step with the menu: drop sold-out or deleted items, apply new prices
  function refreshCart() {
    const removed = [];
    cart = cart.filter((line) => {
      const item = menu.find((m) => m.id === line.itemId);
      if (!item || !item.available) {
        removed.push(line.name);
        return false;
      }
      line.name = item.name;
      if (line.opts) {
        line.unitPrice = unitPriceFor(item, line.opts);
        line.summary = lineSummary(item, line.opts);
      }
      return true;
    });
    writeJSON(KEYS.cart, cart);
    return removed;
  }

  /* ---------------- Header & Settings Sync ---------------- */
  function syncHeaderAndBanner() {
    const brand = settings.cafeName || "juniper";
    $("headerBrandName").textContent = brand;
    $("footerBrandName").textContent = `${brand.charAt(0).toUpperCase() + brand.slice(1)} Coffee & Kitchen`;
    $("footerAddress").textContent = settings.address;
    $("footerPhone").textContent = settings.phone;

    const paused = !settings.accepting;
    $("headerStatusDot").classList.toggle("paused", paused);
    $("headerStatusText").textContent = paused ? "Paused" : `Open · ${settings.hours}`;
    $("pausedBanner").classList.toggle("hidden", !paused);

    const isDineIn = session.mode === "Dine-in";
    const placeText = isDineIn ? fmtTable(session.table) : "Takeaway";
    $("headerTableLabel").textContent = placeText;
    $("bannerModeLabel").textContent = `${session.mode} · Digital Menu`;
    $("bannerGreeting").textContent = isDineIn
      ? `Order straight to ${fmtTable(session.table)}`
      : "Order ahead for quick takeaway";
    $("callModalSub").textContent = isDineIn
      ? `A team member will head to ${fmtTable(session.table)} shortly.`
      : "Need help with your takeaway order? Alert our counter team.";

    // Active round count for this table/session
    const myRounds = getSessionOrders().filter((o) => o.status !== "Completed" && o.status !== "Cancelled");
    const trBadge = $("trackerBadge");
    trBadge.textContent = String(myRounds.length);
    trBadge.classList.toggle("hidden", myRounds.length === 0);

    // Staff badge (New orders + open alerts)
    const newCount = orders.filter((o) => o.status === "New").length;
    const alertCount = alerts.filter((a) => !a.resolved).length;
    const sBadge = $("staffBadge");
    sBadge.textContent = String(newCount + alertCount);
    sBadge.classList.toggle("hidden", newCount + alertCount === 0);

    for (const [id, n] of [["navOrdersBadge", myRounds.length], ["moreStaffBadge", newCount + alertCount]]) {
      $(id).textContent = String(n);
      $(id).classList.toggle("hidden", n === 0);
    }
    $("moreCall").href = `tel:${String(settings.phone).replace(/[^+0-9]/g, "")}`;
  }

  // Only rounds on the open (unpaid) bill
  function getSessionOrders() {
    const open = orders.filter((o) => !o.settled);
    if (session.mode === "Takeaway") {
      return open.filter((o) => o.mode === "Takeaway");
    }
    return open.filter((o) => o.mode === "Dine-in" && Number(o.table) === Number(session.table));
  }

  /* ---------------- Category Rail & Two-Column Menu ---------------- */
  function countForCategory(cat) {
    if (cat === "All") return menu.length;
    if (cat === "Saved") return menu.filter((i) => favorites.has(i.id)).length;
    return menu.filter((i) => i.category === cat).length;
  }

  function renderCategories() {
    const rail = $("categoryRail");
    rail.innerHTML = CATEGORIES.map((cat) => {
      const active = activeCategory === cat ? " active" : "";
      const count = countForCategory(cat);
      return `<button type="button" role="tab" aria-selected="${activeCategory === cat}" class="cat-chip${active}" data-cat="${esc(cat)}">
        <span>${esc(cat)}</span>
        <span class="cat-count tabular">${count}</span>
      </button>`;
    }).join("");
  }

  function getFilteredItems() {
    const q = searchQuery.trim().toLowerCase();
    let list = menu.filter((item) => {
      if (activeCategory === "Saved" && !favorites.has(item.id)) return false;
      if (activeCategory !== "All" && activeCategory !== "Saved" && item.category !== activeCategory) return false;
      if (activeFilter === "bestseller" && !item.bestseller) return false;
      if (activeFilter === "veg" && !item.eggless) return false;
      if (activeFilter === "vegan" && !item.vegan) return false;
      if (q) {
        const hay = `${item.name} ${item.description} ${item.category}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sortMode === "price-asc") list.sort((a, b) => a.price - b.price);
    else if (sortMode === "price-desc") list.sort((a, b) => b.price - a.price);
    else if (sortMode === "quick") list.sort((a, b) => prepMinutes(a.prepTime) - prepMinutes(b.prepTime));
    else {
      list.sort((a, b) => Number(b.available) - Number(a.available) || Number(b.bestseller) - Number(a.bestseller));
    }
    return list;
  }

  function renderMenuCard(item) {
    const qty = itemQtyInCart(item.id);
    const fav = favorites.has(item.id);
    const isCombo = item.category === "Combos";
    const savings = isCombo && item.compareAt > item.price ? item.compareAt - item.price : 0;
    const badgeHTML = savings > 0
      ? `<span class="media-tag savings">Save ${money(savings)}</span>`
      : item.bestseller
        ? `<span class="media-tag">Bestseller</span>`
        : "";

    const actionHTML = !item.available
      ? `<button type="button" class="btn-add" disabled>Sold Out</button>`
      : qty > 0
        ? `<div class="stepper" role="group" aria-label="Quantity for ${esc(item.name)}">
            <button type="button" data-quick-dec="${esc(item.id)}" aria-label="Decrease ${esc(item.name)}">${iconSVG("minus")}</button>
            <span class="tabular">${qty}</span>
            <button type="button" data-quick-inc="${esc(item.id)}" aria-label="Increase ${esc(item.name)}">${iconSVG("plus")}</button>
          </div>`
        : `<button type="button" class="btn-add" data-open-custom="${esc(item.id)}" ${!settings.accepting ? "disabled" : ""}>
            <span>ADD</span>
            <span class="icon">${iconSVG("plus")}</span>
          </button>`;

    const dietLabel = item.vegan ? "Vegan" : item.eggless ? "Veg" : "Egg";

    return `<article class="menu-card${item.available ? "" : " sold-out"}">
      <div class="card-media">
        <button type="button" class="card-thumb" data-open-custom="${esc(item.id)}" aria-label="Customize ${esc(item.name)}">
          <img src="${esc(item.image || FALLBACK_IMAGE)}" alt="${esc(item.name)}" loading="lazy" onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}'">
        </button>
        ${badgeHTML}
        <button type="button" class="fav-btn${fav ? " active" : ""}" data-toggle-fav="${esc(item.id)}" aria-label="${fav ? "Remove from saved" : "Save item"}">
          <span class="icon">${iconSVG("heart", fav)}</span>
        </button>
        ${!item.available ? '<div class="sold-overlay">Unavailable</div>' : ""}
      </div>

      <div class="card-body">
        <div class="card-top-meta">
          <span class="diet-mark${item.eggless ? "" : " egg"}" title="${dietLabel}"></span>
          <span class="card-label${item.eggless ? " veg-text" : ""}">${dietLabel}</span>
        </div>

        <button type="button" class="card-title-btn" data-open-custom="${esc(item.id)}">${esc(item.name)}</button>
        <p class="card-desc">${esc(item.description)}</p>

        <div class="card-specs">
          <span class="card-spec-item"><span class="icon">${iconSVG("clock")}</span>${esc(item.prepTime || "5 min")}</span>
          ${item.kcal ? `<span class="card-spec-item"><span class="icon">${iconSVG("flame")}</span>${item.kcal} kcal</span>` : ""}
        </div>

        <div class="card-footer">
          <div class="price-block">
            <span class="price-now tabular">${money(item.price)}</span>
            ${savings > 0 ? `<span class="price-old tabular">${money(item.compareAt)}</span>` : ""}
          </div>
          <div class="card-action-slot">${actionHTML}</div>
        </div>
      </div>
    </article>`;
  }

  function syncNavState() {
    const onSaved = activeCategory === "Saved";
    $("navSaved").classList.toggle("active", onSaved);
    $("navMenu").classList.toggle("active", !onSaved);
    $("filterToggle").classList.toggle("has-value", activeFilter !== "all" || sortMode !== "featured");
  }

  function setFilterPills() {
    document.querySelectorAll("[data-filter]").forEach((b) => {
      const on = b.getAttribute("data-filter") === activeFilter;
      b.classList.toggle("active", on);
      b.setAttribute("aria-pressed", String(on));
    });
  }

  function resetView(category = "All", filter = "all") {
    activeCategory = category;
    activeFilter = filter;
    searchQuery = "";
    sortMode = "featured";
    $("menuSearch").value = "";
    $("sortSelect").value = "featured";
    $("clearSearchBtn").classList.add("hidden");
    setFilterPills();
    renderMenu();
  }

  function scrollToMenu(force = false) {
    const host = $("menuSections");
    const offset = document.querySelector(".site-header").offsetHeight + document.querySelector(".menu-toolbar").offsetHeight + 8;
    const top = host.getBoundingClientRect().top + window.scrollY - offset;
    if (force || window.scrollY > top) window.scrollTo({ top, behavior: "smooth" });
  }

  function renderMenu() {
    renderCategories();
    syncNavState();
    // Keep the selected category visible in the sideways-scrolling rail
    const rail = $("categoryRail");
    const chip = rail.querySelector(".cat-chip.active");
    if (chip) {
      const c = chip.getBoundingClientRect();
      const r = rail.getBoundingClientRect();
      if (c.left < r.left) rail.scrollLeft -= r.left - c.left;
      else if (c.right > r.right) rail.scrollLeft += c.right - r.right;
    }
    const host = $("menuSections");
    const items = getFilteredItems();

    if (items.length === 0) {
      host.innerHTML = `<div class="menu-grid">
        <div class="empty-state">
          <div class="empty-icon-circle"><span class="icon">${iconSVG("search")}</span></div>
          <h3>${activeCategory === "Saved" && favorites.size === 0 ? "Nothing saved yet" : "No matching items"}</h3>
          <p>${activeCategory === "Saved" && favorites.size === 0 ? "Tap the heart on any dish or drink to keep it here." : "Try clearing your search or switching back to all categories."}</p>
          <button type="button" class="btn-secondary" id="resetFiltersBtn">Reset Filters</button>
        </div>
      </div>`;
      return;
    }

    const showGrouped =
      activeCategory === "All" &&
      activeFilter === "all" &&
      !searchQuery.trim() &&
      sortMode === "featured";

    if (showGrouped) {
      const combos = items.filter((i) => i.category === "Combos");
      const singles = items.filter((i) => i.category !== "Combos");
      let html = "";
      if (combos.length > 0) {
        html += `<section id="combosSection" class="menu-section">
          <div class="menu-section-head">
            <h2 class="menu-section-title">Value Combos</h2>
            <span class="menu-section-meta tabular">${combos.length} sets · Best value</span>
          </div>
          <div class="menu-grid">${combos.map(renderMenuCard).join("")}</div>
        </section>`;
      }
      if (singles.length > 0) {
        html += `<section id="allMenuSection" class="menu-section">
          <div class="menu-section-head">
            <h2 class="menu-section-title">Coffee, Kitchen &amp; Desserts</h2>
            <span class="menu-section-meta tabular">${singles.length} items</span>
          </div>
          <div class="menu-grid">${singles.map(renderMenuCard).join("")}</div>
        </section>`;
      }
      host.innerHTML = html;
    } else {
      const title = activeCategory === "All" ? "Menu Results" : activeCategory;
      host.innerHTML = `<section class="menu-section">
        <div class="menu-section-head">
          <h2 class="menu-section-title">${esc(title)}</h2>
          <span class="menu-section-meta tabular">${items.length} item${items.length === 1 ? "" : "s"}</span>
        </div>
        <div class="menu-grid">${items.map(renderMenuCard).join("")}</div>
      </section>`;
    }
  }

  /* ---------------- Bag (Desktop Sidebar + Mobile Drawer) ---------------- */
  function getUpsells() {
    const inBagIds = new Set(cart.map((l) => l.itemId));
    const hasDrink = cart.some((l) => {
      const item = menu.find((m) => m.id === l.itemId);
      return item && (item.kind === "drink-milk" || item.kind === "drink-black");
    });
    const candidates = menu.filter((m) => {
      if (!m.available || inBagIds.has(m.id) || m.category === "Combos") return false;
      return hasDrink ? (m.kind === "food" || m.kind === "dessert") : (m.kind === "drink-milk" || m.kind === "drink-black");
    });
    return candidates.slice(0, 2);
  }

  function buildBagMarkup(isDrawer) {
    const totalQty = cart.reduce((s, l) => s + l.qty, 0);
    const t = calcTotals();
    const placeText = session.mode === "Dine-in" ? fmtTable(session.table) : "Takeaway";
    const roundNum = getSessionOrders().length + 1;

    const headHTML = `<div class="bag-head">
      <div>
        <div class="bag-head-title">
          <span class="icon">${iconSVG("bag")}</span>
          <span>Your Order (${totalQty})</span>
        </div>
        <div class="bag-head-sub">${placeText} · Round ${roundNum}</div>
      </div>
      ${isDrawer
        ? `<button type="button" class="close-btn" data-close-drawer aria-label="Close bag"><span class="icon">${iconSVG("x")}</span></button>`
        : totalQty > 0
          ? `<button type="button" class="text-action danger" data-clear-cart>Clear</button>`
          : ""}
    </div>`;

    const modeHTML = `<div class="mode-switch" role="group" aria-label="Fulfillment mode">
      <button type="button" class="mode-btn${session.mode === "Dine-in" ? " active" : ""}" data-switch-mode="Dine-in">
        <span class="icon">${iconSVG("utensils")}</span>
        <span>${fmtTable(session.table)}</span>
      </button>
      <button type="button" class="mode-btn${session.mode === "Takeaway" ? " active" : ""}" data-switch-mode="Takeaway">
        <span class="icon">${iconSVG("bag")}</span>
        <span>Takeaway</span>
      </button>
    </div>`;

    if (cart.length === 0) {
      return `${headHTML}${modeHTML}
        <div class="bag-scroll">
          <div class="bag-empty">
            <div class="empty-icon-circle"><span class="icon">${iconSVG("bag")}</span></div>
            <h4>Your tray is empty</h4>
            <p>Tap any item from the menu to customize and add it to Round ${roundNum}.</p>
            <button type="button" class="btn-secondary" data-jump-bestsellers>Browse Bestsellers</button>
          </div>
        </div>`;
    }

    const itemsHTML = cart.map((line, idx) => {
      const m = menu.find((x) => x.id === line.itemId);
      const eggless = m ? m.eggless : true;
      return `<div class="bag-item">
        <div class="bag-item-top">
          <div class="bag-item-info">
            <span class="diet-mark${eggless ? "" : " egg"}" style="margin-top:3px;"></span>
            <div style="min-width:0;">
              <div class="bag-item-name">${esc(line.name)}</div>
              <div class="bag-item-meta">${esc(line.summary)}${line.note ? ` · "${esc(line.note)}"` : ""}</div>
            </div>
          </div>
          <div class="bag-item-price tabular">${money(line.unitPrice * line.qty)}</div>
        </div>
        <div class="bag-item-bottom">
          <div class="bag-item-links">
            <button type="button" class="text-action" data-edit-cart="${idx}">Edit</button>
            <button type="button" class="text-action danger" data-remove-cart="${idx}">Remove</button>
          </div>
          <div class="bag-stepper">
            <button type="button" data-cart-dec="${idx}" aria-label="Decrease quantity"><span class="icon">${iconSVG("minus")}</span></button>
            <span class="tabular">${line.qty}</span>
            <button type="button" data-cart-inc="${idx}" aria-label="Increase quantity"><span class="icon">${iconSVG("plus")}</span></button>
          </div>
        </div>
      </div>`;
    }).join("");

    const upsells = getUpsells();
    const upsellHTML = upsells.length > 0
      ? `<div class="upsell-box">
          <div class="upsell-title">Pairs well with your order</div>
          <div class="upsell-list">
            ${upsells.map((u) => `<div class="upsell-row">
              <div class="upsell-row-left">
                <img src="${esc(u.image || FALLBACK_IMAGE)}" alt="" onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}'">
                <div style="min-width:0;">
                  <div class="upsell-name">${esc(u.name)}</div>
                  <div class="upsell-price tabular">${money(u.price)}</div>
                </div>
              </div>
              <button type="button" class="btn-mini-add" data-upsell-add="${esc(u.id)}">+ Add</button>
            </div>`).join("")}
          </div>
        </div>`
      : "";

    const promoHTML = `<div>
      <div class="bag-section-label">Promo Code</div>
      <form class="promo-form" data-promo-form>
        <input class="promo-input" type="text" value="${esc(activePromo)}" placeholder="Enter code" aria-label="Promo code">
        <button type="submit" class="btn-outline-sm">${t.promoApplied ? "Applied" : "Apply"}</button>
      </form>
      <div class="promo-chips">
        ${Object.keys(PROMO_CODES).map((code) => `<button type="button" class="promo-chip${t.promoApplied === code ? " applied" : ""}" data-apply-promo="${code}">${code}</button>`).join("")}
        ${activePromo ? `<button type="button" class="text-action danger" data-clear-promo style="font-size:11px;">Remove</button>` : ""}
      </div>
      ${activePromo && !t.promoApplied && PROMO_CODES[activePromo]
        ? `<div class="promo-msg err">Add ${money(PROMO_CODES[activePromo].min - t.subtotal)} more to use ${esc(activePromo)}.</div>`
        : promoFeedback.text ? `<div class="promo-msg ${promoFeedback.ok ? "ok" : "err"}">${esc(promoFeedback.text)}</div>` : ""}
    </div>`;

    const tipHTML = `<div>
      <div class="bag-section-label">Team Tip</div>
      <div class="tip-grid">
        ${[0, 20, 50, 100].map((amt) => `<button type="button" class="tip-btn${selectedTip === amt ? " active" : ""}" data-set-tip="${amt}">${amt === 0 ? "None" : money(amt)}</button>`).join("")}
      </div>
    </div>`;

    const billHTML = `<div class="bill-breakdown">
      <div class="bill-row"><span>Subtotal</span><span class="tabular">${money(t.subtotal)}</span></div>
      ${t.discount > 0 ? `<div class="bill-row discount"><span>Discount (${esc(t.promoApplied)})</span><span class="tabular">-${money(t.discount)}</span></div>` : ""}
      <div class="bill-row"><span>CGST (${t.rate / 2}%)</span><span class="tabular">${money(t.cgst)}</span></div>
      <div class="bill-row"><span>SGST (${t.rate / 2}%)</span><span class="tabular">${money(t.sgst)}</span></div>
      ${t.tip > 0 ? `<div class="bill-row"><span>Team tip</span><span class="tabular">${money(t.tip)}</span></div>` : ""}
      <div class="bill-row total"><span>To Pay</span><span class="tabular">${money(t.total)}</span></div>
    </div>`;

    const footHTML = `<div class="bag-foot">
      <button type="button" class="btn-primary" data-place-order ${!settings.accepting ? "disabled" : ""}>
        <span>${settings.accepting ? `Send Round ${roundNum} to Kitchen` : "Ordering Paused"}</span>
        <span class="tabular">· ${money(t.total)}</span>
      </button>
      <div style="font-size:11px; color:var(--muted); text-align:center;">No upfront payment needed — settle at the table anytime.</div>
    </div>`;

    return `${headHTML}${modeHTML}<div class="bag-scroll"><div class="bag-items">${itemsHTML}</div>${upsellHTML}${promoHTML}${tipHTML}${billHTML}</div>${footHTML}`;
  }

  function renderBag() {
    // Redrawing must not jump the list back to the top
    const hosts = ["bagSidebarHost", "drawerBagHost"];
    const scrolls = hosts.map((id) => $(id).querySelector(".bag-scroll")?.scrollTop || 0);
    $("bagSidebarHost").innerHTML = buildBagMarkup(false);
    $("drawerBagHost").innerHTML = buildBagMarkup(true);
    hosts.forEach((id, i) => {
      const el = $(id).querySelector(".bag-scroll");
      if (el) el.scrollTop = scrolls[i];
    });

    const totalQty = cart.reduce((s, l) => s + l.qty, 0);
    const t = calcTotals();
    const bar = $("mobileCartBar");
    $("mcbCount").textContent = String(totalQty);
    $("mcbTotal").textContent = money(t.total);
    $("mcbSub").textContent = `Incl. GST · ${session.mode === "Dine-in" ? fmtTable(session.table) : "Takeaway"}`;
    bar.classList.toggle("visible", totalQty > 0);
    document.body.classList.toggle("has-cart-bar", totalQty > 0);
  }

  /* ---------------- Item Customizer ---------------- */
  function openCustomizer(itemId, editIndex = -1) {
    const item = menu.find((m) => m.id === itemId);
    if (!item || !item.available) return;

    const existing = editIndex >= 0 ? cart[editIndex] : null;
    customState = {
      editIndex,
      item,
      size: existing?.opts?.size || "Regular",
      milk: existing?.opts?.milk || baseMilk(item),
      sweet: existing?.opts?.sweet || "Regular",
      temp: existing?.opts?.temp || "Standard",
      extraShot: Boolean(existing?.opts?.extraShot),
      prep: existing?.opts?.prep || "Served fresh",
      cutlery: existing?.opts?.cutlery ?? true,
      note: existing?.note || "",
      qty: existing?.qty || 1,
    };

    $("customImage").src = item.image || FALLBACK_IMAGE;
    $("customImage").alt = item.name;
    renderCustomizerBody();
    openModal("customModal");
    $("customBody").scrollTop = 0;
  }

  function renderCustomizerBody() {
    const { item } = customState;
    if (!item) return;
    const dietLabel = item.vegan ? "Vegan" : item.eggless ? "Veg" : "Contains Egg";

    let optionsHTML = "";
    if (item.kind === "drink-milk" || item.kind === "drink-black") {
      optionsHTML += `<div class="opt-group">
        <div class="opt-label"><span>Cup Size</span><span>Required</span></div>
        <div class="opt-grid">
          ${["Regular", "Large"].map((sz) => `<button type="button" class="opt-pill${customState.size === sz ? " selected" : ""}" data-copt="size" data-val="${sz}">
            <span>${sz}</span><span class="opt-meta">${SIZE_EXTRA[sz] ? `+${money(SIZE_EXTRA[sz])}` : "Included"}</span>
          </button>`).join("")}
        </div>
      </div>`;

      if (item.kind === "drink-milk") {
        optionsHTML += `<div class="opt-group">
          <div class="opt-label"><span>Milk Choice</span><span>Required</span></div>
          <div class="opt-grid cols-3">
            ${["Whole", "Oat", "Almond"].map((mk) => `<button type="button" class="opt-pill${customState.milk === mk ? " selected" : ""}" data-copt="milk" data-val="${mk}">
              <span>${mk}</span><span class="opt-meta">${milkExtra(item, mk) ? `+${money(milkExtra(item, mk))}` : "Included"}</span>
            </button>`).join("")}
          </div>
        </div>`;
      }

      optionsHTML += `<div class="opt-group">
        <div class="opt-label"><span>Sweetness</span></div>
        <div class="opt-grid cols-4">
          ${["Zero", "Less", "Regular", "Extra"].map((sw) => `<button type="button" class="opt-pill${customState.sweet === sw ? " selected" : ""}" data-copt="sweet" data-val="${sw}">
            <span>${sw}</span>
          </button>`).join("")}
        </div>
      </div>`;

      optionsHTML += `<div class="opt-group">
        <div class="opt-label"><span>Add-ons &amp; Ice</span></div>
        <div class="opt-grid">
          <button type="button" class="opt-pill${customState.extraShot ? " selected" : ""}" data-toggle-shot>
            <span>Extra Espresso Shot</span><span class="opt-meta">+${money(EXTRA_SHOT_PRICE)}</span>
          </button>
          <button type="button" class="opt-pill${customState.temp === "Less ice" ? " selected" : ""}" data-copt="temp" data-val="${customState.temp === "Less ice" ? "Standard" : "Less ice"}">
            <span>Less Ice</span><span class="opt-meta">Free</span>
          </button>
        </div>
      </div>`;
    } else if (item.kind === "combo") {
      optionsHTML += `<div class="opt-group">
        <div class="opt-label"><span>Drink Size Upgrade</span></div>
        <div class="opt-grid">
          ${["Regular", "Large"].map((sz) => `<button type="button" class="opt-pill${customState.size === sz ? " selected" : ""}" data-copt="size" data-val="${sz}">
            <span>${sz === "Large" ? "Upgrade to Large" : "Regular Drink"}</span>
            <span class="opt-meta">${SIZE_EXTRA[sz] ? `+${money(SIZE_EXTRA[sz])}` : "Included"}</span>
          </button>`).join("")}
        </div>
      </div>`;
    } else {
      const prepChoices = item.kind === "dessert"
        ? ["Served fresh", "Gently warmed"]
        : ["Served fresh", "Extra toasted", "No chilli flakes"];
      optionsHTML += `<div class="opt-group">
        <div class="opt-label"><span>Preparation</span></div>
        <div class="opt-grid${prepChoices.length === 3 ? " cols-3" : ""}">
          ${prepChoices.map((pr) => `<button type="button" class="opt-pill${customState.prep === pr ? " selected" : ""}" data-copt="prep" data-val="${pr}">
            <span>${pr}</span>
          </button>`).join("")}
        </div>
      </div>`;
    }

    if (item.kind === "food" || item.kind === "dessert" || item.kind === "combo") {
      optionsHTML += `<div class="opt-group">
        <div class="opt-label"><span>Cutlery &amp; Napkins</span></div>
        <div class="opt-grid">
          <button type="button" class="opt-pill${customState.cutlery ? " selected" : ""}" data-copt-bool="cutlery" data-val="true"><span>Include Cutlery</span></button>
          <button type="button" class="opt-pill${!customState.cutlery ? " selected" : ""}" data-copt-bool="cutlery" data-val="false"><span>No Cutlery</span></button>
        </div>
      </div>`;
    }

    $("customBody").innerHTML = `
      <div class="custom-meta-bar">
        <span class="diet-mark${item.eggless ? "" : " egg"}"></span>
        <span class="card-label${item.eggless ? " veg-text" : ""}">${dietLabel}</span>
        <span class="card-spec-item" style="font-size:12px; color:var(--muted);">· ${esc(item.prepTime || "5 min")}</span>
        ${item.kcal ? `<span class="card-spec-item" style="font-size:12px; color:var(--muted);">· ${item.kcal} kcal</span>` : ""}
      </div>
      <h2 id="customTitle" class="custom-title">${esc(item.name)}</h2>
      <p class="custom-desc">${esc(item.description)}</p>
      ${optionsHTML}
      <div class="opt-group">
        <div class="field">
          <label for="customNoteInput">Kitchen Note (optional)</label>
          <input id="customNoteInput" type="text" value="${esc(customState.note)}" placeholder="e.g. extra hot, serve together, allergies">
        </div>
      </div>`;

    syncCustomFooter();
  }

  function syncCustomFooter() {
    const unit = unitPriceFor(customState.item, customState);
    $("customQtyVal").textContent = String(customState.qty);
    $("customConfirmTotal").textContent = money(unit * customState.qty);
    const labelSpan = $("customConfirmBtn").querySelector("span");
    labelSpan.textContent = !settings.accepting ? "Ordering Paused" : customState.editIndex >= 0 ? "Update Item" : "Add to Order";
    $("customConfirmBtn").disabled = !settings.accepting;
  }

  function saveCustomToCart() {
    const { item } = customState;
    if (!item || !settings.accepting) return;
    const noteEl = $("customNoteInput");
    if (noteEl) customState.note = noteEl.value.trim();

    const line = {
      itemId: item.id,
      name: item.name,
      unitPrice: unitPriceFor(item, customState),
      qty: customState.qty,
      summary: lineSummary(item, customState),
      note: customState.note,
      opts: {
        size: customState.size,
        milk: customState.milk,
        sweet: customState.sweet,
        temp: customState.temp,
        extraShot: customState.extraShot,
        prep: customState.prep,
        cutlery: customState.cutlery,
      },
    };

    if (customState.editIndex >= 0) {
      cart[customState.editIndex] = line;
      showToast(`Updated ${item.name}`);
    } else {
      const matchIdx = cart.findIndex((x) => x.itemId === line.itemId && x.summary === line.summary && x.note === line.note);
      if (matchIdx >= 0) cart[matchIdx].qty += line.qty;
      else cart.push(line);
      showToast(`Added ${line.qty} x ${item.name}`);
    }

    writeJSON(KEYS.cart, cart);
    closeModal("customModal");
    renderMenu();
    renderBag();
  }

  /* ---------------- Quick Add / Stepper on Menu Cards ---------------- */
  function quickAddItem(itemId, showMsg = true) {
    if (!settings.accepting) {
      showToast("Ordering is currently paused.");
      return;
    }
    const item = menu.find((m) => m.id === itemId);
    if (!item || !item.available) return;
    // "+" repeats the choice already in the bag instead of adding a plain one
    const last = cart.map((l) => l.itemId).lastIndexOf(item.id);
    if (last >= 0) {
      cart[last].qty += 1;
    } else {
      const state = {
        size: "Regular",
        milk: baseMilk(item),
        sweet: "Regular",
        temp: "Standard",
        extraShot: false,
        prep: "Served fresh",
        cutlery: true,
      };
      cart.push({ itemId: item.id, name: item.name, unitPrice: unitPriceFor(item, state), qty: 1, summary: lineSummary(item, state), note: "", opts: state });
    }
    writeJSON(KEYS.cart, cart);
    if (showMsg) showToast(`Added ${item.name}`);
    renderMenu();
    renderBag();
  }

  function quickDecrementItem(itemId) {
    const idx = cart.map((l) => l.itemId).lastIndexOf(itemId);
    if (idx === -1) return;
    cart[idx].qty -= 1;
    if (cart[idx].qty <= 0) cart.splice(idx, 1);
    writeJSON(KEYS.cart, cart);
    renderMenu();
    renderBag();
  }

  /* ---------------- Place Order (Multi-Round Table Session) ---------------- */
  function placeOrder() {
    if (cart.length === 0) return;
    if (!settings.accepting) {
      showToast("Ordering is paused right now.");
      return;
    }
    const removed = refreshCart();
    if (removed.length) {
      renderMenu();
      renderBag();
      showToast(`Sold out and removed: ${removed.join(", ")}. Please check your bag.`);
      return;
    }
    const t = calcTotals();
    const round = getSessionOrders().length + 1;
    const order = {
      id: `ORD-${Math.floor(2100 + Math.random() * 7800)}`,
      table: session.table,
      round,
      mode: session.mode,
      guestName: session.guestName || "",
      status: "New",
      createdAt: new Date().toISOString(),
      subtotal: t.subtotal,
      discount: t.discount,
      promo: t.promoApplied,
      gst: t.gst,
      gstRate: t.rate,
      tip: t.tip,
      total: t.total,
      items: cart.map((l) => ({ itemId: l.itemId, opts: l.opts, name: l.name, qty: l.qty, unitPrice: l.unitPrice, summary: l.summary, note: l.note })),
    };

    orders.unshift(order);
    writeJSON(KEYS.orders, orders);
    cart = [];
    activePromo = "";
    promoFeedback = { text: "", ok: true };
    selectedTip = 0;
    writeJSON(KEYS.cart, cart);
    writeJSON(KEYS.promo, activePromo);
    writeJSON(KEYS.tip, selectedTip);

    closeDrawer();
    syncHeaderAndBanner();
    renderMenu();
    renderBag();
    showToast(`Round ${round} sent to kitchen (${order.id})`);
    openTrackerModal();
  }

  /* ---------------- Order Tracker, Split Bill & Invoice ---------------- */
  function openTrackerModal() {
    renderTracker();
    openModal("trackerModal");
    $("trackerBody").scrollTop = 0;
  }

  function renderTracker() {
    const placeText = session.mode === "Dine-in" ? fmtTable(session.table) : "Takeaway";
    $("trackerSub").textContent = `${placeText} · Live kitchen status & combined tax invoice`;
    const list = getSessionOrders();
    const body = $("trackerBody");

    if (list.length === 0) {
      body.innerHTML = `<div class="empty-state" style="border:none;">
        <div class="empty-icon-circle"><span class="icon">${iconSVG("receipt")}</span></div>
        <h3>No orders placed yet</h3>
        <p>Add dishes or drinks from the menu and send Round 1 straight to our kitchen.</p>
      </div>`;
      $("trackerPrintBtn").disabled = true;
      return;
    }

    $("trackerPrintBtn").disabled = list.every((o) => o.status === "Cancelled");
    const roundsHTML = list.map((ord) => {
      const stepIdx = ORDER_STEPS.indexOf(ord.status);
      const statusCls = `status-${ord.status.toLowerCase()}`;
      return `<div class="round-card">
        <div class="round-head">
          <div>
            <div class="round-title">Round ${ord.round || 1} · ${esc(ord.id)}</div>
            <div class="round-sub">${minsAgo(ord.createdAt)}${ord.guestName ? ` · ${esc(ord.guestName)}` : ""}</div>
          </div>
          <span class="status-pill ${statusCls}">${esc(ord.status)}</span>
        </div>
        ${ord.status !== "Cancelled" ? `<div class="progress-track">
          ${STEP_LABELS.map((lbl, i) => `<div class="progress-step${i <= stepIdx ? " done" : ""}">
            <div class="progress-bar"></div><span>${lbl}</span>
          </div>`).join("")}
        </div>` : ""}
        <div class="round-items">
          ${ord.items.map((it) => `<div class="round-item-row">
            <span><strong>${it.qty}x</strong> ${esc(it.name)} <span style="color:var(--muted); font-size:11.5px;">(${esc(it.summary)}${it.note ? ` · ${esc(it.note)}` : ""})</span></span>
            <span class="tabular" style="font-weight:600;">${money(it.unitPrice * it.qty)}</span>
          </div>`).join("")}
        </div>
        <div style="display:flex; justify-content:space-between; align-items:center; margin-top:10px; padding-top:8px; border-top:1px solid var(--line); font-size:12.5px;">
          <span style="color:var(--muted);">Round total (incl. GST)</span>
          <strong class="tabular">${money(ord.total)}</strong>
        </div>
        <button type="button" class="btn-secondary reorder-btn" data-reorder="${esc(ord.id)}">Order this again</button>
      </div>`;
    }).join("");

    const activeBillOrders = list.filter((o) => o.status !== "Cancelled");
    const grandSubtotal = activeBillOrders.reduce((s, o) => s + o.subtotal, 0);
    const grandDiscount = activeBillOrders.reduce((s, o) => s + o.discount, 0);
    const grandGst = activeBillOrders.reduce((s, o) => s + o.gst, 0);
    const grandTip = activeBillOrders.reduce((s, o) => s + o.tip, 0);
    const grandTotal = activeBillOrders.reduce((s, o) => s + o.total, 0);
    const cgst = Math.floor(grandGst / 2);
    const sgst = grandGst - cgst;
    const perPerson = splitCount > 0 ? Math.ceil(grandTotal / splitCount) : grandTotal;

    const allItems = activeBillOrders.flatMap((o) => o.items);
    const rates = new Set(activeBillOrders.map((o) => o.gstRate ?? gstRate()));
    const halfRate = rates.size === 1 ? ` (${[...rates][0] / 2}%)` : "";
    const invNo = `INV-${session.table}-${String(list[0].id).slice(-4)}`;

    body.innerHTML = `${roundsHTML}
      <div class="split-box no-print">
        <div class="split-row">
          <div>
            <div style="font-size:12px; font-weight:700; text-transform:uppercase; letter-spacing:0.05em; color:var(--forest);">Split Bill Calculator</div>
            <div style="font-size:12.5px; color:var(--muted); margin-top:2px;">Evenly divide ${money(grandTotal)} among guests</div>
          </div>
          <div style="display:flex; align-items:center; gap:10px;">
            <div class="bag-stepper" style="height:34px;">
              <button type="button" data-split-dec aria-label="Decrease guests"><span class="icon">${iconSVG("minus")}</span></button>
              <span class="tabular" style="min-width:28px;">${splitCount}</span>
              <button type="button" data-split-inc aria-label="Increase guests"><span class="icon">${iconSVG("plus")}</span></button>
            </div>
            <div class="split-share tabular">${money(perPerson)}<span style="font-size:12px; font-weight:600; color:var(--muted);"> / person</span></div>
          </div>
        </div>
        <div class="bag-section-label" style="margin-top:12px;">Preferred Settlement Method</div>
        <div class="pay-methods">
          ${["UPI / QR", "Card at Table", "Cash"].map((m) => `<button type="button" class="opt-pill${payMethod === m ? " selected" : ""}" style="justify-content:center; padding:8px;" data-pay-method="${m}">${m}</button>`).join("")}
        </div>
      </div>

      <div id="printArea" class="invoice-card">
        <div class="invoice-header">
          <h3>${esc((settings.cafeName || "juniper").toUpperCase())}</h3>
          <div style="color:var(--muted);">${esc(settings.address)} · ${esc(settings.phone)}</div>
          <div style="margin-top:4px; font-weight:600;">TAX INVOICE · ${esc(invNo)}</div>
          <div style="color:var(--muted); font-size:11.5px;">${placeText} · ${new Date().toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })}</div>
        </div>
        <div style="display:flex; flex-direction:column; gap:4px; margin-bottom:10px;">
          ${allItems.map((it) => `<div class="round-item-row">
            <span>${it.qty}x ${esc(it.name)}</span>
            <span class="tabular">${money(it.unitPrice * it.qty)}</span>
          </div>`).join("")}
        </div>
        <div class="bill-breakdown" style="font-size:12.5px;">
          <div class="bill-row"><span>Subtotal</span><span class="tabular">${money(grandSubtotal)}</span></div>
          ${grandDiscount > 0 ? `<div class="bill-row discount"><span>Discounts</span><span class="tabular">-${money(grandDiscount)}</span></div>` : ""}
          <div class="bill-row"><span>CGST${halfRate}</span><span class="tabular">${money(cgst)}</span></div>
          <div class="bill-row"><span>SGST${halfRate}</span><span class="tabular">${money(sgst)}</span></div>
          ${grandTip > 0 ? `<div class="bill-row"><span>Team tip</span><span class="tabular">${money(grandTip)}</span></div>` : ""}
          <div class="bill-row total"><span>Grand Total</span><span class="tabular">${money(grandTotal)}</span></div>
          <div style="font-size:11.5px; color:var(--muted); margin-top:4px; text-align:center;">
            Settlement: ${esc(payMethod)} · Thank you for visiting ${esc(settings.cafeName || "Juniper")}.
          </div>
        </div>
      </div>`;
  }

  /* ---------------- Table Selector Modal ---------------- */
  function openTableModal() {
    tempTable = session.table;
    tempMode = session.mode;
    $("guestNameInput").value = session.guestName || "";
    renderTablePicker();
    openModal("tableModal");
  }

  function renderTablePicker() {
    document.querySelectorAll("[data-modal-mode]").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-modal-mode") === tempMode);
    });
    $("tablePickerWrap").classList.toggle("hidden", tempMode !== "Dine-in");
    $("tableGrid").innerHTML = Array.from({ length: TABLE_COUNT }, (_, i) => i + 1)
      .map((num) => `<button type="button" class="table-tile${tempTable === num ? " active" : ""}" data-pick-table="${num}">${String(num).padStart(2, "0")}</button>`)
      .join("");
  }

  /* ---------------- Call Staff Modal ---------------- */
  function openCallModal() {
    $("serviceNoteInput").value = "";
    renderServiceOptions();
    openModal("callModal");
  }

  function renderServiceOptions() {
    $("serviceGrid").innerHTML = SERVICE_OPTIONS.map((opt) => `<button type="button" class="service-card${selectedService === opt.id ? " selected" : ""}" data-pick-service="${esc(opt.id)}">
      <span class="icon">${iconSVG(opt.icon)}</span>
      <strong>${esc(opt.id)}</strong>
      <p>${esc(opt.desc)}</p>
    </button>`).join("");
  }

  /* ---------------- Staff KDS & Manager Portal ---------------- */
  function openAdminModal() {
    $("adminLoginView").classList.toggle("hidden", adminAuthed);
    $("adminAppView").classList.toggle("hidden", !adminAuthed);
    $("adminLogoutBtn").classList.toggle("hidden", !adminAuthed);
    if (adminAuthed) renderAdmin();
    else {
      $("adminPinInput").value = "";
      $("adminLoginErr").textContent = "";
    }
    openModal("adminModal");
  }

  function renderAdmin() {
    document.querySelectorAll("[data-admin-tab]").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-admin-tab") === adminTab);
    });

    const activeOrders = orders.filter((o) => o.status !== "Completed" && o.status !== "Cancelled").length;
    const openAlerts = alerts.filter((a) => !a.resolved).length;
    const revenue = orders.filter((o) => o.status !== "Cancelled" && localDate(new Date(o.createdAt)) === localDate()).reduce((s, o) => s + o.total, 0);
    const body = $("adminBody");

    const kpiHTML = `<div class="kpi-grid">
      <div class="kpi-card"><div class="kpi-label">Active Orders</div><div class="kpi-val tabular">${activeOrders}</div></div>
      <div class="kpi-card"><div class="kpi-label">Open Alerts</div><div class="kpi-val tabular">${openAlerts}</div></div>
      <div class="kpi-card"><div class="kpi-label">Revenue Today</div><div class="kpi-val tabular">${money(revenue)}</div></div>
      <div class="kpi-card"><div class="kpi-label">Bookings</div><div class="kpi-val tabular">${bookings.length}</div></div>
    </div>`;

    if (adminTab === "kds") {
      const filters = ["All", "New", "Preparing", "Ready", "Completed"];
      const filtered = kdsFilter === "All" ? orders : orders.filter((o) => o.status === kdsFilter);
      body.innerHTML = `${kpiHTML}
        <div style="display:flex; flex-wrap:wrap; gap:6px; margin-bottom:14px;">
          ${filters.map((f) => `<button type="button" class="filter-pill${kdsFilter === f ? " active" : ""}" data-kds-filter="${f}">${f}</button>`).join("")}
        </div>
        ${filtered.length === 0 ? `<div class="empty-state"><p>No orders in "${esc(kdsFilter)}".</p></div>` : `<div class="kds-grid">
          ${filtered.map((ord) => {
            const nextStatus = ord.status === "New" ? "Preparing" : ord.status === "Preparing" ? "Ready" : ord.status === "Ready" ? "Completed" : "";
            const nextLabel = ord.status === "New" ? "Start Preparing" : ord.status === "Preparing" ? "Mark Ready" : ord.status === "Ready" ? "Mark Served" : "";
            return `<div class="kds-ticket${ord.status === "New" ? " urgent" : ""}">
              <div class="round-head" style="margin-bottom:0;">
                <div>
                  <div class="round-title">${ord.mode === "Dine-in" ? fmtTable(ord.table) : "Takeaway"} · R${ord.round || 1}</div>
                  <div class="round-sub">${esc(ord.id)} · ${minsAgo(ord.createdAt)}${ord.guestName ? ` · ${esc(ord.guestName)}` : ""}</div>
                </div>
                <span class="status-pill status-${ord.status.toLowerCase()}">${esc(ord.status)}</span>
              </div>
              <div class="round-items">
                ${ord.items.map((it) => `<div class="round-item-row">
                  <span><strong>${it.qty}x</strong> ${esc(it.name)} <span style="color:var(--muted); font-size:11.5px;">${esc(it.summary)}${it.note ? ` · Note: ${esc(it.note)}` : ""}</span></span>
                  <span class="tabular">${money(it.unitPrice * it.qty)}</span>
                </div>`).join("")}
              </div>
              <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; padding-top:8px; border-top:1px solid var(--line);">
                <strong class="tabular">${money(ord.total)}</strong>
                <div class="admin-row-actions">
                  ${nextStatus ? `<button type="button" class="btn-outline-sm" style="height:32px; background:var(--forest); color:#fff;" data-order-status="${esc(ord.id)}" data-next="${nextStatus}">${nextLabel}</button>` : ""}
                  ${ord.status !== "Cancelled" && ord.status !== "Completed" ? `<button type="button" class="btn-danger-outline" style="height:32px;" data-order-status="${esc(ord.id)}" data-next="Cancelled">Cancel</button>` : ""}
                </div>
              </div>
            </div>`;
          }).join("")}
        </div>`}`;
    } else if (adminTab === "alerts") {
      body.innerHTML = `${kpiHTML}
        ${alerts.length === 0 ? `<div class="empty-state"><p>No table service requests yet.</p></div>` : alerts.map((a) => `
          <div class="admin-table-row">
            <div>
              <strong>${a.mode === "Dine-in" ? fmtTable(a.table) : "Takeaway"} · ${esc(a.type)}</strong>
              <div class="round-sub">${minsAgo(a.createdAt)}${a.note ? ` · "${esc(a.note)}"` : ""}</div>
            </div>
            <div class="admin-row-actions">
              <span class="status-pill ${a.resolved ? "status-completed" : "status-new"}">${a.resolved ? "Resolved" : "Pending"}</span>
              ${!a.resolved ? `<button type="button" class="btn-outline-sm" style="height:32px;" data-resolve-alert="${esc(a.id)}">Mark Done</button>` : ""}
            </div>
          </div>`).join("")}`;
    } else if (adminTab === "bills") {
      const bills = new Map();
      orders.filter((o) => !o.settled && o.status !== "Cancelled").forEach((o) => {
        const key = o.mode === "Dine-in" ? `T${o.table}` : o.id;
        const bill = bills.get(key) || { key, label: o.mode === "Dine-in" ? fmtTable(o.table) : `Takeaway ${o.id}`, rounds: 0, total: 0, pending: 0 };
        bill.rounds += 1;
        bill.total += o.total;
        if (o.status !== "Completed") bill.pending += 1;
        bills.set(key, bill);
      });
      body.innerHTML = `${kpiHTML}
        ${bills.size === 0 ? `<div class="empty-state"><p>No unpaid bills.</p></div>` : [...bills.values()].map((b) => `
          <div class="admin-table-row">
            <div>
              <strong>${esc(b.label)} · ${money(b.total)}</strong>
              <div class="round-sub">${b.rounds} round${b.rounds === 1 ? "" : "s"}${b.pending ? ` · ${b.pending} not served yet` : ""}</div>
            </div>
            <button type="button" class="btn-outline-sm" data-settle="${esc(b.key)}">Mark Paid &amp; Close</button>
          </div>`).join("")}`;
    } else if (adminTab === "menu") {
      body.innerHTML = `${kpiHTML}
        <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; margin-bottom:12px;">
          <strong style="font-size:15px;">Menu Items (${menu.length})</strong>
          <button type="button" class="btn-primary" style="height:38px; font-size:13px;" data-admin-new-item>+ Add New Item</button>
        </div>
        ${menu.map((item) => `<div class="admin-table-row">
          <div style="display:flex; align-items:center; gap:10px; min-width:0;">
            <img src="${esc(item.image || FALLBACK_IMAGE)}" alt="" style="width:44px; height:44px; border-radius:9px; object-fit:cover;" onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}'">
            <div>
              <strong>${esc(item.name)}</strong>
              <div class="round-sub">${esc(item.category)} · ${money(item.price)}</div>
            </div>
          </div>
          <div class="admin-row-actions">
            <button type="button" class="toggle-btn${item.available ? "" : " off"}" data-toggle-avail="${esc(item.id)}">${item.available ? "In Stock" : "Sold Out"}</button>
            <button type="button" class="btn-secondary" style="height:32px; padding:0 10px; font-size:12px;" data-admin-edit-item="${esc(item.id)}">Edit</button>
            <button type="button" class="btn-danger-outline" style="height:32px; padding:0 10px;" data-admin-del-item="${esc(item.id)}">${iconSVG("trash")}</button>
          </div>
        </div>`).join("")}`;
    } else if (adminTab === "bookings") {
      body.innerHTML = `${kpiHTML}
        ${bookings.length === 0 ? `<div class="empty-state"><p>No table reservations yet.</p></div>` : bookings.map((bk) => `
          <div class="admin-table-row">
            <div>
              <strong>${esc(bk.name)} · ${esc(bk.guests)} guests</strong>
              <div class="round-sub">${esc(bk.date)} at ${esc(bk.time)} · ${esc(bk.area)} · ${esc(bk.phone)}${bk.note ? ` · "${esc(bk.note)}"` : ""}</div>
            </div>
            <div class="admin-row-actions">
              <span class="status-pill status-${bk.status.toLowerCase()}">${esc(bk.status)}</span>
              <select class="inline-select" data-bk-status="${esc(bk.id)}" aria-label="Update booking status">
                ${["Pending", "Confirmed", "Seated", "Cancelled"].map((st) => `<option value="${st}"${bk.status === st ? " selected" : ""}>${st}</option>`).join("")}
              </select>
            </div>
          </div>`).join("")}`;
    } else if (adminTab === "settings") {
      body.innerHTML = `<form id="adminSettingsForm" style="display:flex; flex-direction:column; gap:14px; max-width:600px;">
        <div class="form-grid-2">
          <div class="field"><label for="setCafeName">Brand Name</label><input id="setCafeName" value="${esc(settings.cafeName)}" required></div>
          <div class="field"><label for="setHours">Opening Hours</label><input id="setHours" value="${esc(settings.hours)}" required></div>
        </div>
        <div class="form-grid-2">
          <div class="field"><label for="setPhone">Phone</label><input id="setPhone" value="${esc(settings.phone)}"></div>
          <div class="field"><label for="setGst">GST Rate (%)</label><input id="setGst" type="number" min="0" max="28" step="1" value="${esc(settings.gstRate)}"></div>
        </div>
        <div class="field"><label for="setAddress">Address</label><input id="setAddress" value="${esc(settings.address)}"></div>
        <label style="display:inline-flex; align-items:center; gap:8px; font-size:13.5px; font-weight:700; cursor:pointer;">
          <input id="setAccepting" type="checkbox" ${settings.accepting ? "checked" : ""}> Accept Table &amp; Takeaway Orders
        </label>
        <div style="display:flex; flex-wrap:wrap; gap:10px; padding-top:8px;">
          <button type="submit" class="btn-primary">Save Settings</button>
          <button type="button" class="btn-danger-outline" id="resetDemoBtn" style="height:46px;">Reset All Demo Data</button>
        </div>
      </form>`;
    }
  }

  function openItemEditor(itemId = "") {
    const existing = itemId ? menu.find((m) => m.id === itemId) : null;
    $("adminItemTitle").textContent = existing ? "Edit Menu Item" : "Add Menu Item";
    $("editItemId").value = existing ? existing.id : "";
    $("itemName").value = existing ? existing.name : "";
    $("itemPrice").value = existing ? existing.price : "";
    $("itemCategory").value = existing ? existing.category : "Coffee";
    $("itemKind").value = existing ? existing.kind : "drink-milk";
    $("itemPrep").value = existing ? (existing.prepTime || "5 min") : "5 min";
    $("itemKcal").value = existing ? (existing.kcal || 200) : 200;
    $("itemImage").value = existing ? (existing.image || "") : "";
    $("itemDesc").value = existing ? (existing.description || "") : "";
    $("itemEggless").checked = existing ? Boolean(existing.eggless) : true;
    $("itemVegan").checked = existing ? Boolean(existing.vegan) : false;
    $("itemBestseller").checked = existing ? Boolean(existing.bestseller) : false;
    openModal("adminItemModal");
  }

  /* ---------------- Global Event Delegation ---------------- */
  document.addEventListener("click", (e) => {
    const target = e.target;

    const catBtn = target.closest("[data-cat]");
    if (catBtn) {
      activeCategory = catBtn.getAttribute("data-cat");
      renderMenu();
      scrollToMenu();
      return;
    }

    const filtBtn = target.closest("[data-filter]");
    if (filtBtn) {
      const f = filtBtn.getAttribute("data-filter");
      activeFilter = activeFilter === f ? "all" : f;
      setFilterPills();
      renderMenu();
      return;
    }

    if (target.closest("#resetFiltersBtn")) {
      resetView();
      return;
    }

    const reorderBtn = target.closest("[data-reorder]");
    if (reorderBtn) {
      reorder(reorderBtn.getAttribute("data-reorder"));
      return;
    }

    const settleBtn = target.closest("[data-settle]");
    if (settleBtn) {
      settleBill(settleBtn.getAttribute("data-settle"));
      return;
    }

    const favBtn = target.closest("[data-toggle-fav]");
    if (favBtn) {
      const id = favBtn.getAttribute("data-toggle-fav");
      if (favorites.has(id)) {
        favorites.delete(id);
        showToast("Removed from saved");
      } else {
        favorites.add(id);
        showToast("Saved to favorites");
      }
      writeJSON(KEYS.favs, [...favorites]);
      renderMenu();
      return;
    }

    const customBtn = target.closest("[data-open-custom]");
    if (customBtn) {
      openCustomizer(customBtn.getAttribute("data-open-custom"));
      return;
    }

    const qInc = target.closest("[data-quick-inc]");
    if (qInc) {
      quickAddItem(qInc.getAttribute("data-quick-inc"), false);
      return;
    }

    const qDec = target.closest("[data-quick-dec]");
    if (qDec) {
      quickDecrementItem(qDec.getAttribute("data-quick-dec"));
      return;
    }

    const upsellBtn = target.closest("[data-upsell-add]");
    if (upsellBtn) {
      quickAddItem(upsellBtn.getAttribute("data-upsell-add"), true);
      return;
    }

    if (target.closest("[data-close-drawer]")) {
      closeDrawer();
      return;
    }

    if (target.closest("[data-jump-bestsellers]")) {
      closeDrawer();
      resetView("All", "bestseller");
      scrollToMenu(true);
      return;
    }

    const modeBtn = target.closest("[data-switch-mode]");
    if (modeBtn) {
      session.mode = modeBtn.getAttribute("data-switch-mode");
      writeJSON(KEYS.session, session);
      syncHeaderAndBanner();
      renderBag();
      return;
    }

    const cDec = target.closest("[data-cart-dec]");
    if (cDec) {
      const idx = Number(cDec.getAttribute("data-cart-dec"));
      if (cart[idx]) {
        cart[idx].qty -= 1;
        if (cart[idx].qty <= 0) cart.splice(idx, 1);
        writeJSON(KEYS.cart, cart);
        renderMenu();
        renderBag();
      }
      return;
    }

    const cInc = target.closest("[data-cart-inc]");
    if (cInc) {
      const idx = Number(cInc.getAttribute("data-cart-inc"));
      if (cart[idx]) {
        cart[idx].qty += 1;
        writeJSON(KEYS.cart, cart);
        renderMenu();
        renderBag();
      }
      return;
    }

    const editBtn = target.closest("[data-edit-cart]");
    if (editBtn) {
      const idx = Number(editBtn.getAttribute("data-edit-cart"));
      if (cart[idx]) openCustomizer(cart[idx].itemId, idx);
      return;
    }

    const remBtn = target.closest("[data-remove-cart]");
    if (remBtn) {
      const idx = Number(remBtn.getAttribute("data-remove-cart"));
      cart.splice(idx, 1);
      writeJSON(KEYS.cart, cart);
      renderMenu();
      renderBag();
      return;
    }

    if (target.closest("[data-clear-cart]")) {
      if (!window.confirm("Remove everything from your bag?")) return;
      cart = [];
      writeJSON(KEYS.cart, cart);
      renderMenu();
      renderBag();
      showToast("Tray cleared");
      return;
    }

    const promoChip = target.closest("[data-apply-promo]");
    if (promoChip) {
      applyPromo(promoChip.getAttribute("data-apply-promo"));
      return;
    }

    if (target.closest("[data-clear-promo]")) {
      activePromo = "";
      promoFeedback = { text: "", ok: true };
      writeJSON(KEYS.promo, "");
      renderBag();
      return;
    }

    const tipBtn = target.closest("[data-set-tip]");
    if (tipBtn) {
      selectedTip = Number(tipBtn.getAttribute("data-set-tip")) || 0;
      writeJSON(KEYS.tip, selectedTip);
      renderBag();
      return;
    }

    if (target.closest("[data-place-order]")) {
      placeOrder();
      return;
    }

    // Customizer option buttons
    const copt = target.closest("[data-copt]");
    if (copt) {
      const key = copt.getAttribute("data-copt");
      customState[key] = copt.getAttribute("data-val");
      const noteEl = $("customNoteInput");
      if (noteEl) customState.note = noteEl.value;
      renderCustomizerBody();
      return;
    }

    const coptBool = target.closest("[data-copt-bool]");
    if (coptBool) {
      customState[coptBool.getAttribute("data-copt-bool")] = coptBool.getAttribute("data-val") === "true";
      const noteEl = $("customNoteInput");
      if (noteEl) customState.note = noteEl.value;
      renderCustomizerBody();
      return;
    }

    if (target.closest("[data-toggle-shot]")) {
      customState.extraShot = !customState.extraShot;
      const noteEl = $("customNoteInput");
      if (noteEl) customState.note = noteEl.value;
      renderCustomizerBody();
      return;
    }

    // Table modal choices
    const mMode = target.closest("[data-modal-mode]");
    if (mMode) {
      tempMode = mMode.getAttribute("data-modal-mode");
      renderTablePicker();
      return;
    }

    const tPick = target.closest("[data-pick-table]");
    if (tPick) {
      tempTable = Number(tPick.getAttribute("data-pick-table"));
      renderTablePicker();
      return;
    }

    // Staff call option
    const srvPick = target.closest("[data-pick-service]");
    if (srvPick) {
      selectedService = srvPick.getAttribute("data-pick-service");
      renderServiceOptions();
      return;
    }

    // Split bill controls
    if (target.closest("[data-split-dec]")) {
      splitCount = Math.max(1, splitCount - 1);
      renderTracker();
      return;
    }
    if (target.closest("[data-split-inc]")) {
      splitCount = Math.min(20, splitCount + 1);
      renderTracker();
      return;
    }
    const payBtn = target.closest("[data-pay-method]");
    if (payBtn) {
      payMethod = payBtn.getAttribute("data-pay-method");
      renderTracker();
      return;
    }

    // Admin actions
    const aTab = target.closest("[data-admin-tab]");
    if (aTab) {
      adminTab = aTab.getAttribute("data-admin-tab");
      renderAdmin();
      return;
    }

    const kf = target.closest("[data-kds-filter]");
    if (kf) {
      kdsFilter = kf.getAttribute("data-kds-filter");
      renderAdmin();
      return;
    }

    const stBtn = target.closest("[data-order-status]");
    if (stBtn) {
      const id = stBtn.getAttribute("data-order-status");
      const next = stBtn.getAttribute("data-next");
      const ord = orders.find((o) => o.id === id);
      if (ord) {
        ord.status = next;
        writeJSON(KEYS.orders, orders);
        syncHeaderAndBanner();
        renderAdmin();
        if ($("trackerModal").classList.contains("visible")) renderTracker();
        showToast(`${id} marked ${next}`);
      }
      return;
    }

    const resAlert = target.closest("[data-resolve-alert]");
    if (resAlert) {
      const al = alerts.find((a) => a.id === resAlert.getAttribute("data-resolve-alert"));
      if (al) {
        al.resolved = true;
        writeJSON(KEYS.alerts, alerts);
        syncHeaderAndBanner();
        renderAdmin();
        showToast("Table request marked done");
      }
      return;
    }

    const togAvail = target.closest("[data-toggle-avail]");
    if (togAvail) {
      const m = menu.find((x) => x.id === togAvail.getAttribute("data-toggle-avail"));
      if (m) {
        m.available = !m.available;
        writeJSON(KEYS.menu, menu);
        refreshCart();
        renderMenu();
        renderBag();
        renderAdmin();
        showToast(`${m.name}: ${m.available ? "In Stock" : "Sold Out"}`);
      }
      return;
    }

    if (target.closest("[data-admin-new-item]")) {
      openItemEditor();
      return;
    }

    const editItemBtn = target.closest("[data-admin-edit-item]");
    if (editItemBtn) {
      openItemEditor(editItemBtn.getAttribute("data-admin-edit-item"));
      return;
    }

    const delItemBtn = target.closest("[data-admin-del-item]");
    if (delItemBtn) {
      const id = delItemBtn.getAttribute("data-admin-del-item");
      const doomed = menu.find((m) => m.id === id);
      if (!window.confirm(`Delete "${doomed?.name}" from the menu?`)) return;
      menu = menu.filter((m) => m.id !== id);
      cart = cart.filter((c) => c.itemId !== id);
      writeJSON(KEYS.menu, menu);
      writeJSON(KEYS.cart, cart);
      renderMenu();
      renderBag();
      renderAdmin();
      showToast("Item deleted");
      return;
    }

    if (target.closest("#resetDemoBtn")) {
      if (!window.confirm("Erase all orders, bookings, menu changes and settings?")) return;
      settings = { ...DEFAULT_SETTINGS };
      menu = DEFAULT_MENU.map((x) => ({ ...x }));
      orders = SEED_ORDERS.map((x) => ({ ...x }));
      bookings = SEED_BOOKINGS.map((x) => ({ ...x }));
      alerts = [];
      cart = [];
      activePromo = "";
      selectedTip = 0;
      writeJSON(KEYS.settings, settings);
      writeJSON(KEYS.menu, menu);
      writeJSON(KEYS.orders, orders);
      writeJSON(KEYS.bookings, bookings);
      writeJSON(KEYS.alerts, alerts);
      writeJSON(KEYS.cart, cart);
      writeJSON(KEYS.promo, "");
      writeJSON(KEYS.tip, 0);
      syncHeaderAndBanner();
      renderMenu();
      renderBag();
      renderAdmin();
      showToast("Demo data reset");
      return;
    }

    // Close modal when clicking backdrop shell
    if (target.classList.contains("modal-shell")) {
      closeModal(target.id);
    }
  });

  function applyPromo(rawCode) {
    const code = String(rawCode || "").trim().toUpperCase();
    const rule = PROMO_CODES[code];
    const subtotal = cart.reduce((s, l) => s + l.unitPrice * l.qty, 0);
    if (!rule) {
      promoFeedback = { text: "Invalid code. Try FIRST10, COFFEE50, or JUNIPER20.", ok: false };
      renderBag();
      return;
    }
    if (subtotal < rule.min) {
      promoFeedback = { text: `${code} requires minimum order ${money(rule.min)}.`, ok: false };
      renderBag();
      return;
    }
    activePromo = code;
    promoFeedback = { text: `${code} applied — ${rule.label}.`, ok: true };
    writeJSON(KEYS.promo, activePromo);
    renderBag();
  }

  document.addEventListener("submit", (e) => {
    if (e.target.matches("[data-promo-form]")) {
      e.preventDefault();
      const input = e.target.querySelector(".promo-input");
      applyPromo(input ? input.value : "");
      return;
    }

    if (e.target.id === "adminSettingsForm") {
      e.preventDefault();
      settings.cafeName = $("setCafeName").value.trim() || "juniper";
      settings.hours = $("setHours").value.trim() || "9:00 AM – 9:00 PM";
      settings.phone = $("setPhone").value.trim();
      const gstInput = $("setGst").value.trim();
      settings.gstRate = gstInput === "" ? 5 : Math.max(0, Math.min(28, Number(gstInput) || 0));
      settings.address = $("setAddress").value.trim();
      settings.accepting = $("setAccepting").checked;
      writeJSON(KEYS.settings, settings);
      syncHeaderAndBanner();
      renderMenu();
      renderBag();
      showToast("Settings saved");
    }
  });

  document.addEventListener("change", (e) => {
    if (e.target.matches("[data-bk-status]")) {
      const id = e.target.getAttribute("data-bk-status");
      const bk = bookings.find((b) => b.id === id);
      if (bk) {
        bk.status = e.target.value;
        writeJSON(KEYS.bookings, bookings);
        renderAdmin();
        showToast(`Booking ${bk.status}`);
      }
    }
  });

  /* ---------------- Static Element Listeners ---------------- */
  $("menuSearch").addEventListener("input", (e) => {
    searchQuery = e.target.value;
    $("clearSearchBtn").classList.toggle("hidden", !searchQuery);
    renderMenu();
  });

  $("clearSearchBtn").addEventListener("click", () => {
    searchQuery = "";
    $("menuSearch").value = "";
    $("clearSearchBtn").classList.add("hidden");
    renderMenu();
  });

  $("sortSelect").addEventListener("change", (e) => {
    sortMode = e.target.value;
    renderMenu();
  });

  $("jumpCombosBtn").addEventListener("click", () => {
    resetView();
    $("combosSection")?.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  $("filterToggle").addEventListener("click", () => {
    const open = $("filterPanel").classList.toggle("open");
    $("filterToggle").setAttribute("aria-expanded", String(open));
  });

  $("navMenu").addEventListener("click", () => {
    resetView();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
  $("navSaved").addEventListener("click", () => {
    resetView("Saved");
    scrollToMenu(true);
  });
  $("navCall").addEventListener("click", openCallModal);
  $("navOrders").addEventListener("click", openTrackerModal);
  $("navMore").addEventListener("click", () => openModal("moreModal"));
  $("closeMoreModal").addEventListener("click", () => closeModal("moreModal"));
  const fromMore = (fn) => () => {
    closeModal("moreModal");
    fn();
  };
  $("moreReserve").addEventListener("click", fromMore(openReserveModal));
  $("moreBill").addEventListener("click", fromMore(openTrackerModal));
  $("moreStaff").addEventListener("click", fromMore(openAdminModal));

  $("openTableBtn").addEventListener("click", openTableModal);
  $("closeTableModal").addEventListener("click", () => closeModal("tableModal"));
  $("saveTableBtn").addEventListener("click", () => {
    session.mode = tempMode;
    session.table = tempTable;
    session.guestName = $("guestNameInput").value.trim();
    writeJSON(KEYS.session, session);
    closeModal("tableModal");
    syncHeaderAndBanner();
    renderBag();
    showToast(session.mode === "Dine-in" ? `Switched to ${fmtTable(session.table)}` : "Switched to Takeaway");
  });

  $("openCallBtn").addEventListener("click", openCallModal);
  $("bannerCallBtn").addEventListener("click", openCallModal);
  $("closeCallModal").addEventListener("click", () => closeModal("callModal"));
  $("sendServiceBtn").addEventListener("click", () => {
    const note = $("serviceNoteInput").value.trim();
    const pending = alerts.some((a) => !a.resolved && a.type === selectedService && a.mode === session.mode && a.table === session.table && a.note === note);
    if (pending) {
      closeModal("callModal");
      showToast("Already requested. Staff are on the way.");
      return;
    }
    alerts.unshift({
      id: `AL-${Date.now().toString().slice(-4)}`,
      table: session.table,
      mode: session.mode,
      type: selectedService,
      note,
      resolved: false,
      createdAt: new Date().toISOString(),
    });
    writeJSON(KEYS.alerts, alerts);
    closeModal("callModal");
    syncHeaderAndBanner();
    showToast(`${selectedService} request sent to staff`);
  });

  $("openTrackerBtn").addEventListener("click", openTrackerModal);
  $("bannerBillBtn").addEventListener("click", openTrackerModal);
  $("closeTrackerModal").addEventListener("click", () => closeModal("trackerModal"));
  $("trackerOrderMoreBtn").addEventListener("click", () => closeModal("trackerModal"));
  $("trackerPrintBtn").addEventListener("click", () => window.print());

  // Print a copy that sits directly in <body>, so the modal can't offset or clip it
  window.addEventListener("beforeprint", () => {
    const invoice = $("printArea");
    if (!invoice || !$("trackerModal").classList.contains("visible")) return;
    $("printRoot").innerHTML = invoice.innerHTML;
    document.body.classList.add("printing-invoice");
  });
  window.addEventListener("afterprint", () => {
    document.body.classList.remove("printing-invoice");
    $("printRoot").innerHTML = "";
  });

  $("openReserveBtn").addEventListener("click", openReserveModal);
  $("footerReserveBtn").addEventListener("click", openReserveModal);
  $("resDate").addEventListener("change", syncTimeSlots);
  $("closeReserveModal").addEventListener("click", () => closeModal("reserveModal"));
  $("cancelReserveBtn").addEventListener("click", () => closeModal("reserveModal"));
  $("reserveForm").addEventListener("submit", (e) => {
    e.preventDefault();
    bookings.unshift({
      id: `BK-${Math.floor(200 + Math.random() * 799)}`,
      name: $("resName").value.trim(),
      phone: $("resPhone").value.trim(),
      date: $("resDate").value,
      time: $("resTime").value,
      guests: $("resGuests").value,
      area: $("resArea").value,
      note: $("resNote").value.trim(),
      status: "Confirmed",
    });
    writeJSON(KEYS.bookings, bookings);
    e.target.reset();
    closeModal("reserveModal");
    showToast("Table reservation confirmed");
  });

  $("mobileCartBar").addEventListener("click", openDrawer);
  $("backdrop").addEventListener("click", closeDrawer);

  $("closeCustomModal").addEventListener("click", () => closeModal("customModal"));
  $("customQtyDec").addEventListener("click", () => {
    customState.qty = Math.max(1, customState.qty - 1);
    syncCustomFooter();
  });
  $("customQtyInc").addEventListener("click", () => {
    customState.qty = Math.min(20, customState.qty + 1);
    syncCustomFooter();
  });
  $("customConfirmBtn").addEventListener("click", saveCustomToCart);

  $("openAdminBtn").addEventListener("click", openAdminModal);
  $("footerAdminBtn").addEventListener("click", openAdminModal);
  $("closeAdminModal").addEventListener("click", () => closeModal("adminModal"));
  $("adminLoginForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const pin = $("adminPinInput").value.trim();
    if (pin === String(settings.demoPin || "1234")) {
      adminAuthed = true;
      writeJSON(KEYS.adminAuth, true);
      $("adminLoginView").classList.add("hidden");
      $("adminAppView").classList.remove("hidden");
      $("adminLogoutBtn").classList.remove("hidden");
      renderAdmin();
    } else {
      $("adminLoginErr").textContent = "Incorrect PIN. Demo PIN is 1234.";
    }
  });
  $("adminLogoutBtn").addEventListener("click", () => {
    adminAuthed = false;
    writeJSON(KEYS.adminAuth, false);
    $("adminLoginView").classList.remove("hidden");
    $("adminAppView").classList.add("hidden");
    $("adminLogoutBtn").classList.add("hidden");
  });

  $("closeAdminItemModal").addEventListener("click", () => closeModal("adminItemModal"));
  $("cancelItemModalBtn").addEventListener("click", () => closeModal("adminItemModal"));
  $("adminItemForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const id = $("editItemId").value;
    const payload = {
      name: $("itemName").value.trim(),
      price: Math.max(1, Number($("itemPrice").value) || 0),
      category: $("itemCategory").value,
      kind: $("itemKind").value,
      prepTime: $("itemPrep").value.trim() || "5 min",
      kcal: Number($("itemKcal").value) || 0,
      image: $("itemImage").value.trim() || FALLBACK_IMAGE,
      description: $("itemDesc").value.trim(),
      eggless: $("itemEggless").checked,
      vegan: $("itemVegan").checked,
      bestseller: $("itemBestseller").checked,
    };
    if (id) {
      const idx = menu.findIndex((m) => m.id === id);
      if (idx >= 0) menu[idx] = { ...menu[idx], ...payload };
      showToast(`Updated ${payload.name}`);
    } else {
      menu.unshift({ id: `m-${Date.now()}`, available: true, ...payload });
      showToast(`Added ${payload.name}`);
    }
    writeJSON(KEYS.menu, menu);
    closeModal("adminItemModal");
    renderMenu();
    renderAdmin();
  });

  // Closes whatever is on top; returns false if nothing was open
  function closeTopOverlay() {
    const open = [...document.querySelectorAll(".modal-shell.visible")];
    if (open.length) {
      const top = open.find((m) => m.classList.contains("high")) || open[open.length - 1];
      closeModal(top.id);
      return true;
    }
    if ($("cartDrawer").classList.contains("open")) {
      closeDrawer();
      return true;
    }
    return false;
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeTopOverlay();
  });

  // Phone back button closes the open sheet instead of leaving the menu
  let historyPushed = false;
  let ignorePop = false;
  let historyQueued = false;

  const overlayOpen = () => Boolean(document.querySelector(".modal-shell.visible, .cart-drawer.open"));

  function syncHistory() {
    if (historyQueued) return;
    historyQueued = true;
    setTimeout(() => {
      historyQueued = false;
      if (ignorePop) return;
      if (overlayOpen() && !historyPushed) {
        history.pushState({ overlay: true }, "");
        historyPushed = true;
      } else if (!overlayOpen() && historyPushed) {
        historyPushed = false;
        ignorePop = true;
        history.back();
      }
    }, 0);
  }

  window.addEventListener("popstate", () => {
    if (ignorePop) {
      ignorePop = false;
    } else if (historyPushed) {
      historyPushed = false;
      closeTopOverlay();
    }
    syncHistory();
  });

  /* ---------------- Reservations ---------------- */
  function slotMinutes(label) {
    const [, h, m, ap] = label.match(/(\d+):(\d+) (AM|PM)/);
    return ((Number(h) % 12) + (ap === "PM" ? 12 : 0)) * 60 + Number(m);
  }

  // Past times can't be booked for today
  function syncTimeSlots() {
    const now = new Date();
    const isToday = $("resDate").value === localDate(now);
    const nowMin = now.getHours() * 60 + now.getMinutes();
    const options = [...$("resTime").options];
    options.forEach((o) => {
      o.disabled = isToday && slotMinutes(o.value) <= nowMin;
    });
    if ($("resTime").selectedOptions[0]?.disabled || !$("resTime").value) {
      $("resTime").value = options.find((o) => !o.disabled)?.value || "";
    }
  }

  function openReserveModal() {
    const now = new Date();
    const lastSlot = Math.max(...[...$("resTime").options].map((o) => slotMinutes(o.value)));
    const first = new Date(now);
    if (now.getHours() * 60 + now.getMinutes() >= lastSlot) first.setDate(first.getDate() + 1);
    $("resDate").min = localDate(first);
    if (!$("resDate").value || $("resDate").value < $("resDate").min) $("resDate").value = $("resDate").min;
    syncTimeSlots();
    openModal("reserveModal");
  }

  /* ---------------- Reorder & Bill Settlement ---------------- */
  function reorder(orderId) {
    if (!settings.accepting) {
      showToast("Ordering is currently paused.");
      return;
    }
    const ord = orders.find((o) => o.id === orderId);
    if (!ord) return;
    let skipped = 0;
    ord.items.forEach((it) => {
      const item = menu.find((m) => (it.itemId ? m.id === it.itemId : m.name === it.name));
      if (!item || !item.available) {
        skipped += 1;
        return;
      }
      const opts = it.opts || { size: "Regular", milk: baseMilk(item), sweet: "Regular", temp: "Standard", extraShot: false, prep: "Served fresh", cutlery: true };
      const summary = lineSummary(item, opts);
      const note = it.note || "";
      const match = cart.find((l) => l.itemId === item.id && l.summary === summary && l.note === note);
      if (match) match.qty += it.qty;
      else cart.push({ itemId: item.id, name: item.name, unitPrice: unitPriceFor(item, opts), qty: it.qty, summary, note, opts: { ...opts } });
    });
    writeJSON(KEYS.cart, cart);
    closeModal("trackerModal");
    renderMenu();
    renderBag();
    showToast(skipped ? `Added to bag. ${skipped} item(s) no longer available.` : "Added to your bag");
    if (window.innerWidth < 1024 && cart.length) openDrawer();
  }

  function settleBill(key) {
    const match = (o) => !o.settled && (o.mode === "Dine-in" ? `T${o.table}` : o.id) === key;
    if (!window.confirm("Payment received? This closes the bill for the next guest.")) return;
    orders.filter(match).forEach((o) => {
      o.settled = true;
      if (o.status !== "Cancelled") o.status = "Completed";
    });
    writeJSON(KEYS.orders, orders);
    syncHeaderAndBanner();
    renderBag();
    renderAdmin();
    showToast("Bill closed");
  }

  /* ---------------- Live Sync Between Tabs ---------------- */
  window.addEventListener("storage", (e) => {
    if (!e.key || !Object.values(KEYS).includes(e.key)) return;
    settings = { ...DEFAULT_SETTINGS, ...readJSON(KEYS.settings, {}) };
    menu = readJSON(KEYS.menu, menu);
    orders = readJSON(KEYS.orders, orders);
    bookings = readJSON(KEYS.bookings, bookings);
    alerts = readJSON(KEYS.alerts, alerts);
    cart = readJSON(KEYS.cart, cart);
    syncHeaderAndBanner();
    renderMenu();
    renderBag();
    if ($("trackerModal").classList.contains("visible")) renderTracker();
    // Don't redraw the settings form while someone is typing in it
    if (adminAuthed && $("adminModal").classList.contains("visible") && adminTab !== "settings") renderAdmin();
  });

  // Keep "x mins ago" current
  setInterval(() => {
    if ($("trackerModal").classList.contains("visible")) renderTracker();
    if (adminAuthed && $("adminModal").classList.contains("visible") && adminTab === "kds") renderAdmin();
  }, 60000);

  // Rotating or widening to desktop shows the sidebar, so the drawer must close
  window.matchMedia("(min-width: 1024px)").addEventListener("change", (e) => {
    if (e.matches) closeDrawer();
  });

  /* ---------------- Boot ---------------- */
  hydrateIcons(document);
  refreshCart();
  syncHeaderAndBanner();
  renderMenu();
  renderBag();
})();