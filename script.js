// Prototype storage: everything lives in this browser's localStorage.
const $ = s => document.querySelector(s);
const load = (k, d) => { try { return JSON.parse(localStorage.getItem('cafe_' + k)) ?? d; } catch { return d; } };
const save = (k, v) => { try { localStorage.setItem('cafe_' + k, JSON.stringify(v)); } catch { toast('Could not save in this browser'); } };
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const rs = n => '₹' + Number(n).toLocaleString('en-IN');
const STATUS = ['New', 'Preparing', 'Ready', 'Completed'];

const dish = (id, name, cat, price, desc, veg = true, best = false) => ({ id, name, cat, price, desc, veg, best, img: '', available: true });
const SEED = [
  dish('1', 'Cappuccino', 'Coffee', 120, 'Double shot espresso with thick milk foam.', true, true),
  dish('2', 'Cold coffee', 'Coffee', 140, 'Blended chilled coffee with ice cream.'),
  dish('3', 'Masala chai', 'Tea', 40, 'Ginger and cardamom, boiled the slow way.', true, true),
  dish('4', 'Paneer grilled sandwich', 'Snacks', 150, 'Spiced paneer, capsicum and cheese.'),
  dish('5', 'Chicken puff', 'Snacks', 80, 'Flaky pastry with pepper chicken filling.', false),
  dish('6', 'Chocolate brownie', 'Desserts', 110, 'Warm, fudgy, with chocolate sauce.')
];

let cfg = load('cfg', { name: 'Green Leaf Cafe', tagline: 'Fresh coffee and hot snacks, ordered from your table.', tax: 5, code: 'WELCOME10', off: 10, open: true });
let menu = load('menu', SEED);
let orders = load('orders', []);

function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(t.timer);
  t.timer = setTimeout(() => t.classList.remove('show'), 2500);
}

// Popup used instead of the browser's alert and confirm boxes
function ask(text, cancel) {
  const d = document.createElement('dialog');
  d.innerHTML = `<form method="dialog"><p>${esc(text)}</p><div class="row end">${cancel ? '<button class="btn" value="">Cancel</button>' : ''}<button class="btn gold" value="yes">OK</button></div></form>`;
  document.body.append(d);
  d.showModal();
  return new Promise(res => d.onclose = () => { res(d.returnValue === 'yes'); d.remove(); });
}
document.addEventListener('click', e => e.target.closest('[data-close]')?.closest('dialog').close());

const orderHead = o => `<div class="row"><h3>#${esc(o.no)}</h3><span class="pill ${esc(o.status)}">${esc(o.status)}</span></div>
  <p>${o.items.map(i => `${i.qty} × ${esc(i.name)}`).join('<br>')}</p>
  <p><b>${rs(o.total)}</b>, ${esc(o.pay)}, ${o.paid ? 'paid' : 'not paid'}</p>`;

const icon = m => esc(m.name.charAt(0).toUpperCase());

/* ---------- Customer page ---------- */
function shop() {
  let cart = load('cart', {}), cat = 'All', coupon = false, pick = { id: '', n: 1 };
  let favs = load('favs', []);

  const lines = () => Object.entries(cart)
    .map(([id, qty]) => ({ ...menu.find(m => m.id === id), qty }))
    .filter(l => l.name && l.available);

  const bill = () => {
    const sub = lines().reduce((s, l) => s + l.price * l.qty, 0);
    const off = coupon ? Math.round(sub * cfg.off / 100) : 0;
    const tax = Math.round((sub - off) * cfg.tax / 100);
    return { sub, off, tax, total: sub - off + tax };
  };

  function render() {
    document.title = cfg.name + ' | Order online';
    $('#brand').textContent = $('#heroName').textContent = cfg.name;
    $('#tagline').textContent = cfg.tagline;
    $('#openState').textContent = cfg.open ? 'Open for orders' : 'Closed right now';

    const cats = ['All', ...(favs.length ? ['Favourites'] : []), ...new Set(menu.map(m => m.cat))];
    if (!cats.includes(cat)) cat = 'All';
    $('#cats').innerHTML = cats.map(c => `<button data-cat="${esc(c)}" class="${c === cat ? 'on' : ''}">${esc(c)}</button>`).join('');

    const q = $('#search').value.toLowerCase();
    const list = menu.filter(m => (cat === 'All' || (cat === 'Favourites' ? favs.includes(m.id) : m.cat === cat)) && (!$('#vegOnly').checked || m.veg) && (m.name + m.desc).toLowerCase().includes(q));
    const dir = Number($('#sort').value);
    if (dir) list.sort((a, b) => dir * (a.price - b.price));
    $('#menu').innerHTML = [...new Set(list.map(m => m.cat))].map(c => `<h2>${esc(c)}</h2><div class="board">${list.filter(m => m.cat === c).map(m => `
      <article class="dish ${m.available ? '' : 'out'}">
        <div class="thumb">${m.img ? `<img src="${esc(m.img)}" alt="${esc(m.name)}">` : icon(m)}</div>
        <div class="info">
          <div class="leader"><h3><i class="${m.veg ? 'veg' : 'nonveg'}" title="${m.veg ? 'Veg' : 'Non-veg'}"></i><button class="name" data-view="${esc(m.id)}">${esc(m.name)}</button></h3><span></span><b>${rs(m.price)}</b></div>
          <p class="muted">${esc(m.desc)}</p>
          <button class="link" data-fav="${esc(m.id)}" aria-label="Favourite">${favs.includes(m.id) ? '♥ Saved' : '♡ Save'}</button>
          ${m.best ? '<span class="pill">Bestseller</span>' : ''}
          ${cart[m.id] && m.available ? `<span class="qty"><button data-qty="${esc(m.id)}" data-d="-1" aria-label="Less">−</button><b>${cart[m.id]}</b><button data-qty="${esc(m.id)}" data-d="1" aria-label="More">+</button></span>` : `<button class="btn add" data-add="${esc(m.id)}" ${m.available ? '' : 'disabled'}>${m.available ? '+ Add' : 'Sold out'}</button>`}
        </div>
      </article>`).join('')}</div>`).join('') || '<p class="muted">No dishes match. Try another search or category.</p>';

    const b = bill();
    $('#count').textContent = lines().reduce((s, l) => s + l.qty, 0);
    const n = lines().reduce((s, l) => s + l.qty, 0);
    $('#bar').hidden = !n;
    $('#barText').textContent = `${n} item${n > 1 ? 's' : ''}, ${rs(b.total)}`;
    $('#place').disabled = !n || !cfg.open;
    $('#lines').innerHTML = lines().map(l => `<div class="row"><span>${esc(l.name)}</span><span class="qty">
      <button data-qty="${esc(l.id)}" data-d="-1" aria-label="Less">−</button>${l.qty}<button data-qty="${esc(l.id)}" data-d="1" aria-label="More">+</button></span><b>${rs(l.price * l.qty)}</b></div>`).join('') || '<p class="muted">Your cart is empty. Add a dish from the menu.</p>';
    $('#totals').innerHTML = [['Subtotal', b.sub], ['Discount', -b.off], [`GST ${cfg.tax}%`, b.tax], ['Total', b.total]]
      .map(([k, v]) => `<div class="row"><span>${esc(k)}</span><b>${rs(v)}</b></div>`).join('');

    const mine = load('mine', []);
    $('#myOrders').innerHTML = orders.filter(o => mine.includes(o.id)).map(o => `<div class="panel">${orderHead(o)}<ol class="track">${STATUS.map((s, i) => `<li class="${i <= STATUS.indexOf(o.status) ? 'done' : ''}">${s}</li>`).join('')}</ol><button class="btn" data-again="${esc(o.id)}">Order again</button></div>`).join('') || '<p class="muted">Orders you place will show here with live status.</p>';
  }

  function showDish() {
    const m = menu.find(x => x.id === pick.id);
    $('#dishBody').innerHTML = `${m.img ? `<img class="hero-img" src="${esc(m.img)}" alt="">` : ''}<h3>${esc(m.name)}</h3><p class="muted">${esc(m.desc)}</p><p>${m.veg ? 'Vegetarian' : 'Non-vegetarian'}, ${esc(m.cat)}</p>
      <div class="row"><span class="qty"><button data-pick="-1" aria-label="Less">−</button><b>${pick.n}</b><button data-pick="1" aria-label="More">+</button></span></div>
      <button class="btn gold wide" data-addn ${m.available ? '' : 'disabled'}>${m.available ? `Add to cart, ${rs(m.price * pick.n)}` : 'Sold out'}</button>`;
  }

  const change = (id, d) => {
    cart[id] = (cart[id] || 0) + d;
    if (cart[id] < 1) delete cart[id];
    save('cart', cart);
  };

  document.addEventListener('click', e => {
    const d = e.target.closest('button')?.dataset;
    if (!d) return;
    if (d.cat) cat = d.cat;
    if (d.view) { pick = { id: d.view, n: 1 }; showDish(); $('#dishBox').showModal(); }
    if (d.pick) { pick.n = Math.max(1, pick.n + Number(d.pick)); showDish(); }
    if ('addn' in d) { change(pick.id, pick.n); $('#dishBox').close(); toast('Added to cart'); }
    if (d.fav) { favs = favs.includes(d.fav) ? favs.filter(x => x !== d.fav) : [...favs, d.fav]; save('favs', favs); }
    if (d.add) { change(d.add, 1); toast('Added to cart'); }
    if (d.qty) change(d.qty, Number(d.d));
    if (d.again) { orders.find(o => o.id === d.again).items.forEach(i => change(i.id, i.qty)); $('#ordersBox').close(); $('#cart').showModal(); }
    render();
  });
  $('#search').oninput = $('#vegOnly').onchange = $('#sort').onchange = render;
  $('#openOrders').onclick = () => $('#ordersBox').showModal();
  $('#openCart').onclick = $('#bar').onclick = () => $('#cart').showModal();
  $('#type').onchange = e => $('#tableBox').hidden = e.target.value !== 'Dine in';
  $('#checkout').onreset = () => $('#tableBox').hidden = false;
  $('#closeCart').onclick = () => $('#cart').close();
  $('#applyCoupon').onclick = () => {
    coupon = $('#coupon').value.trim().toUpperCase() === cfg.code.toUpperCase() && !!cfg.code;
    render();
    ask(coupon ? `${cfg.off}% discount applied` : 'That coupon code is not valid');
  };

  $('#checkout').onsubmit = async e => {
    e.preventDefault();
    cfg = load('cfg', cfg);
    orders = load('orders', []);
    if (!cfg.open) return ask('The cafe is not accepting orders right now.');
    if (!lines().length) return ask('Add at least one dish first.');
    const f = Object.fromEntries(new FormData(e.target));
    if (f.type === 'Dine in' && !f.table.trim()) return ask('Enter your table number.');
    const { total } = bill();
    if (f.pay === 'Online' && !await ask(`Demo payment: simulate paying ${rs(total)}?`, true)) return;
    const order = { ...f, id: String(Date.now()), no: 101 + orders.length, date: new Date().toISOString(), items: lines().map(({ id, name, qty, price }) => ({ id, name, qty, price })), total, paid: f.pay === 'Online', status: 'New' };
    orders.unshift(order);
    save('orders', orders);
    save('mine', [order.id, ...load('mine', [])]);
    cart = {};
    coupon = false;
    save('cart', cart);
    e.target.reset();
    $('#cart').close();
    render();
    ask(`Order #${order.no} placed. Follow its progress under My orders.`);
  };
  return render;
}

/* ---------- Admin portal ---------- */
function admin() {
  const signedIn = () => sessionStorage.getItem('cafe_admin') === '1';
  const form = $('#itemForm'), settings = $('#settings');

  function fillSettings() {
    for (const el of settings.elements) {
      if (!el.name) continue;
      if (el.type === 'checkbox') el.checked = cfg[el.name];
      else el.value = cfg[el.name];
    }
  }

  function render() {
    $('#brand').textContent = cfg.name + ' admin';
    $('#login').hidden = signedIn();
    $('#portal').hidden = $('#logout').hidden = !signedIn();
    const today = orders.filter(o => new Date(o.date).toDateString() === new Date().toDateString());
    $('#stats').innerHTML = [['Orders today', today.length], ['Money received today', rs(today.filter(o => o.paid).reduce((s, o) => s + o.total, 0))], ['Waiting', orders.filter(o => o.status !== 'Completed').length]]
      .map(([k, v]) => `<div class="panel"><b class="big">${v}</b><span>${k}</span></div>`).join('');
    $('#orders').innerHTML = orders.map(o => `<div class="panel">${orderHead(o)}
      <p class="muted">${esc(o.name)}, ${esc(o.phone)}<br>${esc(o.type)} ${esc(o.table)}<br>${new Date(o.date).toLocaleString('en-IN')}<br>${esc(o.note)}</p>
      ${o.status !== 'Completed' ? `<button class="btn gold" data-next="${esc(o.id)}">Mark ${STATUS[STATUS.indexOf(o.status) + 1]}</button>` : ''}
      ${!o.paid ? `<button class="btn" data-paid="${esc(o.id)}">Cash received</button>` : ''}</div>`).join('') || '<p class="muted">No orders yet. Place one from the menu page.</p>';
    $('#items').innerHTML = menu.map(m => `<div class="panel"><div class="row"><h3>${esc(m.name)}</h3><b>${rs(m.price)}</b></div><p class="muted">${esc(m.cat)}. ${esc(m.desc)}</p>
      <button class="btn" data-edit="${esc(m.id)}">Edit</button>
      <button class="btn" data-stock="${esc(m.id)}">${m.available ? 'Mark sold out' : 'Mark available'}</button>
      <button class="link" data-del="${esc(m.id)}">Delete</button></div>`).join('');
  }

  $('#login').onsubmit = e => {
    e.preventDefault();
    const f = e.target.elements;
    if (f.user.value !== 'admin' || f.pass.value !== 'cafe123') return toast('Wrong username or password');
    sessionStorage.setItem('cafe_admin', '1');
    e.target.reset();
    render();
  };
  $('#logout').onclick = () => { sessionStorage.removeItem('cafe_admin'); render(); };

  document.addEventListener('click', async e => {
    const d = e.target.closest('button')?.dataset;
    if (!d || !signedIn()) return;
    if (d.tab) {
      document.querySelectorAll('#tabs button').forEach(b => b.classList.toggle('on', b.dataset.tab === d.tab));
      ['orders', 'items', 'settings'].forEach(t => $('#tab-' + t).hidden = t !== d.tab);
    }
    if ('new' in d) { form.reset(); $('#itemBox').showModal(); }
    const id = d.next || d.paid;
    if (id) {
      orders = load('orders', []);
      const o = orders.find(x => x.id === id);
      if (d.next) o.status = STATUS[STATUS.indexOf(o.status) + 1]; else o.paid = true;
      save('orders', orders);
    }
    if (d.edit) {
      const m = menu.find(x => x.id === d.edit);
      for (const el of form.elements) {
        if (!el.name) continue;
        if (el.type === 'checkbox') el.checked = m[el.name]; else el.value = m[el.name];
      }
      $('#itemBox').showModal();
    }
    if (d.stock) { const m = menu.find(x => x.id === d.stock); m.available = !m.available; save('menu', menu); }
    if (d.del && await ask('Delete this dish?', true)) { menu = menu.filter(m => m.id !== d.del); save('menu', menu); }
    render();
  });

  form.onsubmit = e => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(form));
    const old = menu.find(m => m.id === f.id);
    const item = { ...old, ...f, id: f.id || String(Date.now()), price: Number(f.price), veg: 'veg' in f, best: 'best' in f, available: old ? old.available : true };
    menu = old ? menu.map(m => m.id === item.id ? item : m) : [...menu, item];
    save('menu', menu);
    form.reset();
    form.elements.id.value = '';
    $('#itemBox').close();
    render();
    toast('Dish saved');
  };
  form.onreset = () => form.elements.id.value = '';

  settings.onsubmit = e => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(settings));
    cfg = { ...f, tax: Number(f.tax), off: Number(f.off), open: 'open' in f };
    save('cfg', cfg);
    render();
    toast('Settings saved');
  };

  $('#export').onclick = () => {
    const cell = v => `"${String(v).replace(/^[=+\-@]/, "'$&").replace(/"/g, '""')}"`;
    const rows = [['Order', 'Date', 'Name', 'Phone', 'Items', 'Total', 'Payment', 'Paid', 'Status'], ...orders.map(o => [o.no, o.date, o.name, o.phone, o.items.map(i => `${i.qty}x ${i.name}`).join('; '), o.total, o.pay, o.paid, o.status])];
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([rows.map(r => r.map(cell).join(',')).join('\n')], { type: 'text/csv' }));
    a.download = 'orders.csv';
    a.click();
  };

  fillSettings();
  return render;
}

const render = document.body.dataset.page === 'admin' ? admin() : shop();
render();

// Live updates when the other page changes data in another tab
window.addEventListener('storage', () => {
  cfg = load('cfg', cfg);
  menu = load('menu', menu);
  const before = orders.length;
  orders = load('orders', orders);
  render();
  if (document.body.dataset.page === 'admin' && orders.length > before) toast('New order received');
});
