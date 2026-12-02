/* ============================================================
   THE AZURE TABLE – SHOPPING CART
   js/cart.js
   ============================================================ */

(function CartModule() {
  'use strict';

  const CART_KEY = 'azureTableCart';
  const TAX_RATE = 0.05;      // 5%
  const DELIVERY_FEE = 40;    // ₹40

  // State
  let cart = [];

  // DOM refs
  const cartDrawer       = document.getElementById('cart-drawer');
  const cartOverlay      = document.getElementById('cart-overlay');
  const cartToggleBtn    = document.getElementById('cart-toggle');
  const cartCloseBtn     = document.getElementById('cart-close');
  const cartCountBadge   = document.getElementById('cart-count');
  const cartItemsEl      = document.getElementById('cart-items-container');
  const cartEmptyEl      = document.getElementById('cart-empty-state');
  const cartFooterEl     = document.getElementById('cart-footer');
  const cartSubtotalEl   = document.getElementById('cart-subtotal');
  const cartTaxEl        = document.getElementById('cart-tax');
  const cartDeliveryEl   = document.getElementById('cart-delivery');
  const cartTotalEl      = document.getElementById('cart-total');
  const cartClearBtn     = document.getElementById('cart-clear-btn');
  const cartCheckoutBtn  = document.getElementById('cart-checkout-btn');

  // ===================== PERSISTENCE =====================
  function saveCart() {
    try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch(e) {}
  }

  function loadCart() {
    try {
      const raw = localStorage.getItem(CART_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) cart = parsed;
      }
    } catch(e) { cart = []; }
  }

  // ===================== CALCULATIONS =====================
  function getSubtotal() {
    return cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  }

  function getTax() {
    return Math.round(getSubtotal() * TAX_RATE);
  }

  function getTotal() {
    const sub = getSubtotal();
    return sub > 0 ? sub + getTax() + DELIVERY_FEE : 0;
  }

  function getTotalItems() {
    return cart.reduce((sum, item) => sum + item.qty, 0);
  }

  // ===================== RENDER =====================
  function renderCart() {
    // Clear existing items (keep empty state element)
    const existingItems = cartItemsEl.querySelectorAll('.cart-item');
    existingItems.forEach(el => el.remove());

    if (cart.length === 0) {
      cartEmptyEl.style.display = '';
      cartFooterEl.style.display = 'none';
      updateBadge(0);
      return;
    }

    cartEmptyEl.style.display = 'none';
    cartFooterEl.style.display = '';

    cart.forEach(item => {
      const el = createCartItemEl(item);
      cartItemsEl.appendChild(el);
    });

    // Update totals
    const sub = getSubtotal();
    cartSubtotalEl.textContent  = `₹${sub}`;
    cartTaxEl.textContent        = `₹${getTax()}`;
    cartDeliveryEl.textContent   = sub > 0 ? `₹${DELIVERY_FEE}` : '₹0';
    cartTotalEl.textContent      = `₹${getTotal()}`;

    updateBadge(getTotalItems());
  }

  function createCartItemEl(item) {
    const div = document.createElement('div');
    div.className = 'cart-item';
    div.dataset.id = item.id;

    div.innerHTML = `
      <img class="cart-item__img" src="${item.image}" alt="${escapeHtml(item.name)}" loading="lazy" onerror="this.src='assets/images/food/pizza-classic.jpg'" />
      <div class="cart-item__info">
        <span class="cart-item__name">${escapeHtml(item.name)}</span>
        <span class="cart-item__price">₹${item.price} each</span>
        <div class="cart-item__qty-row">
          <div class="qty-control">
            <button class="qty-btn" data-action="dec" data-id="${item.id}" aria-label="Decrease quantity">−</button>
            <span>${item.qty}</span>
            <button class="qty-btn" data-action="inc" data-id="${item.id}" aria-label="Increase quantity">+</button>
          </div>
          <span style="font-size:0.82rem;color:var(--color-primary);font-weight:600;">₹${item.price * item.qty}</span>
        </div>
      </div>
      <button class="cart-item__remove" data-id="${item.id}" aria-label="Remove ${escapeHtml(item.name)} from cart">
        <i class="fas fa-times"></i>
      </button>
    `;
    return div;
  }

  function updateBadge(count) {
    if (!cartCountBadge) return;
    cartCountBadge.textContent = count;
    cartCountBadge.style.display = count > 0 ? 'flex' : 'none';

    if (count > 0) {
      cartCountBadge.classList.remove('bump');
      void cartCountBadge.offsetWidth; // reflow
      cartCountBadge.classList.add('bump');
    }
  }

  // ===================== ACTIONS =====================
  function addItem(product, qty = 1) {
    const existing = cart.find(i => i.id === product.id);
    if (existing) {
      existing.qty = Math.min(existing.qty + qty, 20);
    } else {
      cart.push({
        id:    product.id,
        name:  product.name,
        price: product.price,
        image: product.image,
        qty:   Math.min(qty, 20)
      });
    }
    saveCart();
    renderCart();
    showToast(`${product.name} added to cart!`, 'success');
  }

  function removeItem(id) {
    cart = cart.filter(i => i.id !== id);
    saveCart();
    renderCart();
  }

  function updateQty(id, delta) {
    const item = cart.find(i => i.id === id);
    if (!item) return;

    item.qty = Math.max(1, Math.min(item.qty + delta, 20));
    saveCart();
    renderCart();
  }

  function clearCart() {
    cart = [];
    saveCart();
    renderCart();
  }

  // ===================== DRAWER =====================
  function openCart() {
    cartDrawer.classList.add('open');
    cartOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeCart() {
    cartDrawer.classList.remove('open');
    cartOverlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  // ===================== CHECKOUT =====================
  function openCheckout() {
    if (cart.length === 0) {
      showToast('Your cart is empty!', 'warning');
      return;
    }

    const modal = document.getElementById('checkout-modal');
    if (!modal) return;

    // Populate order summary
    const summaryEl = document.getElementById('checkout-order-summary');
    if (summaryEl) {
      summaryEl.innerHTML = cart.map(item => `
        <div class="checkout-item">
          <span>${escapeHtml(item.name)} × ${item.qty}</span>
          <span>₹${item.price * item.qty}</span>
        </div>
      `).join('');
    }

    // Totals
    const sub = getSubtotal();
    const el = (id, val) => { const e = document.getElementById(id); if(e) e.textContent = val; };
    el('co-subtotal', `₹${sub}`);
    el('co-tax',      `₹${getTax()}`);
    el('co-delivery', sub > 0 ? `₹${DELIVERY_FEE}` : '₹0');
    el('co-total',    `₹${getTotal()}`);

    // Reset to step 1
    const s1 = document.getElementById('checkout-step-1');
    const s2 = document.getElementById('checkout-step-2');
    if (s1) s1.style.display = '';
    if (s2) s2.style.display = 'none';

    // Clear fields
    ['co-name','co-phone','co-address'].forEach(id => {
      const f = document.getElementById(id);
      if (f) f.value = '';
    });
    ['co-name-error','co-phone-error','co-address-error'].forEach(id => {
      const e = document.getElementById(id);
      if (e) e.textContent = '';
    });

    closeCart();
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
    setTimeout(() => {
      const nameInput = document.getElementById('co-name');
      if (nameInput) nameInput.focus();
    }, 100);
  }

  function closeCheckoutModal() {
    const modal = document.getElementById('checkout-modal');
    if (modal) {
      modal.classList.remove('open');
    }
    document.body.style.overflow = '';
  }

  function placeOrder() {
    // Validate
    const name    = document.getElementById('co-name');
    const phone   = document.getElementById('co-phone');
    const address = document.getElementById('co-address');

    let valid = true;
    let firstInvalid = null;

    if (!name || !name.value.trim()) {
      setError('co-name-error', 'Full name is required.');
      valid = false;
      if (!firstInvalid && name) firstInvalid = name;
    } else { clearError('co-name-error'); }

    const phoneVal = phone ? phone.value.trim() : '';
    if (!phoneVal || !/^[6-9]\d{9}$/.test(phoneVal)) {
      setError('co-phone-error', 'Enter a valid 10-digit Indian mobile number.');
      valid = false;
      if (!firstInvalid && phone) firstInvalid = phone;
    } else { clearError('co-phone-error'); }

    if (!address || !address.value.trim()) {
      setError('co-address-error', 'Delivery address is required.');
      valid = false;
      if (!firstInvalid && address) firstInvalid = address;
    } else { clearError('co-address-error'); }

    if (!valid) {
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    // Create demo order
    const orderId = 'AT-' + Date.now().toString(36).toUpperCase();
    const order = {
      id:       orderId,
      items:    [...cart],
      subtotal: getSubtotal(),
      tax:      getTax(),
      delivery: DELIVERY_FEE,
      total:    getTotal(),
      name:     name.value.trim(),
      phone:    phoneVal,
      address:  address.value.trim(),
      placedAt: new Date().toISOString()
    };

    // Save to LocalStorage
    try {
      const orders = JSON.parse(localStorage.getItem('azureTableOrders') || '[]');
      orders.unshift(order);
      localStorage.setItem('azureTableOrders', JSON.stringify(orders));
    } catch(e) {}

    // Show confirmation
    const orderIdEl = document.getElementById('order-id-display');
    if (orderIdEl) orderIdEl.textContent = `Order ID: ${orderId}`;

    document.getElementById('checkout-step-1').style.display = 'none';
    document.getElementById('checkout-step-2').style.display = '';

    // Clear cart
    clearCart();
  }

  // ===================== EVENT LISTENERS =====================
  function bindEvents() {
    // Open/close cart
    if (cartToggleBtn)  cartToggleBtn.addEventListener('click', openCart);
    if (cartCloseBtn)   cartCloseBtn.addEventListener('click', closeCart);
    if (cartOverlay)    cartOverlay.addEventListener('click', closeCart);

    // Clear cart
    if (cartClearBtn) cartClearBtn.addEventListener('click', () => {
      if (cart.length === 0) return;
      clearCart();
      showToast('Cart cleared.', 'info');
    });

    // Checkout
    if (cartCheckoutBtn) cartCheckoutBtn.addEventListener('click', openCheckout);

    // Item controls (delegated)
    if (cartItemsEl) {
      cartItemsEl.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-action]');
        const removeBtn = e.target.closest('.cart-item__remove');

        if (btn) {
          const id    = parseInt(btn.dataset.id);
          const delta = btn.dataset.action === 'inc' ? 1 : -1;
          const item  = cart.find(i => i.id === id);

          if (delta === -1 && item && item.qty === 1) {
            removeItem(id);
          } else {
            updateQty(id, delta);
          }
        }

        if (removeBtn) {
          removeItem(parseInt(removeBtn.dataset.id));
        }
      });
    }

    // Checkout modal
    const checkoutClose    = document.getElementById('checkout-modal-close');
    const checkoutOverlay  = document.getElementById('checkout-overlay');
    const placeOrderBtn    = document.getElementById('place-order-btn');
    const orderDoneBtn     = document.getElementById('order-done-btn');

    if (checkoutClose)   checkoutClose.addEventListener('click', closeCheckoutModal);
    if (checkoutOverlay) checkoutOverlay.addEventListener('click', closeCheckoutModal);
    if (placeOrderBtn)   placeOrderBtn.addEventListener('click', placeOrder);
    if (orderDoneBtn)    orderDoneBtn.addEventListener('click', closeCheckoutModal);

    // Enter key submit in checkout inputs & clear error on input
    ['co-name', 'co-phone', 'co-address'].forEach(id => {
      const input = document.getElementById(id);
      if (!input) return;
      input.addEventListener('input', () => {
        const errEl = document.getElementById(`${id}-error`);
        if (errEl) errEl.textContent = '';
      });
      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          placeOrder();
        }
      });
    });

    // Keyboard close
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeCart();
        closeCheckoutModal();
      }
    });
  }

  // ===================== PUBLIC API =====================
  function init() {
    loadCart();
    renderCart();
    bindEvents();
  }

  // Expose public API
  window.CartModule = { addItem, removeItem, updateQty, clearCart, openCart, closeCart, getCart: () => cart };

  // Auto-init
  document.addEventListener('DOMContentLoaded', init);
})();

// ===================== UTILITY HELPERS =====================
function escapeHtml(str) {
  const div = document.createElement('div');
  div.appendChild(document.createTextNode(String(str)));
  return div.innerHTML;
}

function setError(id, msg) {
  const el = document.getElementById(id);
  if (el) el.textContent = msg;
}

function clearError(id) {
  const el = document.getElementById(id);
  if (el) el.textContent = '';
}

/**
 * Global toast notification system.
 * Types: 'success' | 'error' | 'warning' | 'info'
 */
function showToast(message, type = 'info', duration = 3500) {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const icons = {
    success: 'fas fa-check-circle',
    error:   'fas fa-exclamation-circle',
    warning: 'fas fa-exclamation-triangle',
    info:    'fas fa-info-circle'
  };

  const toast = document.createElement('div');
  toast.className = `toast toast--${type}`;
  toast.setAttribute('role', 'alert');
  toast.innerHTML = `
    <i class="toast__icon ${icons[type] || icons.info}"></i>
    <span>${escapeHtml(message)}</span>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('hiding');
    toast.addEventListener('animationend', () => toast.remove(), { once: true });
  }, duration);
}
