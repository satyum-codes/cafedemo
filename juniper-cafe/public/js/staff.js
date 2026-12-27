/* Juniper staff website */
(() => {
  "use strict";

  const $ = (id) => document.getElementById(id);
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const money = (n) => `₹${Math.round(Number(n) || 0).toLocaleString("en-IN")}`;
  const { localDate, fmtTable } = Core;
  const dayOf = (iso) => localDate(new Date(iso));
  const clock = (iso) => new Date(iso).toLocaleTimeString("en-IN", { timeStyle: "short" });
  const stamp = (iso) => new Date(iso).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" });
  const minutes = (iso) => Math.max(0, Math.floor((Date.now() - new Date(iso)) / 60000));
  const ago = (iso) => {
    const m = minutes(iso);
    return m < 1 ? "just now" : m < 60 ? `${m} min ago` : m < 1440 ? `${Math.floor(m / 60)} hr ago` : stamp(iso);
  };
  const empty = (msg) => `<div class="empty-state"><p>${msg}</p></div>`;
  const options = (list, current) => list.map((v) => `<option value="${esc(v)}"${v === current ? " selected" : ""}>${esc(v)}</option>`).join("");
  const btn = (label, act, data = {}, cls = "btn-secondary") =>
    `<button type="button" class="${cls}" data-act="${act}"${Object.entries(data).map(([k, v]) => ` data-${k}="${esc(v)}"`).join("")}>${label}</button>`;

  const SECTIONS = [
    ["overview", "Overview"], ["orders", "Kitchen"], ["tables", "Tables"], ["alerts", "Alerts"], ["menu", "Menu"],
    ["bookings", "Bookings"], ["bills", "Bills"], ["offers", "Offers"], ["qr", "QR codes"], ["settings", "Settings"],
  ];
  const PHONE_TABS = 4;
  // Sections with things being typed are not redrawn by live updates
  const HOLD = ["settings", "qr"];

  let data = null;
  let section = "overview";
  let navOpen = false;
  let dialog = null; // { type, ... } while the dialog is open
  let menuSearch = "";
  let menuCategory = "All";
  let bookingFilter = "Upcoming";
  let billFrom = localDate();
  let billTo = localDate();
  let qrBase = "";
  let seen = null;
  let toastTimer;
  let audio;
  let sound = true;
  try {
    sound = localStorage.getItem("juniper2_sound") !== "off";
  } catch {
    // storage blocked: keep sound on
  }

  function toast(msg) {
    const el = $("toast");
    // An open dialog covers the page, so the message has to live inside it
    ($("dlg").open ? $("dlg") : document.body).appendChild(el);
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2800);
  }

  async function run(name, payload, message) {
    try {
      const result = await Store.act(name, payload);
      if (message) toast(message);
      return result;
    } catch (err) {
      toast(err.message);
      await Store.refresh();
      return null;
    }
  }

  function beep() {
    if (!sound) return;
    try {
      audio = audio || new AudioContext();
      audio.resume();
      [0, 0.22].forEach((at) => {
        const osc = audio.createOscillator();
        const gain = audio.createGain();
        osc.frequency.value = 880;
        gain.gain.value = 0.15;
        osc.connect(gain).connect(audio.destination);
        osc.start(audio.currentTime + at);
        osc.stop(audio.currentTime + at + 0.15);
      });
    } catch {
      // no audio on this device
    }
  }

  /* ---------- derived data ---------- */
  const openList = () => data.orders.filter((o) => !o.settled);
  // Unpaid orders, plus paid ones that are still being made
  const kitchenList = () => data.orders.filter((o) => !o.settled || Core.inKitchen(o));
  const openAlerts = () => data.alerts.filter((a) => !a.resolved);
  const newBookings = () => data.bookings.filter((b) => b.status === "Pending" && b.date >= localDate());

  function openBills() {
    const map = new Map();
    openList().forEach((o) => {
      const key = Core.billKey(o);
      if (!map.has(key)) map.set(key, []);
      map.get(key).push(o);
    });
    return [...map]
      .filter(([, orders]) => orders.some((o) => o.status !== "Cancelled"))
      .map(([key, orders]) => ({
        key,
        orders: orders.slice().reverse(),
        total: Core.billTotals(orders).total,
        label: orders[0].mode === "Dine-in" ? fmtTable(orders[0].table) : `Takeaway ${orders[0].guestName || orders[orders.length - 1].id}`,
      }));
  }

  const where = (x) => (x.mode === "Dine-in" ? fmtTable(x.table) : "Takeaway");

  /* ---------- shell ---------- */
  function renderShell() {
    const counts = {
      orders: kitchenList().filter((o) => o.status === "New").length,
      alerts: openAlerts().length,
      bookings: newBookings().length,
    };
    const hidden = SECTIONS.slice(PHONE_TABS).reduce((s, [id]) => s + (counts[id] || 0), 0);
    const badge = (n) => (n ? `<span class="row-badge">${n}</span>` : "");
    $("nav").className = `staff-nav${navOpen ? " open" : ""}`;
    $("nav").innerHTML =
      SECTIONS.map(([id, label], i) =>
        `<button type="button" class="staff-link${section === id ? " active" : ""}${i >= PHONE_TABS ? " extra" : ""}" data-act="go" data-id="${id}">${label}${badge(counts[id])}</button>`
      ).join("") +
      `<button type="button" class="staff-link more-toggle${SECTIONS.findIndex(([id]) => id === section) >= PHONE_TABS ? " active" : ""}" data-act="more" aria-expanded="${navOpen}">${navOpen ? "Less" : "More"}${badge(hidden)}</button>`;

    const s = data.settings;
    $("cafeName").textContent = s.cafeName;
    $("pageName").textContent = SECTIONS.find(([id]) => id === section)[1];
    $("acceptBtn").textContent = s.accepting ? "Taking orders" : "Orders paused";
    $("acceptBtn").classList.toggle("off", !s.accepting);
    $("soundBtn").textContent = sound ? "Sound on" : "Sound off";
    const notice = !Store.online
      ? "Connection lost. What you see may be out of date."
      : Store.mode === "local"
        ? "Demo mode: data stays in this browser. Start server.js to receive orders from customers' phones."
        : "";
    $("notice").textContent = notice;
    $("notice").classList.toggle("hidden", !notice);
    const waiting = counts.orders + counts.alerts;
    document.title = `${waiting ? `(${waiting}) ` : ""}${s.cafeName} staff`;
  }

  /* ---------- sections ---------- */
  const views = {
    overview() {
      const today = localDate();
      const bills = data.bills.filter((b) => dayOf(b.paidAt) === today);
      const collected = bills.reduce((s, b) => s + b.total, 0);
      const orders = data.orders.filter((o) => dayOf(o.createdAt) === today && o.status !== "Cancelled");
      const open = openBills();
      const kpis = [
        ["Collected today", money(collected)],
        ["Unpaid on open bills", money(open.reduce((s, b) => s + b.total, 0))],
        ["Orders today", orders.length],
        ["Average bill", money(bills.length ? collected / bills.length : 0)],
        ["In the kitchen", kitchenList().filter((o) => o.status === "New" || o.status === "Preparing").length],
        ["Bookings today", data.bookings.filter((b) => b.date === today && b.status !== "Cancelled").length],
      ];
      const hours = {};
      const sold = {};
      orders.forEach((o) => {
        const h = new Date(o.createdAt).getHours();
        hours[h] = (hours[h] || 0) + o.total;
        o.items.forEach((i) => (sold[i.name] = (sold[i.name] || 0) + i.qty));
      });
      const from = Math.min(9, ...Object.keys(hours).map(Number));
      const to = Math.max(21, ...Object.keys(hours).map(Number));
      const peak = Math.max(1, ...Object.values(hours));
      const bars = Array.from({ length: to - from + 1 }, (_, i) => from + i)
        .map((h) => `<div title="${h}:00 ${money(hours[h] || 0)}"><i style="height:${((hours[h] || 0) / peak) * 85}%"></i>${h % 12 || 12}</div>`)
        .join("");
      const top = Object.entries(sold).sort((a, b) => b[1] - a[1]).slice(0, 5);
      const pay = Core.PAY_METHODS.map((m) => [m, bills.filter((b) => b.method === m).reduce((s, b) => s + b.total, 0)]);
      return `<div class="kpi-grid">${kpis.map(([l, v]) => `<div class="kpi-card"><div class="kpi-label">${l}</div><div class="kpi-val tabular">${v}</div></div>`).join("")}</div>
        <div class="panels">
          <div class="panel"><h3>Order value by hour today</h3><div class="chart">${bars}</div></div>
          <div class="panel"><h3>Best sellers today</h3>${top.length ? top.map(([n, q]) => `<div class="line"><span>${esc(n)}</span><strong>${q}</strong></div>`).join("") : `<p class="hint">No orders yet today.</p>`}</div>
          <div class="panel"><h3>Payments today</h3>${pay.map(([m, v]) => `<div class="line"><span>${m}</span><strong>${money(v)}</strong></div>`).join("")}</div>
        </div>`;
    },

    orders() {
      const columns = [["New", "New"], ["Preparing", "Preparing"], ["Ready", "Ready"], ["Completed", "Served"]];
      const ticket = (o) => {
        const m = minutes(o.createdAt);
        const waiting = o.status === "New" || o.status === "Preparing";
        const step = Core.ORDER_STEPS.indexOf(o.status);
        const next = { New: "Start preparing", Preparing: "Mark ready", Ready: "Mark served" }[o.status];
        return `<article class="kds-ticket${o.status === "New" ? " urgent" : ""}">
          <div>
            <div class="round-title">${where(o)} · R${o.round}</div>
            <div class="round-sub ${waiting && m >= 20 ? "age-late" : waiting && m >= 10 ? "age-warn" : ""}">${esc(o.id)} · ${ago(o.createdAt)}${o.guestName ? ` · ${esc(o.guestName)}` : ""}${o.source === "staff" ? " · by staff" : ""}${o.settled ? " · PAID" : ""}</div>
          </div>
          ${o.items.map((i, index) => `<div class="ticket-item">
            <div><strong>${i.qty}×</strong> ${esc(i.name)}<small>${esc(i.summary)}</small>${i.note ? `<span class="note">${esc(i.note)}</span>` : ""}</div>
            ${o.status === "New" && !o.settled ? btn("−", "void", { id: o.id, index }, "mini") : ""}
          </div>`).join("")}
          <div class="admin-row-actions">
            ${next ? btn(next, "status", { id: o.id, status: Core.ORDER_STEPS[step + 1] }, "btn-primary") : ""}
            ${step > 0 ? btn("Back", "status", { id: o.id, status: Core.ORDER_STEPS[step - 1] }) : ""}
            ${btn("Print", "print-ticket", { id: o.id })}
            ${o.status !== "Completed" && !o.settled ? btn("Cancel", "status", { id: o.id, status: "Cancelled" }, "btn-danger-outline") : ""}
          </div>
        </article>`;
      };
      return `<div class="bar"><h2>Kitchen screen</h2>${btn("+ New order", "new-order", {}, "btn-primary")}</div>
        <div class="board">${columns.map(([status, label]) => {
          let list = kitchenList().filter((o) => o.status === status).reverse(); // oldest first
          if (status === "Completed") list = list.reverse().slice(0, 12);
          return `<div class="board-col"><h3>${label} (${list.length})</h3>${list.map(ticket).join("") || empty("None")}</div>`;
        }).join("")}</div>`;
    },

    tables() {
      const bills = openBills();
      const alerts = openAlerts();
      const tiles = Array.from({ length: data.settings.tableCount }, (_, i) => i + 1).map((n) => {
        const bill = bills.find((b) => b.key === `T${n}`);
        const calls = alerts.filter((a) => a.mode === "Dine-in" && a.table === n);
        return `<button type="button" class="table-card${calls.length ? " alert" : bill ? " busy" : ""}" data-act="table" data-key="T${n}">
          <strong>${fmtTable(n)}</strong>
          <span>${bill ? `${money(bill.total)} unpaid` : "Free"}</span>
          ${calls.length ? `<span>${esc(calls[0].type)}</span>` : ""}
        </button>`;
      }).join("");
      const others = bills.filter((b) => !b.key.startsWith("T") || Number(b.key.slice(1)) > data.settings.tableCount);
      return `<div class="bar"><h2>Tables</h2>${btn("+ New order", "new-order", {}, "btn-primary")}</div>
        <div class="floor">${tiles}</div>
        <h3>Takeaway bills</h3>
        <div class="floor">${others.map((b) => `<button type="button" class="table-card busy" data-act="table" data-key="${esc(b.key)}"><strong>${esc(b.label)}</strong><span>${money(b.total)} unpaid</span></button>`).join("") || `<p class="hint">None</p>`}</div>`;
    },

    alerts() {
      const row = (a) => `<div class="admin-table-row">
        <div><strong>${where(a)} · ${esc(a.type)}</strong><div class="round-sub">${ago(a.createdAt)}${a.note ? ` · ${esc(a.note)}` : ""}</div></div>
        ${a.resolved ? `<span class="status-pill status-completed">Done</span>` : btn("Mark done", "resolve", { id: a.id }, "btn-primary")}
      </div>`;
      const done = data.alerts.filter((a) => a.resolved).slice(0, 10);
      return `<div class="bar"><h2>Service requests</h2></div>
        ${openAlerts().map(row).join("") || empty("No one is waiting.")}
        ${done.length ? `<h3>Recently done</h3>${done.map(row).join("")}` : ""}`;
    },

    menu() {
      return `<div class="bar"><h2>Menu (${data.menu.length})</h2>
          <input id="menuSearch" type="search" placeholder="Search menu" aria-label="Search menu" value="${esc(menuSearch)}">
          <select id="menuCategory" aria-label="Category">${options(["All", ...Core.CATEGORIES], menuCategory)}</select>
          ${btn("+ Add item", "edit-item", {}, "btn-primary")}
        </div><div id="menuList">${menuRows()}</div>`;
    },

    bookings() {
      const today = localDate();
      const match = {
        Upcoming: (b) => b.date >= today && b.status !== "Cancelled",
        Today: (b) => b.date === today,
        Past: (b) => b.date < today,
        All: () => true,
      };
      const list = data.bookings.filter(match[bookingFilter]).sort((a, b) => a.date.localeCompare(b.date) || Core.slotMinutes(a.time) - Core.slotMinutes(b.time));
      return `<div class="bar"><h2>Bookings</h2>
          ${Object.keys(match).map((f) => btn(f, "booking-filter", { id: f }, `filter-pill${bookingFilter === f ? " active" : ""}`)).join("")}
          ${btn("+ Add booking", "add-booking", {}, "btn-primary")}
        </div>
        ${list.map((b) => `<div class="admin-table-row">
          <div>
            <strong>${esc(b.name)} · ${esc(b.guests)} guests</strong>
            <div class="round-sub">${esc(b.date)} at ${esc(b.time)} · ${esc(b.area)} · <a href="tel:${esc(b.phone.replace(/[^+0-9]/g, ""))}">${esc(b.phone)}</a>${b.note ? ` · ${esc(b.note)}` : ""}</div>
          </div>
          <div class="admin-row-actions">
            <span class="status-pill status-${esc(b.status.toLowerCase())}">${esc(b.status)}</span>
            <select class="inline-select" data-booking="${esc(b.id)}" aria-label="Booking status">${options(Core.BOOKING_STATUS, b.status)}</select>
            ${btn("Delete", "delete-booking", { id: b.id }, "btn-danger-outline")}
          </div>
        </div>`).join("") || empty("No bookings here.")}`;
    },

    bills() {
      const list = billsInRange();
      const sum = (k) => list.reduce((s, b) => s + b[k], 0);
      return `<div class="bar"><h2>Paid bills</h2>
          <input type="date" id="billFrom" value="${billFrom}" aria-label="From date">
          <input type="date" id="billTo" value="${billTo}" aria-label="To date">
          ${btn("Export CSV", "export")}
        </div>
        <div class="kpi-grid">
          ${[["Bills", list.length], ["Sales", money(sum("total"))], ["GST", money(sum("gst"))], ["Tips", money(sum("tip"))]].map(([l, v]) => `<div class="kpi-card"><div class="kpi-label">${l}</div><div class="kpi-val tabular">${v}</div></div>`).join("")}
        </div>
        ${list.map((b) => `<div class="admin-table-row">
          <div><strong>${esc(b.id)} · ${esc(b.label)}</strong><div class="round-sub">${stamp(b.paidAt)} · ${esc(b.method)}${b.extraDiscount ? ` · extra discount ${money(b.extraDiscount)}` : ""}</div></div>
          <div class="admin-row-actions"><strong class="tabular">${money(b.total)}</strong>${btn("Print", "print-paid", { id: b.id })}</div>
        </div>`).join("") || empty("No bills in these dates.")}`;
    },

    offers() {
      return `<div class="bar"><h2>Offer codes</h2>${btn("+ Add code", "edit-promo", {}, "btn-primary")}</div>
        ${data.promos.map((p) => `<div class="admin-table-row">
          <div><strong>${esc(p.code)}</strong><div class="round-sub">${esc(Core.promoLabel(p))}</div></div>
          <div class="admin-row-actions">
            ${btn(p.active ? "Active" : "Off", "toggle-promo", { id: p.code }, `toggle-btn${p.active ? "" : " off"}`)}
            ${btn("Edit", "edit-promo", { id: p.code })}
            ${btn("Delete", "delete-promo", { id: p.code }, "btn-danger-outline")}
          </div>
        </div>`).join("") || empty("No offer codes.")}`;
    },

    qr() {
      if (!qrBase) qrBase = new URL("index.html", location.href).href.replace(/index\.html$/, "");
      return `<div class="bar"><h2>Table QR codes</h2>
          <input id="qrBase" type="url" value="${esc(qrBase)}" aria-label="Customer website address" style="flex:1;min-width:220px">
          ${btn("Print all", "print-qr", {}, "btn-primary")}
        </div>
        <p class="hint" id="qrWarn"></p>
        <div class="qr-grid" id="qrGrid">${qrCards()}</div>`;
    },

    settings() {
      const s = data.settings;
      const field = (id, label, value, attrs = "") => `<div class="field"><label for="${id}">${label}</label><input id="${id}" name="${id}" value="${esc(value)}" ${attrs}></div>`;
      return `<div class="panels">
        <form class="panel form" data-form="settings"><h3>Café details</h3>
          ${field("cafeName", "Name", s.cafeName, "required")}
          ${field("address", "Address", s.address)}
          ${field("phone", "Phone", s.phone)}
          ${field("hours", "Opening hours", s.hours)}
          ${field("gstRate", "GST rate (%)", s.gstRate, 'type="number" min="0" max="28" step="0.5"')}
          ${field("tableCount", "Number of tables", s.tableCount, 'type="number" min="1" max="60"')}
          <label class="check"><input type="checkbox" name="accepting" ${s.accepting ? "checked" : ""}> Accept new orders</label>
          <button type="submit" class="btn-primary">Save</button>
        </form>
        <form class="panel form" data-form="pin"><h3>Change staff PIN</h3>
          ${field("oldPin", "Current PIN", "", 'type="password" inputmode="numeric" required')}
          ${field("newPin", "New PIN (4 to 8 digits)", "", 'type="password" inputmode="numeric" pattern="\\d{4,8}" required')}
          <button type="submit" class="btn-primary">Change PIN</button>
        </form>
        <div class="panel form"><h3>Data</h3>
          <p class="hint">Download a backup regularly. Restoring replaces everything with the file's contents.</p>
          ${btn("Download backup", "backup")}
          <div class="field"><label for="restoreFile">Restore from backup</label><input id="restoreFile" type="file" accept="application/json,.json"></div>
          ${btn("Erase everything", "reset", {}, "btn-danger-outline")}
        </div>
      </div>`;
    },
  };

  function menuRows() {
    const q = menuSearch.trim().toLowerCase();
    const list = data.menu.filter((m) => (menuCategory === "All" || m.category === menuCategory) && m.name.toLowerCase().includes(q));
    return list.map((m) => `<div class="admin-table-row">
      <div class="row-main">
        ${m.image ? `<img class="thumb" src="${esc(m.image)}" alt="">` : `<span class="thumb"></span>`}
        <div><strong>${esc(m.name)}</strong><div class="round-sub">${esc(m.category)} · ${money(m.price)}${m.bestseller ? " · Bestseller" : ""}</div></div>
      </div>
      <div class="admin-row-actions">
        ${btn(m.available ? "In stock" : "Sold out", "toggle-item", { id: m.id }, `toggle-btn${m.available ? "" : " off"}`)}
        ${btn("Edit", "edit-item", { id: m.id })}
        ${btn("Delete", "delete-item", { id: m.id }, "btn-danger-outline")}
      </div>
    </div>`).join("") || empty("No items found.");
  }

  const billsInRange = () => data.bills.filter((b) => dayOf(b.paidAt) >= billFrom && dayOf(b.paidAt) <= billTo);

  function qrCards() {
    return Array.from({ length: data.settings.tableCount }, (_, i) => i + 1).map((n) => {
      let url;
      try {
        url = new URL(qrBase);
      } catch {
        return "";
      }
      url.searchParams.set("table", n);
      const qr = qrcode(0, "M");
      qr.addData(url.href);
      qr.make();
      return `<div class="qr-card"><strong>${esc(data.settings.cafeName)} · ${fmtTable(n)}</strong>${qr.createSvgTag({ scalable: true, margin: 8 })}<div>Scan to order</div><small>${esc(url.href)}</small></div>`;
    }).join("");
  }

  function qrWarning() {
    const el = $("qrWarn");
    if (el) el.textContent = /^file:|localhost|127\.0\.0\.1/.test(qrBase) ? "Phones can't open this address. Enter the address customers will use, for example http://192.168.1.5:3000/" : "";
  }

  function renderView() {
    $("view").innerHTML = views[section]();
    if (section === "qr") qrWarning();
  }

  /* ---------- dialogs ---------- */
  function openDialog(title, state) {
    dialog = state;
    $("dlgTitle").textContent = title;
    renderDialog();
    if (!$("dlg").open) $("dlg").showModal();
    $("dlg").scrollTop = 0;
  }

  function closeDialog() {
    dialog = null;
    if ($("dlg").open) $("dlg").close();
    document.body.appendChild($("toast"));
  }

  function renderDialog() {
    if (!dialog) return;
    const html = dialogs[dialog.type]();
    if (html === null) return closeDialog();
    $("dlgBody").innerHTML = html;
  }

  const dialogs = {
    table() {
      const { key } = dialog;
      const bill = openBills().find((b) => b.key === key);
      const table = key.startsWith("T") ? Number(key.slice(1)) : 0;
      const calls = openAlerts().filter((a) => table && a.mode === "Dine-in" && a.table === table);
      const callRows = calls.map((a) => `<div class="admin-table-row"><div><strong>${esc(a.type)}</strong><div class="round-sub">${ago(a.createdAt)}${a.note ? ` · ${esc(a.note)}` : ""}</div></div>${btn("Done", "resolve", { id: a.id })}</div>`).join("");
      if (!bill) {
        if (!table) return null;
        return `${callRows}<p class="hint">No unpaid orders.</p><div class="dlg-foot">${btn("Take an order", "new-order", { table }, "btn-primary")}</div>`;
      }
      const t = Core.billTotals(bill.orders, dialog.discount);
      dialog.total = t.total;
      return `${callRows}
        ${bill.orders.map((o) => `<div class="round-card">
          <div class="round-head"><strong>Round ${o.round} · ${esc(o.id)}</strong><span class="status-pill status-${o.status.toLowerCase()}">${o.status === "Completed" ? "Served" : o.status}</span></div>
          ${o.items.map((i, index) => `<div class="ticket-item"><div>${i.qty}× ${esc(i.name)}<small>${esc(i.summary)}${i.note ? ` · ${esc(i.note)}` : ""}</small></div>
            <div class="admin-row-actions"><span class="tabular">${money(i.qty * i.unitPrice)}</span>${o.status !== "Cancelled" ? btn("−", "void", { id: o.id, index }, "mini") : ""}</div></div>`).join("")}
        </div>`).join("")}
        <div class="bill-breakdown">
          <div class="bill-row"><span>Subtotal</span><span>${money(t.subtotal)}</span></div>
          ${t.discount ? `<div class="bill-row discount"><span>Offer discount</span><span>-${money(t.discount)}</span></div>` : ""}
          ${t.extraDiscount ? `<div class="bill-row discount"><span>Extra discount</span><span>-${money(t.extraDiscount)}</span></div>` : ""}
          <div class="bill-row"><span>GST</span><span>${money(t.gst)}</span></div>
          ${t.tip ? `<div class="bill-row"><span>Tip</span><span>${money(t.tip)}</span></div>` : ""}
          <div class="bill-row total"><span>To collect</span><span>${money(t.total)}</span></div>
        </div>
        <div class="form-grid-2" style="margin-top:12px">
          <div class="field"><label for="discount">Extra discount (₹)</label><input id="discount" type="number" min="0" value="${dialog.discount || ""}"></div>
          <div class="field"><label for="method">Paid by</label><select id="method">${options(Core.PAY_METHODS, dialog.method)}</select></div>
        </div>
        <div class="admin-row-actions" style="margin-top:12px">
          ${btn("Print bill", "print-open", { key })}
          ${table ? `${btn("Add items", "new-order", { table })}
            <select class="inline-select" id="moveTo" aria-label="Move to table"><option value="">Move to table…</option>${Array.from({ length: data.settings.tableCount }, (_, i) => i + 1).filter((n) => n !== table).map((n) => `<option value="${n}">${fmtTable(n)}</option>`).join("")}</select>` : ""}
        </div>
        <div class="dlg-foot">${btn(`Collect ${money(t.total)} and close`, "settle", {}, "btn-primary")}</div>`;
    },

    order() {
      const d = dialog;
      const q = d.search.toLowerCase();
      const rows = data.menu.filter((m) => m.available && (d.lines[m.id] || m.name.toLowerCase().includes(q))).map((m) => {
        const line = d.lines[m.id];
        const opt = (name, list) => `<select data-line="${esc(m.id)}" data-opt="${name}" aria-label="${name}">${options(list, line.opts[name])}</select>`;
        return `<div class="pick">
          <div class="pick-main">
            <div><strong>${esc(m.name)}</strong><div class="round-sub">${money(line ? Core.unitPriceFor(m, line.opts) : m.price)}</div></div>
            <div class="pick-qty">${line ? `${btn("−", "pick", { id: m.id, step: -1 }, "mini")}<span>${line.qty}</span>` : ""}${btn("+", "pick", { id: m.id, step: 1 }, "mini")}</div>
          </div>
          ${line ? `<div class="pick-opts">
            ${m.kind.startsWith("drink") || m.kind === "combo" ? opt("size", ["Regular", "Large"]) : ""}
            ${m.kind === "drink-milk" ? opt("milk", Object.keys(Core.MILK_EXTRA)) : ""}
            <input data-line="${esc(m.id)}" data-opt="note" placeholder="Kitchen note" aria-label="Kitchen note" value="${esc(line.note)}">
          </div>` : ""}
        </div>`;
      }).join("");
      return `<div class="form-grid-2">
          <div class="field"><label for="orderTable">For</label><select id="orderTable"><option value="0"${d.table ? "" : " selected"}>Takeaway</option>${Array.from({ length: data.settings.tableCount }, (_, i) => i + 1).map((n) => `<option value="${n}"${d.table === n ? " selected" : ""}>${fmtTable(n)}</option>`).join("")}</select></div>
          <div class="field"><label for="orderGuest">Guest name (optional)</label><input id="orderGuest" value="${esc(d.guest)}"></div>
        </div>
        <div class="field" style="margin-top:10px"><label for="orderSearch">Find item</label><input id="orderSearch" type="search" value="${esc(d.search)}"></div>
        <div id="pickList">${rows || `<p class="hint">No items found.</p>`}</div>
        <div class="dlg-foot">${btn(`Send to kitchen · ${money(orderTotal())}`, "send-order", {}, "btn-primary")}</div>`;
    },

    item() {
      const m = data.menu.find((x) => x.id === dialog.id) || { category: "Coffee", kind: "drink-milk", prepTime: "5 min", eggless: true };
      const field = (name, label, attrs = "") => `<div class="field"><label for="f-${name}">${label}</label><input id="f-${name}" name="${name}" value="${esc(m[name] || "")}" ${attrs}></div>`;
      const check = (name, label) => `<label class="check"><input type="checkbox" name="${name}" ${m[name] ? "checked" : ""}> ${label}</label>`;
      return `<form class="form" data-form="item">
        <div class="form-grid-2">${field("name", "Name", "required")}${field("price", "Price (₹)", 'type="number" min="1" required')}</div>
        <div class="form-grid-2">${field("compareAt", "Old price for combos (₹)", 'type="number" min="0"')}${field("prepTime", "Prep time")}</div>
        <div class="form-grid-2">
          <div class="field"><label for="f-category">Category</label><select id="f-category" name="category">${options(Core.CATEGORIES, m.category)}</select></div>
          <div class="field"><label for="f-kind">Options offered</label><select id="f-kind" name="kind">${[["drink-milk", "Milk drink"], ["drink-black", "Black or cold drink"], ["food", "Food"], ["dessert", "Dessert"], ["combo", "Combo"]].map(([v, l]) => `<option value="${v}"${m.kind === v ? " selected" : ""}>${l}</option>`).join("")}</select></div>
        </div>
        <div class="form-grid-2">${field("kcal", "Calories", 'type="number" min="0"')}${field("image", "Photo web address", 'type="url" placeholder="https://..."')}</div>
        <div class="field"><label for="f-description">Description</label><textarea id="f-description" name="description">${esc(m.description || "")}</textarea></div>
        <div class="admin-row-actions">${check("eggless", "Eggless / Veg")}${check("vegan", "Vegan")}${check("bestseller", "Bestseller")}</div>
        <div class="dlg-foot"><button type="submit" class="btn-primary">Save item</button></div>
      </form>`;
    },

    promo() {
      const p = data.promos.find((x) => x.code === dialog.id) || { code: "", type: "percent", value: "", min: 0, active: true };
      return `<form class="form" data-form="promo">
        <div class="field"><label for="f-code">Code</label><input id="f-code" name="code" value="${esc(p.code)}" ${dialog.id ? "readonly" : ""} required></div>
        <div class="field"><label for="f-type">Type</label><select id="f-type" name="type"><option value="percent"${p.type === "percent" ? " selected" : ""}>Percent off</option><option value="flat"${p.type === "flat" ? " selected" : ""}>Rupees off</option></select></div>
        <div class="field"><label for="f-value">Discount</label><input id="f-value" name="value" type="number" min="1" value="${esc(p.value)}" required></div>
        <div class="field"><label for="f-min">Minimum order (₹)</label><input id="f-min" name="min" type="number" min="0" value="${esc(p.min)}"></div>
        <label class="check"><input type="checkbox" name="active" ${p.active ? "checked" : ""}> Active</label>
        <div class="dlg-foot"><button type="submit" class="btn-primary">Save code</button></div>
      </form>`;
    },

    booking() {
      const field = (name, label, attrs = "") => `<div class="field"><label for="f-${name}">${label}</label><input id="f-${name}" name="${name}" ${attrs}></div>`;
      return `<form class="form" data-form="booking">
        <div class="form-grid-2">${field("name", "Name", "required")}${field("phone", "Phone", 'type="tel" required')}</div>
        <div class="form-grid-2">${field("date", "Date", `type="date" min="${localDate()}" value="${localDate()}" required`)}
          <div class="field"><label for="f-time">Time</label><select id="f-time" name="time">${options(Core.SLOTS, "6:00 PM")}</select></div></div>
        <div class="form-grid-2">${field("guests", "Guests", 'type="number" min="1" max="30" value="2"')}
          <div class="field"><label for="f-area">Seating</label><select id="f-area" name="area">${options(["Indoor Table", "Window Booth", "Garden Courtyard"])}</select></div></div>
        ${field("note", "Note")}
        <div class="dlg-foot"><button type="submit" class="btn-primary">Add booking</button></div>
      </form>`;
    },
  };

  const orderLines = () => Object.entries(dialog.lines).map(([itemId, l]) => ({ itemId, ...l }));
  const orderTotal = () => {
    const items = orderLines().map((l) => ({ qty: l.qty, unitPrice: Core.unitPriceFor(data.menu.find((m) => m.id === l.itemId) || { price: 0 }, l.opts) }));
    return Core.calcTotals(items, null, 0, data.settings.gstRate).total;
  };

  // Redraw the order dialog without losing the scroll position or cursor
  function redrawOrder() {
    const top = $("dlg").scrollTop;
    const focused = document.activeElement?.id;
    renderDialog();
    $("dlg").scrollTop = top;
    if (focused === "orderSearch") {
      $("orderSearch").focus();
      $("orderSearch").setSelectionRange(dialog.search.length, dialog.search.length);
    }
  }

  /* ---------- printing & files ---------- */
  function print(html) {
    $("printRoot").innerHTML = html;
    document.body.classList.add("printing");
    window.print();
  }
  window.addEventListener("afterprint", () => {
    document.body.classList.remove("printing");
    $("printRoot").innerHTML = "";
  });

  function receipt(title, items, t, extra = "") {
    const s = data.settings;
    const row = (l, v) => `<div class="line"><span>${l}</span><span>${v}</span></div>`;
    return `<div class="ticket-print">
      <h2>${esc(s.cafeName.toUpperCase())}</h2>
      <p>${esc(s.address)}<br>${esc(s.phone)}</p>
      <p><strong>${esc(title)}</strong><br>${extra}</p>
      ${items.map((i) => row(`${i.qty}× ${esc(i.name)}`, money(i.qty * i.unitPrice))).join("")}
      <br>${row("Subtotal", money(t.subtotal))}
      ${t.discount + t.extraDiscount ? row("Discount", `-${money(t.discount + t.extraDiscount)}`) : ""}
      ${row("CGST", money(Math.floor(t.gst / 2)))}${row("SGST", money(t.gst - Math.floor(t.gst / 2)))}
      ${t.tip ? row("Tip", money(t.tip)) : ""}
      ${row("<strong>Total</strong>", `<strong>${money(t.total)}</strong>`)}
    </div>`;
  }

  function download(name, content, type) {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([content], { type }));
    a.download = name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  function exportCsv() {
    const cell = (v) => {
      let s = String(v ?? "");
      if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`; // stop spreadsheets reading it as a formula
      return `"${s.replace(/"/g, '""')}"`;
    };
    const rows = [["Bill", "Date", "Table", "Items", "Subtotal", "Discount", "GST", "Tip", "Total", "Method"]];
    billsInRange().forEach((b) =>
      rows.push([b.id, stamp(b.paidAt), b.label, b.items.map((i) => `${i.qty}x ${i.name}`).join("; "), b.subtotal, b.discount + b.extraDiscount, b.gst, b.tip, b.total, b.method])
    );
    download(`juniper-bills-${billFrom}-to-${billTo}.csv`, "\ufeff" + rows.map((r) => r.map(cell).join(",")).join("\r\n"), "text/csv");
  }

  /* ---------- actions ---------- */
  const actions = {
    go: (d) => {
      navOpen = false;
      if (location.hash === `#${d.id}`) route();
      else location.hash = d.id;
    },
    more: () => {
      navOpen = !navOpen;
      renderShell();
    },
    logout: () => Store.logout(),
    "toggle-sound": () => {
      sound = !sound;
      try {
        localStorage.setItem("juniper2_sound", sound ? "on" : "off");
      } catch {
        // not remembered
      }
      renderShell();
      beep();
    },
    "toggle-accepting": () => run("setAccepting", { accepting: !data.settings.accepting }),
    "close-dialog": closeDialog,
    status: (d) => {
      if (d.status === "Cancelled" && !confirm("Cancel this order?")) return;
      run("setOrderStatus", { id: d.id, status: d.status });
    },
    void: (d) => confirm("Remove one of this item from the order?") && run("voidItem", { id: d.id, index: Number(d.index) }),
    resolve: (d) => run("resolveAlert", { id: d.id }, "Done"),
    table: (d) => openDialog(d.key.startsWith("T") ? fmtTable(d.key.slice(1)) : "Takeaway bill", { type: "table", key: d.key, discount: 0, method: Core.PAY_METHODS[0] }),
    settle: async () => {
      const { key, method, discount, total } = dialog;
      if (!confirm(`Received ${money(total)} by ${method}?`)) return;
      const bill = await run("settleBill", { key, method, discount, expectedTotal: total });
      if (bill) {
        closeDialog();
        toast(`${bill.id} paid: ${money(bill.total)}`);
      }
    },
    "new-order": (d) => openDialog("New order", { type: "order", table: Number(d.table || 0), lines: {}, search: "", guest: "" }),
    pick: (d) => {
      const item = data.menu.find((m) => m.id === d.id);
      const line = dialog.lines[d.id] || { qty: 0, note: "", opts: Core.defaultOpts(item) };
      line.qty = Math.min(50, line.qty + Number(d.step));
      if (line.qty > 0) dialog.lines[d.id] = line;
      else delete dialog.lines[d.id];
      redrawOrder();
    },
    "send-order": async () => {
      const items = orderLines();
      if (!items.length) return toast("Add at least one item.");
      const { table, guest } = dialog;
      const result = await run("placeOrder", { mode: table ? "Dine-in" : "Takeaway", table: table || 1, guestName: guest, items });
      if (result) {
        closeDialog();
        toast(`${result.id} sent to kitchen`);
      }
    },
    "toggle-item": (d) => run("toggleItem", { id: d.id }),
    "edit-item": (d) => openDialog(d.id ? "Edit item" : "Add item", { type: "item", id: d.id }),
    "delete-item": (d) => confirm(`Delete "${data.menu.find((m) => m.id === d.id)?.name}"?`) && run("deleteItem", { id: d.id }, "Item deleted"),
    "booking-filter": (d) => {
      bookingFilter = d.id;
      renderView();
    },
    "add-booking": () => openDialog("Add booking", { type: "booking" }),
    "delete-booking": (d) => confirm("Delete this booking?") && run("deleteBooking", { id: d.id }),
    "edit-promo": (d) => openDialog(d.id ? "Edit code" : "Add code", { type: "promo", id: d.id }),
    "toggle-promo": (d) => {
      const p = data.promos.find((x) => x.code === d.id);
      run("savePromo", { ...p, active: !p.active });
    },
    "delete-promo": (d) => confirm(`Delete code ${d.id}?`) && run("deletePromo", { code: d.id }),
    "print-ticket": (d) => {
      const o = data.orders.find((x) => x.id === d.id);
      print(`<div class="ticket-print"><h2>${where(o)} · Round ${o.round}</h2><p>${esc(o.id)} · ${clock(o.createdAt)}</p>${o.items.map((i) => `<p><strong>${i.qty}× ${esc(i.name)}</strong><br>${esc(i.summary)}${i.note ? `<br><strong>Note: ${esc(i.note)}</strong>` : ""}</p>`).join("")}</div>`);
    },
    "print-open": (d) => {
      const bill = openBills().find((b) => b.key === d.key);
      const items = bill.orders.filter((o) => o.status !== "Cancelled").flatMap((o) => o.items);
      print(receipt(`${bill.label} · not yet paid`, items, Core.billTotals(bill.orders, dialog?.discount), stamp(new Date())));
    },
    "print-paid": (d) => {
      const b = data.bills.find((x) => x.id === d.id);
      print(receipt(`TAX INVOICE ${b.id}`, b.items, b, `${esc(b.label)} · ${stamp(b.paidAt)} · ${esc(b.method)}`));
    },
    export: exportCsv,
    "print-qr": () => print(`<div class="qr-grid">${qrCards()}</div>`),
    backup: () => download(`juniper-backup-${localDate()}.json`, JSON.stringify(data), "application/json"),
    reset: async () => {
      if (!confirm("Erase all orders, bills, bookings and menu changes? This cannot be undone.")) return;
      await run("reset", {}, "Everything reset");
      renderView();
    },
  };

  document.addEventListener("click", (e) => {
    const el = e.target.closest("[data-act]");
    if (el && data) actions[el.dataset.act]?.(el.dataset);
    else if (e.target === $("dlg")) closeDialog();
  });
  $("dlg").addEventListener("close", () => {
    dialog = null;
    document.body.appendChild($("toast"));
  });

  document.addEventListener("input", (e) => {
    const t = e.target;
    if (t.id === "menuSearch") {
      menuSearch = t.value;
      $("menuList").innerHTML = menuRows();
    } else if (t.id === "qrBase") {
      qrBase = t.value.trim();
      $("qrGrid").innerHTML = qrCards();
      qrWarning();
    } else if (t.id === "orderSearch") {
      dialog.search = t.value;
      redrawOrder();
    } else if (t.id === "orderGuest") {
      dialog.guest = t.value;
    } else if (t.dataset.line && t.dataset.opt === "note") {
      dialog.lines[t.dataset.line].note = t.value;
    }
  });

  document.addEventListener("change", async (e) => {
    const t = e.target;
    if (t.id === "menuCategory") {
      menuCategory = t.value;
      $("menuList").innerHTML = menuRows();
    } else if (t.id === "billFrom" || t.id === "billTo") {
      if (t.id === "billFrom") billFrom = t.value || localDate();
      else billTo = t.value || localDate();
      renderView();
    } else if (t.dataset.booking) {
      run("setBookingStatus", { id: t.dataset.booking, status: t.value }, `Booking ${t.value.toLowerCase()}`);
    } else if (t.id === "discount") {
      dialog.discount = Math.max(0, Number(t.value) || 0);
      renderDialog();
    } else if (t.id === "method") {
      dialog.method = t.value;
    } else if (t.id === "moveTo" && t.value) {
      const from = Number(dialog.key.slice(1));
      const to = Number(t.value);
      closeDialog();
      run("moveTable", { from, to }, `Moved to ${fmtTable(to)}`);
    } else if (t.id === "orderTable") {
      dialog.table = Number(t.value);
    } else if (t.dataset.line && t.dataset.opt !== "note") {
      dialog.lines[t.dataset.line].opts[t.dataset.opt] = t.value;
      redrawOrder();
    } else if (t.id === "restoreFile" && t.files[0]) {
      try {
        const backup = JSON.parse(await t.files[0].text());
        if (confirm("Replace all current data with this backup?")) {
          await run("restore", { data: backup }, "Backup restored");
          renderView();
        }
      } catch {
        toast("That file could not be read.");
      }
      t.value = "";
    }
  });

  document.addEventListener("submit", async (e) => {
    e.preventDefault();
    const form = e.target;
    if (form.id === "loginForm") {
      $("loginError").textContent = "";
      try {
        audio = audio || new AudioContext(); // browsers only allow sound after a tap
      } catch {
        // no audio
      }
      try {
        await Store.login($("pin").value.trim());
        $("pin").value = "";
      } catch (err) {
        $("loginError").textContent = err.message;
      }
      return;
    }
    const values = Object.fromEntries(new FormData(form));
    form.querySelectorAll('input[type="checkbox"]').forEach((c) => (values[c.name] = c.checked));
    const kind = form.dataset.form;
    if (kind === "settings") {
      if (await run("saveSettings", values, "Settings saved")) renderView();
    } else if (kind === "pin") {
      try {
        await Store.changePin(values.oldPin, values.newPin);
        form.reset();
        toast("PIN changed");
      } catch (err) {
        toast(err.message);
      }
    } else {
      const [name, payload, message] = {
        item: ["saveItem", { ...values, id: dialog.id }, "Item saved"],
        promo: ["savePromo", values, "Code saved"],
        booking: ["reserve", values, "Booking added"],
      }[kind];
      if (await run(name, payload, message)) {
        closeDialog();
        toast(message);
      }
    }
  });

  /* ---------- routing & live data ---------- */
  function route() {
    const id = location.hash.slice(1);
    section = SECTIONS.some(([s]) => s === id) ? id : "overview";
    closeDialog();
    if (!data) return;
    renderShell();
    renderView();
    window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", route);

  function update() {
    const first = !data;
    data = Store.view;
    $("login").classList.toggle("hidden", Boolean(data));
    $("app").classList.toggle("hidden", !data);
    if (!data) {
      seen = null;
      closeDialog();
      $("loginHint").textContent = !Store.online
        ? "Can't reach the server. Check the connection."
        : Store.mode === "local" ? "Demo mode. The starting PIN is 1234." : "";
      return;
    }

    // Beep when an order or request arrives that wasn't there before
    const ids = [...data.orders.filter((o) => o.status === "New").map((o) => o.id), ...openAlerts().map((a) => a.id)];
    if (seen && ids.some((id) => !seen.has(id))) beep();
    seen = new Set([...(seen || []), ...ids]);

    renderShell();
    const typing = $("view").contains(document.activeElement) && /INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName);
    if (first || !$("view").innerHTML || (!HOLD.includes(section) && !typing)) renderView();
    else if (section === "menu") $("menuList").innerHTML = menuRows();
    // Only the bill follows live changes; forms and the order being taken stay as typed
    if (dialog?.type === "table" && !$("dlg").contains(document.activeElement?.closest("input, select"))) renderDialog();
  }

  setInterval(() => {
    if (data && (section === "orders" || section === "alerts")) renderView();
  }, 30000);

  section = SECTIONS.some(([s]) => `#${s}` === location.hash) ? location.hash.slice(1) : "overview";
  Store.init({ role: "staff", onChange: update });
})();
