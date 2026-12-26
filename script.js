
    (function () {
      'use strict';

      /* =====================================================================
         1. ICON LIBRARY (Uniform 1.75px stroke Lucide-style inline SVGs)
         ===================================================================== */
      const ICONS = {
        search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
        bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
        receipt: '<path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><path d="M8 7h8"/><path d="M8 11h8"/><path d="M8 15h5"/>',
        calendar: '<rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h18"/>',
        sliders: '<line x1="4" x2="4" y1="21" y2="14"/><line x1="4" x2="4" y1="10" y2="3"/><line x1="12" x2="12" y1="21" y2="12"/><line x1="12" x2="12" y1="8" y2="3"/><line x1="20" x2="20" y1="21" y2="16"/><line x1="20" x2="20" y1="12" y2="3"/><line x1="2" x2="6" y1="14" y2="14"/><line x1="10" x2="14" y1="8" y2="8"/><line x1="18" x2="22" y1="16" y2="16"/>',
        layoutGrid: '<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>',
        x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
        plus: '<path d="M5 12h14"/><path d="M12 5v14"/>',
        minus: '<path d="M5 12h14"/>',
        clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
        chevronRight: '<path d="m9 18 6-6-6-6"/>',
        chevronDown: '<path d="m6 9 6 6 6-6"/>',
        arrowLeft: '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
        arrowRight: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
        check: '<path d="M20 6 9 17l-5-5"/>',
        checkCircle: '<circle cx="12" cy="12" r="9"/><path d="m9 12 2 2 4-4"/>',
        bag: '<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>',
        qr: '<rect width="5" height="5" x="3" y="3" rx="1"/><rect width="5" height="5" x="16" y="3" rx="1"/><rect width="5" height="5" x="3" y="16" rx="1"/><path d="M21 16h-3a2 2 0 0 0-2 2v3"/><path d="M21 21v.01"/><path d="M12 7v3a2 2 0 0 1-2 2H7"/><path d="M3 12h.01"/><path d="M12 3h.01"/><path d="M12 16v.01"/><path d="M16 12h1"/><path d="M21 12v.01"/><path d="M12 21v-1"/>',
        trash: '<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',
        tag: '<path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"/>',
        droplet: '<path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/>',
        utensils: '<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>',
        sparkles: '<path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/>',
        help: '<circle cx="12" cy="12" r="9"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>',
        card: '<rect width="20" height="14" x="2" y="5" rx="2"/><line x1="2" x2="22" y1="10" y2="10"/>',
        printer: '<path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><path d="M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6"/><rect width="12" height="8" x="6" y="14"/>',
        users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
        edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
        rotateCcw: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
        coffee: '<path d="M17 8h1a4 4 0 1 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/><line x1="6" x2="6" y1="2" y2="4"/><line x1="10" x2="10" y1="2" y2="4"/><line x1="14" x2="14" y1="2" y2="4"/>',
        shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/>',
      };

      function icon(name, cls = 'w-4 h-4') {
        const d = ICONS[name] || ICONS.coffee;
        return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="${cls}" aria-hidden="true">${d}</svg>`;
      }

      /* =====================================================================
         2. CONSTANTS & INITIAL SEED DATA (All 12 Items + 4 Value Combos)
         ===================================================================== */
      const STORAGE_KEY = 'juniper_kiosk_state_v1';

      const CATEGORIES = [
        'All',
        'Value Combos',
        'Hot Coffee',
        'Iced & Cold',
        'Tea & Fizz',
        'Bakery',
        'Kitchen Plates'
      ];

      const FILTERS = [
        { id: 'all', label: 'All' },
        { id: 'veg', label: 'Veg Only' },
        { id: 'bestseller', label: 'Bestsellers' },
        { id: 'under220', label: 'Under ₹220' },
        { id: 'quick', label: 'Quick (<5 min)' }
      ];

      const PROMOS = {
        JUNIPER10: { code: 'JUNIPER10', label: '10% off your order', min: 0, type: 'percent', value: 10 },
        WELCOME50: { code: 'WELCOME50', label: '₹50 off orders ₹399+', min: 399, type: 'flat', value: 50 },
        SAVE100: { code: 'SAVE100', label: '₹100 off orders ₹799+', min: 799, type: 'flat', value: 100 }
      };

      const SERVICE_REQUEST_TYPES = [
        { id: 'water', label: 'Drinking Water', icon: 'droplet', desc: 'Chilled or room temperature' },
        { id: 'cutlery', label: 'Extra Cutlery & Napkins', icon: 'utensils', desc: 'Spoons, forks, or tissues' },
        { id: 'clean', label: 'Clean Table', icon: 'sparkles', desc: 'Wipe down or clear plates' },
        { id: 'help', label: 'Need Help / Menu Question', icon: 'help', desc: 'Speak with a host' },
        { id: 'card', label: 'Bring Card Machine', icon: 'card', desc: 'Tap or chip payment at table' },
        { id: 'bill', label: 'Request Final Bill', icon: 'receipt', desc: 'Close tab & settle up' }
      ];

      const DEFAULT_MENU = [
        // 12 Original Items
        {
          id: 'honey-oat-latte',
          name: 'Honey Oat Latte',
          category: 'Hot Coffee',
          price: 220,
          diet: 'veg',
          bestseller: true,
          prepTime: 4,
          calories: 180,
          available: true,
          type: 'drink',
          desc: 'Double espresso folded with steamed oat milk and raw wildflower honey.',
          image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=800&q=80'
        },
        {
          id: 'iced-matcha-cloud',
          name: 'Iced Matcha Cloud',
          category: 'Iced & Cold',
          price: 240,
          diet: 'veg',
          bestseller: true,
          prepTime: 4,
          calories: 165,
          available: true,
          type: 'drink',
          desc: 'Ceremonial Uji matcha over chilled milk topped with salted vanilla cream foam.',
          image: 'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=800&q=80'
        },
        {
          id: 'avocado-sourdough-toast',
          name: 'Avocado Sourdough Toast',
          category: 'Kitchen Plates',
          price: 290,
          diet: 'veg',
          bestseller: true,
          prepTime: 8,
          calories: 340,
          available: true,
          type: 'plate',
          desc: 'Country sourdough layered with smashed Hass avocado, chilli oil, and dukkah.',
          image: 'https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?auto=format&fit=crop&w=800&q=80'
        },
        {
          id: 'burnt-basque-cheesecake',
          name: 'Burnt Basque Cheesecake',
          category: 'Bakery',
          price: 260,
          diet: 'egg',
          bestseller: true,
          prepTime: 2,
          calories: 390,
          available: true,
          type: 'bakery',
          desc: 'Caramelised San Sebastian-style crust with a softly set vanilla bean center.',
          image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=800&q=80'
        },
        {
          id: 'brown-butter-croissant',
          name: 'Brown Butter Croissant',
          category: 'Bakery',
          price: 180,
          diet: 'veg',
          bestseller: false,
          prepTime: 2,
          calories: 290,
          available: true,
          type: 'bakery',
          desc: '27-layer laminated French butter pastry baked golden with toasted nutty aroma.',
          image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=80'
        },
        {
          id: 'cold-brew-tonic',
          name: 'Cold Brew Tonic',
          category: 'Iced & Cold',
          price: 210,
          diet: 'veg',
          bestseller: false,
          prepTime: 3,
          calories: 95,
          available: true,
          type: 'drink',
          desc: '18-hour slow-steeped house cold brew poured over crisp botanical tonic and orange peel.',
          image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=800&q=80'
        },
        {
          id: 'classic-cappuccino',
          name: 'Classic Cappuccino',
          category: 'Hot Coffee',
          price: 190,
          diet: 'veg',
          bestseller: false,
          prepTime: 4,
          calories: 120,
          available: true,
          type: 'drink',
          desc: 'Balanced double-shot Chikmagalur espresso with velvety micro-foamed milk.',
          image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=800&q=80'
        },
        {
          id: 'spiced-chai-latte',
          name: 'Spiced Chai Latte',
          category: 'Tea & Fizz',
          price: 175,
          diet: 'veg',
          bestseller: false,
          prepTime: 4,
          calories: 160,
          available: true,
          type: 'drink',
          desc: 'Single-estate Assam tea simmered with crushed green cardamom, ginger, and jaggery.',
          image: 'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?auto=format&fit=crop&w=800&q=80'
        },
        {
          id: 'yuzu-espresso-fizz',
          name: 'Yuzu Espresso Fizz',
          category: 'Tea & Fizz',
          price: 225,
          diet: 'veg',
          bestseller: false,
          prepTime: 3,
          calories: 110,
          available: true,
          type: 'drink',
          desc: 'Sparkling Japanese yuzu citrus cooler layered with a bright ristretto float.',
          image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=800&q=80'
        },
        {
          id: 'mushroom-melt-tartine',
          name: 'Mushroom Melt Tartine',
          category: 'Kitchen Plates',
          price: 310,
          diet: 'veg',
          bestseller: false,
          prepTime: 10,
          calories: 410,
          available: true,
          type: 'plate',
          desc: 'Thyme-roasted cremini mushrooms, caramelised onions, and aged gruyere on toasted country loaf.',
          image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=800&q=80'
        },
        {
          id: 'warm-banana-walnut-loaf',
          name: 'Warm Banana Walnut Loaf',
          category: 'Bakery',
          price: 195,
          diet: 'veg',
          bestseller: false,
          prepTime: 2,
          calories: 310,
          available: true,
          type: 'bakery',
          desc: 'Thick griddled slice with toasted Kashmiri walnuts and a swipe of brown sugar butter.',
          image: 'https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?auto=format&fit=crop&w=800&q=80'
        },
        {
          id: 'tiramisu-cold-foam-cup',
          name: 'Tiramisu Cold Foam Cup',
          category: 'Bakery',
          price: 280,
          diet: 'egg',
          bestseller: false,
          prepTime: 3,
          calories: 350,
          available: true,
          type: 'bakery',
          desc: 'Espresso-soaked savoiardi layered with whipped mascarpone foam and Valrhona cocoa dust.',
          image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=800&q=80'
        },
        // 4 Value Combos
        {
          id: 'combo-morning-ritual',
          name: 'Morning Ritual Combo',
          category: 'Value Combos',
          price: 299,
          originalPrice: 370,
          diet: 'veg',
          bestseller: true,
          prepTime: 5,
          calories: 410,
          available: true,
          type: 'combo',
          desc: 'Classic Cappuccino paired with our freshly baked Brown Butter Croissant.',
          comboIncludes: ['Classic Cappuccino', 'Brown Butter Croissant'],
          image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80'
        },
        {
          id: 'combo-brunch-table',
          name: 'Brunch Table Combo',
          category: 'Value Combos',
          price: 449,
          originalPrice: 510,
          diet: 'veg',
          bestseller: true,
          prepTime: 9,
          calories: 520,
          available: true,
          type: 'combo',
          desc: 'Avocado Sourdough Toast served alongside a regular Honey Oat Latte.',
          comboIncludes: ['Avocado Sourdough Toast', 'Honey Oat Latte'],
          image: 'https://images.unsplash.com/photo-1482049016688-2d3e1b311543?auto=format&fit=crop&w=800&q=80'
        },
        {
          id: 'combo-dessert-brew',
          name: 'Dessert & Brew Duo',
          category: 'Value Combos',
          price: 399,
          originalPrice: 470,
          diet: 'egg',
          bestseller: false,
          prepTime: 4,
          calories: 485,
          available: true,
          type: 'combo',
          desc: 'Slice of Burnt Basque Cheesecake balanced with a crisp Cold Brew Tonic.',
          comboIncludes: ['Burnt Basque Cheesecake', 'Cold Brew Tonic'],
          image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80'
        },
        {
          id: 'combo-two-person-box',
          name: 'Two-Person Café Box',
          category: 'Value Combos',
          price: 849,
          originalPrice: 1015,
          diet: 'veg',
          bestseller: false,
          prepTime: 12,
          calories: 1075,
          available: true,
          type: 'combo',
          desc: 'Mushroom Melt Tartine, Avocado Sourdough Toast, Iced Matcha Cloud & Spiced Chai Latte.',
          comboIncludes: ['Mushroom Melt Tartine', 'Avocado Sourdough Toast', 'Iced Matcha Cloud', 'Spiced Chai Latte'],
          image: 'https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?auto=format&fit=crop&w=800&q=80'
        }
      ];

      function createSeedState() {
        const now = Date.now();
        return {
          tableNumber: '04',
          diningMode: 'Dine-In',
          menu: JSON.parse(JSON.stringify(DEFAULT_MENU)),
          cart: [],
          promoCode: null,
          tipOption: '0',
          paymentMode: 'Pay at Table — UPI',
          orders: [
            {
              id: 'JNP-103',
              tableNumber: '07',
              diningMode: 'Dine-In',
              round: 1,
              status: 'Preparing',
              createdAt: now - 6 * 60 * 1000,
              prepEstimate: 8,
              paymentMode: 'Pay at Table — UPI',
              promoCode: null,
              discount: 0,
              subtotal: 680,
              cgst: 17,
              sgst: 17,
              tip: 0,
              total: 714,
              items: [
                {
                  cartKey: 'seed-1',
                  id: 'avocado-sourdough-toast',
                  name: 'Avocado Sourdough Toast',
                  diet: 'veg',
                  unitPrice: 290,
                  qty: 1,
                  customizations: ['Classic Sourdough', 'Crisp Toast'],
                  notes: 'Extra chilli oil on side'
                },
                {
                  cartKey: 'seed-2',
                  id: 'honey-oat-latte',
                  name: 'Honey Oat Latte',
                  diet: 'veg',
                  unitPrice: 220,
                  qty: 1,
                  customizations: ['Regular', 'Oat Milk', 'Less Sweet'],
                  notes: ''
                },
                {
                  cartKey: 'seed-3',
                  id: 'classic-cappuccino',
                  name: 'Classic Cappuccino',
                  diet: 'veg',
                  unitPrice: 170,
                  qty: 1,
                  customizations: ['Regular', 'Full Cream'],
                  notes: 'Serve hot'
                }
              ]
            }
          ],
          serviceAlerts: [],
          reservations: [
            {
              id: 'RSV-401',
              name: 'Ananya Verma',
              phone: '+91 98201 44190',
              date: new Date().toISOString().split('T')[0],
              time: '7:30 PM',
              partySize: 4,
              seating: 'Courtyard Garden',
              status: 'Confirmed',
              createdAt: now - 45 * 60 * 1000
            }
          ]
        };
      }

      /* =====================================================================
         3. STATE MANAGEMENT & PERSISTENCE
         ===================================================================== */
      let state = loadState();
      let ui = {
        view: 'menu', // 'menu' | 'staff'
        staffTab: 'kds', // 'kds' | 'alerts' | 'menu' | 'analytics'
        activeCategory: 'All',
        activeFilter: 'all',
        searchQuery: '',
        searchFocused: false,
        splitCount: 2,
        toast: null,
        modal: null // { type, payload }
      };

      function loadState() {
        try {
          const raw = localStorage.getItem(STORAGE_KEY);
          if (raw) {
            const parsed = JSON.parse(raw);
            if (parsed && Array.isArray(parsed.menu) && parsed.menu.length) {
              return parsed;
            }
          }
        } catch (e) {
          // ignore corrupted storage
        }
        return createSeedState();
      }

      function saveState() {
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        } catch (e) {
          // ignore quota errors
        }
      }

      // Check URL parameter ?table=X
      try {
        const params = new URLSearchParams(window.location.search);
        const t = params.get('table');
        if (t) {
          const num = parseInt(t, 10);
          if (!isNaN(num) && num >= 1 && num <= 18) {
            state.tableNumber = String(num).padStart(2, '0');
            state.diningMode = 'Dine-In';
            saveState();
          }
        }
      } catch (e) {}

      /* =====================================================================
         4. UTILITIES
         ===================================================================== */
      function formatINR(amount) {
        const n = Math.round(Number(amount) || 0);
        return '₹' + n.toLocaleString('en-IN');
      }

      function escapeHtml(str) {
        return String(str || '')
          .replace(/&/g, '&amp;')
          .replace(/</g, '&lt;')
          .replace(/>/g, '&gt;')
          .replace(/"/g, '&quot;')
          .replace(/'/g, '&#39;');
      }

      function getInitials(name) {
        return String(name || 'J')
          .split(' ')
          .filter(Boolean)
          .slice(0, 2)
          .map(w => w[0].toUpperCase())
          .join('');
      }

      function fssaiMarker(diet) {
        const cls = diet === 'egg' ? 'fssai-egg' : 'fssai-veg';
        const label = diet === 'egg' ? 'Contains Egg' : 'Vegetarian';
        return `<span class="fssai-dot ${cls}" title="${label}" aria-label="${label}"></span>`;
      }

      function elapsedMinutes(ts) {
        return Math.max(0, Math.floor((Date.now() - ts) / 60000));
      }

      let toastTimer = null;
      function showToast(msg) {
        ui.toast = msg;
        renderToast();
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
          ui.toast = null;
          renderToast();
        }, 2400);
      }

      function renderToast() {
        const root = document.getElementById('toast-root');
        if (!ui.toast) {
          root.innerHTML = '';
          return;
        }
        root.innerHTML = `
          <div class="animate-toast bg-ink text-white text-xs font-semibold px-4 py-2.5 rounded-full shadow-float whitespace-nowrap flex items-center gap-2 border border-white/10">
            ${icon('checkCircle', 'w-3.5 h-3.5 text-sage')}
            <span>${escapeHtml(ui.toast)}</span>
          </div>
        `;
      }

      function calcBillTotals() {
        const subtotal = state.cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
        let discount = 0;
        let appliedPromo = state.promoCode ? PROMOS[state.promoCode] : null;
        if (appliedPromo) {
          if (subtotal >= appliedPromo.min) {
            discount = appliedPromo.type === 'percent'
              ? Math.round((subtotal * appliedPromo.value) / 100)
              : appliedPromo.value;
            discount = Math.min(discount, subtotal);
          } else {
            appliedPromo = null;
          }
        }
        const taxable = Math.max(0, subtotal - discount);
        const cgst = Math.round(taxable * 0.025);
        const sgst = Math.round(taxable * 0.025);
        let tip = 0;
        if (state.tipOption === '5%') tip = Math.round(taxable * 0.05);
        else if (state.tipOption === '10%') tip = Math.round(taxable * 0.10);
        else if (state.tipOption === '50') tip = subtotal > 0 ? 50 : 0;

        const grandTotal = taxable + cgst + sgst + tip;
        const itemCount = state.cart.reduce((sum, i) => sum + i.qty, 0);
        return { subtotal, discount, appliedPromo, taxable, cgst, sgst, tip, grandTotal, itemCount };
      }

      function getCurrentTableOrders() {
        return state.orders.filter(o =>
          state.diningMode === 'Takeaway'
            ? o.diningMode === 'Takeaway'
            : o.diningMode === 'Dine-In' && o.tableNumber === state.tableNumber
        );
      }

      function getActiveOrderBadgeCount() {
        return getCurrentTableOrders().filter(o => o.status !== 'Served').length;
      }

      function getCartQtyForMenuId(menuId) {
        return state.cart
          .filter(c => c.id === menuId && (!c.customizations || c.customizations.length === 0) && !c.notes)
          .reduce((s, c) => s + c.qty, 0);
      }

      function getTotalCartQtyForMenuId(menuId) {
        return state.cart.filter(c => c.id === menuId).reduce((s, c) => s + c.qty, 0);
      }

      /* Deterministic subtle QR SVG generator */
      function generateQrSvg(seedStr) {
        const size = 21;
        let hash = 2166136261;
        for (let i = 0; i < seedStr.length; i++) {
          hash ^= seedStr.charCodeAt(i);
          hash = Math.imul(hash, 16777619);
        }
        const cells = [];
        const isFinder = (r, c) =>
          (r < 7 && c < 7) || (r < 7 && c >= size - 7) || (r >= size - 7 && c < 7);

        for (let r = 0; r < size; r++) {
          for (let c = 0; c < size; c++) {
            let dark = false;
            if (isFinder(r, c)) {
              const lr = r >= size - 7 ? r - (size - 7) : r;
              const lc = c >= size - 7 ? c - (size - 7) : c;
              const border = lr === 0 || lr === 6 || lc === 0 || lc === 6;
              const core = lr >= 2 && lr <= 4 && lc >= 2 && lc <= 4;
              dark = border || core;
            } else {
              hash ^= (r * 31 + c * 17);
              hash = Math.imul(hash, 16777619);
              dark = ((hash >>> 0) % 10) < 5;
            }
            if (dark) {
              cells.push(`<rect x="${c}" y="${r}" width="1" height="1" rx="0.18"/>`);
            }
          }
        }
        return `<svg viewBox="0 0 ${size} ${size}" class="w-40 h-40 text-ink" fill="currentColor" aria-label="Table QR Code">${cells.join('')}</svg>`;
      }

      /* =====================================================================
         5. CART & ORDER ACTIONS
         ===================================================================== */
      function quickAddItem(menuId) {
        const item = state.menu.find(m => m.id === menuId);
        if (!item || !item.available) return;
        const cartKey = `${item.id}::plain`;
        const existing = state.cart.find(c => c.cartKey === cartKey);
        if (existing) {
          existing.qty += 1;
        } else {
          state.cart.push({
            cartKey,
            id: item.id,
            name: item.name,
            diet: item.diet,
            unitPrice: item.price,
            qty: 1,
            customizations: [],
            notes: ''
          });
        }
        saveState();
        showToast(`Added ${item.name}`);
        render();
      }

      function quickDecrementItem(menuId) {
        const idx = state.cart.findIndex(c => c.id === menuId);
        if (idx === -1) return;
        if (state.cart[idx].qty > 1) {
          state.cart[idx].qty -= 1;
        } else {
          state.cart.splice(idx, 1);
        }
        saveState();
        render();
      }

      function updateCartItemQty(cartKey, delta) {
        const idx = state.cart.findIndex(c => c.cartKey === cartKey);
        if (idx === -1) return;
        state.cart[idx].qty += delta;
        if (state.cart[idx].qty <= 0) {
          state.cart.splice(idx, 1);
        }
        saveState();
        render();
      }

      function removeCartItem(cartKey) {
        state.cart = state.cart.filter(c => c.cartKey !== cartKey);
        saveState();
        render();
      }

      function applyPromo(code) {
        const clean = String(code || '').trim().toUpperCase();
        if (!clean) {
          state.promoCode = null;
          saveState();
          render();
          return;
        }
        const promo = PROMOS[clean];
        if (!promo) {
          showToast('Invalid promo code');
          return;
        }
        const subtotal = state.cart.reduce((s, i) => s + i.unitPrice * i.qty, 0);
        if (subtotal < promo.min) {
          showToast(`Add ₹${promo.min - subtotal} more to use ${promo.code}`);
          return;
        }
        state.promoCode = promo.code;
        saveState();
        showToast(`${promo.code} applied`);
        render();
      }

      function placeOrder() {
        if (state.cart.length === 0) return;
        const totals = calcBillTotals();
        const tableOrders = getCurrentTableOrders();
        const round = tableOrders.length + 1;
        const nextNum = 101 + state.orders.length;
        const orderId = `JNP-${nextNum}`;
        const maxPrep = state.cart.reduce((m, c) => {
          const item = state.menu.find(x => x.id === c.id);
          return Math.max(m, item ? item.prepTime : 5);
        }, 4);

        const newOrder = {
          id: orderId,
          tableNumber: state.diningMode === 'Takeaway' ? 'TW' : state.tableNumber,
          diningMode: state.diningMode,
          round,
          status: 'Placed',
          createdAt: Date.now(),
          prepEstimate: maxPrep + 2,
          paymentMode: state.paymentMode,
          promoCode: totals.appliedPromo ? totals.appliedPromo.code : null,
          discount: totals.discount,
          subtotal: totals.subtotal,
          cgst: totals.cgst,
          sgst: totals.sgst,
          tip: totals.tip,
          total: totals.grandTotal,
          items: JSON.parse(JSON.stringify(state.cart))
        };

        state.orders.unshift(newOrder);
        state.cart = [];
        state.promoCode = null;
        state.tipOption = '0';
        saveState();
        showToast(`Order #${orderId} sent to kitchen`);
        ui.modal = { type: 'orders' };
        render();
      }

      /* =====================================================================
         6. FILTERING LOGIC
         ===================================================================== */
      function getFilteredMenu() {
        const q = ui.searchQuery.trim().toLowerCase();
        return state.menu.filter(item => {
          if (ui.activeCategory !== 'All' && item.category !== ui.activeCategory) return false;
          if (ui.activeFilter === 'veg' && item.diet !== 'veg') return false;
          if (ui.activeFilter === 'bestseller' && !item.bestseller) return false;
          if (ui.activeFilter === 'under220' && item.price >= 220) return false;
          if (ui.activeFilter === 'quick' && item.prepTime >= 5) return false;
          if (q) {
            const hay = `${item.name} ${item.desc} ${item.category} ${(item.comboIncludes || []).join(' ')}`.toLowerCase();
            if (!hay.includes(q)) return false;
          }
          return true;
        });
      }

      /* =====================================================================
         7. RENDERING: DINER VIEW
         ===================================================================== */
      function renderHeader() {
        const activeCount = getActiveOrderBadgeCount();
        const tableLabel = state.diningMode === 'Takeaway'
          ? 'Takeaway'
          : `Table ${state.tableNumber} · Dine-In`;
        const openAlerts = state.serviceAlerts.filter(a => a.status === 'Pending').length;
        const activeKds = state.orders.filter(o => o.status !== 'Served').length;

        return `
          <header class="sticky top-0 z-40 bg-bg/95 backdrop-blur-md border-b border-border">
            <div class="max-w-[1440px] mx-auto px-3 sm:px-5 h-16 flex items-center justify-between gap-2">
              <!-- Brand + Table Pill -->
              <div class="flex items-center gap-2.5 sm:gap-3.5 min-w-0">
                <button data-action="go-menu" class="btn-tap flex items-center gap-2 shrink-0" aria-label="Juniper Home">
                  <span class="font-wordmark text-[24px] leading-none font-semibold tracking-tight text-primary">Juniper</span>
                </button>
                <button data-action="open-table-modal" class="btn-tap inline-flex items-center gap-1.5 bg-surface hover:bg-sage/70 border border-border rounded-full px-3 py-1.5 text-xs font-semibold text-ink whitespace-nowrap">
                  <span class="w-1.5 h-1.5 rounded-full bg-veg"></span>
                  <span>${escapeHtml(tableLabel)}</span>
                  ${icon('chevronDown', 'w-3.5 h-3.5 text-muted')}
                </button>
              </div>

              <!-- Action Icons -->
              <div class="flex items-center gap-1 sm:gap-1.5 shrink-0">
                <button data-action="focus-search" class="btn-tap hidden sm:inline-flex items-center gap-1.5 px-2.5 py-2 rounded-lg text-xs font-semibold text-muted hover:text-ink hover:bg-surface border border-transparent hover:border-border">
                  ${icon('search', 'w-4 h-4')}
                  <span class="hidden md:inline">Search</span>
                </button>
                <button data-action="open-staff-call" class="btn-tap relative inline-flex items-center gap-1.5 px-2.5 py-2 rounded-lg text-xs font-semibold text-ink hover:bg-surface border border-transparent hover:border-border" title="Call Staff">
                  ${icon('bell', 'w-4 h-4')}
                  <span class="hidden md:inline">Call Staff</span>
                </button>
                <button data-action="open-orders" class="btn-tap relative inline-flex items-center gap-1.5 px-2.5 py-2 rounded-lg text-xs font-semibold text-ink hover:bg-surface border border-transparent hover:border-border" title="Active Orders">
                  ${icon('receipt', 'w-4 h-4')}
                  <span class="hidden md:inline">Orders</span>
                  ${activeCount > 0 ? `<span class="absolute top-1 right-1 md:static md:ml-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-primary text-white text-[10px] font-bold flex items-center justify-center tabular-nums">${activeCount}</span>` : ''}
                </button>
                <button data-action="open-reserve" class="btn-tap hidden sm:inline-flex items-center gap-1.5 px-2.5 py-2 rounded-lg text-xs font-semibold text-ink hover:bg-surface border border-transparent hover:border-border" title="Reserve Table">
                  ${icon('calendar', 'w-4 h-4')}
                  <span class="hidden md:inline">Reserve</span>
                </button>
                <span class="w-px h-5 bg-border mx-0.5 hidden sm:block"></span>
                <button data-action="open-staff-portal" class="btn-tap relative inline-flex items-center gap-1.5 px-2.5 py-2 rounded-lg text-xs font-semibold text-muted hover:text-primary hover:bg-sage/60 border border-transparent hover:border-border" title="Staff KDS & Manager">
                  ${icon('layoutGrid', 'w-4 h-4')}
                  <span class="hidden lg:inline">Staff</span>
                  ${(activeKds + openAlerts) > 0 ? `<span class="w-1.5 h-1.5 rounded-full bg-accent absolute top-2 right-2 lg:static"></span>` : ''}
                </button>
              </div>
            </div>
          </header>
        `;
      }

      function renderSearchAndFilters() {
        const counts = {};
        CATEGORIES.forEach(cat => {
          counts[cat] = cat === 'All'
            ? state.menu.length
            : state.menu.filter(m => m.category === cat).length;
        });

        return `
          <div class="space-y-3 mb-4">
            <!-- Search + Quick Filter Row -->
            <div class="flex flex-col sm:flex-row sm:items-center gap-2.5">
              <div class="relative flex-1 max-w-md">
                <span class="absolute left-3 top-1/2 -translate-y-1/2 text-muted pointer-events-none">${icon('search', 'w-4 h-4')}</span>
                <input
                  id="menu-search-input"
                  type="text"
                  value="${escapeHtml(ui.searchQuery)}"
                  placeholder="Search coffee, toast, combos..."
                  class="w-full h-10 pl-9 pr-9 bg-surface border border-border rounded-xl text-sm text-ink placeholder:text-muted/80 focus:border-primary transition-colors"
                />
                ${ui.searchQuery ? `<button data-action="clear-search" class="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-muted hover:text-ink" aria-label="Clear search">${icon('x', 'w-3.5 h-3.5')}</button>` : ''}
              </div>
              <div class="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
                ${FILTERS.map(f => {
                  const active = ui.activeFilter === f.id;
                  return `
                    <button
                      data-action="set-filter"
                      data-filter="${f.id}"
                      class="btn-tap shrink-0 px-3 py-2 rounded-full text-xs font-semibold border transition-colors whitespace-nowrap ${
                        active
                          ? 'bg-primary text-white border-primary'
                          : 'bg-surface text-muted border-border hover:text-ink hover:border-muted/50'
                      }"
                    >
                      ${escapeHtml(f.label)}
                    </button>
                  `;
                }).join('')}
              </div>
            </div>

            <!-- Sticky Category Pill Rail -->
            <div class="sticky top-16 z-30 -mx-3 px-3 sm:-mx-5 sm:px-5 lg:mx-0 lg:px-0 py-2.5 bg-bg/95 backdrop-blur-md border-b border-border/70">
              <div class="flex items-center gap-2 overflow-x-auto no-scrollbar">
                ${CATEGORIES.map(cat => {
                  const active = ui.activeCategory === cat;
                  return `
                    <button
                      data-action="set-category"
                      data-category="${escapeHtml(cat)}"
                      class="btn-tap shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border whitespace-nowrap ${
                        active
                          ? 'bg-sage text-primary border-primary/30'
                          : 'bg-surface text-ink border-border hover:bg-sage/40'
                      }"
                    >
                      <span>${escapeHtml(cat)}</span>
                      <span class="tabular-nums text-[11px] px-1.5 py-0.5 rounded-md ${active ? 'bg-primary text-white' : 'bg-bg text-muted'}">${counts[cat]}</span>
                    </button>
                  `;
                }).join('')}
              </div>
            </div>
          </div>
        `;
      }

      function renderMenuCard(item) {
        const qtyInCart = getTotalCartQtyForMenuId(item.id);
        const savings = item.originalPrice ? item.originalPrice - item.price : 0;
        const initials = getInitials(item.name);

        return `
          <article class="group bg-surface border border-border rounded-2xl overflow-hidden shadow-card flex flex-col transition-all duration-200 hover:border-primary/30 ${!item.available ? 'opacity-75' : ''}">
            <!-- 4:3 Image Frame -->
            <div
              data-action="${item.available ? 'open-customizer' : ''}"
              data-id="${item.id}"
              class="relative aspect-[4/3] bg-sage/60 overflow-hidden ${item.available ? 'cursor-pointer' : 'cursor-not-allowed'}"
            >
              <img
                src="${item.image}"
                alt="${escapeHtml(item.name)}"
                loading="lazy"
                class="w-full h-full object-cover transition-transform duration-300 ${item.available ? 'group-hover:scale-[1.03]' : 'grayscale'}"
                onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
              />
              <div style="display:none;" class="w-full h-full items-center justify-center bg-sage text-primary flex-col gap-1">
                <span class="font-wordmark text-3xl font-semibold">${escapeHtml(initials)}</span>
                <span class="text-[11px] font-semibold uppercase tracking-wider text-muted">${escapeHtml(item.category)}</span>
              </div>

              <!-- Prep Time Chip (top-left) -->
              <span class="absolute top-2.5 left-2.5 inline-flex items-center gap-1 bg-white/95 backdrop-blur-sm text-ink text-[11px] font-semibold px-2 py-1 rounded-lg border border-border/80 tabular-nums">
                ${icon('clock', 'w-3 h-3 text-muted')}
                ${item.prepTime} min
              </span>

              <!-- Bestseller / Combo Save Badge (top-right) -->
              ${savings > 0 ? `
                <span class="absolute top-2.5 right-2.5 bg-accent text-white text-[11px] font-bold px-2 py-1 rounded-lg tabular-nums">
                  Save ${formatINR(savings)}
                </span>
              ` : item.bestseller ? `
                <span class="absolute top-2.5 right-2.5 bg-sage text-primary text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-lg border border-primary/15">
                  Bestseller
                </span>
              ` : ''}

              <!-- FSSAI Dietary Dot (bottom-left) -->
              <span class="absolute bottom-2.5 left-2.5 p-1 bg-white/95 rounded-md border border-border/70 flex items-center justify-center">
                ${fssaiMarker(item.diet)}
              </span>

              <!-- Sold Out Overlay -->
              ${!item.available ? `
                <div class="absolute inset-0 bg-ink/55 flex items-center justify-center">
                  <span class="bg-white text-ink text-xs font-extrabold tracking-widest uppercase px-3 py-1.5 rounded-lg">Sold Out</span>
                </div>
              ` : ''}
            </div>

            <!-- Content -->
            <div class="p-3.5 flex flex-col flex-1">
              <div
                data-action="${item.available ? 'open-customizer' : ''}"
                data-id="${item.id}"
                class="${item.available ? 'cursor-pointer' : ''} flex-1"
              >
                <div class="flex items-start justify-between gap-2">
                  <h3 class="text-[15px] font-bold text-ink leading-snug line-clamp-1">${escapeHtml(item.name)}</h3>
                </div>
                <p class="text-xs text-muted mt-1 line-clamp-1">${escapeHtml(item.desc)}</p>
                <div class="flex items-center gap-2 mt-2 text-[11px] font-medium text-muted tabular-nums">
                  <span>${item.calories} kcal</span>
                  <span class="w-1 h-1 rounded-full bg-border"></span>
                  <span>${escapeHtml(item.category)}</span>
                </div>
              </div>

              <!-- Price + Action Row -->
              <div class="flex items-center justify-between gap-2 mt-3.5 pt-3 border-t border-border/70">
                <div class="flex items-baseline gap-1.5 tabular-nums">
                  <span class="text-[16px] font-extrabold text-ink">${formatINR(item.price)}</span>
                  ${item.originalPrice ? `<span class="text-xs text-muted line-through">${formatINR(item.originalPrice)}</span>` : ''}
                </div>

                ${!item.available ? `
                  <span class="text-xs font-semibold text-muted px-2.5 py-1.5 bg-bg rounded-lg">Unavailable</span>
                ` : qtyInCart > 0 ? `
                  <div class="inline-flex items-center bg-primary text-white rounded-xl overflow-hidden border border-primary">
                    <button data-action="quick-dec" data-id="${item.id}" class="btn-tap px-2.5 py-1.5 hover:bg-primary-hover" aria-label="Decrease quantity">${icon('minus', 'w-3.5 h-3.5')}</button>
                    <span class="px-2 text-xs font-bold tabular-nums min-w-[22px] text-center">${qtyInCart}</span>
                    <button data-action="quick-add" data-id="${item.id}" class="btn-tap px-2.5 py-1.5 hover:bg-primary-hover" aria-label="Increase quantity">${icon('plus', 'w-3.5 h-3.5')}</button>
                  </div>
                ` : `
                  <div class="flex items-center gap-1.5">
                    <button data-action="open-customizer" data-id="${item.id}" class="btn-tap text-[11px] font-semibold text-muted hover:text-primary px-2 py-1.5 rounded-lg hover:bg-sage/60">
                      Customize
                    </button>
                    <button data-action="quick-add" data-id="${item.id}" class="btn-tap inline-flex items-center gap-1 bg-primary hover:bg-primary-hover text-white text-xs font-bold px-3.5 py-2 rounded-xl uppercase tracking-wide">
                      ${icon('plus', 'w-3.5 h-3.5')}
                      <span>Add</span>
                    </button>
                  </div>
                `}
              </div>
            </div>
          </article>
        `;
      }

      function renderCartPanelContent() {
        const totals = calcBillTotals();
        const upsellIds = ['brown-butter-croissant', 'cold-brew-tonic', 'warm-banana-walnut-loaf'];
        const upsells = upsellIds
          .map(id => state.menu.find(m => m.id === id))
          .filter(m => m && m.available && !state.cart.some(c => c.id === m.id));

        return `
          <div class="flex flex-col h-full">
            <!-- Cart Header -->
            <div class="px-4 py-3.5 border-b border-border flex items-center justify-between bg-surface">
              <div>
                <h2 class="text-[15px] font-extrabold text-ink flex items-center gap-2">
                  <span>Table Order</span>
                  ${totals.itemCount > 0 ? `<span class="text-[11px] font-bold bg-sage text-primary px-2 py-0.5 rounded-full tabular-nums">${totals.itemCount}</span>` : ''}
                </h2>
                <p class="text-[11px] text-muted font-medium mt-0.5">
                  ${state.diningMode === 'Takeaway' ? 'Takeaway Counter Pickup' : `Dine-In · Table ${state.tableNumber}`}
                </p>
              </div>
              <button data-action="open-table-modal" class="btn-tap text-[11px] font-semibold text-primary hover:underline">
                Change
              </button>
            </div>

            <!-- Scrollable Body -->
            <div class="flex-1 overflow-y-auto px-4 py-3.5 space-y-4">
              ${state.cart.length === 0 ? `
                <div class="py-10 text-center space-y-2">
                  <div class="w-12 h-12 rounded-2xl bg-bg border border-border mx-auto flex items-center justify-center text-muted">
                    ${icon('bag', 'w-5 h-5')}
                  </div>
                  <p class="text-sm font-bold text-ink">Your tray is empty</p>
                  <p class="text-xs text-muted max-w-[210px] mx-auto">Tap any item on the menu to add it directly to your table order.</p>
                </div>
              ` : `
                <!-- Items -->
                <div class="space-y-3">
                  ${state.cart.map(c => `
                    <div class="pb-3 border-b border-border/70 last:border-b-0 last:pb-0">
                      <div class="flex items-start justify-between gap-2">
                        <div class="flex items-start gap-2 min-w-0">
                          <span class="mt-0.5">${fssaiMarker(c.diet)}</span>
                          <div class="min-w-0">
                            <p class="text-[13px] font-bold text-ink leading-tight">${escapeHtml(c.name)}</p>
                            ${c.customizations && c.customizations.length ? `
                              <p class="text-[11px] text-muted mt-0.5 leading-snug">${escapeHtml(c.customizations.join(' · '))}</p>
                            ` : ''}
                            ${c.notes ? `
                              <p class="text-[11px] text-accent font-medium mt-0.5">Note: ${escapeHtml(c.notes)}</p>
                            ` : ''}
                          </div>
                        </div>
                        <button data-action="remove-cart-item" data-key="${escapeHtml(c.cartKey)}" class="text-muted hover:text-ink p-1 shrink-0" aria-label="Remove item">
                          ${icon('trash', 'w-3.5 h-3.5')}
                        </button>
                      </div>
                      <div class="flex items-center justify-between mt-2 pl-5">
                        <div class="inline-flex items-center border border-border rounded-lg overflow-hidden bg-bg">
                          <button data-action="cart-dec" data-key="${escapeHtml(c.cartKey)}" class="btn-tap px-2 py-1 text-ink hover:bg-sage">${icon('minus', 'w-3 h-3')}</button>
                          <span class="px-2 text-xs font-bold tabular-nums">${c.qty}</span>
                          <button data-action="cart-inc" data-key="${escapeHtml(c.cartKey)}" class="btn-tap px-2 py-1 text-ink hover:bg-sage">${icon('plus', 'w-3 h-3')}</button>
                        </div>
                        <span class="text-[13px] font-bold text-ink tabular-nums">${formatINR(c.unitPrice * c.qty)}</span>
                      </div>
                    </div>
                  `).join('')}
                </div>
              `}

              <!-- Frequently Added Upsell Strip -->
              ${upsells.length > 0 ? `
                <div class="pt-3 border-t border-border/80">
                  <p class="text-[11px] font-bold uppercase tracking-wider text-muted mb-2">Frequently added at the table</p>
                  <div class="flex gap-2 overflow-x-auto no-scrollbar pb-1">
                    ${upsells.map(u => `
                      <div class="shrink-0 w-[160px] bg-bg border border-border rounded-xl p-2.5 flex flex-col justify-between gap-2">
                        <div>
                          <div class="flex items-center justify-between gap-1">
                            ${fssaiMarker(u.diet)}
                            <span class="text-[11px] font-bold text-ink tabular-nums">${formatINR(u.price)}</span>
                          </div>
                          <p class="text-xs font-bold text-ink mt-1.5 line-clamp-1">${escapeHtml(u.name)}</p>
                        </div>
                        <button data-action="quick-add" data-id="${u.id}" class="btn-tap w-full py-1.5 bg-surface hover:bg-sage border border-border rounded-lg text-[11px] font-bold text-primary flex items-center justify-center gap-1">
                          ${icon('plus', 'w-3 h-3')} Add
                        </button>
                      </div>
                    `).join('')}
                  </div>
                </div>
              ` : ''}

              ${state.cart.length > 0 ? `
                <!-- Promo Codes -->
                <div class="pt-3 border-t border-border/80 space-y-2">
                  <p class="text-[11px] font-bold uppercase tracking-wider text-muted flex items-center gap-1.5">
                    ${icon('tag', 'w-3.5 h-3.5')} Offers & Promo
                  </p>
                  <div class="flex flex-wrap gap-1.5">
                    ${Object.values(PROMOS).map(p => {
                      const active = state.promoCode === p.code;
                      return `
                        <button
                          data-action="apply-promo"
                          data-code="${active ? '' : p.code}"
                          class="btn-tap text-[11px] font-bold px-2.5 py-1.5 rounded-lg border ${
                            active
                              ? 'bg-primary text-white border-primary'
                              : 'bg-sage/60 text-primary border-primary/20 hover:bg-sage'
                          }"
                        >
                          ${p.code}${active ? ' ×' : ''}
                        </button>
                      `;
                    }).join('')}
                  </div>
                  <div class="flex gap-1.5">
                    <input id="promo-input" type="text" placeholder="Enter code" value="${escapeHtml(state.promoCode || '')}" class="flex-1 h-9 px-3 bg-bg border border-border rounded-lg text-xs font-semibold uppercase text-ink placeholder:normal-case placeholder:font-normal" />
                    <button data-action="apply-promo-input" class="btn-tap px-3 h-9 bg-ink text-white rounded-lg text-xs font-bold">Apply</button>
                  </div>
                </div>

                <!-- Optional Tip -->
                <div class="pt-3 border-t border-border/80">
                  <p class="text-[11px] font-bold uppercase tracking-wider text-muted mb-2">Tip Your Team (Optional)</p>
                  <div class="grid grid-cols-4 gap-1.5">
                    ${['0', '5%', '10%', '50'].map(opt => {
                      const label = opt === '0' ? 'None' : opt === '50' ? '₹50' : opt;
                      const active = state.tipOption === opt;
                      return `
                        <button data-action="set-tip" data-tip="${opt}" class="btn-tap py-1.5 rounded-lg text-xs font-bold border tabular-nums ${
                          active ? 'bg-primary text-white border-primary' : 'bg-surface text-ink border-border hover:bg-bg'
                        }">${label}</button>
                      `;
                    }).join('')}
                  </div>
                </div>

                <!-- GST Breakdown -->
                <div class="pt-3 border-t border-border/80 space-y-1.5 text-xs tabular-nums">
                  <div class="flex justify-between text-muted">
                    <span>Item Subtotal</span>
                    <span class="font-semibold text-ink">${formatINR(totals.subtotal)}</span>
                  </div>
                  ${totals.discount > 0 ? `
                    <div class="flex justify-between text-veg font-semibold">
                      <span>Promo (${escapeHtml(totals.appliedPromo.code)})</span>
                      <span>-${formatINR(totals.discount)}</span>
                    </div>
                  ` : ''}
                  <div class="flex justify-between text-muted">
                    <span>CGST (2.5%)</span>
                    <span>${formatINR(totals.cgst)}</span>
                  </div>
                  <div class="flex justify-between text-muted">
                    <span>SGST (2.5%)</span>
                    <span>${formatINR(totals.sgst)}</span>
                  </div>
                  ${totals.tip > 0 ? `
                    <div class="flex justify-between text-muted">
                      <span>Staff Tip</span>
                      <span>${formatINR(totals.tip)}</span>
                    </div>
                  ` : ''}
                  <div class="flex justify-between pt-2 border-t border-border text-[15px] font-extrabold text-ink">
                    <span>Grand Total</span>
                    <span>${formatINR(totals.grandTotal)}</span>
                  </div>
                </div>

                <!-- Payment Mode -->
                <div class="pt-3 border-t border-border/80 space-y-2">
                  <p class="text-[11px] font-bold uppercase tracking-wider text-muted">Payment Method</p>
                  <div class="space-y-1.5">
                    ${['Pay at Table — UPI', 'Card Machine', 'Pay at Counter (Keep Tab Open)'].map(mode => {
                      const active = state.paymentMode === mode;
                      return `
                        <button data-action="set-payment" data-mode="${escapeHtml(mode)}" class="btn-tap w-full flex items-center justify-between px-3 py-2 rounded-xl border text-xs font-semibold ${
                          active ? 'bg-sage/60 border-primary/40 text-primary' : 'bg-surface border-border text-ink hover:bg-bg'
                        }">
                          <span>${escapeHtml(mode)}</span>
                          <span class="w-4 h-4 rounded-full border flex items-center justify-center ${active ? 'border-primary bg-primary text-white' : 'border-muted/50'}">
                            ${active ? icon('check', 'w-2.5 h-2.5') : ''}
                          </span>
                        </button>
                      `;
                    }).join('')}
                  </div>
                </div>
              ` : ''}
            </div>

            <!-- Sticky Checkout Footer -->
            ${state.cart.length > 0 ? `
              <div class="p-4 border-t border-border bg-surface">
                <button data-action="place-order" class="btn-tap w-full py-3.5 px-4 bg-primary hover:bg-primary-hover text-white rounded-xl text-sm font-bold flex items-center justify-between tabular-nums">
                  <span>Place Order · Round ${getCurrentTableOrders().length + 1}</span>
                  <span>${formatINR(totals.grandTotal)}</span>
                </button>
              </div>
            ` : ''}
          </div>
        `;
      }

      function renderDinerView() {
        const filtered = getFilteredMenu();
        const totals = calcBillTotals();

        return `
          ${renderHeader()}
          <main class="flex-1 max-w-[1440px] w-full mx-auto px-3 sm:px-5 pt-4 pb-28 lg:pb-8 flex gap-6 items-start">
            <!-- Left Main Menu Area -->
            <section class="flex-1 min-w-0">
              ${renderSearchAndFilters()}

              <!-- Results Header -->
              <div class="flex items-center justify-between mb-3">
                <h1 class="text-base sm:text-lg font-extrabold text-ink tracking-tight">
                  ${escapeHtml(ui.activeCategory === 'All' ? 'Menu' : ui.activeCategory)}
                </h1>
                <span class="text-xs font-semibold text-muted tabular-nums">${filtered.length} ${filtered.length === 1 ? 'item' : 'items'}</span>
              </div>

              <!-- Menu Grid -->
              ${filtered.length === 0 ? `
                <div class="bg-surface border border-border rounded-2xl p-10 text-center space-y-2">
                  <p class="text-sm font-bold text-ink">No matching items found</p>
                  <p class="text-xs text-muted">Try clearing your search or switching filters.</p>
                  <button data-action="reset-filters" class="btn-tap mt-2 px-4 py-2 bg-primary text-white rounded-xl text-xs font-bold">Reset Filters</button>
                </div>
              ` : `
                <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                  ${filtered.map(renderMenuCard).join('')}
                </div>
              `}
            </section>

            <!-- Right Sticky Sidebar Bag (Desktop ≥1024px) -->
            <aside class="hidden lg:block w-[360px] shrink-0 sticky top-[80px] h-[calc(100vh-100px)] bg-surface border border-border rounded-2xl overflow-hidden shadow-card">
              ${renderCartPanelContent()}
            </aside>
          </main>

          <!-- Floating Bottom Cart Bar (Mobile <1024px) -->
          ${totals.itemCount > 0 ? `
            <div class="lg:hidden fixed bottom-4 inset-x-3 z-40">
              <button data-action="open-cart-drawer" class="btn-tap w-full bg-primary hover:bg-primary-hover text-white rounded-2xl px-4 py-3.5 shadow-float flex items-center justify-between">
                <div class="flex items-center gap-2.5 text-sm font-bold tabular-nums">
                  <span class="bg-white/15 px-2 py-0.5 rounded-lg text-xs">${totals.itemCount} ${totals.itemCount === 1 ? 'item' : 'items'}</span>
                  <span>${formatINR(totals.grandTotal)}</span>
                </div>
                <span class="inline-flex items-center gap-1.5 text-sm font-bold">
                  Review Order
                  ${icon('arrowRight', 'w-4 h-4')}
                </span>
              </button>
            </div>
          ` : ''}
        `;
      }

      /* =====================================================================
         8. RENDERING: STAFF KDS & MANAGER PORTAL
         ===================================================================== */
      function renderStaffPortal() {
        const activeOrders = state.orders.filter(o => o.status !== 'Served');
        const pendingAlerts = state.serviceAlerts.filter(a => a.status === 'Pending');
        const todayRevenue = state.orders.reduce((s, o) => s + o.total, 0);
        const avgOrder = state.orders.length ? Math.round(todayRevenue / state.orders.length) : 0;
        const activeTables = new Set(activeOrders.map(o => o.tableNumber)).size;

        // Top selling breakdown
        const counts = {};
        state.orders.forEach(o => {
          o.items.forEach(i => {
            counts[i.name] = (counts[i.name] || 0) + i.qty;
          });
        });
        const topItems = Object.entries(counts)
          .sort((a, b) => b[1] - a[1])
          .slice(0, 5);
        const maxQty = topItems.length ? topItems[0][1] : 1;

        return `
          <header class="sticky top-0 z-40 bg-surface border-b border-border">
            <div class="max-w-[1440px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
              <div class="flex items-center gap-3">
                <button data-action="go-menu" class="btn-tap inline-flex items-center gap-1.5 px-3 py-1.5 bg-bg hover:bg-sage border border-border rounded-lg text-xs font-bold text-ink">
                  ${icon('arrowLeft', 'w-3.5 h-3.5')}
                  <span>Back to Menu</span>
                </button>
                <div class="hidden sm:block">
                  <h1 class="text-sm font-extrabold text-ink leading-tight">Staff Portal — KDS & Manager</h1>
                  <p class="text-[11px] text-muted">Juniper Floor & Kitchen Operations</p>
                </div>
              </div>
              <button data-action="reset-demo" class="btn-tap inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border text-xs font-semibold text-muted hover:text-ink hover:bg-bg">
                ${icon('rotateCcw', 'w-3.5 h-3.5')}
                <span class="hidden sm:inline">Reset Demo</span>
              </button>
            </div>
            <div class="max-w-[1440px] mx-auto px-4 sm:px-6 flex items-center gap-1 overflow-x-auto no-scrollbar border-t border-border/60">
              ${[
                { id: 'kds', label: 'Kitchen Display (KDS)', badge: activeOrders.length },
                { id: 'alerts', label: 'Service Alerts', badge: pendingAlerts.length },
                { id: 'menu', label: 'Menu & Stock', badge: 0 },
                { id: 'analytics', label: 'Bookings & Analytics', badge: state.reservations.length }
              ].map(tab => {
                const active = ui.staffTab === tab.id;
                return `
                  <button data-action="set-staff-tab" data-tab="${tab.id}" class="shrink-0 inline-flex items-center gap-1.5 px-3.5 py-3 text-xs font-bold border-b-2 transition-colors ${
                    active ? 'border-primary text-primary' : 'border-transparent text-muted hover:text-ink'
                  }">
                    <span>${tab.label}</span>
                    ${tab.badge > 0 ? `<span class="px-1.5 py-0.5 rounded-md text-[10px] font-bold tabular-nums ${active ? 'bg-primary text-white' : 'bg-sage text-primary'}">${tab.badge}</span>` : ''}
                  </button>
                `;
              }).join('')}
            </div>
          </header>

          <main class="max-w-[1440px] w-full mx-auto px-4 sm:px-6 py-6 flex-1">
            ${ui.staffTab === 'kds' ? `
              <div class="flex items-center justify-between mb-4">
                <h2 class="text-base font-extrabold text-ink">Active Kitchen Tickets (${activeOrders.length})</h2>
                <span class="text-xs font-medium text-muted">Total orders today: ${state.orders.length}</span>
              </div>
              ${state.orders.length === 0 ? `
                <div class="bg-surface border border-border rounded-2xl p-10 text-center text-sm text-muted">No orders in the queue.</div>
              ` : `
                <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                  ${state.orders.map(order => {
                    const nextStage = order.status === 'Placed' ? 'Preparing'
                      : order.status === 'Preparing' ? 'Ready'
                      : order.status === 'Ready' ? 'Served' : null;
                    const stageColor = order.status === 'Placed' ? 'bg-accent/15 text-accent'
                      : order.status === 'Preparing' ? 'bg-sage text-primary'
                      : order.status === 'Ready' ? 'bg-primary text-white'
                      : 'bg-bg text-muted';
                    return `
                      <div class="bg-surface border border-border rounded-2xl p-4 flex flex-col justify-between gap-4 shadow-card ${order.status === 'Served' ? 'opacity-65' : ''}">
                        <div>
                          <div class="flex items-start justify-between gap-2 pb-3 border-b border-border/70">
                            <div>
                              <div class="flex items-center gap-2">
                                <span class="text-base font-extrabold text-ink">${order.diningMode === 'Takeaway' ? 'Takeaway' : `Table ${escapeHtml(order.tableNumber)}`}</span>
                                <span class="text-[11px] font-bold bg-bg border border-border px-2 py-0.5 rounded-md tabular-nums">Round ${order.round}</span>
                              </div>
                              <p class="text-[11px] text-muted font-medium mt-0.5 tabular-nums">#${escapeHtml(order.id)} · ${elapsedMinutes(order.createdAt)}m elapsed</p>
                            </div>
                            <span class="text-[11px] font-bold px-2.5 py-1 rounded-full ${stageColor}">${escapeHtml(order.status)}</span>
                          </div>
                          <ul class="mt-3 space-y-2">
                            ${order.items.map(i => `
                              <li class="text-xs">
                                <div class="flex items-center gap-2 font-bold text-ink">
                                  <span class="tabular-nums bg-bg px-1.5 py-0.5 rounded text-[11px]">${i.qty}×</span>
                                  <span>${escapeHtml(i.name)}</span>
                                </div>
                                ${(i.customizations && i.customizations.length) ? `<p class="text-[11px] text-muted pl-7 mt-0.5">${escapeHtml(i.customizations.join(' · '))}</p>` : ''}
                                ${i.notes ? `<p class="text-[11px] text-accent font-medium pl-7 mt-0.5">Note: ${escapeHtml(i.notes)}</p>` : ''}
                              </li>
                            `).join('')}
                          </ul>
                        </div>
                        <div class="pt-3 border-t border-border/70 flex items-center justify-between gap-2">
                          <span class="text-xs font-extrabold text-ink tabular-nums">${formatINR(order.total)}</span>
                          ${nextStage ? `
                            <button data-action="advance-order" data-id="${escapeHtml(order.id)}" class="btn-tap px-3.5 py-2 bg-primary hover:bg-primary-hover text-white rounded-xl text-xs font-bold">
                              Mark ${nextStage}
                            </button>
                          ` : `<span class="text-xs font-semibold text-muted">Completed</span>`}
                        </div>
                      </div>
                    `;
                  }).join('')}
                </div>
              `}
            ` : ''}

            ${ui.staffTab === 'alerts' ? `
              <h2 class="text-base font-extrabold text-ink mb-4">Live Table Service Alerts</h2>
              ${state.serviceAlerts.length === 0 ? `
                <div class="bg-surface border border-border rounded-2xl p-10 text-center text-sm text-muted">No active waiter calls right now.</div>
              ` : `
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  ${state.serviceAlerts.map(a => `
                    <div class="bg-surface border border-border rounded-2xl p-4 flex flex-col justify-between gap-3 ${a.status === 'Resolved' ? 'opacity-60' : ''}">
                      <div>
                        <div class="flex items-center justify-between">
                          <span class="text-sm font-extrabold text-ink">${escapeHtml(a.tableLabel)}</span>
                          <span class="text-[11px] font-bold px-2 py-0.5 rounded-full ${a.status === 'Pending' ? 'bg-accent/15 text-accent' : 'bg-sage text-primary'}">${escapeHtml(a.status)}</span>
                        </div>
                        <p class="text-sm font-bold text-primary mt-2">${escapeHtml(a.typeLabel)}</p>
                        ${a.note ? `<p class="text-xs text-muted mt-1">"${escapeHtml(a.note)}"</p>` : ''}
                        <p class="text-[11px] text-muted mt-2 tabular-nums">${elapsedMinutes(a.createdAt)}m ago</p>
                      </div>
                      ${a.status === 'Pending' ? `
                        <button data-action="resolve-alert" data-id="${escapeHtml(a.id)}" class="btn-tap w-full py-2 bg-primary text-white rounded-xl text-xs font-bold">Mark Resolved</button>
                      ` : ''}
                    </div>
                  `).join('')}
                </div>
              `}
            ` : ''}

            ${ui.staffTab === 'menu' ? `
              <div class="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div>
                  <h2 class="text-base font-extrabold text-ink">Menu & Live Stock (${state.menu.length} items)</h2>
                  <p class="text-xs text-muted">Changes sync immediately with the diner QR menu.</p>
                </div>
                <button data-action="open-add-item" class="btn-tap inline-flex items-center gap-1.5 px-4 py-2 bg-primary hover:bg-primary-hover text-white rounded-xl text-xs font-bold">
                  ${icon('plus', 'w-3.5 h-3.5')} Add New Item
                </button>
              </div>
              <div class="bg-surface border border-border rounded-2xl overflow-hidden">
                <div class="overflow-x-auto">
                  <table class="w-full text-left text-xs">
                    <thead class="bg-bg border-b border-border text-muted uppercase tracking-wider font-bold text-[11px]">
                      <tr>
                        <th class="px-4 py-3">Item</th>
                        <th class="px-4 py-3">Category</th>
                        <th class="px-4 py-3">Price (₹)</th>
                        <th class="px-4 py-3 text-right">Stock</th>
                      </tr>
                    </thead>
                    <tbody class="divide-y divide-border/70">
                      ${state.menu.map(m => `
                        <tr class="hover:bg-bg/50">
                          <td class="px-4 py-3 font-bold text-ink">
                            <div class="flex items-center gap-2">
                              ${fssaiMarker(m.diet)}
                              <span>${escapeHtml(m.name)}</span>
                            </div>
                          </td>
                          <td class="px-4 py-3 text-muted font-medium">${escapeHtml(m.category)}</td>
                          <td class="px-4 py-3">
                            <input
                              type="number"
                              min="10"
                              value="${m.price}"
                              data-action="edit-price"
                              data-id="${m.id}"
                              class="w-24 h-8 px-2 bg-bg border border-border rounded-lg font-bold tabular-nums text-ink"
                            />
                          </td>
                          <td class="px-4 py-3 text-right">
                            <button data-action="toggle-stock" data-id="${m.id}" class="inline-flex items-center gap-2" aria-label="Toggle stock">
                              <span class="text-[11px] font-bold ${m.available ? 'text-veg' : 'text-muted'}">${m.available ? 'Available' : 'Sold Out'}</span>
                              <span class="switch-track ${m.available ? 'on' : ''}"><span class="switch-thumb"></span></span>
                            </button>
                          </td>
                        </tr>
                      `).join('')}
                    </tbody>
                  </table>
                </div>
              </div>
            ` : ''}

            ${ui.staffTab === 'analytics' ? `
              <div class="space-y-6">
                <!-- KPI Cards -->
                <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  ${[
                    { label: "Today's Revenue", val: formatINR(todayRevenue) },
                    { label: 'Total Orders', val: state.orders.length },
                    { label: 'Active Tables', val: activeTables },
                    { label: 'Avg Order Value', val: formatINR(avgOrder) }
                  ].map(k => `
                    <div class="bg-surface border border-border rounded-2xl p-4">
                      <p class="text-xs font-semibold text-muted">${k.label}</p>
                      <p class="text-2xl font-extrabold text-ink mt-1 tabular-nums">${k.val}</p>
                    </div>
                  `).join('')}
                </div>

                <!-- Top Selling Bars -->
                <div class="bg-surface border border-border rounded-2xl p-5">
                  <h3 class="text-sm font-extrabold text-ink mb-4">Top-Selling Items</h3>
                  ${topItems.length === 0 ? `<p class="text-xs text-muted">No sales data yet.</p>` : `
                    <div class="space-y-3">
                      ${topItems.map(([name, qty]) => `
                        <div>
                          <div class="flex justify-between text-xs font-semibold mb-1">
                            <span class="text-ink">${escapeHtml(name)}</span>
                            <span class="text-muted tabular-nums">${qty} sold</span>
                          </div>
                          <div class="h-2.5 bg-bg rounded-full overflow-hidden">
                            <div class="h-full bg-primary rounded-full" style="width:${Math.round((qty / maxQty) * 100)}%"></div>
                          </div>
                        </div>
                      `).join('')}
                    </div>
                  `}
                </div>

                <!-- Reservations -->
                <div class="bg-surface border border-border rounded-2xl p-5">
                  <h3 class="text-sm font-extrabold text-ink mb-4">Table Reservations (${state.reservations.length})</h3>
                  ${state.reservations.length === 0 ? `<p class="text-xs text-muted">No reservations yet.</p>` : `
                    <div class="space-y-3">
                      ${state.reservations.map(r => `
                        <div class="p-3.5 rounded-xl bg-bg border border-border flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                          <div>
                            <div class="flex items-center gap-2">
                              <span class="text-sm font-extrabold text-ink">${escapeHtml(r.name)}</span>
                              <span class="text-[11px] font-bold px-2 py-0.5 rounded-full bg-sage text-primary">${escapeHtml(r.status)}</span>
                            </div>
                            <p class="text-xs text-muted mt-1 tabular-nums">${escapeHtml(r.id)} · ${escapeHtml(r.date)} at ${escapeHtml(r.time)} · ${r.partySize} guests · ${escapeHtml(r.seating)}</p>
                            <p class="text-[11px] text-muted mt-0.5">${escapeHtml(r.phone)}</p>
                          </div>
                          <div class="flex items-center gap-1.5 shrink-0">
                            ${['Confirmed', 'Seated', 'Cancelled'].map(st => `
                              <button data-action="set-res-status" data-id="${escapeHtml(r.id)}" data-status="${st}" class="btn-tap px-2.5 py-1.5 rounded-lg text-[11px] font-bold border ${
                                r.status === st ? 'bg-primary text-white border-primary' : 'bg-surface text-ink border-border hover:bg-sage/50'
                              }">${st}</button>
                            `).join('')}
                          </div>
                        </div>
                      `).join('')}
                    </div>
                  `}
                </div>
              </div>
            ` : ''}
          </main>
        `;
      }

      /* =====================================================================
         9. RENDERING: MODALS & BOTTOM SHEETS
         ===================================================================== */
      let custState = null;

      function openCustomizerModal(menuId) {
        const item = state.menu.find(m => m.id === menuId);
        if (!item) return;
        custState = {
          item,
          size: 'Regular',
          pref: item.type === 'drink' ? 'Full Cream' : item.type === 'plate' ? 'Classic Sourdough' : null,
          level: item.type === 'drink' ? 'Regular Sweet' : item.type === 'plate' ? 'Medium Toast' : null,
          addons: [],
          makeCombo: false,
          notes: '',
          qty: 1
        };
        ui.modal = { type: 'customizer' };
        render();
      }

      function calcCustUnitPrice() {
        if (!custState) return 0;
        let price = custState.item.price;
        if (custState.size === 'Large') price += 50;
        const prefPrices = { 'Oat Milk': 40, 'Almond Milk': 45, 'Soy Milk': 35, 'Gluten-Free': 50 };
        if (custState.pref && prefPrices[custState.pref]) price += prefPrices[custState.pref];
        const addonPrices = {
          'Extra Espresso Shot': 45,
          'Whipped Cream': 35,
          'Hazelnut Syrup': 30,
          'Side Herbs Butter': 35,
          'Roasted Garlic Dip': 40
        };
        custState.addons.forEach(a => { price += addonPrices[a] || 0; });
        if (custState.makeCombo) price += 129;
        return price;
      }

      function renderModal() {
        const root = document.getElementById('modal-root');
        if (!ui.modal) {
          root.innerHTML = '';
          return;
        }

        const shell = (innerHtml, maxW = 'max-w-lg', extraCls = '') => `
          <div class="fixed inset-0 z-50 flex items-end md:items-center justify-center bg-ink/45 backdrop-blur-[2px] animate-fade" data-action="backdrop-close">
            <div class="w-full ${maxW} bg-surface rounded-t-3xl md:rounded-2xl shadow-sheet max-h-[90vh] flex flex-col overflow-hidden animate-sheet ${extraCls}" onclick="event.stopPropagation()">
              ${innerHtml}
            </div>
          </div>
        `;

        if (ui.modal.type === 'cart') {
          root.innerHTML = `
            <div class="fixed inset-0 z-50 flex justify-end bg-ink/45 backdrop-blur-[2px] animate-fade" data-action="backdrop-close">
              <div class="w-full max-w-md bg-surface h-full shadow-float flex flex-col animate-fade" onclick="event.stopPropagation()">
                <div class="flex justify-end px-3 pt-3">
                  <button data-action="close-modal" class="p-2 rounded-full hover:bg-bg text-ink">${icon('x', 'w-5 h-5')}</button>
                </div>
                <div class="flex-1 min-h-0">${renderCartPanelContent()}</div>
              </div>
            </div>
          `;
          return;
        }

        if (ui.modal.type === 'table') {
          const qrVal = `JUNIPER-TABLE-${state.tableNumber}`;
          root.innerHTML = shell(`
            <div class="px-5 py-4 border-b border-border flex items-center justify-between">
              <div>
                <h2 class="text-base font-extrabold text-ink">Table & Dining Mode</h2>
                <p class="text-xs text-muted">Update your table for accurate service</p>
              </div>
              <button data-action="close-modal" class="p-2 rounded-full hover:bg-bg">${icon('x', 'w-4 h-4')}</button>
            </div>
            <div class="p-5 overflow-y-auto space-y-5">
              <div class="grid grid-cols-2 gap-2 p-1 bg-bg rounded-xl border border-border">
                ${['Dine-In', 'Takeaway'].map(m => `
                  <button data-action="set-dining-mode" data-mode="${m}" class="btn-tap py-2 rounded-lg text-xs font-bold ${
                    state.diningMode === m ? 'bg-surface text-primary shadow-card border border-border' : 'text-muted'
                  }">${m}</button>
                `).join('')}
              </div>

              ${state.diningMode === 'Dine-In' ? `
                <div>
                  <p class="text-xs font-bold uppercase tracking-wider text-muted mb-2.5">Select Table Number</p>
                  <div class="grid grid-cols-6 gap-2">
                    ${Array.from({ length: 18 }, (_, i) => String(i + 1).padStart(2, '0')).map(num => `
                      <button data-action="set-table" data-num="${num}" class="btn-tap py-2 rounded-xl text-xs font-bold tabular-nums border ${
                        state.tableNumber === num ? 'bg-primary text-white border-primary' : 'bg-surface text-ink border-border hover:bg-sage/60'
                      }">${num}</button>
                    `).join('')}
                  </div>
                </div>

                <div class="bg-bg border border-border rounded-2xl p-4 flex flex-col items-center text-center gap-2">
                  <div class="p-3 bg-white rounded-xl border border-border">
                    ${generateQrSvg(qrVal)}
                  </div>
                  <p class="text-xs font-extrabold text-ink mt-1">Juniper · Table ${state.tableNumber}</p>
                  <p class="text-[11px] text-muted">Scan to open this exact table menu on another phone</p>
                </div>
              ` : `
                <div class="bg-bg border border-border rounded-2xl p-4 text-center space-y-1">
                  <p class="text-sm font-bold text-ink">Takeaway Counter Pickup</p>
                  <p class="text-xs text-muted">We will call your order token when ready at the espresso bar.</p>
                </div>
              `}
            </div>
            <div class="p-4 border-t border-border">
              <button data-action="close-modal" class="btn-tap w-full py-3 bg-primary text-white rounded-xl text-sm font-bold">Done</button>
            </div>
          `, 'max-w-md');
          return;
        }

        if (ui.modal.type === 'customizer' && custState) {
          const item = custState.item;
          const unitPrice = calcCustUnitPrice();
          const lineTotal = unitPrice * custState.qty;
          const isDrink = item.type === 'drink';
          const isPlate = item.type === 'plate';
          const addons = isDrink
            ? [{ name: 'Extra Espresso Shot', price: 45 }, { name: 'Whipped Cream', price: 35 }, { name: 'Hazelnut Syrup', price: 30 }]
            : [{ name: 'Side Herbs Butter', price: 35 }, { name: 'Roasted Garlic Dip', price: 40 }];

          root.innerHTML = shell(`
            <div class="px-5 py-4 border-b border-border flex items-start justify-between gap-3">
              <div>
                <div class="flex items-center gap-2">
                  ${fssaiMarker(item.diet)}
                  <h2 class="text-base font-extrabold text-ink">${escapeHtml(item.name)}</h2>
                </div>
                <p class="text-xs text-muted mt-1">${escapeHtml(item.desc)}</p>
              </div>
              <button data-action="close-modal" class="p-2 rounded-full hover:bg-bg shrink-0">${icon('x', 'w-4 h-4')}</button>
            </div>

            <div class="p-5 overflow-y-auto space-y-5">
              <!-- Portion Size -->
              ${(isDrink || isPlate) ? `
                <div>
                  <p class="text-xs font-bold uppercase tracking-wider text-muted mb-2">Portion / Size</p>
                  <div class="grid grid-cols-2 gap-2">
                    ${[{ l: 'Regular', p: 0 }, { l: 'Large', p: 50 }].map(s => `
                      <button data-action="cust-size" data-val="${s.l}" class="btn-tap px-3 py-2.5 rounded-xl border text-xs font-bold flex justify-between items-center ${
                        custState.size === s.l ? 'bg-sage/60 border-primary/40 text-primary' : 'bg-surface border-border text-ink'
                      }">
                        <span>${s.l}</span>
                        <span class="tabular-nums">${s.p ? `+₹${s.p}` : 'Included'}</span>
                      </button>
                    `).join('')}
                  </div>
                </div>
              ` : ''}

              <!-- Milk / Bread Pref -->
              ${isDrink ? `
                <div>
                  <p class="text-xs font-bold uppercase tracking-wider text-muted mb-2">Milk Choice</p>
                  <div class="grid grid-cols-2 gap-2">
                    ${[{ l: 'Full Cream', p: 0 }, { l: 'Oat Milk', p: 40 }, { l: 'Almond Milk', p: 45 }, { l: 'Soy Milk', p: 35 }].map(m => `
                      <button data-action="cust-pref" data-val="${m.l}" class="btn-tap px-3 py-2.5 rounded-xl border text-xs font-semibold flex justify-between items-center ${
                        custState.pref === m.l ? 'bg-sage/60 border-primary/40 text-primary' : 'bg-surface border-border text-ink'
                      }">
                        <span>${m.l}</span>
                        <span class="tabular-nums text-[11px]">${m.p ? `+₹${m.p}` : 'Free'}</span>
                      </button>
                    `).join('')}
                  </div>
                </div>
                <div>
                  <p class="text-xs font-bold uppercase tracking-wider text-muted mb-2">Sweetness / Ice</p>
                  <div class="grid grid-cols-3 gap-2">
                    ${['Less Sweet', 'Regular Sweet', 'Less Ice'].map(lvl => `
                      <button data-action="cust-level" data-val="${lvl}" class="btn-tap py-2 rounded-xl border text-[11px] font-bold ${
                        custState.level === lvl ? 'bg-primary text-white border-primary' : 'bg-surface border-border text-ink'
                      }">${lvl}</button>
                    `).join('')}
                  </div>
                </div>
              ` : ''}

              ${isPlate ? `
                <div>
                  <p class="text-xs font-bold uppercase tracking-wider text-muted mb-2">Bread Preference</p>
                  <div class="grid grid-cols-2 gap-2">
                    ${[{ l: 'Classic Sourdough', p: 0 }, { l: 'Gluten-Free', p: 50 }].map(m => `
                      <button data-action="cust-pref" data-val="${m.l}" class="btn-tap px-3 py-2.5 rounded-xl border text-xs font-semibold flex justify-between items-center ${
                        custState.pref === m.l ? 'bg-sage/60 border-primary/40 text-primary' : 'bg-surface border-border text-ink'
                      }">
                        <span>${m.l}</span>
                        <span class="tabular-nums text-[11px]">${m.p ? `+₹${m.p}` : 'Free'}</span>
                      </button>
                    `).join('')}
                  </div>
                </div>
                <div>
                  <p class="text-xs font-bold uppercase tracking-wider text-muted mb-2">Toast Level</p>
                  <div class="grid grid-cols-3 gap-2">
                    ${['Light Toast', 'Medium Toast', 'Crisp Toast'].map(lvl => `
                      <button data-action="cust-level" data-val="${lvl}" class="btn-tap py-2 rounded-xl border text-[11px] font-bold ${
                        custState.level === lvl ? 'bg-primary text-white border-primary' : 'bg-surface border-border text-ink'
                      }">${lvl}</button>
                    `).join('')}
                  </div>
                </div>
              ` : ''}

              <!-- Add-ons -->
              <div>
                <p class="text-xs font-bold uppercase tracking-wider text-muted mb-2">Optional Add-ons</p>
                <div class="space-y-1.5">
                  ${addons.map(a => {
                    const checked = custState.addons.includes(a.name);
                    return `
                      <button data-action="cust-addon" data-val="${escapeHtml(a.name)}" class="btn-tap w-full px-3 py-2.5 rounded-xl border flex items-center justify-between text-xs font-semibold ${
                        checked ? 'bg-sage/60 border-primary/40 text-primary' : 'bg-surface border-border text-ink'
                      }">
                        <span>${escapeHtml(a.name)}</span>
                        <span class="tabular-nums font-bold">+₹${a.price}</span>
                      </button>
                    `;
                  }).join('')}
                </div>
              </div>

              <!-- Make It a Combo Upsell -->
              ${isDrink ? `
                <button data-action="cust-toggle-combo" class="btn-tap w-full p-3.5 rounded-2xl border text-left flex items-center justify-between gap-3 ${
                  custState.makeCombo ? 'bg-sage border-primary/40' : 'bg-bg border-border'
                }">
                  <div>
                    <span class="text-[10px] font-extrabold uppercase tracking-wider text-accent">Make It a Combo</span>
                    <p class="text-xs font-bold text-ink mt-0.5">Add Brown Butter Croissant</p>
                    <p class="text-[11px] text-muted tabular-nums">Save ₹51 · <span class="line-through">₹180</span> → +₹129</p>
                  </div>
                  <span class="w-5 h-5 rounded-md border flex items-center justify-center shrink-0 ${custState.makeCombo ? 'bg-primary border-primary text-white' : 'border-muted/50 bg-white'}">
                    ${custState.makeCombo ? icon('check', 'w-3.5 h-3.5') : ''}
                  </span>
                </button>
              ` : ''}

              <!-- Kitchen Notes -->
              <div>
                <label class="text-xs font-bold uppercase tracking-wider text-muted block mb-1.5">Kitchen Notes</label>
                <input id="cust-notes-input" type="text" value="${escapeHtml(custState.notes)}" placeholder="Less sweet, serve together, extra napkins..." class="w-full h-10 px-3 bg-bg border border-border rounded-xl text-xs text-ink" />
              </div>
            </div>

            <!-- Sticky Footer -->
            <div class="p-4 border-t border-border flex items-center gap-3 bg-surface">
              <div class="inline-flex items-center border border-border rounded-xl bg-bg overflow-hidden">
                <button data-action="cust-qty" data-delta="-1" class="btn-tap px-3 py-3 hover:bg-sage">${icon('minus', 'w-4 h-4')}</button>
                <span class="px-3 text-sm font-extrabold tabular-nums">${custState.qty}</span>
                <button data-action="cust-qty" data-delta="1" class="btn-tap px-3 py-3 hover:bg-sage">${icon('plus', 'w-4 h-4')}</button>
              </div>
              <button data-action="cust-confirm" class="btn-tap flex-1 py-3 px-4 bg-primary hover:bg-primary-hover text-white rounded-xl text-sm font-bold flex items-center justify-between tabular-nums">
                <span>Add to Order</span>
                <span>${formatINR(lineTotal)}</span>
              </button>
            </div>
          `, 'max-w-lg');
          return;
        }

        if (ui.modal.type === 'orders') {
          const tableOrders = getCurrentTableOrders();
          const totalBill = tableOrders.reduce((s, o) => s + o.total, 0);
          const perPerson = Math.ceil(totalBill / Math.max(1, ui.splitCount));
          const steps = ['Placed', 'Preparing', 'Ready', 'Served'];

          root.innerHTML = shell(`
            <div class="px-5 py-4 border-b border-border flex items-center justify-between">
              <div>
                <h2 class="text-base font-extrabold text-ink">Active Table Orders</h2>
                <p class="text-xs text-muted">${state.diningMode === 'Takeaway' ? 'Takeaway' : `Table ${state.tableNumber}`} · ${tableOrders.length} ${tableOrders.length === 1 ? 'round' : 'rounds'}</p>
              </div>
              <button data-action="close-modal" class="p-2 rounded-full hover:bg-bg">${icon('x', 'w-4 h-4')}</button>
            </div>
            <div class="p-5 overflow-y-auto space-y-4">
              ${tableOrders.length === 0 ? `
                <div class="py-10 text-center space-y-2">
                  <p class="text-sm font-bold text-ink">No orders placed yet</p>
                  <p class="text-xs text-muted">Browse the menu and send your first round to the kitchen.</p>
                  <button data-action="close-modal" class="btn-tap mt-2 px-4 py-2 bg-primary text-white rounded-xl text-xs font-bold">Browse Menu</button>
                </div>
              ` : `
                ${tableOrders.map(order => {
                  const activeIdx = steps.indexOf(order.status);
                  return `
                    <div class="bg-bg border border-border rounded-2xl p-4 space-y-3">
                      <div class="flex items-start justify-between">
                        <div>
                          <p class="text-sm font-extrabold text-ink tabular-nums">#${escapeHtml(order.id)} · Round ${order.round}</p>
                          <p class="text-[11px] text-muted tabular-nums">${elapsedMinutes(order.createdAt)}m elapsed · Est. ${order.prepEstimate} min</p>
                        </div>
                        <span class="text-[11px] font-bold px-2.5 py-1 rounded-full bg-sage text-primary">${escapeHtml(order.status)}</span>
                      </div>
                      <!-- 4-step tracker -->
                      <div class="grid grid-cols-4 gap-1.5 pt-1">
                        ${steps.map((st, idx) => `
                          <div class="text-center">
                            <div class="h-1.5 rounded-full ${idx <= activeIdx ? 'bg-primary' : 'bg-border'}"></div>
                            <span class="text-[10px] font-semibold mt-1 block ${idx <= activeIdx ? 'text-primary' : 'text-muted'}">${st}</span>
                          </div>
                        `).join('')}
                      </div>
                      <ul class="pt-2 border-t border-border/70 space-y-1.5">
                        ${order.items.map(i => `
                          <li class="flex justify-between text-xs">
                            <span class="text-ink font-medium">${i.qty}× ${escapeHtml(i.name)}</span>
                            <span class="font-bold text-ink tabular-nums">${formatINR(i.unitPrice * i.qty)}</span>
                          </li>
                        `).join('')}
                      </ul>
                    </div>
                  `;
                }).join('')}

                <!-- Split Bill Calculator -->
                <div class="bg-surface border border-border rounded-2xl p-4 space-y-3">
                  <div class="flex items-center justify-between">
                    <span class="text-xs font-extrabold text-ink flex items-center gap-1.5">${icon('users', 'w-4 h-4 text-primary')} Split Bill Calculator</span>
                    <div class="inline-flex items-center border border-border rounded-lg bg-bg">
                      <button data-action="split-dec" class="btn-tap px-2 py-1 hover:bg-sage">${icon('minus', 'w-3 h-3')}</button>
                      <span class="px-2.5 text-xs font-bold tabular-nums">${ui.splitCount}</span>
                      <button data-action="split-inc" class="btn-tap px-2 py-1 hover:bg-sage">${icon('plus', 'w-3 h-3')}</button>
                    </div>
                  </div>
                  <div class="flex items-center justify-between pt-2 border-t border-border/70 text-xs tabular-nums">
                    <span class="text-muted">Total incl. GST & tip: <strong class="text-ink">${formatINR(totalBill)}</strong></span>
                    <span class="text-sm font-extrabold text-primary">${formatINR(perPerson)} / person</span>
                  </div>
                </div>
              `}
            </div>
            ${tableOrders.length > 0 ? `
              <div class="p-4 border-t border-border grid grid-cols-2 gap-2.5 bg-surface">
                <button data-action="open-invoice" class="btn-tap py-3 border border-border rounded-xl text-xs font-bold text-ink hover:bg-bg inline-flex items-center justify-center gap-1.5">
                  ${icon('printer', 'w-3.5 h-3.5')} Tax Invoice
                </button>
                <button data-action="close-modal" class="btn-tap py-3 bg-primary text-white rounded-xl text-xs font-bold">
                  Order More Items
                </button>
              </div>
            ` : ''}
          `, 'max-w-lg');
          return;
        }

        if (ui.modal.type === 'invoice') {
          const tableOrders = getCurrentTableOrders();
          const subtotal = tableOrders.reduce((s, o) => s + o.subtotal, 0);
          const discount = tableOrders.reduce((s, o) => s + (o.discount || 0), 0);
          const cgst = tableOrders.reduce((s, o) => s + o.cgst, 0);
          const sgst = tableOrders.reduce((s, o) => s + o.sgst, 0);
          const tip = tableOrders.reduce((s, o) => s + (o.tip || 0), 0);
          const total = tableOrders.reduce((s, o) => s + o.total, 0);

          root.innerHTML = shell(`
            <div id="printable-invoice" class="p-6 space-y-4 text-xs">
              <div class="flex items-start justify-between border-b border-border pb-4">
                <div>
                  <p class="font-wordmark text-2xl font-semibold text-primary">Juniper</p>
                  <p class="text-[11px] text-muted">Coffee, Kitchen & Good Days</p>
                  <p class="text-[11px] text-muted mt-1">GSTIN: 23AAACJ9012K1Z4</p>
                </div>
                <div class="text-right tabular-nums">
                  <p class="font-extrabold text-ink">TAX INVOICE</p>
                  <p class="text-muted">INV-${Date.now().toString().slice(-6)}</p>
                  <p class="text-muted">${state.diningMode === 'Takeaway' ? 'Takeaway' : `Table ${state.tableNumber}`}</p>
                </div>
              </div>
              <div class="space-y-1.5 border-b border-border pb-4 tabular-nums">
                ${tableOrders.flatMap(o => o.items).map(i => `
                  <div class="flex justify-between">
                    <span class="text-ink">${i.qty}× ${escapeHtml(i.name)}</span>
                    <span class="font-semibold">${formatINR(i.unitPrice * i.qty)}</span>
                  </div>
                `).join('')}
              </div>
              <div class="space-y-1 tabular-nums">
                <div class="flex justify-between text-muted"><span>Subtotal</span><span>${formatINR(subtotal)}</span></div>
                ${discount > 0 ? `<div class="flex justify-between text-veg"><span>Discount</span><span>-${formatINR(discount)}</span></div>` : ''}
                <div class="flex justify-between text-muted"><span>CGST (2.5%)</span><span>${formatINR(cgst)}</span></div>
                <div class="flex justify-between text-muted"><span>SGST (2.5%)</span><span>${formatINR(sgst)}</span></div>
                ${tip > 0 ? `<div class="flex justify-between text-muted"><span>Tip</span><span>${formatINR(tip)}</span></div>` : ''}
                <div class="flex justify-between text-sm font-extrabold text-ink pt-2 border-t border-border"><span>Total Payable</span><span>${formatINR(total)}</span></div>
              </div>
              <div class="no-print pt-3 flex gap-2">
                <button data-action="close-modal" class="btn-tap flex-1 py-2.5 border border-border rounded-xl font-bold text-ink">Close</button>
                <button data-action="print-invoice" class="btn-tap flex-1 py-2.5 bg-primary text-white rounded-xl font-bold inline-flex items-center justify-center gap-1.5">${icon('printer', 'w-3.5 h-3.5')} Print</button>
              </div>
            </div>
          `, 'max-w-md');
          return;
        }

        if (ui.modal.type === 'staffCall') {
          const tableLabel = state.diningMode === 'Takeaway' ? 'Takeaway' : `Table ${state.tableNumber}`;
          const myAlerts = state.serviceAlerts.filter(a => a.tableLabel === tableLabel && a.status === 'Pending');

          root.innerHTML = shell(`
            <div class="px-5 py-4 border-b border-border flex items-center justify-between">
              <div>
                <h2 class="text-base font-extrabold text-ink">Call Staff · ${escapeHtml(tableLabel)}</h2>
                <p class="text-xs text-muted">One tap sends a discreet alert to our floor team</p>
              </div>
              <button data-action="close-modal" class="p-2 rounded-full hover:bg-bg">${icon('x', 'w-4 h-4')}</button>
            </div>
            <div class="p-5 overflow-y-auto space-y-4">
              <div class="grid grid-cols-2 gap-2.5">
                ${SERVICE_REQUEST_TYPES.map(req => `
                  <button data-action="send-staff-call" data-id="${req.id}" class="btn-tap p-3.5 rounded-2xl border border-border bg-bg hover:bg-sage/60 hover:border-primary/30 text-left space-y-1.5">
                    <div class="w-8 h-8 rounded-xl bg-white border border-border flex items-center justify-center text-primary">
                      ${icon(req.icon, 'w-4 h-4')}
                    </div>
                    <p class="text-xs font-bold text-ink leading-tight">${escapeHtml(req.label)}</p>
                    <p class="text-[11px] text-muted leading-tight">${escapeHtml(req.desc)}</p>
                  </button>
                `).join('')}
              </div>
              <input id="staff-call-note" type="text" placeholder="Optional quick note (e.g., 2 warm glasses)" class="w-full h-10 px-3 bg-bg border border-border rounded-xl text-xs text-ink" />
              ${myAlerts.length > 0 ? `
                <div class="bg-sage/60 border border-primary/20 rounded-xl p-3 space-y-1">
                  <p class="text-[11px] font-bold uppercase tracking-wider text-primary">Active Request Status</p>
                  ${myAlerts.map(a => `<p class="text-xs font-semibold text-ink">${escapeHtml(a.typeLabel)} — Staff notified</p>`).join('')}
                </div>
              ` : ''}
            </div>
          `, 'max-w-md');
          return;
        }

        if (ui.modal.type === 'reserve') {
          const today = new Date().toISOString().split('T')[0];
          root.innerHTML = shell(`
            <div class="px-5 py-4 border-b border-border flex items-center justify-between">
              <div>
                <h2 class="text-base font-extrabold text-ink">Reserve a Table</h2>
                <p class="text-xs text-muted">Instant confirmation at Juniper</p>
              </div>
              <button data-action="close-modal" class="p-2 rounded-full hover:bg-bg">${icon('x', 'w-4 h-4')}</button>
            </div>
            <form id="reserve-form" class="p-5 overflow-y-auto space-y-3.5 text-xs">
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label class="font-bold text-muted block mb-1">Guest Name</label>
                  <input required name="name" type="text" placeholder="Full name" class="w-full h-10 px-3 bg-bg border border-border rounded-xl text-ink" />
                </div>
                <div>
                  <label class="font-bold text-muted block mb-1">Phone</label>
                  <input required name="phone" type="tel" placeholder="+91 98XXX XXXXX" class="w-full h-10 px-3 bg-bg border border-border rounded-xl text-ink" />
                </div>
              </div>
              <div class="grid grid-cols-2 gap-3">
                <div>
                  <label class="font-bold text-muted block mb-1">Date</label>
                  <input required name="date" type="date" value="${today}" class="w-full h-10 px-3 bg-bg border border-border rounded-xl text-ink" />
                </div>
                <div>
                  <label class="font-bold text-muted block mb-1">Party Size</label>
                  <select name="partySize" class="w-full h-10 px-3 bg-bg border border-border rounded-xl text-ink font-semibold">
                    ${[1,2,3,4,5,6,7,8].map(n => `<option value="${n}" ${n === 2 ? 'selected' : ''}>${n} ${n === 1 ? 'Guest' : 'Guests'}</option>`).join('')}
                  </select>
                </div>
              </div>
              <div>
                <label class="font-bold text-muted block mb-1.5">Time Slot</label>
                <div class="grid grid-cols-4 gap-1.5">
                  ${['10:00 AM', '12:00 PM', '2:00 PM', '4:30 PM', '6:00 PM', '7:30 PM', '8:30 PM', '9:00 PM'].map((t, idx) => `
                    <label class="cursor-pointer">
                      <input type="radio" name="time" value="${t}" ${idx === 5 ? 'checked' : ''} class="peer sr-only" />
                      <span class="block text-center py-2 rounded-lg border border-border bg-surface text-[11px] font-bold peer-checked:bg-primary peer-checked:text-white peer-checked:border-primary">${t}</span>
                    </label>
                  `).join('')}
                </div>
              </div>
              <div>
                <label class="font-bold text-muted block mb-1.5">Seating Preference</label>
                <select name="seating" class="w-full h-10 px-3 bg-bg border border-border rounded-xl text-ink font-semibold">
                  <option>Indoor Main</option>
                  <option>Courtyard Garden</option>
                  <option>Quiet Corner</option>
                </select>
              </div>
              <button type="submit" class="btn-tap w-full py-3 bg-primary hover:bg-primary-hover text-white rounded-xl text-sm font-bold mt-2">
                Confirm Reservation
              </button>
            </form>
          `, 'max-w-lg');
          return;
        }

        if (ui.modal.type === 'addItem') {
          root.innerHTML = shell(`
            <div class="px-5 py-4 border-b border-border flex items-center justify-between">
              <h2 class="text-base font-extrabold text-ink">Add New Menu Item</h2>
              <button data-action="close-modal" class="p-2 rounded-full hover:bg-bg">${icon('x', 'w-4 h-4')}</button>
            </div>
            <form id="add-item-form" class="p-5 overflow-y-auto space-y-3 text-xs">
              <div>
                <label class="font-bold text-muted block mb-1">Item Name</label>
                <input required name="name" type="text" placeholder="e.g., Cardamom Cold Brew" class="w-full h-10 px-3 bg-bg border border-border rounded-xl text-ink" />
              </div>
              <div class="grid grid-cols-2 gap-3">
                <div>
                  <label class="font-bold text-muted block mb-1">Category</label>
                  <select name="category" class="w-full h-10 px-3 bg-bg border border-border rounded-xl text-ink font-semibold">
                    ${CATEGORIES.filter(c => c !== 'All').map(c => `<option>${escapeHtml(c)}</option>`).join('')}
                  </select>
                </div>
                <div>
                  <label class="font-bold text-muted block mb-1">Price (₹)</label>
                  <input required name="price" type="number" min="20" value="220" class="w-full h-10 px-3 bg-bg border border-border rounded-xl text-ink font-bold tabular-nums" />
                </div>
              </div>
              <div class="grid grid-cols-2 gap-3">
                <div>
                  <label class="font-bold text-muted block mb-1">Dietary</label>
                  <select name="diet" class="w-full h-10 px-3 bg-bg border border-border rounded-xl text-ink font-semibold">
                    <option value="veg">Veg</option>
                    <option value="egg">Contains Egg</option>
                  </select>
                </div>
                <div>
                  <label class="font-bold text-muted block mb-1">Prep Time (min)</label>
                  <input name="prepTime" type="number" min="1" value="5" class="w-full h-10 px-3 bg-bg border border-border rounded-xl text-ink font-bold tabular-nums" />
                </div>
              </div>
              <div>
                <label class="font-bold text-muted block mb-1">Short Description</label>
                <input required name="desc" type="text" placeholder="Crisp 1-line description" class="w-full h-10 px-3 bg-bg border border-border rounded-xl text-ink" />
              </div>
              <button type="submit" class="btn-tap w-full py-3 bg-primary text-white rounded-xl text-sm font-bold mt-2">Save to Menu</button>
            </form>
          `, 'max-w-md');
          return;
        }
      }

      /* =====================================================================
         10. MAIN RENDER
         ===================================================================== */
      function render() {
        const app = document.getElementById('app');
        app.innerHTML = ui.view === 'staff' ? renderStaffPortal() : renderDinerView();
        renderModal();
        renderToast();
      }

      /* =====================================================================
         11. EVENT DELEGATION
         ===================================================================== */
      document.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-action]');
        if (!btn) return;
        const action = btn.dataset.action;

        if (action === 'backdrop-close' || action === 'close-modal') {
          ui.modal = null;
          render();
          return;
        }
        if (action === 'go-menu') {
          ui.view = 'menu';
          ui.modal = null;
          render();
          return;
        }
        if (action === 'open-staff-portal') {
          ui.view = 'staff';
          ui.modal = null;
          render();
          return;
        }
        if (action === 'open-table-modal') {
          ui.modal = { type: 'table' };
          render();
          return;
        }
        if (action === 'open-staff-call') {
          ui.modal = { type: 'staffCall' };
          render();
          return;
        }
        if (action === 'open-orders') {
          ui.modal = { type: 'orders' };
          render();
          return;
        }
        if (action === 'open-invoice') {
          ui.modal = { type: 'invoice' };
          render();
          return;
        }
        if (action === 'print-invoice') {
          window.print();
          return;
        }
        if (action === 'open-reserve') {
          ui.modal = { type: 'reserve' };
          render();
          return;
        }
        if (action === 'open-cart-drawer') {
          ui.modal = { type: 'cart' };
          render();
          return;
        }
        if (action === 'focus-search') {
          const inp = document.getElementById('menu-search-input');
          if (inp) {
            inp.focus();
            inp.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
          return;
        }
        if (action === 'clear-search') {
          ui.searchQuery = '';
          render();
          return;
        }
        if (action === 'reset-filters') {
          ui.activeCategory = 'All';
          ui.activeFilter = 'all';
          ui.searchQuery = '';
          render();
          return;
        }
        if (action === 'set-category') {
          ui.activeCategory = btn.dataset.category;
          render();
          return;
        }
        if (action === 'set-filter') {
          ui.activeFilter = btn.dataset.filter;
          render();
          return;
        }
        if (action === 'quick-add') {
          quickAddItem(btn.dataset.id);
          return;
        }
        if (action === 'quick-dec') {
          quickDecrementItem(btn.dataset.id);
          return;
        }
        if (action === 'cart-inc') {
          updateCartItemQty(btn.dataset.key, 1);
          return;
        }
        if (action === 'cart-dec') {
          updateCartItemQty(btn.dataset.key, -1);
          return;
        }
        if (action === 'remove-cart-item') {
          removeCartItem(btn.dataset.key);
          return;
        }
        if (action === 'apply-promo') {
          applyPromo(btn.dataset.code);
          return;
        }
        if (action === 'apply-promo-input') {
          const inp = document.getElementById('promo-input');
          applyPromo(inp ? inp.value : '');
          return;
        }
        if (action === 'set-tip') {
          state.tipOption = btn.dataset.tip;
          saveState();
          render();
          return;
        }
        if (action === 'set-payment') {
          state.paymentMode = btn.dataset.mode;
          saveState();
          render();
          return;
        }
        if (action === 'place-order') {
          placeOrder();
          return;
        }
        if (action === 'set-dining-mode') {
          state.diningMode = btn.dataset.mode;
          saveState();
          render();
          return;
        }
        if (action === 'set-table') {
          state.tableNumber = btn.dataset.num;
          saveState();
          render();
          return;
        }
        if (action === 'open-customizer') {
          openCustomizerModal(btn.dataset.id);
          return;
        }
        if (action === 'cust-size' && custState) {
          custState.size = btn.dataset.val;
          render();
          return;
        }
        if (action === 'cust-pref' && custState) {
          custState.pref = btn.dataset.val;
          render();
          return;
        }
        if (action === 'cust-level' && custState) {
          custState.level = btn.dataset.val;
          render();
          return;
        }
        if (action === 'cust-addon' && custState) {
          const val = btn.dataset.val;
          if (custState.addons.includes(val)) {
            custState.addons = custState.addons.filter(a => a !== val);
          } else {
            custState.addons.push(val);
          }
          render();
          return;
        }
        if (action === 'cust-toggle-combo' && custState) {
          custState.makeCombo = !custState.makeCombo;
          render();
          return;
        }
        if (action === 'cust-qty' && custState) {
          const d = parseInt(btn.dataset.delta, 10);
          custState.qty = Math.max(1, custState.qty + d);
          render();
          return;
        }
        if (action === 'cust-confirm' && custState) {
          const notesEl = document.getElementById('cust-notes-input');
          const notes = notesEl ? notesEl.value.trim() : '';
          const tags = [];
          if (custState.size && custState.size !== 'Regular') tags.push(custState.size);
          if (custState.pref) tags.push(custState.pref);
          if (custState.level) tags.push(custState.level);
          custState.addons.forEach(a => tags.push(a));
          if (custState.makeCombo) tags.push('+ Croissant Combo');
          const unitPrice = calcCustUnitPrice();
          const cartKey = `${custState.item.id}::${tags.join('|')}::${notes}`;
          const existing = state.cart.find(c => c.cartKey === cartKey);
          if (existing) {
            existing.qty += custState.qty;
          } else {
            state.cart.push({
              cartKey,
              id: custState.item.id,
              name: custState.item.name,
              diet: custState.item.diet,
              unitPrice,
              qty: custState.qty,
              customizations: tags,
              notes
            });
          }
          saveState();
          showToast(`Added ${custState.item.name}`);
          custState = null;
          ui.modal = null;
          render();
          return;
        }
        if (action === 'split-dec') {
          ui.splitCount = Math.max(1, ui.splitCount - 1);
          render();
          return;
        }
        if (action === 'split-inc') {
          ui.splitCount = Math.min(8, ui.splitCount + 1);
          render();
          return;
        }
        if (action === 'send-staff-call') {
          const req = SERVICE_REQUEST_TYPES.find(r => r.id === btn.dataset.id);
          if (!req) return;
          const noteEl = document.getElementById('staff-call-note');
          const tableLabel = state.diningMode === 'Takeaway' ? 'Takeaway' : `Table ${state.tableNumber}`;
          state.serviceAlerts.unshift({
            id: 'ALT-' + Date.now().toString().slice(-4),
            tableLabel,
            typeLabel: req.label,
            note: noteEl ? noteEl.value.trim() : '',
            status: 'Pending',
            createdAt: Date.now()
          });
          saveState();
          showToast(`Staff notified: ${req.label}`);
          render();
          return;
        }
        if (action === 'set-staff-tab') {
          ui.staffTab = btn.dataset.tab;
          render();
          return;
        }
        if (action === 'advance-order') {
          const order = state.orders.find(o => o.id === btn.dataset.id);
          if (!order) return;
          const next = { Placed: 'Preparing', Preparing: 'Ready', Ready: 'Served' };
          if (next[order.status]) order.status = next[order.status];
          saveState();
          showToast(`#${order.id} marked ${order.status}`);
          render();
          return;
        }
        if (action === 'resolve-alert') {
          const alert = state.serviceAlerts.find(a => a.id === btn.dataset.id);
          if (alert) alert.status = 'Resolved';
          saveState();
          showToast('Service alert resolved');
          render();
          return;
        }
        if (action === 'toggle-stock') {
          const item = state.menu.find(m => m.id === btn.dataset.id);
          if (item) {
            item.available = !item.available;
            saveState();
            showToast(`${item.name}: ${item.available ? 'Available' : 'Sold Out'}`);
            render();
          }
          return;
        }
        if (action === 'open-add-item') {
          ui.modal = { type: 'addItem' };
          render();
          return;
        }
        if (action === 'set-res-status') {
          const r = state.reservations.find(x => x.id === btn.dataset.id);
          if (r) {
            r.status = btn.dataset.status;
            saveState();
            showToast(`Reservation ${r.status}`);
            render();
          }
          return;
        }
        if (action === 'reset-demo') {
          state = createSeedState();
          saveState();
          showToast('Demo state reset');
          render();
          return;
        }
      });

      // Debounced search input
      let searchTimer = null;
      document.addEventListener('input', (e) => {
        if (e.target && e.target.id === 'menu-search-input') {
          const val = e.target.value;
          clearTimeout(searchTimer);
          searchTimer = setTimeout(() => {
            ui.searchQuery = val;
            const pos = e.target.selectionStart;
            render();
            const newInp = document.getElementById('menu-search-input');
            if (newInp) {
              newInp.focus();
              try { newInp.setSelectionRange(pos, pos); } catch (err) {}
            }
          }, 120);
        }
        if (e.target && e.target.id === 'cust-notes-input' && custState) {
          custState.notes = e.target.value;
        }
      });

      // Inline price edits in Staff Menu Manager
      document.addEventListener('change', (e) => {
        if (e.target && e.target.dataset.action === 'edit-price') {
          const item = state.menu.find(m => m.id === e.target.dataset.id);
          const p = parseInt(e.target.value, 10);
          if (item && !isNaN(p) && p > 0) {
            item.price = p;
            saveState();
            showToast(`Updated ${item.name} to ${formatINR(p)}`);
          }
        }
      });

      // Form submissions (Reservations + Add New Item)
      document.addEventListener('submit', (e) => {
        if (e.target && e.target.id === 'reserve-form') {
          e.preventDefault();
          const fd = new FormData(e.target);
          const id = 'RSV-' + (402 + state.reservations.length);
          state.reservations.unshift({
            id,
            name: String(fd.get('name')).trim(),
            phone: String(fd.get('phone')).trim(),
            date: String(fd.get('date')),
            time: String(fd.get('time')),
            partySize: parseInt(fd.get('partySize'), 10) || 2,
            seating: String(fd.get('seating')),
            status: 'Confirmed',
            createdAt: Date.now()
          });
          saveState();
          ui.modal = null;
          showToast(`Reservation ${id} confirmed`);
          render();
        }
        if (e.target && e.target.id === 'add-item-form') {
          e.preventDefault();
          const fd = new FormData(e.target);
          const name = String(fd.get('name')).trim();
          const id = name.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '-' + Date.now().toString().slice(-3);
          const category = String(fd.get('category'));
          state.menu.unshift({
            id,
            name,
            category,
            price: parseInt(fd.get('price'), 10) || 200,
            diet: String(fd.get('diet')),
            bestseller: false,
            prepTime: parseInt(fd.get('prepTime'), 10) || 5,
            calories: 210,
            available: true,
            type: category.includes('Plate') ? 'plate' : category.includes('Bakery') ? 'bakery' : 'drink',
            desc: String(fd.get('desc')).trim(),
            image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80'
          });
          saveState();
          ui.modal = null;
          showToast(`Added ${name} to menu`);
          render();
        }
      });

      // Keyboard Escape to close modals
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && ui.modal) {
          ui.modal = null;
          render();
        }
      });

      // Initial Boot
      render();
    })();
