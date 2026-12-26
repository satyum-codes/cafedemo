
    /* =====================================================================
       1. CONSTANTS, DEFAULT DATA & SAFE STORAGE HELPERS
       ===================================================================== */
    const FALLBACK_IMAGE = 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=700&q=80';

    const DEFAULT_MENU = [
      { id: 'm1', name: 'Honey Oat Latte', category: 'Coffee', type: 'drink', price: 220, rating: 4.9, prep: '5 mins', tags: ['Bestseller', 'Veg'], veganOption: true, description: 'Double espresso, silky oat milk and a drizzle of wildflower honey.', image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=700&q=80', available: true },
      { id: 'm2', name: 'Flat White', category: 'Coffee', type: 'drink', price: 195, rating: 4.8, prep: '4 mins', tags: ['Bestseller', 'Veg'], description: 'Velvety microfoam poured smoothly over a double ristretto shot.', image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=700&q=80', available: true },
      { id: 'm3', name: 'Iced Matcha Cloud', category: 'Tea', type: 'drink', price: 240, rating: 4.8, prep: '6 mins', tags: ['New', 'Veg'], veganOption: true, description: 'Ceremonial Uji matcha layered over cold milk with vanilla foam.', image: 'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=700&q=80', available: true },
      { id: 'm4', name: 'Masala Chai Flask', category: 'Tea', type: 'drink', price: 160, rating: 4.9, prep: '7 mins', tags: ['Veg'], description: 'Slow-simmered Assam tea with crushed ginger, cardamom and jaggery.', image: 'https://images.unsplash.com/photo-1561336313-0bd5e0b27ec8?auto=format&fit=crop&w=700&q=80', available: true },
      { id: 'm5', name: 'Cold Brew Tonic', category: 'Cold Drinks', type: 'drink', price: 210, rating: 4.7, prep: '3 mins', tags: ['Vegan', 'Bestseller'], description: '18-hour cold brew over crisp tonic water and a twist of orange peel.', image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=700&q=80', available: true },
      { id: 'm6', name: 'Fresh Berry Cooler', category: 'Cold Drinks', type: 'drink', price: 185, rating: 4.6, prep: '4 mins', tags: ['Vegan'], description: 'Muddled strawberries, fresh mint, lime juice and sparkling soda.', image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=700&q=80', available: true },
      { id: 'm7', name: 'Avocado Sourdough Toast', category: 'Food', type: 'food', price: 290, rating: 4.9, prep: '8 mins', tags: ['Vegan', 'Bestseller'], description: 'Smashed avocado, cherry tomatoes, toasted seeds and lemon oil.', image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=700&q=80', available: true },
      { id: 'm8', name: 'Brown Butter Croissant', category: 'Food', type: 'food', price: 180, rating: 4.8, prep: '3 mins', tags: ['Veg', 'Bestseller'], description: 'Flaky laminated butter pastry baked golden fresh every morning.', image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=700&q=80', available: true },
      { id: 'm9', name: 'Paneer Tikka Melt', category: 'Food', type: 'food', price: 280, rating: 4.7, prep: '10 mins', tags: ['Veg'], description: 'Spiced cottage cheese, pickled onions and melted cheddar on focaccia.', image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=700&q=80', available: true },
      { id: 'm10', name: 'Burnt Basque Cheesecake', category: 'Dessert', type: 'food', price: 260, rating: 4.9, prep: '2 mins', tags: ['Eggless', 'Bestseller', 'Veg'], description: 'Caramelised crust with a silky, softly baked creamy centre.', image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=700&q=80', available: true },
      { id: 'm11', name: 'Dark Chocolate Brownie', category: 'Dessert', type: 'food', price: 190, rating: 4.8, prep: '3 mins', tags: ['Eggless', 'Veg'], description: 'Fudgy 70% dark chocolate walnut brownie served warm.', image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=700&q=80', available: true },
      { id: 'm12', name: 'Morning Ritual Combo', category: 'Combos', type: 'food', price: 350, rating: 4.9, prep: '6 mins', tags: ['Bestseller', 'Veg'], description: 'Any hot espresso beverage paired with a fresh croissant (save ₹50).', image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=700&q=80', available: true },
    ];

    const DEFAULT_SETTINGS = {
      cafeName: 'Juniper Café',
      tagline: 'COFFEE · KITCHEN',
      address: '24 Garden Lane, City Centre',
      phone: '+91 98765 43210',
      hours: 'Open every day · 9:00 AM – 9:00 PM',
      openHour: 9,
      closeHour: 21,
      accepting: true,
    };

    const PROMOS = {
      FIRST10: { label: 'FIRST10 (10% off)', minSubtotal: 0, calc: sub => Math.round(sub * 0.10) },
      COFFEE50: { label: 'COFFEE50 (₹50 off)', minSubtotal: 300, calc: () => 50 },
      JUNIPER20: { label: 'JUNIPER20 (20% off)', minSubtotal: 600, calc: sub => Math.round(sub * 0.20) },
    };

    const readStore = (key, fallback) => {
      try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
      } catch {
        return fallback;
      }
    };
    const saveStore = (key, val) => {
      try { localStorage.setItem(key, JSON.stringify(val)); } catch {}
    };

    const escapeHTML = str => String(str ?? '').replace(/[&<>"']/g, ch => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[ch]));
    const money = n => '₹' + Math.round(Number(n || 0)).toLocaleString('en-IN');

    /* =====================================================================
       2. APPLICATION STATE
       ===================================================================== */
    let menu = readStore('juniper_v2_menu', DEFAULT_MENU);
    let cart = readStore('juniper_v2_cart', []);
    let orders = readStore('juniper_v2_orders', []);
    let favourites = readStore('juniper_v2_favs', []);
    let bookings = readStore('juniper_v2_bookings', []);
    let settings = readStore('juniper_v2_settings', DEFAULT_SETTINGS);

    let activeCategory = 'All';
    let activeTag = 'All';
    let sortMode = 'featured';
    let showAllItems = true;
    let orderMode = 'Delivery'; // Delivery | Pickup | Dine-in
    let appliedPromo = null;
    let tipAmount = 0;

    // Customization modal state
    let customItem = null;
    let customQty = 1;
    let customOptions = {};

    // Admin state
    let adminTab = 'overview';
    let adminOrderFilter = 'All';
    let bookingPartySize = 2;

    let toastTimer = null;
    function showToast(msg) {
      const el = document.getElementById('toast');
      const txt = document.getElementById('toastText');
      if (!el || !txt) return;
      txt.textContent = msg;
      el.classList.remove('opacity-0', 'translate-y-6', 'pointer-events-none');
      el.classList.add('opacity-100', 'translate-y-0');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => {
        el.classList.add('opacity-0', 'translate-y-6', 'pointer-events-none');
        el.classList.remove('opacity-100', 'translate-y-0');
      }, 2600);
    }

    function refreshIcons() {
      if (window.lucide && typeof window.lucide.createIcons === 'function') {
        window.lucide.createIcons();
      }
    }

    /* =====================================================================
       3. SETTINGS, STATUS BADGE & INITIAL SYNC
       ===================================================================== */
    function applySettingsUI() {
      const shortName = settings.cafeName.toLowerCase().replace(/\s*café|\s*cafe/i, '').trim() || 'juniper';
      document.getElementById('headerBrandName').textContent = shortName;
      document.getElementById('footerBrandName').textContent = shortName;
      document.getElementById('headerBrandTag').textContent = settings.tagline || 'COFFEE · KITCHEN';
      document.getElementById('visitAddressText').textContent = settings.address;
      document.getElementById('visitHoursText').textContent = settings.hours;
      document.getElementById('visitPhoneText').textContent = settings.phone;

      // Live open/closed calculation
      const nowHour = new Date().getHours();
      const isOpen = nowHour >= (settings.openHour ?? 9) && nowHour < (settings.closeHour ?? 21);
      const badgeHTML = isOpen
        ? `<span class="w-2 h-2 rounded-full bg-emerald-600 status-pulse"></span><span>Open now · until 9 PM</span>`
        : `<span class="w-2 h-2 rounded-full bg-amber-600"></span><span>Closed · opens 9 AM</span>`;
      const deskBadge = document.getElementById('openStatusBadge');
      const mobBadge = document.getElementById('mobileStatusBadge');
      if (deskBadge) deskBadge.innerHTML = badgeHTML;
      if (mobBadge) mobBadge.innerHTML = badgeHTML;

      // Not accepting orders banner
      const pausedBanner = document.getElementById('notAcceptingBanner');
      if (pausedBanner) pausedBanner.classList.toggle('hidden', !!settings.accepting);
    }

    function updateHeaderBadges() {
      const totalQty = cart.reduce((s, x) => s + x.qty, 0);
      const subtotal = getCartSubtotal();
      document.getElementById('headerBagCount').textContent = totalQty;
      document.getElementById('headerBagMeta').textContent = `· ${money(subtotal)}`;
      document.getElementById('drawerBagCount').textContent = `(${totalQty})`;

      // Favourites count
      const favCount = favourites.length;
      const favBadge = document.getElementById('headerFavCount');
      favBadge.textContent = favCount;
      favBadge.classList.toggle('hidden', favCount === 0);
      document.getElementById('mobileFavBadge').textContent = favCount;

      // Active orders count
      const activeOrders = orders.filter(o => !['Completed', 'Cancelled'].includes(o.status)).length;
      const ordersBadge = document.getElementById('headerOrdersCount');
      ordersBadge.textContent = activeOrders;
      ordersBadge.classList.toggle('hidden', activeOrders === 0);
      document.getElementById('mobileOrdersBadge').textContent = activeOrders;

      // Mobile floating bag bar
      const bar = document.getElementById('mobileBagBar');
      const totals = getBillBreakdown();
      document.getElementById('mobileBagBarCount').textContent = totalQty;
      document.getElementById('mobileBagBarTotal').textContent = money(totals.total);
      if (totalQty > 0) {
        bar.classList.remove('translate-y-28', 'opacity-0', 'pointer-events-none');
      } else {
        bar.classList.add('translate-y-28', 'opacity-0', 'pointer-events-none');
      }
    }

    /* =====================================================================
       4. MENU RENDERING, FILTERING, SEARCH & SORT
       ===================================================================== */
    function getCategories() {
      return ['All', ...new Set(menu.filter(m => m.available).map(m => m.category))];
    }

    function renderCategoryTabs() {
      const container = document.getElementById('categoryTabs');
      const availMenu = menu.filter(m => m.available);
      const cats = getCategories();
      container.innerHTML = cats.map(c => {
        const count = c === 'All' ? availMenu.length : availMenu.filter(m => m.category === c).length;
        const active = c === activeCategory;
        return `
          <button type="button" data-cat="${escapeHTML(c)}"
            class="cat-tab shrink-0 px-4 sm:px-5 py-2.5 rounded-full text-sm font-semibold border transition whitespace-nowrap
            ${active ? 'bg-forest border-forest text-white shadow-sm' : 'bg-white border-border text-muted hover:text-ink hover:border-forest/40'}">
            ${escapeHTML(c)} <span class="text-xs opacity-75 ml-1">(${count})</span>
          </button>`;
      }).join('');

      container.querySelectorAll('.cat-tab').forEach(btn => {
        btn.addEventListener('click', () => {
          activeCategory = btn.dataset.cat;
          renderCategoryTabs();
          renderMenu();
        });
      });
    }

    function renderTagFilters() {
      const tags = [
        { id: 'All', label: 'All Items' },
        { id: 'Bestseller', label: 'Bestsellers' },
        { id: 'Vegan', label: 'Vegan' },
        { id: 'Eggless', label: 'Eggless' },
        { id: 'Saved', label: `Saved ♥ (${favourites.length})` },
      ];
      const container = document.getElementById('tagFilters');
      container.innerHTML = tags.map(t => {
        const active = activeTag === t.id;
        return `
          <button type="button" data-tag="${t.id}"
            class="tag-chip shrink-0 px-3.5 py-2 rounded-full text-xs sm:text-[13px] font-semibold border transition whitespace-nowrap
            ${active ? 'bg-terracotta border-terracotta text-white' : 'bg-cream border-border text-muted hover:text-ink'}">
            ${t.label}
          </button>`;
      }).join('');

      container.querySelectorAll('.tag-chip').forEach(btn => {
        btn.addEventListener('click', () => {
          activeTag = btn.dataset.tag;
          renderTagFilters();
          renderMenu();
        });
      });
    }

    function getFilteredMenu() {
      const q = (document.getElementById('menuSearch').value || '').trim().toLowerCase();
      let list = menu.filter(item => {
        if (!item.available) return false;
        if (activeCategory !== 'All' && item.category !== activeCategory) return false;
        if (activeTag === 'Saved' && !favourites.includes(item.id)) return false;
        if (activeTag !== 'All' && activeTag !== 'Saved' && !(item.tags || []).includes(activeTag)) return false;
        if (q) {
          const hay = `${item.name} ${item.description} ${item.category} ${(item.tags || []).join(' ')}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });

      if (sortMode === 'price_asc') list.sort((a, b) => a.price - b.price);
      else if (sortMode === 'price_desc') list.sort((a, b) => b.price - a.price);
      else if (sortMode === 'rating') list.sort((a, b) => (b.rating || 4.8) - (a.rating || 4.8));
      return list;
    }

    function renderMenu() {
      const grid = document.getElementById('menuGrid');
      const fullList = getFilteredMenu();
      const displayList = showAllItems ? fullList : fullList.slice(0, 6);

      document.getElementById('menuCountText').textContent =
        fullList.length ? `Showing ${displayList.length} of ${fullList.length} item${fullList.length === 1 ? '' : 's'}` : 'No matching items';

      const toggleBtn = document.getElementById('toggleShowAllBtn');
      if (fullList.length > 6) {
        toggleBtn.classList.remove('hidden');
        toggleBtn.querySelector('span').textContent = showAllItems ? 'Show fewer items' : `Show all ${fullList.length} items`;
      } else {
        toggleBtn.classList.add('hidden');
      }

      if (!displayList.length) {
        grid.innerHTML = `
          <div class="col-span-full py-16 px-4 text-center bg-cream rounded-3xl border border-border">
            <div class="text-4xl mb-3">☕</div>
            <h3 class="font-display font-semibold text-2xl text-ink mb-2">Nothing found here</h3>
            <p class="text-sm text-muted mb-5">Try clearing your search or choosing another category.</p>
            <button onclick="resetMenuFilters()" class="px-6 py-2.5 rounded-full bg-forest text-white text-sm font-semibold hover:bg-forest-hover transition">Reset all filters</button>
          </div>`;
        return;
      }

      grid.innerHTML = displayList.map(item => {
        const isFav = favourites.includes(item.id);
        const isVeg = (item.tags || []).includes('Vegan') || (item.tags || []).includes('Veg') || true;
        const isBest = (item.tags || []).includes('Bestseller');
        const isNew = (item.tags || []).includes('New');

        // Default uncustomized item qty currently in cart
        const defaultKey = getCartKey(item.id, {});
        const defaultCartEntry = cart.find(c => c.key === defaultKey);

        return `
          <article class="bg-white rounded-3xl border border-border overflow-hidden shadow-card hover:shadow-soft hover:-translate-y-1 transition-all duration-300 flex flex-col">
            <!-- Image Container -->
            <div class="relative aspect-[16/10] bg-sage overflow-hidden group cursor-pointer" onclick="openItemModal('${item.id}')">
              <img src="${escapeHTML(item.image || FALLBACK_IMAGE)}" alt="${escapeHTML(item.name)}"
                onerror="this.src='${FALLBACK_IMAGE}'"
                class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />

              <!-- Top Badges -->
              <div class="absolute top-3 left-3 flex flex-wrap gap-1.5">
                <span class="px-2.5 py-1 rounded-full bg-ivory/95 backdrop-blur text-ink text-xs font-semibold shadow-sm">${escapeHTML(item.category)}</span>
                ${isBest ? `<span class="px-2.5 py-1 rounded-full bg-terracotta text-white text-xs font-semibold shadow-sm">Bestseller</span>` : ''}
                ${isNew ? `<span class="px-2.5 py-1 rounded-full bg-forest text-white text-xs font-semibold shadow-sm">New</span>` : ''}
              </div>

              <!-- Favourite Heart Button (40px tap target) -->
              <button type="button" onclick="event.stopPropagation(); toggleFavourite('${item.id}')" aria-label="Save ${escapeHTML(item.name)}"
                class="absolute top-3 right-3 w-10 h-10 rounded-full bg-ivory/95 backdrop-blur shadow-sm flex items-center justify-center transition hover:scale-105">
                <i data-lucide="heart" class="w-[18px] h-[18px] ${isFav ? 'fill-terracotta text-terracotta' : 'text-ink'}"></i>
              </button>
            </div>

            <!-- Card Body -->
            <div class="p-5 flex-1 flex flex-col">
              <div class="flex items-start justify-between gap-3 mb-1.5">
                <div class="flex items-center gap-2 min-w-0">
                  <span class="w-3.5 h-3.5 rounded-sm border ${isVeg ? 'border-emerald-700' : 'border-red-700'} flex items-center justify-center shrink-0" title="Vegetarian">
                    <span class="w-1.5 h-1.5 rounded-full ${isVeg ? 'bg-emerald-700' : 'bg-red-700'}"></span>
                  </span>
                  <h3 onclick="openItemModal('${item.id}')" class="font-display font-semibold text-xl text-ink truncate cursor-pointer hover:text-terracotta transition">${escapeHTML(item.name)}</h3>
                </div>
                <span class="text-lg font-bold text-ink shrink-0">${money(item.price)}</span>
              </div>

              <div class="flex items-center gap-2 text-xs text-muted mb-2.5">
                <span class="inline-flex items-center gap-1 font-semibold text-ink">
                  <i data-lucide="star" class="w-3.5 h-3.5 fill-terracotta text-terracotta"></i> ${(item.rating || 4.8).toFixed(1)}
                </span>
                <span>·</span>
                <span>~${escapeHTML(item.prep || '5 mins')}</span>
                ${(item.tags || []).includes('Vegan') ? `<span>·</span><span class="text-emerald-700 font-semibold">Vegan</span>` : ''}
                ${(item.tags || []).includes('Eggless') ? `<span>·</span><span class="text-terracotta font-semibold">Eggless</span>` : ''}
              </div>

              <p class="text-sm text-muted leading-relaxed line-clamp-2 mb-5">${escapeHTML(item.description)}</p>

              <!-- Action Bar -->
              <div class="mt-auto pt-4 border-t border-border/70 flex items-center justify-between gap-2.5">
                <button type="button" onclick="openItemModal('${item.id}')"
                  class="px-4 py-2.5 rounded-full bg-cream hover:bg-sage-soft border border-border text-ink text-xs sm:text-sm font-semibold transition">
                  Customize
                </button>

                ${defaultCartEntry ? `
                  <div class="flex items-center bg-forest text-white rounded-full h-10 px-1 shadow-sm">
                    <button type="button" onclick="updateCartQty('${defaultCartEntry.key}', -1)" aria-label="Decrease quantity" class="w-8 h-8 rounded-full hover:bg-white/15 flex items-center justify-center transition">
                      <i data-lucide="minus" class="w-4 h-4"></i>
                    </button>
                    <span class="w-7 text-center text-sm font-bold">${defaultCartEntry.qty}</span>
                    <button type="button" onclick="updateCartQty('${defaultCartEntry.key}', 1)" aria-label="Increase quantity" class="w-8 h-8 rounded-full hover:bg-white/15 flex items-center justify-center transition">
                      <i data-lucide="plus" class="w-4 h-4"></i>
                    </button>
                  </div>
                ` : `
                  <button type="button" onclick="quickAddToCart('${item.id}')"
                    class="h-10 px-5 rounded-full bg-forest hover:bg-forest-hover text-white text-sm font-semibold inline-flex items-center gap-1.5 shadow-sm transition active:scale-[0.97]">
                    <span>Add</span>
                    <i data-lucide="plus" class="w-4 h-4"></i>
                  </button>
                `}
              </div>
            </div>
          </article>`;
      }).join('');

      refreshIcons();
    }

    function resetMenuFilters() {
      activeCategory = 'All';
      activeTag = 'All';
      document.getElementById('menuSearch').value = '';
      document.getElementById('clearSearchBtn').classList.add('hidden');
      renderCategoryTabs();
      renderTagFilters();
      renderMenu();
    }

    function filterToSaved() {
      activeCategory = 'All';
      activeTag = 'Saved';
      renderCategoryTabs();
      renderTagFilters();
      renderMenu();
      document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
    }

    function toggleFavourite(id) {
      const idx = favourites.indexOf(id);
      if (idx >= 0) {
        favourites.splice(idx, 1);
        showToast('Removed from saved favourites');
      } else {
        favourites.push(id);
        showToast('Saved to favourites ♥');
      }
      saveStore('juniper_v2_favs', favourites);
      renderTagFilters();
      renderMenu();
      updateHeaderBadges();
    }

    /* =====================================================================
       5. CART & CUSTOMIZATION LOGIC
       ===================================================================== */
    function getCartKey(id, opts) {
      return `${id}|${JSON.stringify(opts || {})}`;
    }

    function quickAddToCart(id) {
      if (!settings.accepting) {
        showToast('Online orders are paused right now.');
        return;
      }
      const item = menu.find(m => m.id === id);
      if (!item) return;
      const key = getCartKey(id, {});
      const existing = cart.find(c => c.key === key);
      if (existing) {
        existing.qty += 1;
      } else {
        cart.push({
          key,
          id: item.id,
          name: item.name,
          image: item.image,
          unitPrice: item.price,
          qty: 1,
          optionsSummary: '',
          note: '',
        });
      }
      saveStore('juniper_v2_cart', cart);
      renderMenu();
      renderBagDrawer();
      updateHeaderBadges();
      showToast(`${item.name} added to bag`);
    }

    function updateCartQty(key, delta) {
      const item = cart.find(c => c.key === key);
      if (!item) return;
      item.qty += delta;
      if (item.qty <= 0) {
        cart = cart.filter(c => c.key !== key);
      }
      saveStore('juniper_v2_cart', cart);
      renderMenu();
      renderBagDrawer();
      updateHeaderBadges();
    }

    function removeCartItem(key) {
      cart = cart.filter(c => c.key !== key);
      saveStore('juniper_v2_cart', cart);
      renderMenu();
      renderBagDrawer();
      updateHeaderBadges();
      showToast('Item removed from bag');
    }

    function getCartSubtotal() {
      return cart.reduce((s, c) => s + c.unitPrice * c.qty, 0);
    }

    function getBillBreakdown() {
      const subtotal = getCartSubtotal();
      let discount = 0;
      if (appliedPromo && PROMOS[appliedPromo]) {
        const p = PROMOS[appliedPromo];
        if (subtotal >= p.minSubtotal) {
          discount = p.calc(subtotal);
        } else {
          appliedPromo = null;
        }
      }
      const delivery = (subtotal === 0 || orderMode !== 'Delivery') ? 0 : (subtotal >= 499 ? 0 : 40);
      const taxable = Math.max(0, subtotal - discount);
      const tax = Math.round(taxable * 0.05);
      const total = taxable + delivery + tax + (tipAmount || 0);
      return { subtotal, discount, delivery, tax, tip: tipAmount || 0, total };
    }

    /* Item Customization Modal */
    function openItemModal(id) {
      const item = menu.find(m => m.id === id);
      if (!item) return;
      customItem = item;
      customQty = 1;
      const isDrink = item.type === 'drink' || ['Coffee', 'Tea', 'Cold Drinks'].includes(item.category);
      customOptions = isDrink
        ? { size: 'Regular', milk: 'Whole Milk', sugar: 'Regular', extraShot: false, note: '' }
        : { warm: true, extraDip: false, cutlery: true, note: '' };

      renderItemModalBody();
      openOverlayModal('itemModal');
    }

    function closeItemModal() {
      closeOverlayModal('itemModal');
    }

    function changeCustomQty(delta) {
      customQty = Math.max(1, customQty + delta);
      updateCustomModalFooter();
    }

    function getCustomUnitPrice() {
      if (!customItem) return 0;
      let price = customItem.price;
      if (customOptions.size === 'Large') price += 50;
      if (customOptions.milk === 'Oat Milk' || customOptions.milk === 'Almond Milk') price += 40;
      if (customOptions.extraShot) price += 50;
      if (customOptions.extraDip) price += 30;
      return price;
    }

    function updateCustomModalFooter() {
      document.getElementById('customQtyDisplay').textContent = customQty;
      const total = getCustomUnitPrice() * customQty;
      document.getElementById('addCustomToBagBtn').textContent = `Add ${customQty} to Bag · ${money(total)}`;
    }

    function renderItemModalBody() {
      const item = customItem;
      const isDrink = item.type === 'drink' || ['Coffee', 'Tea', 'Cold Drinks'].includes(item.category);
      const container = document.getElementById('itemModalContent');

      container.innerHTML = `
        <div class="relative aspect-[16/9] bg-sage overflow-hidden">
          <img src="${escapeHTML(item.image || FALLBACK_IMAGE)}" alt="${escapeHTML(item.name)}" onerror="this.src='${FALLBACK_IMAGE}'" class="w-full h-full object-cover" />
        </div>
        <div class="p-6 space-y-5">
          <div>
            <div class="flex items-start justify-between gap-3">
              <h3 class="font-display font-bold text-2xl sm:text-3xl text-ink">${escapeHTML(item.name)}</h3>
              <span class="text-xl font-bold text-ink shrink-0">${money(item.price)}</span>
            </div>
            <p class="text-sm text-muted mt-2 leading-relaxed">${escapeHTML(item.description)}</p>
            <div class="flex flex-wrap gap-2 mt-3 text-xs">
              <span class="px-2.5 py-1 rounded-full bg-sage-soft text-forest font-semibold">★ ${(item.rating || 4.8).toFixed(1)}</span>
              <span class="px-2.5 py-1 rounded-full bg-cream border border-border text-muted">~${escapeHTML(item.prep || '5 mins')} prep</span>
              ${(item.tags || []).map(t => `<span class="px-2.5 py-1 rounded-full bg-cream border border-border text-ink font-medium">${escapeHTML(t)}</span>`).join('')}
            </div>
          </div>

          ${isDrink ? `
            <div class="space-y-4 pt-4 border-t border-border">
              <div>
                <p class="text-sm font-bold text-ink mb-2">Size</p>
                <div class="grid grid-cols-2 gap-2">
                  ${['Regular', 'Large'].map(sz => `
                    <button type="button" onclick="customOptions.size='${sz}'; renderItemModalBody();"
                      class="h-11 rounded-xl border text-sm font-semibold transition ${customOptions.size === sz ? 'bg-forest border-forest text-white' : 'bg-white border-border text-ink'}">
                      ${sz} ${sz === 'Large' ? '(+₹50)' : ''}
                    </button>`).join('')}
                </div>
              </div>

              <div>
                <p class="text-sm font-bold text-ink mb-2">Milk Choice</p>
                <div class="grid grid-cols-3 gap-2">
                  ${['Whole Milk', 'Oat Milk', 'Almond Milk'].map(mk => `
                    <button type="button" onclick="customOptions.milk='${mk}'; renderItemModalBody();"
                      class="h-11 px-2 rounded-xl border text-xs sm:text-sm font-semibold transition ${customOptions.milk === mk ? 'bg-forest border-forest text-white' : 'bg-white border-border text-ink'}">
                      ${mk.replace(' Milk', '')} ${mk !== 'Whole Milk' ? '+₹40' : ''}
                    </button>`).join('')}
                </div>
              </div>

              <div>
                <p class="text-sm font-bold text-ink mb-2">Sweetness</p>
                <div class="grid grid-cols-3 gap-2">
                  ${['Regular', 'Less Sugar', 'No Sugar'].map(sg => `
                    <button type="button" onclick="customOptions.sugar='${sg}'; renderItemModalBody();"
                      class="h-11 rounded-xl border text-xs sm:text-sm font-semibold transition ${customOptions.sugar === sg ? 'bg-forest border-forest text-white' : 'bg-white border-border text-ink'}">
                      ${sg}
                    </button>`).join('')}
                </div>
              </div>

              <label class="flex items-center justify-between p-3.5 rounded-xl bg-cream border border-border cursor-pointer">
                <span class="text-sm font-semibold text-ink">Add Extra Espresso Shot</span>
                <span class="flex items-center gap-2 text-sm text-muted">+₹50 <input type="checkbox" ${customOptions.extraShot ? 'checked' : ''} onchange="customOptions.extraShot=this.checked; updateCustomModalFooter();" class="w-4 h-4 accent-forest" /></span>
              </label>
            </div>
          ` : `
            <div class="space-y-3 pt-4 border-t border-border">
              <label class="flex items-center justify-between p-3.5 rounded-xl bg-cream border border-border cursor-pointer">
                <span class="text-sm font-semibold text-ink">Serve Warm</span>
                <input type="checkbox" ${customOptions.warm ? 'checked' : ''} onchange="customOptions.warm=this.checked;" class="w-4 h-4 accent-forest" />
              </label>
              <label class="flex items-center justify-between p-3.5 rounded-xl bg-cream border border-border cursor-pointer">
                <span class="text-sm font-semibold text-ink">Extra Butter / House Dip</span>
                <span class="flex items-center gap-2 text-sm text-muted">+₹30 <input type="checkbox" ${customOptions.extraDip ? 'checked' : ''} onchange="customOptions.extraDip=this.checked; updateCustomModalFooter();" class="w-4 h-4 accent-forest" /></span>
              </label>
              <label class="flex items-center justify-between p-3.5 rounded-xl bg-cream border border-border cursor-pointer">
                <span class="text-sm font-semibold text-ink">Include Cutlery & Napkins</span>
                <input type="checkbox" ${customOptions.cutlery ? 'checked' : ''} onchange="customOptions.cutlery=this.checked;" class="w-4 h-4 accent-forest" />
              </label>
            </div>
          `}

          <div>
            <label class="block text-sm font-bold text-ink mb-1.5">Special Instructions <span class="font-normal text-muted">(optional)</span></label>
            <textarea rows="2" placeholder="Less ice, extra hot, allergies..." oninput="customOptions.note=this.value;" class="w-full p-3 rounded-xl bg-white border border-border text-ink focus:outline-none focus:border-forest">${escapeHTML(customOptions.note || '')}</textarea>
          </div>
        </div>`;

      updateCustomModalFooter();
    }

    document.getElementById('addCustomToBagBtn').addEventListener('click', () => {
      if (!settings.accepting) {
        showToast('Online orders are paused right now.');
        return;
      }
      if (!customItem) return;
      const summaryParts = [];
      if (customOptions.size && customOptions.size !== 'Regular') summaryParts.push(customOptions.size);
      if (customOptions.milk && customOptions.milk !== 'Whole Milk') summaryParts.push(customOptions.milk);
      if (customOptions.sugar && customOptions.sugar !== 'Regular') summaryParts.push(customOptions.sugar);
      if (customOptions.extraShot) summaryParts.push('Extra shot');
      if (customOptions.extraDip) summaryParts.push('Extra dip');
      if (customOptions.warm === false) summaryParts.push('Not warmed');

      const unitPrice = getCustomUnitPrice();
      const key = getCartKey(customItem.id, customOptions);
      const existing = cart.find(c => c.key === key);
      if (existing) {
        existing.qty += customQty;
      } else {
        cart.push({
          key,
          id: customItem.id,
          name: customItem.name,
          image: customItem.image,
          unitPrice,
          qty: customQty,
          optionsSummary: summaryParts.join(' · '),
          note: (customOptions.note || '').trim(),
        });
      }
      saveStore('juniper_v2_cart', cart);
      closeItemModal();
      renderMenu();
      renderBagDrawer();
      updateHeaderBadges();
      showToast(`${customItem.name} added to bag`);
    });

    /* =====================================================================
       6. SHOPPING BAG DRAWER & PROMO CODES
       ===================================================================== */
    function openBagDrawer() {
      renderBagDrawer();
      document.getElementById('bagBackdrop').classList.remove('opacity-0', 'invisible');
      document.getElementById('bagDrawer').classList.remove('translate-x-full');
      document.getElementById('bagDrawer').setAttribute('aria-hidden', 'false');
      document.body.classList.add('overflow-hidden');
    }

    function closeBagDrawer() {
      document.getElementById('bagBackdrop').classList.add('opacity-0', 'invisible');
      document.getElementById('bagDrawer').classList.add('translate-x-full');
      document.getElementById('bagDrawer').setAttribute('aria-hidden', 'true');
      document.body.classList.remove('overflow-hidden');
    }

    function setOrderMode(mode) {
      orderMode = mode;
      document.querySelectorAll('.bag-mode-btn').forEach(btn => {
        const active = btn.dataset.mode === mode;
        btn.className = `bag-mode-btn py-2 rounded-full text-xs sm:text-sm font-semibold transition ${active ? 'bg-forest text-white' : 'text-muted hover:text-ink'}`;
      });
      renderBagDrawer();
      updateHeaderBadges();
    }

    function applyPromoCode(code) {
      const clean = String(code || '').trim().toUpperCase();
      const errEl = document.getElementById('promoError');
      errEl.classList.add('hidden');
      const subtotal = getCartSubtotal();
      const promo = PROMOS[clean];

      if (!promo) {
        errEl.textContent = 'Invalid promo code. Try FIRST10, COFFEE50, or JUNIPER20.';
        errEl.classList.remove('hidden');
        return;
      }
      if (subtotal < promo.minSubtotal) {
        errEl.textContent = `Add ${money(promo.minSubtotal - subtotal)} more to use ${clean}.`;
        errEl.classList.remove('hidden');
        return;
      }
      appliedPromo = clean;
      document.getElementById('promoInput').value = '';
      renderBagDrawer();
      updateHeaderBadges();
      showToast(`Promo ${clean} applied!`);
    }

    function applyPromoFromBanner(code) {
      if (!cart.length) {
        showToast(`Add items to your bag first, then use ${code}!`);
        return;
      }
      applyPromoCode(code);
      openBagDrawer();
    }

    function renderBagDrawer() {
      const listEl = document.getElementById('bagItemsList');
      const bill = getBillBreakdown();

      // Delivery progress bar
      const progWrap = document.getElementById('deliveryProgressWrap');
      const progText = document.getElementById('deliveryProgressText');
      const progBar = document.getElementById('deliveryProgressBar');
      if (orderMode === 'Delivery') {
        progWrap.classList.remove('hidden');
        const rem = Math.max(0, 499 - bill.subtotal);
        const pct = Math.min(100, (bill.subtotal / 499) * 100);
        progBar.style.width = `${pct}%`;
        progText.innerHTML = rem === 0
          ? `<span class="text-emerald-700 font-semibold">🎉 You've unlocked FREE delivery!</span>`
          : `Add <strong>${money(rem)}</strong> more for free delivery`;
      } else {
        progWrap.classList.add('hidden');
      }

      if (!cart.length) {
        listEl.innerHTML = `
          <div class="py-12 text-center">
            <div class="text-5xl mb-3">☕</div>
            <h3 class="font-display font-semibold text-2xl text-ink mb-2">Your bag is taking a break</h3>
            <p class="text-sm text-muted max-w-xs mx-auto mb-6">Explore our freshly roasted coffee and morning bakes to fill it up.</p>
            <button onclick="closeBagDrawer()" class="px-6 py-3 rounded-full bg-forest text-white text-sm font-semibold hover:bg-forest-hover transition">Browse Menu</button>
          </div>`;
        document.getElementById('bagUpsellWrap').classList.add('hidden');
        document.getElementById('bagPromoWrap').classList.add('hidden');
        document.getElementById('bagFooter').classList.add('hidden');
        return;
      }

      document.getElementById('bagPromoWrap').classList.remove('hidden');
      document.getElementById('bagFooter').classList.remove('hidden');

      listEl.innerHTML = cart.map(c => `
        <div class="flex gap-3.5 pb-4 border-b border-border/80">
          <img src="${escapeHTML(c.image || FALLBACK_IMAGE)}" alt="${escapeHTML(c.name)}" onerror="this.src='${FALLBACK_IMAGE}'"
            class="w-20 h-20 rounded-2xl object-cover shrink-0 bg-sage" />
          <div class="flex-1 min-w-0">
            <div class="flex items-start justify-between gap-2">
              <h4 class="font-display font-semibold text-base text-ink leading-snug">${escapeHTML(c.name)}</h4>
              <button onclick="removeCartItem('${escapeHTML(c.key)}')" aria-label="Remove item" class="text-muted hover:text-red-600 p-1">
                <i data-lucide="trash-2" class="w-4 h-4"></i>
              </button>
            </div>
            ${c.optionsSummary ? `<p class="text-xs text-muted mt-0.5">${escapeHTML(c.optionsSummary)}</p>` : ''}
            ${c.note ? `<p class="text-xs italic text-terracotta mt-0.5">“${escapeHTML(c.note)}”</p>` : ''}
            <div class="flex items-center justify-between mt-3">
              <div class="flex items-center border border-border bg-white rounded-full h-9 px-1">
                <button onclick="updateCartQty('${escapeHTML(c.key)}', -1)" class="w-7 h-7 rounded-full flex items-center justify-center text-forest hover:bg-sage-soft">
                  <i data-lucide="minus" class="w-3.5 h-3.5"></i>
                </button>
                <span class="w-6 text-center text-sm font-bold">${c.qty}</span>
                <button onclick="updateCartQty('${escapeHTML(c.key)}', 1)" class="w-7 h-7 rounded-full flex items-center justify-center text-forest hover:bg-sage-soft">
                  <i data-lucide="plus" class="w-3.5 h-3.5"></i>
                </button>
              </div>
              <span class="font-bold text-sm text-ink">${money(c.unitPrice * c.qty)}</span>
            </div>
          </div>
        </div>`).join('');

      // Quick Upsells (items not in cart)
      const inCartIds = new Set(cart.map(c => c.id));
      const upsells = menu.filter(m => m.available && !inCartIds.has(m.id) && ['m8', 'm11', 'm10', 'm5'].includes(m.id)).slice(0, 2);
      const upsellWrap = document.getElementById('bagUpsellWrap');
      if (upsells.length) {
        upsellWrap.classList.remove('hidden');
        document.getElementById('bagUpsellList').innerHTML = upsells.map(u => `
          <div class="flex items-center justify-between gap-3 p-2.5 rounded-2xl bg-cream border border-border">
            <div class="flex items-center gap-3 min-w-0">
              <img src="${escapeHTML(u.image)}" onerror="this.src='${FALLBACK_IMAGE}'" class="w-11 h-11 rounded-xl object-cover shrink-0" />
              <div class="min-w-0">
                <p class="text-sm font-semibold text-ink truncate">${escapeHTML(u.name)}</p>
                <p class="text-xs text-muted">${money(u.price)}</p>
              </div>
            </div>
            <button onclick="quickAddToCart('${u.id}')" class="px-3.5 py-2 rounded-full bg-white hover:bg-forest hover:text-white border border-border text-xs font-bold text-forest transition shrink-0">+ Add</button>
          </div>`).join('');
      } else {
        upsellWrap.classList.add('hidden');
      }

      // Promo UI
      const inputRow = document.getElementById('promoInputRow');
      const badge = document.getElementById('appliedPromoBadge');
      if (appliedPromo && PROMOS[appliedPromo]) {
        inputRow.classList.add('hidden');
        badge.classList.remove('hidden');
        document.getElementById('appliedPromoLabel').textContent = `${PROMOS[appliedPromo].label} applied`;
      } else {
        inputRow.classList.remove('hidden');
        badge.classList.add('hidden');
      }

      // Bill Summary
      document.getElementById('billSubtotal').textContent = money(bill.subtotal);
      document.getElementById('billDiscountRow').classList.toggle('hidden', bill.discount <= 0);
      document.getElementById('billDiscount').textContent = `-${money(bill.discount)}`;
      document.getElementById('billDelivery').textContent = bill.delivery === 0 ? 'FREE' : money(bill.delivery);
      document.getElementById('billTax').textContent = money(bill.tax);
      document.getElementById('billTotal').textContent = money(bill.total);

      refreshIcons();
    }

    /* =====================================================================
       7. CHECKOUT, ORDER TRACKING & REORDER
       ===================================================================== */
    function openCheckoutModal() {
      if (!cart.length) {
        showToast('Add something tasty to your bag first.');
        return;
      }
      if (!settings.accepting) {
        showToast('Online orders are currently paused.');
        return;
      }
      closeBagDrawer();
      syncCheckoutModeUI();
      syncTipUI();
      openOverlayModal('checkoutModal');
    }

    function closeCheckoutModal() {
      closeOverlayModal('checkoutModal');
    }

    function syncCheckoutModeUI() {
      document.querySelectorAll('.checkout-mode-btn').forEach(btn => {
        const active = btn.dataset.checkoutMode === orderMode;
        btn.className = `checkout-mode-btn h-11 rounded-xl border text-sm font-semibold transition ${active ? 'bg-forest border-forest text-white' : 'bg-white border-border text-ink'}`;
      });
      document.getElementById('checkoutDeliveryFields').classList.toggle('hidden', orderMode !== 'Delivery');
      document.getElementById('checkoutPickupFields').classList.toggle('hidden', orderMode !== 'Pickup');
      document.getElementById('checkoutDineInFields').classList.toggle('hidden', orderMode !== 'Dine-in');

      const bill = getBillBreakdown();
      document.getElementById('coSubtotal').textContent = money(bill.subtotal);
      document.getElementById('coDiscountRow').classList.toggle('hidden', bill.discount <= 0);
      document.getElementById('coDiscount').textContent = `-${money(bill.discount)}`;
      document.getElementById('coDelivery').textContent = bill.delivery === 0 ? 'FREE' : money(bill.delivery);
      document.getElementById('coTipRow').classList.toggle('hidden', bill.tip <= 0);
      document.getElementById('coTip').textContent = money(bill.tip);
      document.getElementById('coTax').textContent = money(bill.tax);
      document.getElementById('coTotal').textContent = money(bill.total);
      document.getElementById('placeOrderSubmitBtn').textContent = `Place Order · ${money(bill.total)}`;
    }

    function syncTipUI() {
      document.querySelectorAll('.tip-btn').forEach(btn => {
        const val = Number(btn.dataset.tip);
        const active = val === tipAmount;
        btn.className = `tip-btn h-10 rounded-xl border text-sm font-semibold transition ${active ? 'bg-terracotta border-terracotta text-white' : 'bg-white border-border text-ink'}`;
      });
      syncCheckoutModeUI();
    }

    document.getElementById('checkoutForm').addEventListener('submit', e => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const address = (fd.get('address') || '').trim();
      if (orderMode === 'Delivery' && !address) {
        showToast('Please enter your delivery address.');
        return;
      }

      const bill = getBillBreakdown();
      const orderId = 'JC-' + Math.floor(100000 + Math.random() * 900000);
      const newOrder = {
        id: orderId,
        customer: fd.get('customer').trim(),
        phone: fd.get('phone').trim(),
        orderType: orderMode,
        address: orderMode === 'Delivery' ? address : '',
        pickupSlot: orderMode === 'Pickup' ? fd.get('pickupSlot') : '',
        tableNumber: orderMode === 'Dine-in' ? (fd.get('tableNumber') || 'Counter') : '',
        payment: fd.get('payment'),
        notes: (fd.get('notes') || '').trim(),
        promo: appliedPromo,
        items: cart.map(c => ({ ...c })),
        subtotal: bill.subtotal,
        discount: bill.discount,
        delivery: bill.delivery,
        tip: bill.tip,
        tax: bill.tax,
        total: bill.total,
        status: 'New',
        created: new Date().toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }),
      };

      orders.unshift(newOrder);
      saveStore('juniper_v2_orders', orders);
      cart = [];
      appliedPromo = null;
      tipAmount = 0;
      saveStore('juniper_v2_cart', cart);
      e.target.reset();

      closeCheckoutModal();
      renderMenu();
      renderBagDrawer();
      updateHeaderBadges();

      // Show Success Modal
      document.getElementById('successSubText').textContent = orderMode === 'Delivery'
        ? 'Your fresh order will be on its way shortly (~25–35 mins).'
        : orderMode === 'Pickup'
          ? `Estimated pickup: ${newOrder.pickupSlot || 'ASAP (~15 mins)'}`
          : 'We’ll bring your order straight to your table.';
      document.getElementById('successOrderSummary').innerHTML = `
        <div class="flex justify-between"><span class="text-muted">Order ID</span><strong class="text-ink">#${newOrder.id}</strong></div>
        <div class="flex justify-between"><span class="text-muted">Items</span><span class="text-ink font-medium">${newOrder.items.reduce((s, i) => s + i.qty, 0)} item(s)</span></div>
        <div class="flex justify-between"><span class="text-muted">Payment</span><span class="text-ink font-medium">${escapeHTML(newOrder.payment)}</span></div>
        <div class="flex justify-between pt-2 border-t border-border"><span class="font-bold text-ink">Total</span><strong class="text-forest text-base">${money(newOrder.total)}</strong></div>`;
      openOverlayModal('successModal');
      refreshIcons();
    });

    function closeSuccessModal() {
      closeOverlayModal('successModal');
    }

    function openOrdersModal() {
      renderOrdersModal();
      openOverlayModal('ordersModal');
    }
    function closeOrdersModal() {
      closeOverlayModal('ordersModal');
    }

    const STATUS_STEPS = ['New', 'Preparing', 'Ready', 'Completed'];

    function renderOrdersModal() {
      const el = document.getElementById('ordersModalList');
      if (!orders.length) {
        el.innerHTML = `
          <div class="py-12 text-center">
            <div class="text-4xl mb-3">🧾</div>
            <h3 class="font-display font-semibold text-2xl text-ink mb-2">No orders yet</h3>
            <p class="text-sm text-muted mb-5">Place your first order from the menu to track it live right here.</p>
            <button onclick="closeOrdersModal()" class="px-6 py-2.5 rounded-full bg-forest text-white text-sm font-semibold">Explore Menu</button>
          </div>`;
        return;
      }

      el.innerHTML = orders.map(o => {
        const isCancelled = o.status === 'Cancelled';
        const stepIdx = STATUS_STEPS.indexOf(o.status);
        return `
          <article class="bg-white rounded-2xl p-5 border border-border shadow-sm space-y-4">
            <div class="flex flex-wrap items-start justify-between gap-2">
              <div>
                <p class="text-xs font-bold text-terracotta tracking-wider uppercase">#${escapeHTML(o.id)} · ${escapeHTML(o.orderType)}</p>
                <p class="font-display font-semibold text-lg text-ink">${escapeHTML(o.customer)}</p>
                <p class="text-xs text-muted">${escapeHTML(o.created)}</p>
              </div>
              <span class="px-3 py-1 rounded-full text-xs font-bold ${isCancelled ? 'bg-red-100 text-red-800' : o.status === 'Completed' ? 'bg-emerald-100 text-emerald-800' : 'bg-sage-soft text-forest'}">${escapeHTML(o.status)}</span>
            </div>

            ${!isCancelled ? `
              <div class="grid grid-cols-4 gap-1.5 pt-1">
                ${STATUS_STEPS.map((st, i) => `
                  <div class="text-center">
                    <div class="h-1.5 rounded-full mb-1.5 ${i <= stepIdx ? 'bg-forest' : 'bg-sage'}"></div>
                    <span class="text-[11px] font-semibold ${i <= stepIdx ? 'text-forest' : 'text-muted'}">${st}</span>
                  </div>`).join('')}
              </div>` : ''}

            <div class="bg-cream rounded-xl p-3.5 text-sm space-y-1">
              ${o.items.map(i => `<div class="flex justify-between"><span>${i.qty} × ${escapeHTML(i.name)}</span><span class="font-semibold">${money(i.unitPrice * i.qty)}</span></div>`).join('')}
              <div class="flex justify-between pt-2 mt-1 border-t border-border font-bold"><span>Total Paid</span><span>${money(o.total)}</span></div>
            </div>

            <div class="flex flex-wrap gap-2">
              <button onclick="reorderItems('${o.id}')" class="px-4 py-2 rounded-full bg-forest hover:bg-forest-hover text-white text-xs font-semibold transition">Reorder</button>
              ${!isCancelled && o.status !== 'Completed' ? `
                <button onclick="advanceDemoOrderStatus('${o.id}')" class="px-4 py-2 rounded-full bg-sage-soft hover:bg-sage text-forest text-xs font-semibold transition">Advance Demo Status →</button>` : ''}
            </div>
          </article>`;
      }).join('');
    }

    function advanceDemoOrderStatus(id) {
      const o = orders.find(x => x.id === id);
      if (!o) return;
      const idx = STATUS_STEPS.indexOf(o.status);
      if (idx >= 0 && idx < STATUS_STEPS.length - 1) {
        o.status = STATUS_STEPS[idx + 1];
        saveStore('juniper_v2_orders', orders);
        renderOrdersModal();
        updateHeaderBadges();
        showToast(`Order #${o.id} is now ${o.status}`);
      }
    }

    function reorderItems(id) {
      const o = orders.find(x => x.id === id);
      if (!o) return;
      o.items.forEach(item => {
        const existing = cart.find(c => c.key === item.key);
        if (existing) existing.qty += item.qty;
        else cart.push({ ...item });
      });
      saveStore('juniper_v2_cart', cart);
      closeOrdersModal();
      openBagDrawer();
      renderMenu();
      updateHeaderBadges();
      showToast('Items added back to your bag!');
    }

    /* =====================================================================
       8. TABLE RESERVATION MODAL
       ===================================================================== */
    function openBookingModal() {
      const dateInput = document.getElementById('bookingDate');
      const today = new Date().toISOString().split('T')[0];
      dateInput.min = today;
      if (!dateInput.value) dateInput.value = today;
      renderPartySizeBtns();
      renderUpcomingBookings();
      openOverlayModal('bookingModal');
    }

    function closeBookingModal() {
      closeOverlayModal('bookingModal');
    }

    function renderPartySizeBtns() {
      const el = document.getElementById('partySizeBtns');
      el.innerHTML = [1, 2, 3, 4, 5, 6, '8+'].map(n => {
        const active = bookingPartySize == n;
        return `<button type="button" onclick="bookingPartySize='${n}'; renderPartySizeBtns();"
          class="w-11 h-11 rounded-xl border text-sm font-bold transition ${active ? 'bg-forest border-forest text-white' : 'bg-white border-border text-ink'}">${n}</button>`;
      }).join('');
    }

    function renderUpcomingBookings() {
      const wrap = document.getElementById('upcomingBookingsWrap');
      const list = document.getElementById('upcomingBookingsList');
      if (!bookings.length) {
        wrap.classList.add('hidden');
        return;
      }
      wrap.classList.remove('hidden');
      list.innerHTML = bookings.map(b => `
        <div class="p-3.5 rounded-2xl bg-cream border border-border flex items-center justify-between gap-3">
          <div>
            <p class="text-sm font-bold text-ink">#${escapeHTML(b.id)} · ${escapeHTML(b.date)} at ${escapeHTML(b.time)}</p>
            <p class="text-xs text-muted">${escapeHTML(b.party)} guests · ${escapeHTML(b.seating)} · ${escapeHTML(b.status)}</p>
          </div>
          <button onclick="cancelBooking('${b.id}')" class="text-xs font-semibold text-red-700 hover:underline px-2 py-1">Cancel</button>
        </div>`).join('');
    }

    function cancelBooking(id) {
      bookings = bookings.filter(b => b.id !== id);
      saveStore('juniper_v2_bookings', bookings);
      renderUpcomingBookings();
      showToast('Reservation cancelled.');
    }

    document.getElementById('bookingForm').addEventListener('submit', e => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const booking = {
        id: 'JB-' + Math.floor(1000 + Math.random() * 9000),
        date: fd.get('date'),
        time: fd.get('time'),
        party: bookingPartySize,
        seating: fd.get('seating'),
        name: fd.get('name').trim(),
        phone: fd.get('phone').trim(),
        notes: (fd.get('notes') || '').trim(),
        status: 'Confirmed',
      };
      bookings.unshift(booking);
      saveStore('juniper_v2_bookings', bookings);
      e.target.reset();
      renderUpcomingBookings();
      showToast(`Table booked! Confirmation #${booking.id}`);
    });

    /* =====================================================================
       9. BUILT-IN CAFÉ MANAGER (ADMIN DASHBOARD)
       ===================================================================== */
    function openAdminModal() {
      const loggedIn = sessionStorage.getItem('juniper_v2_admin') === 'yes';
      document.getElementById('adminLoginView').classList.toggle('hidden', loggedIn);
      document.getElementById('adminDashboardView').classList.toggle('hidden', !loggedIn);
      document.getElementById('adminLogoutBtn').classList.toggle('hidden', !loggedIn);
      if (loggedIn) renderAdminTab();
      openOverlayModal('adminModal');
    }

    function closeAdminModal() {
      closeOverlayModal('adminModal');
    }

    document.getElementById('adminLoginForm').addEventListener('submit', e => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const err = document.getElementById('adminLoginError');
      if (fd.get('email') === 'admin@junipercafe.example' && fd.get('password') === 'juniper123') {
        sessionStorage.setItem('juniper_v2_admin', 'yes');
        err.classList.add('hidden');
        openAdminModal();
        showToast('Signed in to Café Manager');
      } else {
        err.textContent = 'Credentials did not match. Use the demo email & password shown below.';
        err.classList.remove('hidden');
      }
    });

    document.getElementById('adminLogoutBtn').addEventListener('click', () => {
      sessionStorage.removeItem('juniper_v2_admin');
      openAdminModal();
    });

    document.querySelectorAll('.admin-tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        adminTab = btn.dataset.adminTab;
        document.querySelectorAll('.admin-tab-btn').forEach(b => {
          const active = b === btn;
          b.className = `admin-tab-btn px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap ${active ? 'bg-forest text-white' : 'text-muted hover:bg-sage-soft'}`;
        });
        renderAdminTab();
      });
    });

    function renderAdminTab() {
      const container = document.getElementById('adminTabContent');
      if (adminTab === 'overview') {
        const rev = orders.reduce((s, o) => s + o.total, 0);
        const active = orders.filter(o => !['Completed', 'Cancelled'].includes(o.status)).length;
        container.innerHTML = `
          <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <div class="p-4 rounded-2xl bg-white border border-border"><p class="text-xs text-muted font-semibold uppercase">Total Orders</p><p class="font-display font-bold text-3xl text-ink mt-1">${orders.length}</p></div>
            <div class="p-4 rounded-2xl bg-white border border-border"><p class="text-xs text-muted font-semibold uppercase">Revenue</p><p class="font-display font-bold text-3xl text-forest mt-1">${money(rev)}</p></div>
            <div class="p-4 rounded-2xl bg-white border border-border"><p class="text-xs text-muted font-semibold uppercase">Active Orders</p><p class="font-display font-bold text-3xl text-terracotta mt-1">${active}</p></div>
            <div class="p-4 rounded-2xl bg-white border border-border"><p class="text-xs text-muted font-semibold uppercase">Bookings</p><p class="font-display font-bold text-3xl text-ink mt-1">${bookings.length}</p></div>
          </div>
          <h4 class="font-display font-semibold text-xl text-ink mb-3">Recent Orders</h4>
          ${orders.length ? `<div class="space-y-2.5">${orders.slice(0, 6).map(o => `
            <div class="p-3.5 rounded-2xl bg-white border border-border flex items-center justify-between gap-3">
              <div><p class="text-sm font-bold">#${escapeHTML(o.id)} · ${escapeHTML(o.customer)}</p><p class="text-xs text-muted">${escapeHTML(o.created)} · ${escapeHTML(o.orderType)}</p></div>
              <div class="flex items-center gap-3"><span class="text-xs font-bold px-2.5 py-1 rounded-full bg-sage-soft text-forest">${escapeHTML(o.status)}</span><strong class="text-sm">${money(o.total)}</strong></div>
            </div>`).join('')}</div>` : `<p class="text-sm text-muted bg-cream p-6 rounded-2xl text-center">No orders yet. Customer orders will appear here live.</p>`}`;
      } else if (adminTab === 'orders') {
        const list = orders.filter(o => adminOrderFilter === 'All' || o.status === adminOrderFilter);
        container.innerHTML = `
          <div class="flex flex-wrap gap-2 mb-4">
            ${['All', 'New', 'Preparing', 'Ready', 'Completed', 'Cancelled'].map(s => `
              <button onclick="adminOrderFilter='${s}'; renderAdminTab();" class="px-3.5 py-1.5 rounded-full text-xs font-semibold border ${adminOrderFilter === s ? 'bg-forest border-forest text-white' : 'bg-white border-border text-muted'}">${s}</button>`).join('')}
          </div>
          <div class="space-y-3">
            ${list.length ? list.map(o => `
              <div class="p-4 rounded-2xl bg-white border border-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p class="font-bold text-sm text-ink">#${escapeHTML(o.id)} · ${escapeHTML(o.customer)} (${escapeHTML(o.phone)})</p>
                  <p class="text-xs text-muted mt-0.5">${o.items.map(i => `${i.qty}× ${escapeHTML(i.name)}`).join(', ')}</p>
                  <p class="text-xs font-semibold text-forest mt-1">${money(o.total)} · ${escapeHTML(o.orderType)} · ${escapeHTML(o.payment)}</p>
                </div>
                <select onchange="adminUpdateOrderStatus('${o.id}', this.value)" class="h-10 px-3 rounded-xl bg-cream border border-border text-sm font-semibold">
                  ${['New', 'Preparing', 'Ready', 'Completed', 'Cancelled'].map(st => `<option ${st === o.status ? 'selected' : ''}>${st}</option>`).join('')}
                </select>
              </div>`).join('') : `<p class="text-sm text-muted bg-cream p-6 rounded-2xl text-center">No ${adminOrderFilter === 'All' ? '' : adminOrderFilter.toLowerCase()} orders found.</p>`}
          </div>`;
      } else if (adminTab === 'menu') {
        container.innerHTML = `
          <div class="flex flex-wrap items-center justify-between gap-3 mb-4">
            <h4 class="font-display font-semibold text-xl">Menu Catalog (${menu.length})</h4>
            <button onclick="openAdminItemModal()" class="px-4 py-2.5 rounded-full bg-forest text-white text-xs font-semibold hover:bg-forest-hover transition">+ Add New Item</button>
          </div>
          <div class="space-y-2.5">
            ${menu.map(m => `
              <div class="p-3 rounded-2xl bg-white border border-border flex flex-wrap items-center justify-between gap-3">
                <div class="flex items-center gap-3 min-w-0">
                  <img src="${escapeHTML(m.image)}" onerror="this.src='${FALLBACK_IMAGE}'" class="w-12 h-12 rounded-xl object-cover shrink-0" />
                  <div class="min-w-0">
                    <p class="font-semibold text-sm text-ink truncate">${escapeHTML(m.name)} <span class="text-muted font-normal">· ${money(m.price)}</span></p>
                    <p class="text-xs text-muted">${escapeHTML(m.category)}</p>
                  </div>
                </div>
                <div class="flex items-center gap-2">
                  <button onclick="adminToggleItem('${m.id}')" class="px-3 py-1.5 rounded-full text-xs font-bold ${m.available ? 'bg-emerald-100 text-emerald-800' : 'bg-stone-200 text-stone-700'}">${m.available ? 'Available' : 'Hidden'}</button>
                  <button onclick="openAdminItemModal('${m.id}')" class="px-3 py-1.5 rounded-full bg-sage-soft text-forest text-xs font-semibold">Edit</button>
                  <button onclick="adminDeleteItem('${m.id}')" class="px-3 py-1.5 rounded-full bg-red-50 text-red-700 text-xs font-semibold">Delete</button>
                </div>
              </div>`).join('')}
          </div>`;
      } else if (adminTab === 'bookings') {
        container.innerHTML = bookings.length ? `<div class="space-y-3">${bookings.map(b => `
          <div class="p-4 rounded-2xl bg-white border border-border flex flex-wrap items-center justify-between gap-3">
            <div>
              <p class="font-bold text-sm text-ink">#${escapeHTML(b.id)} · ${escapeHTML(b.name)} (${escapeHTML(b.phone)})</p>
              <p class="text-xs text-muted">${escapeHTML(b.date)} at ${escapeHTML(b.time)} · ${escapeHTML(b.party)} guests · ${escapeHTML(b.seating)}</p>
            </div>
            <button onclick="cancelBooking('${b.id}'); renderAdminTab();" class="px-3.5 py-1.5 rounded-full bg-red-50 text-red-700 text-xs font-semibold">Cancel</button>
          </div>`).join('')}</div>` : `<p class="text-sm text-muted bg-cream p-6 rounded-2xl text-center">No table bookings yet.</p>`;
      } else if (adminTab === 'settings') {
        container.innerHTML = `
          <form id="adminSettingsForm" class="max-w-lg space-y-4">
            <div><label class="block text-sm font-semibold mb-1">Café Name</label><input name="cafeName" value="${escapeHTML(settings.cafeName)}" class="w-full h-11 px-3.5 rounded-xl bg-white border border-border" /></div>
            <div><label class="block text-sm font-semibold mb-1">Address</label><input name="address" value="${escapeHTML(settings.address)}" class="w-full h-11 px-3.5 rounded-xl bg-white border border-border" /></div>
            <div><label class="block text-sm font-semibold mb-1">Phone</label><input name="phone" value="${escapeHTML(settings.phone)}" class="w-full h-11 px-3.5 rounded-xl bg-white border border-border" /></div>
            <div><label class="block text-sm font-semibold mb-1">Opening Hours Text</label><input name="hours" value="${escapeHTML(settings.hours)}" class="w-full h-11 px-3.5 rounded-xl bg-white border border-border" /></div>
            <label class="flex items-center gap-2.5 text-sm font-semibold cursor-pointer">
              <input type="checkbox" name="accepting" ${settings.accepting ? 'checked' : ''} class="w-4 h-4 accent-forest" />
              Accepting online orders
            </label>
            <button type="submit" class="px-6 py-3 rounded-full bg-forest text-white text-sm font-semibold hover:bg-forest-hover transition">Save Settings</button>
          </form>`;
        document.getElementById('adminSettingsForm').onsubmit = e => {
          e.preventDefault();
          const fd = new FormData(e.target);
          settings = {
            ...settings,
            cafeName: fd.get('cafeName').trim() || 'Juniper Café',
            address: fd.get('address').trim(),
            phone: fd.get('phone').trim(),
            hours: fd.get('hours').trim(),
            accepting: e.target.elements.accepting.checked,
          };
          saveStore('juniper_v2_settings', settings);
          applySettingsUI();
          showToast('Café settings updated!');
        };
      }
    }

    function adminUpdateOrderStatus(id, status) {
      const o = orders.find(x => x.id === id);
      if (o) {
        o.status = status;
        saveStore('juniper_v2_orders', orders);
        updateHeaderBadges();
        showToast(`Order #${o.id} updated to ${status}`);
      }
    }

    function adminToggleItem(id) {
      const m = menu.find(x => x.id === id);
      if (m) {
        m.available = !m.available;
        saveStore('juniper_v2_menu', menu);
        renderAdminTab();
        renderCategoryTabs();
        renderMenu();
        showToast(`${m.name} is now ${m.available ? 'visible' : 'hidden'}`);
      }
    }

    function adminDeleteItem(id) {
      menu = menu.filter(x => x.id !== id);
      saveStore('juniper_v2_menu', menu);
      renderAdminTab();
      renderCategoryTabs();
      renderMenu();
      showToast('Menu item deleted.');
    }

    function openAdminItemModal(id) {
      const form = document.getElementById('adminItemForm');
      form.reset();
      const item = id ? menu.find(x => x.id === id) : null;
      document.getElementById('adminItemModalTitle').textContent = item ? 'Edit Menu Item' : 'Add Menu Item';
      if (item) {
        form.elements.id.value = item.id;
        form.elements.name.value = item.name;
        form.elements.price.value = item.price;
        form.elements.category.value = item.category;
        form.elements.description.value = item.description;
        form.elements.image.value = item.image || '';
        form.elements.available.checked = !!item.available;
      } else {
        form.elements.id.value = '';
        form.elements.available.checked = true;
      }
      openOverlayModal('adminItemModal');
    }

    function closeAdminItemModal() {
      closeOverlayModal('adminItemModal');
    }

    document.getElementById('adminItemForm').addEventListener('submit', e => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const id = fd.get('id') || ('m' + Date.now());
      const category = fd.get('category');
      const existingIdx = menu.findIndex(x => x.id === id);
      const newItem = {
        id,
        name: fd.get('name').trim(),
        price: Number(fd.get('price')),
        category,
        type: ['Coffee', 'Tea', 'Cold Drinks'].includes(category) ? 'drink' : 'food',
        rating: existingIdx >= 0 ? menu[existingIdx].rating : 4.8,
        prep: existingIdx >= 0 ? menu[existingIdx].prep : '5 mins',
        tags: existingIdx >= 0 ? menu[existingIdx].tags : ['Veg'],
        description: fd.get('description').trim(),
        image: (fd.get('image') || '').trim() || FALLBACK_IMAGE,
        available: e.target.elements.available.checked,
      };
      if (existingIdx >= 0) menu[existingIdx] = newItem;
      else menu.push(newItem);
      saveStore('juniper_v2_menu', menu);
      closeAdminItemModal();
      renderAdminTab();
      renderCategoryTabs();
      renderMenu();
      showToast('Menu item saved!');
    });

    /* =====================================================================
       10. UTILITIES: MODALS, MOBILE MENU, NEWSLETTER, COPY, SCROLL SPY
       ===================================================================== */
    function openOverlayModal(id) {
      const m = document.getElementById(id);
      if (!m) return;
      m.classList.remove('opacity-0', 'invisible');
      const panel = m.querySelector('.modal-panel');
      if (panel) panel.classList.remove('translate-y-6');
      document.body.classList.add('overflow-hidden');
      refreshIcons();
    }

    function closeOverlayModal(id) {
      const m = document.getElementById(id);
      if (!m) return;
      m.classList.add('opacity-0', 'invisible');
      const panel = m.querySelector('.modal-panel');
      if (panel) panel.classList.add('translate-y-6');
      document.body.classList.remove('overflow-hidden');
    }

    function openMobileMenu() {
      document.getElementById('mobileMenuBackdrop').classList.remove('opacity-0', 'invisible');
      document.getElementById('mobileMenuDrawer').classList.remove('translate-x-full');
      document.body.classList.add('overflow-hidden');
    }

    function closeMobileMenu() {
      document.getElementById('mobileMenuBackdrop').classList.add('opacity-0', 'invisible');
      document.getElementById('mobileMenuDrawer').classList.add('translate-x-full');
      document.body.classList.remove('overflow-hidden');
    }

    function copyCafeAddress() {
      const text = `${settings.cafeName} — ${settings.address} (${settings.phone})`;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => showToast('Address copied to clipboard!'));
      } else {
        const ta = document.createElement('textarea');
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
        showToast('Address copied to clipboard!');
      }
    }

    /* =====================================================================
       11. EVENT LISTENERS & BOOTSTRAP
       ===================================================================== */
    document.getElementById('dismissAnnouncement').addEventListener('click', () => {
      document.getElementById('announcementBar').classList.add('hidden');
    });

    document.getElementById('headerSearchBtn').addEventListener('click', () => {
      const el = document.getElementById('menuSearch');
      document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => el.focus(), 400);
    });

    document.getElementById('headerFavBtn').addEventListener('click', filterToSaved);
    document.getElementById('headerOrdersBtn').addEventListener('click', openOrdersModal);
    document.getElementById('openBagBtn').addEventListener('click', openBagDrawer);
    document.getElementById('closeBagBtn').addEventListener('click', closeBagDrawer);
    document.getElementById('bagBackdrop').addEventListener('click', closeBagDrawer);
    document.getElementById('proceedCheckoutBtn').addEventListener('click', openCheckoutModal);

    document.getElementById('mobileMenuBtn').addEventListener('click', openMobileMenu);
    document.getElementById('closeMobileMenuBtn').addEventListener('click', closeMobileMenu);
    document.getElementById('mobileMenuBackdrop').addEventListener('click', closeMobileMenu);
    document.querySelectorAll('.mobile-nav-link').forEach(a => a.addEventListener('click', closeMobileMenu));

    document.querySelectorAll('.bag-mode-btn').forEach(btn => {
      btn.addEventListener('click', () => setOrderMode(btn.dataset.mode));
    });
    document.querySelectorAll('.checkout-mode-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        orderMode = btn.dataset.checkoutMode;
        syncCheckoutModeUI();
      });
    });
    document.querySelectorAll('.tip-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        tipAmount = Number(btn.dataset.tip);
        syncTipUI();
      });
    });

    document.getElementById('applyPromoBtn').addEventListener('click', () => {
      applyPromoCode(document.getElementById('promoInput').value);
    });
    document.getElementById('removePromoBtn').addEventListener('click', () => {
      appliedPromo = null;
      renderBagDrawer();
      updateHeaderBadges();
      showToast('Promo code removed.');
    });

    const searchInput = document.getElementById('menuSearch');
    const clearSearchBtn = document.getElementById('clearSearchBtn');
    searchInput.addEventListener('input', () => {
      clearSearchBtn.classList.toggle('hidden', !searchInput.value);
      renderMenu();
    });
    clearSearchBtn.addEventListener('click', () => {
      searchInput.value = '';
      clearSearchBtn.classList.add('hidden');
      renderMenu();
    });

    document.getElementById('menuSort').addEventListener('change', e => {
      sortMode = e.target.value;
      renderMenu();
    });

    document.getElementById('toggleShowAllBtn').addEventListener('click', () => {
      showAllItems = !showAllItems;
      renderMenu();
    });

    document.getElementById('newsletterForm').addEventListener('submit', e => {
      e.preventDefault();
      const email = document.getElementById('newsletterEmail').value.trim();
      const msg = document.getElementById('newsletterMsg');
      msg.textContent = `You're on the list, ${email}! Look out for fresh Sunday bake notes. ☕`;
      msg.classList.remove('hidden');
      saveStore('juniper_v2_newsletter', email);
      e.target.reset();
      showToast('Subscribed to the Juniper Letter!');
    });

    // Global Escape Key Support
    document.addEventListener('keydown', e => {
      if (e.key !== 'Escape') return;
      if (!document.getElementById('adminItemModal').classList.contains('invisible')) closeAdminItemModal();
      else if (!document.getElementById('adminModal').classList.contains('invisible')) closeAdminModal();
      else if (!document.getElementById('bookingModal').classList.contains('invisible')) closeBookingModal();
      else if (!document.getElementById('ordersModal').classList.contains('invisible')) closeOrdersModal();
      else if (!document.getElementById('successModal').classList.contains('invisible')) closeSuccessModal();
      else if (!document.getElementById('checkoutModal').classList.contains('invisible')) closeCheckoutModal();
      else if (!document.getElementById('itemModal').classList.contains('invisible')) closeItemModal();
      else if (!document.getElementById('bagDrawer').classList.contains('translate-x-full')) closeBagDrawer();
      else if (!document.getElementById('mobileMenuDrawer').classList.contains('translate-x-full')) closeMobileMenu();
    });

    // Active Navigation Scroll Spy via IntersectionObserver
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          document.querySelectorAll('.nav-link').forEach(link => {
            const active = link.dataset.nav === id;
            link.classList.toggle('text-ink', active);
            link.classList.toggle('font-semibold', active);
            link.classList.toggle('text-muted', !active);
          });
        }
      });
    }, { rootMargin: '-40% 0px -50% 0px' });

    ['home', 'menu', 'story', 'reviews', 'visit'].forEach(id => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    // Initial Boot
    document.getElementById('footerYear').textContent = new Date().getFullYear();
    applySettingsUI();
    renderCategoryTabs();
    renderTagFilters();
    renderMenu();
    renderBagDrawer();
    updateHeaderBadges();
    refreshIcons();
