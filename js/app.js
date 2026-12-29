/* ============================================================
   BHUNZA™ — Interactive Storefront Logic
   Filtering, Nutrition Label Modal, Cart Drawer, Promo Codes,
   Checkout with WhatsApp / Email Order Dispatch & B2B Form
   ============================================================ */

(function () {
  'use strict';

  const STORAGE_KEY = 'bhunza_cart_v1';
  const PROMO_KEY = 'bhunza_promo_v1';

  const PROMO_CODES = {
    CRUNCH10: { type: 'percent', value: 10, minOrder: 0, label: '10% off launch code' },
    FIRST50: { type: 'flat', value: 50, minOrder: 599, label: '₹50 off orders ₹599+' }
  };

  const state = {
    filter: 'all',
    nutriTab: 'chips',
    cart: loadJSON(STORAGE_KEY, []),
    promo: loadJSON(PROMO_KEY, null),
    activeProductQty: 1,
    paymentMethod: 'UPI'
  };

  // Helpers
  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }
  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.cart));
      localStorage.setItem(PROMO_KEY, JSON.stringify(state.promo));
    } catch {}
  }
  function inr(num) {
    return '₹' + Math.round(num).toLocaleString('en-IN');
  }
  function getCatalogItem(id) {
    return PRODUCTS.find((p) => p.id === id) || BUNDLES.find((b) => b.id === id);
  }
  function showToast(msg) {
    const toast = document.getElementById('toast');
    const txt = document.getElementById('toastText');
    if (!toast || !txt) return;
    txt.textContent = msg;
    toast.classList.add('show');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => toast.classList.remove('show'), 2600);
  }

  // Render Products
  function renderProducts() {
    const grid = document.getElementById('productGrid');
    if (!grid) return;

    const filtered = PRODUCTS.filter((p) => {
      if (state.filter === 'all') return true;
      if (state.filter === 'makhana' || state.filter === 'chips') return p.category === state.filter;
      return p.flavourTags.includes(state.filter);
    });

    grid.innerHTML = filtered.map((p) => {
      const save = p.mrp - p.price;
      return `
        <article class="product-card" style="--card-tint:${p.tint};--card-accent:${p.accent};">
          <div class="product-media" data-quickview="${p.id}" role="button" tabindex="0" aria-label="View ${p.name} nutrition and ingredients">
            <div class="product-badges-top">
              <span class="veg-mark" title="100% Vegetarian"></span>
              <span class="save-badge">SAVE ${inr(save)}</span>
            </div>
            <img src="${p.image}" alt="${p.name} ${p.weight} jar" loading="lazy" />
            <span class="weight-badge">Net Wt ${p.weight}</span>
          </div>
          <div class="product-body">
            <span class="product-cat">${p.categoryLabel}</span>
            <h3 class="product-title" data-quickview="${p.id}">${p.name}</h3>
            <p class="product-note">${p.note}</p>
            <div class="product-micro-tags">
              ${p.highlights.slice(0, 2).map((h) => `<span class="micro-tag">${h}</span>`).join('')}
            </div>
            <div class="product-price-row">
              <span class="price-sell">${inr(p.price)}</span>
              <span class="price-mrp">${inr(p.mrp)}</span>
              <span class="price-tax">Incl. GST</span>
            </div>
            <div class="product-actions">
              <button class="btn btn-primary btn-sm" data-add="${p.id}" id="add-${p.id}">Add to Cart</button>
              <button class="btn-info-icon" data-quickview="${p.id}" aria-label="Ingredients and nutrition for ${p.name}" title="Ingredients &amp; Nutrition">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round">
                  <circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>
                </svg>
              </button>
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  // Render Bundles
  function renderBundles() {
    const grid = document.getElementById('bundlesGrid');
    if (!grid) return;

    grid.innerHTML = BUNDLES.map((b) => `
      <article class="bundle-card ${b.featured ? 'bundle-card--featured' : ''}">
        <span class="bundle-ribbon">${b.ribbon}</span>
        <div class="bundle-jars-strip">
          ${b.images.map((src) => `<img src="${src}" alt="${b.name} pack preview" loading="lazy" />`).join('')}
        </div>
        <h3>${b.name}</h3>
        <p>${b.subtitle} &middot; ${b.weight}</p>
        <ul class="bundle-includes">
          ${b.includes.map((line) => `
            <li>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
              <span>${line}</span>
            </li>`).join('')}
        </ul>
        <div class="bundle-price-row">
          <strong>${inr(b.price)}</strong>
          <s>${inr(b.mrp)}</s>
          <span class="bundle-save">Save ${inr(b.mrp - b.price)}</span>
        </div>
        <button class="btn ${b.featured ? 'btn-primary' : 'btn-dark'} btn-full" data-add="${b.id}" id="add-${b.id}">
          Add Combo to Cart
        </button>
      </article>
    `).join('');
  }

  // Render Nutrition Comparison Spotlight
  function renderNutritionCompare() {
    const barsEl = document.getElementById('nutriBars');
    const noteEl = document.getElementById('nutriFootnote');
    if (!barsEl || !noteEl) return;

    const data = state.nutriTab === 'chips'
      ? {
          bars: [
            { label: 'Protein (per 100g)', value: '12.5 g', sub: '2.5 g / serve', pct: 83, cls: 'nutri-fill--herb' },
            { label: 'Dietary Fibre (per 100g)', value: '10.0 g', sub: '2.0 g / serve', pct: 67, cls: 'nutri-fill--teal' },
            { label: 'Carbohydrates (per 100g)', value: '60.0 g', sub: '1.5 g total sugars', pct: 75, cls: 'nutri-fill--gold' },
            { label: 'Total Fat (per 100g)', value: '15.0 g', sub: '0 g Trans Fat', pct: 50, cls: '' }
          ],
          note: '*Official Bhunza 90g Roasted Makhana Chips label (Serving size: 20g, approx. 4.5 servings per pack; 94 kcal/serve, 468 kcal/100g). Added sugars: 0.0 g. Cholesterol: 0 mg. %RDA based on a 2000 kcal adult diet per ICMR/NIN guidelines.'
        }
      : {
          bars: [
            { label: 'Protein — Cheese Makhana (100g)', value: '9.03 g', sub: '4.18% RDA', pct: 60, cls: 'nutri-fill--herb' },
            { label: 'Dietary Fibre — Tomato Twist (100g)', value: '10.13 g', sub: '6.33% RDA', pct: 68, cls: 'nutri-fill--teal' },
            { label: 'Lowest Fat — Chocolate Makhana (100g)', value: '3.19 g', sub: '1.19% RDA', pct: 16, cls: 'nutri-fill--gold' },
            { label: 'Lowest Energy — Chocolate (100g)', value: '382.15 kcal', sub: '4.78% RDA', pct: 54, cls: '' }
          ],
          note: '*Official Bhunza 50g Roasted Makhana Jar labels (Serving size: 25g, approx. 2 servings per pack). All 4 jars are slow-roasted in Olive Oil, Gluten Free, and contain Zero Palm Oil. Click any individual jar to view its exact SKU label.'
        };

    barsEl.innerHTML = data.bars.map((b) => `
      <div class="nutri-bar-row">
        <div class="nutri-bar-meta">
          <strong>${b.label}</strong>
          <span>${b.value} &middot; ${b.sub}</span>
        </div>
        <div class="nutri-track">
          <div class="nutri-fill ${b.cls}" style="width:${b.pct}%;"></div>
        </div>
      </div>
    `).join('');
    noteEl.textContent = data.note;
  }

  // Render FAQ
  function renderFAQ() {
    const list = document.getElementById('faqList');
    if (!list) return;
    list.innerHTML = FAQS.map((item, idx) => `
      <div class="faq-item ${idx === 0 ? 'open' : ''}">
        <button class="faq-q" aria-expanded="${idx === 0 ? 'true' : 'false'}" data-faq-idx="${idx}">
          <span>${item.q}</span>
          <span class="faq-icon" aria-hidden="true">+</span>
        </button>
        <div class="faq-a" style="${idx === 0 ? 'max-height:240px;' : ''}">
          <div class="faq-a-inner">${item.a}</div>
        </div>
      </div>
    `).join('');
  }

  // Product Detail / Label Modal
  function openProductModal(productId) {
    const p = PRODUCTS.find((item) => item.id === productId);
    if (!p) return;
    state.activeProductQty = 1;
    const mfg = BHUNZA_BRAND.manufacturers[p.manufacturerKey];
    const hasPerServe = Boolean(p.energy.perServe);

    const content = document.getElementById('productModalContent');
    content.innerHTML = `
      <div class="pdm-grid">
        <div class="pdm-media" style="--card-tint:${p.tint};">
          <img src="${p.image}" alt="${p.name} ${p.weight} jar" />
          <div class="pdm-badges">
            ${p.highlights.map((h) => `<span class="pdm-badge">${h}</span>`).join('')}
            <span class="pdm-badge">Net Wt ${p.weight}</span>
          </div>
        </div>
        <div class="pdm-info">
          <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px;">
            <span class="veg-mark veg-mark--sm"></span>
            <span class="product-cat" style="--card-accent:${p.accent};">${p.categoryLabel} &middot; Roasted in ${p.oil}</span>
          </div>
          <h2 id="pdmTitle">${p.name}</h2>
          <p class="pdm-sub">${p.note}</p>

          <div class="pdm-price-bar">
            <span class="sell">${inr(p.price)}</span>
            <span class="mrp">${inr(p.mrp)}</span>
            <span class="save">Save ${inr(p.mrp - p.price)}</span>
            <span style="font-size:0.78rem;color:var(--ink-muted);margin-left:auto;">Incl. all taxes</span>
          </div>

          <div class="pdm-tabs" role="tablist">
            <button class="pdm-tab active" data-pdm-tab="nutrition">Nutrition Facts</button>
            <button class="pdm-tab" data-pdm-tab="ingredients">Ingredients</button>
            <button class="pdm-tab" data-pdm-tab="details">Pack &amp; FSSAI</button>
          </div>

          <div class="pdm-panel active" data-pdm-panel="nutrition">
            <p style="font-size:0.8rem;color:var(--ink-muted);margin-bottom:8px;">
              <strong>Serving Size:</strong> ${p.servingSize} &middot; ${p.servingsPerPack}
            </p>
            <table class="nutri-table">
              <thead>
                <tr>
                  <th>Nutrient</th>
                  <th>Per 100g</th>
                  ${hasPerServe ? '<th>Per Serve</th>' : ''}
                  <th>%RDA*</th>
                </tr>
              </thead>
              <tbody>
                <tr class="energy-row">
                  <td>Energy</td>
                  <td>${p.energy.per100g}</td>
                  ${hasPerServe ? `<td>${p.energy.perServe}</td>` : ''}
                  <td>${p.energy.rda}</td>
                </tr>
                ${p.nutrition.map((row) => `
                  <tr class="${row.sub ? 'sub-row' : ''}">
                    <td>${row.label}</td>
                    <td>${row.per100g}</td>
                    ${hasPerServe ? `<td>${row.perServe || '—'}</td>` : ''}
                    <td>${row.rda}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
            <p style="font-size:0.73rem;color:var(--ink-subtle);margin-top:8px;">*%RDA values based on a 2000 kcal average adult diet. Values are approximate and printed verbatim from Bhunza SKU labels.</p>
          </div>

          <div class="pdm-panel" data-pdm-panel="ingredients">
            <p><strong>Ingredients:</strong> ${p.ingredients}</p>
            <div class="allergen-callout">
              <strong>Allergen Information:</strong> ${p.allergen}
            </div>
            <p style="margin-top:10px;font-size:0.84rem;color:var(--ink-muted);"><strong>Storage:</strong> ${BHUNZA_BRAND.storage}</p>
          </div>

          <div class="pdm-panel" data-pdm-panel="details">
            <p><strong>Net Weight:</strong> ${p.weight} Airtight Jar</p>
            <p style="margin-top:6px;"><strong>Shelf Life:</strong> ${BHUNZA_BRAND.shelfLife}</p>
            <p style="margin-top:10px;"><strong>Manufactured &amp; Packed By:</strong><br/>${mfg.name}<br/>${mfg.address}<br/><strong>FSSAI Lic No.:</strong> ${mfg.fssai}</p>
            <p style="margin-top:10px;"><strong>Marketed &amp; Sold By:</strong><br/>${BHUNZA_BRAND.company}, ${BHUNZA_BRAND.address}<br/><strong>GSTIN:</strong> ${BHUNZA_BRAND.gstin}</p>
          </div>

          <div class="pdm-add-row">
            <div class="qty-stepper">
              <button type="button" id="pdmDec" aria-label="Decrease quantity">&minus;</button>
              <span id="pdmQty">1</span>
              <button type="button" id="pdmInc" aria-label="Increase quantity">+</button>
            </div>
            <button type="button" class="btn btn-primary" style="flex:1;" id="pdmAddBtn">
              Add to Cart &mdash; ${inr(p.price)}
            </button>
          </div>
        </div>
      </div>
    `;

    // Wire modal tabs & qty
    content.querySelectorAll('.pdm-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        content.querySelectorAll('.pdm-tab').forEach((t) => t.classList.remove('active'));
        content.querySelectorAll('.pdm-panel').forEach((pn) => pn.classList.remove('active'));
        tab.classList.add('active');
        content.querySelector(`[data-pdm-panel="${tab.dataset.pdmTab}"]`).classList.add('active');
      });
    });

    const qtySpan = document.getElementById('pdmQty');
    const addBtn = document.getElementById('pdmAddBtn');
    const syncBtn = () => {
      qtySpan.textContent = state.activeProductQty;
      addBtn.textContent = `Add to Cart — ${inr(p.price * state.activeProductQty)}`;
    };
    document.getElementById('pdmDec').addEventListener('click', () => {
      state.activeProductQty = Math.max(1, state.activeProductQty - 1);
      syncBtn();
    });
    document.getElementById('pdmInc').addEventListener('click', () => {
      state.activeProductQty = Math.min(20, state.activeProductQty + 1);
      syncBtn();
    });
    addBtn.addEventListener('click', () => {
      addToCart(p.id, state.activeProductQty);
      closeOverlay('productModalOverlay');
      openCart();
    });

    openOverlay('productModalOverlay');
  }

  // Cart Calculations
  function getCartTotals() {
    let subtotal = 0;
    let mrpTotal = 0;
    let count = 0;
    state.cart.forEach((entry) => {
      const item = getCatalogItem(entry.id);
      if (!item) return;
      subtotal += item.price * entry.qty;
      mrpTotal += item.mrp * entry.qty;
      count += entry.qty;
    });

    let promoDiscount = 0;
    let promoNote = '';
    if (state.promo && PROMO_CODES[state.promo]) {
      const rule = PROMO_CODES[state.promo];
      if (subtotal >= rule.minOrder) {
        promoDiscount = rule.type === 'percent' ? Math.round((subtotal * rule.value) / 100) : rule.value;
        promoNote = `${state.promo} applied (${rule.label})`;
      } else {
        promoNote = `${state.promo} requires min order ${inr(rule.minOrder)}`;
      }
    }

    const afterDiscount = Math.max(0, subtotal - promoDiscount);
    const shipping = count === 0 || afterDiscount >= BHUNZA_BRAND.freeShippingThreshold ? 0 : BHUNZA_BRAND.shippingFee;
    const total = afterDiscount + shipping;
    const totalSavings = (mrpTotal - subtotal) + promoDiscount;

    return { subtotal, mrpTotal, count, promoDiscount, promoNote, afterDiscount, shipping, total, totalSavings };
  }

  function addToCart(id, qty = 1) {
    const item = getCatalogItem(id);
    if (!item) return;
    const existing = state.cart.find((c) => c.id === id);
    if (existing) existing.qty += qty;
    else state.cart.push({ id, qty });

    saveState();
    updateCartUI(true);
    showToast(`Added ${item.name} (${qty}) to cart`);
  }

  function updateQty(id, delta) {
    const idx = state.cart.findIndex((c) => c.id === id);
    if (idx === -1) return;
    state.cart[idx].qty += delta;
    if (state.cart[idx].qty <= 0) state.cart.splice(idx, 1);
    saveState();
    updateCartUI(false);
  }

  function removeItem(id) {
    state.cart = state.cart.filter((c) => c.id !== id);
    saveState();
    updateCartUI(false);
  }

  function updateCartUI(bump = false) {
    const t = getCartTotals();
    const badge = document.getElementById('cartCount');
    const hdrCount = document.getElementById('cartHeaderCount');
    const shipBox = document.getElementById('shippingProgress');
    const itemsBox = document.getElementById('cartItems');
    const footerBox = document.getElementById('cartFooter');

    if (badge) {
      badge.textContent = t.count;
      if (bump) {
        badge.classList.remove('bump');
        void badge.offsetWidth;
        badge.classList.add('bump');
      }
    }
    if (hdrCount) hdrCount.textContent = `(${t.count})`;

    // Free shipping bar
    if (shipBox) {
      const target = BHUNZA_BRAND.freeShippingThreshold;
      const pct = Math.min(100, Math.round((t.afterDiscount / target) * 100));
      if (t.count === 0) {
        shipBox.innerHTML = `Add <strong>${inr(target)}</strong> worth of Bhunza crunch for <strong>Free Pan-India Shipping</strong>.<div class="shipping-bar"><div class="shipping-bar-fill" style="width:0%"></div></div>`;
      } else if (t.shipping === 0) {
        shipBox.innerHTML = `<strong style="color:var(--accent-herb);">Free Shipping Unlocked!</strong> Your order ships free across India.<div class="shipping-bar"><div class="shipping-bar-fill" style="width:100%"></div></div>`;
      } else {
        const rem = target - t.afterDiscount;
        shipBox.innerHTML = `Add <strong>${inr(rem)}</strong> more to unlock <strong>Free Shipping</strong>.<div class="shipping-bar"><div class="shipping-bar-fill" style="width:${pct}%"></div></div>`;
      }
    }

    // Items
    if (itemsBox) {
      if (t.count === 0) {
        itemsBox.innerHTML = `
          <div class="cart-empty">
            <svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" style="margin:0 auto;opacity:0.45;"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
            <h4>Your crunch bag is empty</h4>
            <p style="font-size:0.88rem;margin-top:6px;">Start with a Roasted Makhana jar (₹159) or Makhana Chips (₹229).</p>
            <button class="btn btn-primary btn-sm" style="margin-top:16px;" id="cartStartShoppingBtn">Browse Flavours</button>
          </div>`;
        const b = document.getElementById('cartStartShoppingBtn');
        if (b) b.addEventListener('click', () => { closeCart(); location.hash = '#shop'; });
      } else {
        itemsBox.innerHTML = state.cart.map((entry) => {
          const item = getCatalogItem(entry.id);
          if (!item) return '';
          const thumb = item.image || (item.images && item.images[0]);
          const sub = item.weight || '';
          return `
            <div class="cart-item">
              <div class="cart-item-img"><img src="${thumb}" alt="${item.name}" /></div>
              <div>
                <div class="cart-item-top">
                  <div>
                    <div class="cart-item-title">${item.name}</div>
                    <div class="cart-item-sub">${sub} &middot; ${inr(item.price)} each</div>
                  </div>
                  <div style="font-family:var(--font-display);font-weight:800;">${inr(item.price * entry.qty)}</div>
                </div>
                <div class="cart-item-bottom">
                  <div class="cart-mini-qty">
                    <button type="button" data-dec="${item.id}" aria-label="Decrease">&minus;</button>
                    <span>${entry.qty}</span>
                    <button type="button" data-inc="${item.id}" aria-label="Increase">+</button>
                  </div>
                  <button type="button" class="cart-remove" data-remove="${item.id}">Remove</button>
                </div>
              </div>
            </div>
          `;
        }).join('');
      }
    }

    // Footer
    if (footerBox) {
      if (t.count === 0) {
        footerBox.innerHTML = '';
        footerBox.style.display = 'none';
      } else {
        footerBox.style.display = 'block';
        footerBox.innerHTML = `
          <div class="promo-row">
            <input type="text" id="promoInput" placeholder="Promo (CRUNCH10)" value="${state.promo || ''}" aria-label="Promo code" />
            <button type="button" class="btn btn-dark btn-sm" id="applyPromoBtn">${state.promo ? 'Applied' : 'Apply'}</button>
          </div>
          ${t.promoNote ? `<div class="promo-msg ${t.promoDiscount === 0 ? 'error' : ''}">${t.promoNote}</div>` : ''}
          <div class="cart-summary-rows">
            <div class="cart-sum-row"><span>Subtotal (Incl. GST)</span><strong>${inr(t.subtotal)}</strong></div>
            ${t.promoDiscount > 0 ? `<div class="cart-sum-row savings"><span>Promo Discount</span><span>&minus;${inr(t.promoDiscount)}</span></div>` : ''}
            <div class="cart-sum-row"><span>Shipping</span><span>${t.shipping === 0 ? '<strong style="color:var(--accent-herb);">FREE</strong>' : inr(t.shipping)}</span></div>
            <div class="cart-sum-row savings"><span>Total MRP Savings</span><span>${inr(t.totalSavings)}</span></div>
            <div class="cart-sum-row total"><span>Total Payable</span><span>${inr(t.total)}</span></div>
          </div>
          <button type="button" class="btn btn-primary btn-full btn-lg" id="proceedCheckoutBtn">
            Proceed to Checkout &mdash; ${inr(t.total)}
          </button>
        `;

        document.getElementById('applyPromoBtn').addEventListener('click', () => {
          const code = document.getElementById('promoInput').value.trim().toUpperCase();
          if (!code) {
            state.promo = null;
          } else if (PROMO_CODES[code]) {
            state.promo = code;
            showToast(`Code ${code} applied!`);
          } else {
            showToast('Invalid promo code. Try CRUNCH10 or FIRST50.');
          }
          saveState();
          updateCartUI(false);
        });
        document.getElementById('proceedCheckoutBtn').addEventListener('click', () => {
          closeCart();
          openCheckoutModal();
        });
      }
    }
  }

  // Checkout Modal
  function openCheckoutModal() {
    const t = getCartTotals();
    if (t.count === 0) return;
    const container = document.getElementById('checkoutContent');

    const lines = state.cart.map((c) => {
      const it = getCatalogItem(c.id);
      return `${c.qty} × ${it.name} (${it.weight}) — ${inr(it.price * c.qty)}`;
    }).join('<br/>');

    container.innerHTML = `
      <span class="eyebrow">Direct Order &middot; bhunza.in</span>
      <h2 id="checkoutTitle">Delivery &amp; GST Details</h2>
      <p style="font-size:0.88rem;color:var(--ink-muted);margin-top:4px;">Place your order directly with <strong>M/S VS Superfoods</strong> via WhatsApp or Email confirmation (payment link / UPI / COD sent instantly).</p>

      <div class="order-confirm-box" style="font-size:0.85rem;">
        <div style="font-weight:700;margin-bottom:6px;">Order Summary (${t.count} item${t.count > 1 ? 's' : ''})</div>
        <div style="color:var(--ink-cocoa);line-height:1.6;">${lines}</div>
        <div style="display:flex;justify-content:space-between;margin-top:10px;padding-top:8px;border-top:1px solid var(--border-soft);font-family:var(--font-display);font-weight:800;font-size:1.05rem;">
          <span>Total Payable (${t.shipping === 0 ? 'Free Shipping' : 'Incl. ₹49 shipping'})</span>
          <span>${inr(t.total)}</span>
        </div>
      </div>

      <form id="checkoutForm" novalidate style="margin-top:14px;">
        <div class="form-grid">
          <div class="form-field">
            <label for="coName">Full Name *</label>
            <input type="text" id="coName" required placeholder="Priya Sharma" />
          </div>
          <div class="form-field">
            <label for="coPhone">Mobile / WhatsApp *</label>
            <input type="tel" id="coPhone" required placeholder="98XXXXXXXX" />
          </div>
          <div class="form-field form-field--full">
            <label for="coAddress">Full Delivery Address *</label>
            <textarea id="coAddress" rows="2" required placeholder="Flat / House No., Building, Street, Landmark"></textarea>
          </div>
          <div class="form-field">
            <label for="coCity">City &amp; State *</label>
            <input type="text" id="coCity" required placeholder="Pune, Maharashtra" />
          </div>
          <div class="form-field">
            <label for="coPin">PIN Code *</label>
            <input type="text" id="coPin" required maxlength="6" pattern="[0-9]{6}" placeholder="412105" />
          </div>
          <div class="form-field form-field--full">
            <label for="coGstin">Business GSTIN (Optional — for Tax Invoice)</label>
            <input type="text" id="coGstin" placeholder="Leave blank for regular invoice" style="text-transform:uppercase;" />
          </div>
          <div class="form-field form-field--full">
            <label>Preferred Payment Method</label>
            <div class="pay-methods" id="payMethods">
              <button type="button" class="pay-option selected" data-pay="UPI">UPI / GPay / PhonePe</button>
              <button type="button" class="pay-option" data-pay="Card / Netbanking">Card / Link</button>
              <button type="button" class="pay-option" data-pay="Cash on Delivery">Cash on Delivery</button>
            </div>
          </div>
        </div>
        <div id="coError" style="color:var(--accent-flame);font-size:0.84rem;font-weight:700;margin-top:10px;display:none;"></div>
        <div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:18px;">
          <button type="submit" class="btn btn-whatsapp btn-lg" style="flex:1;" id="coWhatsappBtn">Confirm via WhatsApp</button>
          <button type="button" class="btn btn-dark btn-lg" id="coEmailBtn">Send via Email</button>
        </div>
      </form>
    `;

    container.querySelectorAll('.pay-option').forEach((btn) => {
      btn.addEventListener('click', () => {
        container.querySelectorAll('.pay-option').forEach((b) => b.classList.remove('selected'));
        btn.classList.add('selected');
        state.paymentMethod = btn.dataset.pay;
      });
    });

    function buildOrderMessage() {
      const name = document.getElementById('coName').value.trim();
      const phone = document.getElementById('coPhone').value.trim();
      const addr = document.getElementById('coAddress').value.trim();
      const city = document.getElementById('coCity').value.trim();
      const pin = document.getElementById('coPin').value.trim();
      const gst = document.getElementById('coGstin').value.trim().toUpperCase();
      const err = document.getElementById('coError');

      if (!name || !phone || !addr || !city || !/^\d{6}$/.test(pin)) {
        err.textContent = 'Please fill all required fields and enter a valid 6-digit Indian PIN code.';
        err.style.display = 'block';
        return null;
      }
      err.style.display = 'none';

      const orderId = 'BHZ' + String(Date.now()).slice(-6);
      const itemLines = state.cart.map((c) => {
        const it = getCatalogItem(c.id);
        return `- ${c.qty}x ${it.name} (${it.weight}) = Rs.${it.price * c.qty}`;
      }).join('\n');

      const text = [
        `New Bhunza Order (#${orderId})`,
        `------------------------`,
        itemLines,
        t.promoDiscount > 0 ? `Promo (${state.promo}): -Rs.${t.promoDiscount}` : '',
        `Shipping: ${t.shipping === 0 ? 'FREE' : 'Rs.' + t.shipping}`,
        `Total Payable: Rs.${t.total} (Incl. GST)`,
        `Payment Preference: ${state.paymentMethod}`,
        `------------------------`,
        `Name: ${name}`,
        `Phone: ${phone}`,
        `Address: ${addr}, ${city} - ${pin}`,
        gst ? `Buyer GSTIN: ${gst}` : ''
      ].filter(Boolean).join('\n');

      return { orderId, text };
    }

    function showSuccess(orderId, channel, url) {
      container.innerHTML = `
        <div style="text-align:center;padding:18px 8px;">
          <div style="width:60px;height:60px;border-radius:50%;background:var(--accent-herb-light);color:var(--accent-herb);display:inline-flex;align-items:center;justify-content:center;margin-bottom:12px;">
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6"><polyline points="20 6 9 17 4 12"/></svg>
          </div>
          <h2 id="checkoutTitle">Order #${orderId} Ready!</h2>
          <p style="color:var(--ink-muted);margin-top:8px;">Your order summary has been prepared for <strong>${channel}</strong> to <strong>M/S VS Superfoods</strong> (${BHUNZA_BRAND.phone}).</p>
          <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:10px;margin-top:20px;">
            <a href="${url}" target="_blank" rel="noopener" class="btn btn-primary">Open ${channel} Now</a>
            <button type="button" class="btn btn-outline" id="coDoneBtn">Back to Store</button>
          </div>
          <p style="font-size:0.78rem;color:var(--ink-subtle);margin-top:16px;">Seller GSTIN: ${BHUNZA_BRAND.gstin} &middot; bhunza.in</p>
        </div>
      `;
      state.cart = [];
      state.promo = null;
      saveState();
      updateCartUI(false);
      document.getElementById('coDoneBtn').addEventListener('click', () => closeOverlay('checkoutModalOverlay'));
    }

    document.getElementById('checkoutForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const built = buildOrderMessage();
      if (!built) return;
      const url = `https://wa.me/${BHUNZA_BRAND.whatsappNumber}?text=${encodeURIComponent(built.text)}`;
      window.open(url, '_blank', 'noopener');
      showSuccess(built.orderId, 'WhatsApp', url);
    });

    document.getElementById('coEmailBtn').addEventListener('click', () => {
      const built = buildOrderMessage();
      if (!built) return;
      const url = `mailto:${BHUNZA_BRAND.email}?subject=${encodeURIComponent('Bhunza Order #' + built.orderId)}&body=${encodeURIComponent(built.text)}`;
      window.location.href = url;
      showSuccess(built.orderId, 'Email', url);
    });

    openOverlay('checkoutModalOverlay');
  }

  // Policy Modal
  function openPolicy(key) {
    const p = POLICIES[key];
    if (!p) return;
    const content = document.getElementById('policyContent');
    content.innerHTML = `
      <span class="eyebrow">Bhunza&trade; &middot; bhunza.in</span>
      <h2 id="policyTitle">${p.title}</h2>
      <div style="margin-top:14px;display:flex;flex-direction:column;gap:12px;color:var(--ink-cocoa);font-size:0.93rem;line-height:1.65;">
        ${p.html}
      </div>
    `;
    openOverlay('policyModalOverlay');
  }

  // Overlay / Drawer controls
  function openOverlay(id) {
    const el = document.getElementById(id);
    if (el) {
      el.classList.add('open');
      document.body.style.overflow = 'hidden';
    }
  }
  function closeOverlay(id) {
    const el = document.getElementById(id);
    if (el) {
      el.classList.remove('open');
      document.body.style.overflow = '';
    }
  }
  function openCart() {
    document.getElementById('cartDrawerOverlay').classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeCart() {
    document.getElementById('cartDrawerOverlay').classList.remove('open');
    document.body.style.overflow = '';
  }

  function applyFilter(filterKey) {
    state.filter = filterKey;
    document.querySelectorAll('.filter-pill').forEach((p) => {
      p.classList.toggle('active', p.dataset.filter === filterKey);
    });
    renderProducts();
  }

  // Event Binding
  function initEvents() {
    // Sticky header shadow
    const hdr = document.getElementById('siteHeader');
    window.addEventListener('scroll', () => {
      if (hdr) hdr.classList.toggle('scrolled', window.scrollY > 12);
    }, { passive: true });

    // Delegate click actions
    document.addEventListener('click', (e) => {
      const addBtn = e.target.closest('[data-add]');
      if (addBtn) {
        addToCart(addBtn.dataset.add, 1);
        return;
      }
      const qv = e.target.closest('[data-quickview]');
      if (qv) {
        openProductModal(qv.dataset.quickview);
        return;
      }
      const flt = e.target.closest('[data-filter]');
      if (flt) {
        applyFilter(flt.dataset.filter);
        return;
      }
      const navFlt = e.target.closest('[data-nav-filter]');
      if (navFlt) {
        applyFilter(navFlt.dataset.navFilter);
        document.getElementById('mobileNav').classList.remove('open');
        return;
      }
      const nTab = e.target.closest('[data-nutri-tab]');
      if (nTab) {
        state.nutriTab = nTab.dataset.nutriTab;
        document.querySelectorAll('.nutri-tab').forEach((t) => t.classList.toggle('active', t === nTab));
        renderNutritionCompare();
        return;
      }
      const pol = e.target.closest('[data-policy]');
      if (pol) {
        openPolicy(pol.dataset.policy);
        return;
      }
      const inc = e.target.closest('[data-inc]');
      if (inc) { updateQty(inc.dataset.inc, 1); return; }
      const dec = e.target.closest('[data-dec]');
      if (dec) { updateQty(dec.dataset.dec, -1); return; }
      const rem = e.target.closest('[data-remove]');
      if (rem) { removeItem(rem.dataset.remove); return; }

      const faqBtn = e.target.closest('.faq-q');
      if (faqBtn) {
        const item = faqBtn.closest('.faq-item');
        const ans = item.querySelector('.faq-a');
        const isOpen = item.classList.contains('open');
        document.querySelectorAll('.faq-item.open').forEach((other) => {
          if (other !== item) {
            other.classList.remove('open');
            other.querySelector('.faq-a').style.maxHeight = '0px';
            other.querySelector('.faq-q').setAttribute('aria-expanded', 'false');
          }
        });
        item.classList.toggle('open', !isOpen);
        faqBtn.setAttribute('aria-expanded', String(!isOpen));
        ans.style.maxHeight = isOpen ? '0px' : ans.scrollHeight + 'px';
      }
    });

    // Cart & Modal open/close
    document.getElementById('openCartBtn').addEventListener('click', openCart);
    document.getElementById('closeCartBtn').addEventListener('click', closeCart);
    document.getElementById('cartDrawerOverlay').addEventListener('click', (e) => {
      if (e.target.id === 'cartDrawerOverlay') closeCart();
    });

    ['productModalOverlay', 'checkoutModalOverlay', 'policyModalOverlay'].forEach((id) => {
      const ov = document.getElementById(id);
      ov.addEventListener('click', (e) => { if (e.target.id === id) closeOverlay(id); });
    });
    document.getElementById('closeProductModal').addEventListener('click', () => closeOverlay('productModalOverlay'));
    document.getElementById('closeCheckoutModal').addEventListener('click', () => closeOverlay('checkoutModalOverlay'));
    document.getElementById('closePolicyModal').addEventListener('click', () => closeOverlay('policyModalOverlay'));

    // Escape key closes overlays
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeCart();
        closeOverlay('productModalOverlay');
        closeOverlay('checkoutModalOverlay');
        closeOverlay('policyModalOverlay');
        document.getElementById('mobileNav').classList.remove('open');
      }
    });

    // Mobile nav
    document.getElementById('openMobileMenuBtn').addEventListener('click', () => {
      document.getElementById('mobileNav').classList.add('open');
    });
    document.getElementById('closeMobileMenuBtn').addEventListener('click', () => {
      document.getElementById('mobileNav').classList.remove('open');
    });
    document.getElementById('mobileNav').addEventListener('click', (e) => {
      if (e.target.id === 'mobileNav') document.getElementById('mobileNav').classList.remove('open');
    });

    // Wholesale inquiry form
    const wsForm = document.getElementById('wholesaleForm');
    if (wsForm) {
      wsForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('wsName').value.trim();
        const phone = document.getElementById('wsPhone').value.trim();
        const biz = document.getElementById('wsBusiness').value.trim();
        const type = document.getElementById('wsType').value;
        const msg = document.getElementById('wsMessage').value.trim();
        const box = document.getElementById('wsSuccess');

        if (!name || !phone) {
          box.textContent = 'Please enter your name and phone/WhatsApp number.';
          box.classList.add('visible');
          return;
        }
        const summary = `Hi Bhunza Team, ${type} inquiry from ${name}${biz ? ' (' + biz + ')' : ''}, Phone: ${phone}. ${msg}`;
        const waUrl = `https://wa.me/${BHUNZA_BRAND.whatsappNumber}?text=${encodeURIComponent(summary)}`;
        box.innerHTML = `Thank you, ${name}! Your ${type.toLowerCase()} request is saved. <a href="${waUrl}" target="_blank" rel="noopener" style="text-decoration:underline;font-weight:800;">Click here to also send it directly on WhatsApp &rarr;</a>`;
        box.classList.add('visible');
        wsForm.reset();
        showToast('Inquiry received! We will connect shortly.');
      });
    }

    // Year
    const yr = document.getElementById('currentYear');
    if (yr) yr.textContent = new Date().getFullYear();

    // Scroll reveal observer
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add('in');
          obs.unobserve(en.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach((el) => obs.observe(el));
  }

  // Boot
  renderProducts();
  renderBundles();
  renderNutritionCompare();
  renderFAQ();
  updateCartUI(false);
  initEvents();
})();
