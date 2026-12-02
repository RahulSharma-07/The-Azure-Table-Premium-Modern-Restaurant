/* ============================================================
   THE AZURE TABLE – GALLERY MODULE
   js/gallery.js
   ============================================================ */

(function GalleryModule() {
  'use strict';

  let currentIndex = 0;

  const galleryGrid     = document.getElementById('gallery-grid');
  const lightbox        = document.getElementById('gallery-lightbox');
  const lightboxOverlay = document.getElementById('lightbox-overlay');
  const lightboxClose   = document.getElementById('lightbox-close');
  const lightboxPrev    = document.getElementById('lightbox-prev');
  const lightboxNext    = document.getElementById('lightbox-next');
  const lightboxImg     = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');

  // ===================== RENDER GALLERY =====================
  function renderGallery() {
    if (!galleryGrid) return;

    galleryGrid.innerHTML = '';

    GALLERY_DATA.forEach((item, index) => {
      const div = document.createElement('div');
      div.className = 'gallery__item animate-on-scroll';
      div.style.transitionDelay = `${index * 0.07}s`;
      div.dataset.index = index;
      div.setAttribute('role', 'button');
      div.setAttribute('tabindex', '0');
      div.setAttribute('aria-label', `View: ${item.alt}`);

      div.innerHTML = `
        <img
          src="${item.thumb}"
          alt="${escapeHtml(item.alt)}"
          loading="lazy"
          onerror="this.src='assets/images/gallery/gallery-1.jpg'"
        />
        <div class="gallery__overlay">
          <i class="fas fa-expand gallery__overlay-icon"></i>
        </div>
      `;

      galleryGrid.appendChild(div);

      // Trigger animation
      requestAnimationFrame(() => {
        setTimeout(() => div.classList.add('in-view'), 100 + index * 60);
      });
    });
  }

  // ===================== LIGHTBOX =====================
  function openLightbox(index) {
    if (!lightbox) return;
    currentIndex = index;
    updateLightboxImage(index);
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }

  function updateLightboxImage(index) {
    const item = GALLERY_DATA[index];
    if (!item) return;

    if (lightboxImg) {
      lightboxImg.style.opacity = '0';
      lightboxImg.src = item.src;
      lightboxImg.alt = item.alt;
      lightboxImg.onload = () => {
        lightboxImg.style.transition = 'opacity 0.3s ease';
        lightboxImg.style.opacity = '1';
      };
    }

    if (lightboxCaption) {
      lightboxCaption.textContent = item.caption;
    }
  }

  function goNext() {
    currentIndex = (currentIndex + 1) % GALLERY_DATA.length;
    updateLightboxImage(currentIndex);
  }

  function goPrev() {
    currentIndex = (currentIndex - 1 + GALLERY_DATA.length) % GALLERY_DATA.length;
    updateLightboxImage(currentIndex);
  }

  // ===================== EVENTS =====================
  function bindEvents() {
    // Gallery item click
    if (galleryGrid) {
      galleryGrid.addEventListener('click', (e) => {
        const item = e.target.closest('.gallery__item[data-index]');
        if (item) openLightbox(parseInt(item.dataset.index));
      });

      galleryGrid.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          const item = e.target.closest('.gallery__item[data-index]');
          if (item) { e.preventDefault(); openLightbox(parseInt(item.dataset.index)); }
        }
      });
    }

    // Lightbox controls
    if (lightboxClose)   lightboxClose.addEventListener('click', closeLightbox);
    if (lightboxOverlay) lightboxOverlay.addEventListener('click', closeLightbox);
    if (lightboxNext)    lightboxNext.addEventListener('click', goNext);
    if (lightboxPrev)    lightboxPrev.addEventListener('click', goPrev);

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
      if (!lightbox || !lightbox.classList.contains('open')) return;
      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'ArrowLeft')  goPrev();
      if (e.key === 'Escape')     closeLightbox();
    });

    // Touch swipe support
    if (lightbox) {
      let touchStartX = 0;
      lightbox.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].clientX;
      }, { passive: true });

      lightbox.addEventListener('touchend', (e) => {
        const dx = e.changedTouches[0].clientX - touchStartX;
        if (Math.abs(dx) > 50) {
          if (dx < 0) goNext();
          else        goPrev();
        }
      }, { passive: true });
    }
  }

  // ===================== INIT =====================
  function init() {
    renderGallery();
    bindEvents();
  }

  document.addEventListener('DOMContentLoaded', init);
  window.GalleryModule = { openLightbox, closeLightbox };
})();
