/* ============================================================
   THE AZURE TABLE – MENU & POPULAR DISHES MODULE
   js/menu.js
   ============================================================ */

(function MenuModule() {
  'use strict';

  const ITEMS_PER_PAGE = 8;

  let currentCategory = 'all';
  let currentSort     = 'default';
  let searchQuery     = '';
  let visibleCount    = ITEMS_PER_PAGE;
  let favourites      = [];
  let currentModalId  = null;
  let currentModalQty = 1;

  // DOM
  const menuGrid        = document.getElementById('menu-grid');
  const menuEmpty       = document.getElementById('menu-empty');
  const loadMoreWrap    = document.getElementById('menu-load-more-wrap');
  const loadMoreBtn     = document.getElementById('menu-load-more');
  const menuResetBtn    = document.getElementById('menu-reset-btn');
  const searchInput     = document.getElementById('menu-search');
  const searchClear     = document.getElementById('menu-search-clear');
  const sortSelect      = document.getElementById('menu-sort-select');
  const filterBtns      = document.querySelectorAll('.filter-btn');
  const popularGrid     = document.getElementById('popular-grid');

  // Food modal
  const foodModal       = document.getElementById('food-modal');
  const foodModalOverlay= document.getElementById('food-modal-overlay');
  const foodModalClose  = document.getElementById('food-modal-close');
  const fmImg           = document.getElementById('food-modal-img');
  const fmBadges        = document.getElementById('food-modal-badges');
  const fmName          = document.getElementById('food-modal-name');
  const fmRating        = document.getElementById('food-modal-rating');
  const fmDesc          = document.getElementById('food-modal-desc');
  const fmPrice         = document.getElementById('food-modal-price');
  const fmQtyEl         = document.getElementById('food-modal-qty');
  const fmQtyDec        = document.getElementById('food-modal-qty-dec');
  const fmQtyInc        = document.getElementById('food-modal-qty-inc');
  const fmAddCart       = document.getElementById('food-modal-add-cart');

  // ===================== FAVOURITES =====================
  function loadFavourites() {
    try {
      const raw = localStorage.getItem('azureTableFavourites');
      if (raw) favourites = JSON.parse(raw) || [];
    } catch(e) { favourites = []; }
  }

  function saveFavourites() {
    try { localStorage.setItem('azureTableFavourites', JSON.stringify(favourites)); } catch(e) {}
  }

  function isFavourite(id) { return favourites.includes(id); }

  function toggleFavourite(id) {
    if (isFavourite(id)) {
      favourites = favourites.filter(f => f !== id);
      showToast('Removed from favourites.', 'info');
    } else {
      favourites.push(id);
      showToast('Added to favourites! ❤️', 'success');
    }
    saveFavourites();
    updateFavBtns(id);
  }

  function updateFavBtns(id) {
    document.querySelectorAll(`.food-card__fav[data-id="${id}"]`).forEach(btn => {
      btn.classList.toggle('active', isFavourite(id));
      btn.querySelector('i').className = isFavourite(id) ? 'fas fa-heart' : 'far fa-heart';
      btn.classList.add('fav-animate');
      btn.addEventListener('animationend', () => btn.classList.remove('fav-animate'), { once: true });
    });
  }

  // ===================== FILTER / SORT =====================
  function getFilteredData() {
    let data = [...FOOD_DATA];

    // Category
    if (currentCategory !== 'all') {
      data = data.filter(item => item.category === currentCategory);
    }

    // Search
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      data = data.filter(item =>
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.tags.some(t => t.toLowerCase().includes(q))
      );
    }

    // Sort
    switch (currentSort) {
      case 'price-asc':
        data.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        data.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        data.sort((a, b) => b.rating - a.rating);
        break;
      default:
        // Keep original order (bestsellers first)
        data.sort((a, b) => (b.bestseller ? 1 : 0) - (a.bestseller ? 1 : 0));
    }

    return data;
  }

  // ===================== RENDER =====================
  function renderStars(rating) {
    const full  = Math.floor(rating);
    const half  = rating - full >= 0.5;
    const empty = 5 - full - (half ? 1 : 0);
    let html = '<div class="stars">';
    for (let i = 0; i < full;  i++) html += '<i class="fas fa-star"></i>';
    if (half)                        html += '<i class="fas fa-star-half-alt"></i>';
    for (let i = 0; i < empty; i++) html += '<i class="far fa-star"></i>';
    html += '</div>';
    return html;
  }

  function createFoodCard(item) {
    const isFav = isFavourite(item.id);
    const card = document.createElement('div');
    card.className = 'food-card animate-on-scroll';
    card.dataset.id = item.id;

    const badges = [
      `<span class="badge ${item.veg ? 'badge--veg' : 'badge--non-veg'}">${item.veg ? '🌿 Veg' : '🍖 Non-Veg'}</span>`,
      item.bestseller ? `<span class="badge badge--bestseller">⭐ Bestseller</span>` : ''
    ].join('');

    card.innerHTML = `
      <div class="food-card__img-wrap" data-id="${item.id}" title="View details" role="button" tabindex="0">
        <img
          src="${item.image}"
          alt="${escapeHtml(item.name)}"
          loading="lazy"
          onerror="this.src='assets/images/food/pizza-classic.jpg'"
        />
        <div class="food-card__badges">${badges}</div>
        <button
          class="food-card__fav ${isFav ? 'active' : ''}"
          data-id="${item.id}"
          aria-label="${isFav ? 'Remove from' : 'Add to'} favourites"
          aria-pressed="${isFav}"
        >
          <i class="${isFav ? 'fas' : 'far'} fa-heart"></i>
        </button>
      </div>
      <div class="food-card__body">
        <h3 class="food-card__name" data-id="${item.id}" role="button" tabindex="0">${escapeHtml(item.name)}</h3>
        <p class="food-card__desc">${escapeHtml(item.description)}</p>
        <div class="food-card__rating">
          ${renderStars(item.rating)}
          <span class="food-card__rating-val">${item.rating}</span>
          <span class="food-card__rating-count">(${item.ratingCount})</span>
        </div>
        <div class="food-card__footer">
          <span class="food-card__price">₹${item.price}</span>
          <button class="food-card__add-btn" data-id="${item.id}" aria-label="Add ${escapeHtml(item.name)} to cart">
            <i class="fas fa-plus"></i> Add
          </button>
        </div>
      </div>
    `;

    // Trigger scroll animation
    requestAnimationFrame(() => {
      setTimeout(() => card.classList.add('in-view'), 50);
    });

    return card;
  }

  function renderMenuGrid() {
    const data = getFilteredData();
    if (!menuGrid) return;

    menuGrid.innerHTML = '';

    if (data.length === 0) {
      menuEmpty.style.display = '';
      loadMoreWrap.style.display = 'none';
      return;
    }

    menuEmpty.style.display = 'none';

    const toShow = data.slice(0, visibleCount);
    toShow.forEach((item, i) => {
      const card = createFoodCard(item);
      card.style.transitionDelay = `${(i % 8) * 0.05}s`;
      menuGrid.appendChild(card);
    });

    // Load more
    if (data.length > visibleCount) {
      loadMoreWrap.style.display = '';
    } else {
      loadMoreWrap.style.display = 'none';
    }
  }

  function renderPopularDishes() {
    if (!popularGrid) return;
    const popular = FOOD_DATA.filter(item => item.popular);
    popularGrid.innerHTML = '';
    popular.forEach((item, i) => {
      const card = createFoodCard(item);
      card.style.transitionDelay = `${i * 0.1}s`;
      popularGrid.appendChild(card);
    });
  }

  // ===================== FOOD MODAL =====================
  function openFoodModal(id) {
    const item = FOOD_DATA.find(f => f.id === parseInt(id));
    if (!item || !foodModal) return;

    currentModalId  = item.id;
    currentModalQty = 1;

    if (fmImg)    { fmImg.src = item.image; fmImg.alt = item.name; }
    if (fmName)   fmName.textContent  = item.name;
    if (fmDesc)   fmDesc.textContent  = item.description;
    if (fmPrice)  fmPrice.textContent = `₹${item.price}`;
    if (fmQtyEl)  fmQtyEl.textContent = '1';

    if (fmBadges) {
      fmBadges.innerHTML = `
        <span class="badge ${item.veg ? 'badge--veg' : 'badge--non-veg'}">${item.veg ? '🌿 Vegetarian' : '🍖 Non-Vegetarian'}</span>
        ${item.bestseller ? '<span class="badge badge--bestseller">⭐ Bestseller</span>' : ''}
      `;
    }

    if (fmRating) {
      fmRating.innerHTML = `
        ${renderStars(item.rating)}
        <span style="margin-left:0.5rem;font-size:0.85rem;color:var(--color-text-light);">${item.rating} (${item.ratingCount} reviews)</span>
      `;
    }

    foodModal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeFoodModal() {
    if (foodModal) {
      foodModal.classList.remove('open');
      document.body.style.overflow = '';
    }
  }

  // ===================== EVENTS =====================
  function bindMenuEvents() {
    // Filter buttons
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        currentCategory = btn.dataset.category;
        visibleCount = ITEMS_PER_PAGE;
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderMenuGrid();
      });
    });

    // Search
    if (searchInput) {
      searchInput.addEventListener('input', () => {
        searchQuery  = searchInput.value;
        visibleCount = ITEMS_PER_PAGE;
        searchClear.style.display = searchQuery ? '' : 'none';
        renderMenuGrid();
      });
    }

    if (searchClear) {
      searchClear.addEventListener('click', () => {
        searchInput.value = '';
        searchQuery = '';
        searchClear.style.display = 'none';
        visibleCount = ITEMS_PER_PAGE;
        renderMenuGrid();
        searchInput.focus();
      });
    }

    // Sort
    if (sortSelect) {
      sortSelect.addEventListener('change', () => {
        currentSort  = sortSelect.value;
        visibleCount = ITEMS_PER_PAGE;
        renderMenuGrid();
      });
    }

    // Reset
    if (menuResetBtn) {
      menuResetBtn.addEventListener('click', () => {
        currentCategory = 'all';
        currentSort     = 'default';
        searchQuery     = '';
        visibleCount    = ITEMS_PER_PAGE;
        if (searchInput) searchInput.value = '';
        if (sortSelect)  sortSelect.value  = 'default';
        if (searchClear) searchClear.style.display = 'none';
        filterBtns.forEach(b => b.classList.toggle('active', b.dataset.category === 'all'));
        renderMenuGrid();
      });
    }

    // Load more
    if (loadMoreBtn) {
      loadMoreBtn.addEventListener('click', () => {
        visibleCount += ITEMS_PER_PAGE;
        renderMenuGrid();
        loadMoreBtn.blur();
      });
    }

    // Delegated: add-to-cart, fav, open modal
    document.addEventListener('click', (e) => {
      // Add to cart
      const addBtn = e.target.closest('.food-card__add-btn');
      if (addBtn) {
        const id   = parseInt(addBtn.dataset.id);
        const item = FOOD_DATA.find(f => f.id === id);
        if (item && window.CartModule) window.CartModule.addItem(item);
        return;
      }

      // Favourite
      const favBtn = e.target.closest('.food-card__fav');
      if (favBtn) {
        e.stopPropagation();
        toggleFavourite(parseInt(favBtn.dataset.id));
        return;
      }

      // Open modal via image or name
      const imgWrap = e.target.closest('.food-card__img-wrap[data-id]');
      if (imgWrap && !e.target.closest('.food-card__fav')) {
        openFoodModal(imgWrap.dataset.id);
        return;
      }

      const nameEl = e.target.closest('.food-card__name[data-id]');
      if (nameEl) {
        openFoodModal(nameEl.dataset.id);
        return;
      }
    });

    // Keyboard accessibility for image wrap and name
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        if (e.target.closest('.food-card__fav') || e.target.closest('.food-card__add-btn')) {
          return;
        }
        const imgWrap = e.target.closest('.food-card__img-wrap[data-id]');
        const nameEl  = e.target.closest('.food-card__name[data-id]');
        if (imgWrap) openFoodModal(imgWrap.dataset.id);
        else if (nameEl) openFoodModal(nameEl.dataset.id);
      }
    });

    // Food modal events
    if (foodModalOverlay) foodModalOverlay.addEventListener('click', closeFoodModal);
    if (foodModalClose)   foodModalClose.addEventListener('click', closeFoodModal);

    if (fmQtyDec) {
      fmQtyDec.addEventListener('click', () => {
        currentModalQty = Math.max(1, currentModalQty - 1);
        if (fmQtyEl) fmQtyEl.textContent = currentModalQty;
      });
    }

    if (fmQtyInc) {
      fmQtyInc.addEventListener('click', () => {
        currentModalQty = Math.min(20, currentModalQty + 1);
        if (fmQtyEl) fmQtyEl.textContent = currentModalQty;
      });
    }

    if (fmAddCart) {
      fmAddCart.addEventListener('click', () => {
        const item = FOOD_DATA.find(f => f.id === currentModalId);
        if (item && window.CartModule) {
          window.CartModule.addItem(item, currentModalQty);
          closeFoodModal();
        }
      });
    }

    // Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeFoodModal();
    });
  }

  // ===================== OFFERS =====================
  function bindOfferEvents() {
    // Copy code buttons
    document.querySelectorAll('.copy-code-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const code = btn.dataset.code;
        if (navigator.clipboard) {
          navigator.clipboard.writeText(code).then(() => {
            showToast(`Code "${code}" copied!`, 'success');
          }).catch(() => {
            showToast(`Code: ${code}`, 'info');
          });
        } else {
          showToast(`Code: ${code}`, 'info');
        }
      });
    });

    // Offer apply buttons
    document.querySelectorAll('.offer-apply-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const offer = btn.dataset.offer;
        if (offer === 'first-order') {
          showToast('Offer AZURE20 applied! Explore the menu and add items.', 'success', 4000);
          document.querySelector('#menu').scrollIntoView({ behavior: 'smooth' });
        } else if (offer === 'bogo-pizza') {
          showToast('BOGOPIZZA offer noted! Add pizzas to your cart (dine-in only).', 'info', 4000);
          currentCategory = 'pizza';
          document.querySelectorAll('.filter-btn').forEach(b => {
            b.classList.toggle('active', b.dataset.category === 'pizza');
          });
          renderMenuGrid();
          document.querySelector('#menu').scrollIntoView({ behavior: 'smooth' });
        }
      });
    });
  }

  // ===================== INIT =====================
  function init() {
    loadFavourites();
    renderPopularDishes();
    renderMenuGrid();
    bindMenuEvents();
    bindOfferEvents();
  }

  document.addEventListener('DOMContentLoaded', init);
  window.MenuModule = { renderMenuGrid, renderPopularDishes };
})();
