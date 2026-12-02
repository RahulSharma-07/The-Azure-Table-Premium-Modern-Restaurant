/* ============================================================
   THE AZURE TABLE – MAIN JS
   js/main.js
   Navbar, testimonials, scroll animations, back-to-top.
   ============================================================ */

(function Main() {
  'use strict';

  document.addEventListener('DOMContentLoaded', () => {
    initNavbar();
    initScrollAnimations();
    initTestimonials();
    initBackToTop();
    initSmoothScroll();
  });

  // ===================== NAVBAR =====================
  function initNavbar() {
    const navbar     = document.getElementById('navbar');
    const hamburger  = document.getElementById('hamburger');
    const mobileNav  = document.getElementById('mobile-nav');
    const mobileLinks= document.querySelectorAll('.mobile-nav__link');
    const navLinks   = document.querySelectorAll('.navbar__link');
    const sections   = document.querySelectorAll('section[id]');

    // Scroll state
    function onScroll() {
      if (!navbar) return;
      if (window.scrollY > 10) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }

      // Active link highlight
      let currentId = '';
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 60) {
        // At the bottom of the page, highlight the last section
        const lastSec = sections[sections.length - 1];
        if (lastSec) currentId = lastSec.id;
      } else {
        sections.forEach(sec => {
          const rect = sec.getBoundingClientRect();
          if (rect.top <= 120) currentId = sec.id;
        });
      }

      navLinks.forEach(link => {
        link.classList.toggle('active', link.dataset.section === currentId);
      });
      mobileLinks.forEach(link => {
        link.classList.toggle('active', link.dataset.section === currentId);
      });
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll(); // run immediately

    // Hamburger toggle
    if (hamburger && mobileNav) {
      hamburger.addEventListener('click', () => {
        const isOpen = hamburger.classList.toggle('open');
        hamburger.setAttribute('aria-expanded', isOpen);
        mobileNav.classList.toggle('open', isOpen);
      });
    }

    // Close mobile nav on link click
    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        hamburger?.classList.remove('open');
        hamburger?.setAttribute('aria-expanded', 'false');
        mobileNav?.classList.remove('open');
      });
    });

    // Close mobile nav on outside click
    document.addEventListener('click', (e) => {
      if (mobileNav?.classList.contains('open')) {
        if (!mobileNav.contains(e.target) && !hamburger?.contains(e.target)) {
          hamburger?.classList.remove('open');
          hamburger?.setAttribute('aria-expanded', 'false');
          mobileNav.classList.remove('open');
        }
      }
    });
  }

  // ===================== SMOOTH SCROLL =====================
  function initSmoothScroll() {
    // Handle all anchor links pointing to #section
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', (e) => {
        const target = document.querySelector(anchor.getAttribute('href'));
        if (target) {
          e.preventDefault();
          const navHeight = document.getElementById('navbar')?.offsetHeight || 72;
          const top = target.getBoundingClientRect().top + window.scrollY - navHeight - 10;
          window.scrollTo({ top, behavior: 'smooth' });
        }
      });
    });
  }

  // ===================== SCROLL ANIMATIONS =====================
  function initScrollAnimations() {
    const elements = document.querySelectorAll('.animate-on-scroll');

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          // Don't unobserve food cards (they re-render on filter)
          if (!entry.target.classList.contains('food-card')) {
            observer.unobserve(entry.target);
          }
        }
      });
    }, { rootMargin: '0px 0px -60px 0px', threshold: 0.1 });

    elements.forEach(el => observer.observe(el));

    // Re-run on new cards (menu filter)
    window.observeNewCards = function() {
      document.querySelectorAll('.animate-on-scroll:not(.in-view)').forEach(el => {
        observer.observe(el);
      });
    };
  }

  // ===================== TESTIMONIALS SLIDER =====================
  function initTestimonials() {
    const track       = document.getElementById('testimonials-track');
    const dotsContainer = document.getElementById('testimonials-dots');
    const prevBtn     = document.getElementById('test-prev');
    const nextBtn     = document.getElementById('test-next');

    if (!track || !TESTIMONIALS_DATA || !TESTIMONIALS_DATA.length) return;

    let currentSlide = 0;
    const isMobile   = () => window.innerWidth <= 768;
    const isTablet   = () => window.innerWidth <= 1024 && window.innerWidth > 768;

    function slidesVisible() {
      if (isMobile())  return 1;
      if (isTablet())  return 2;
      return 3;
    }

    function renderStars(n) {
      return Array.from({ length: 5 }, (_, i) =>
        `<i class="${i < n ? 'fas' : 'far'} fa-star" style="color:var(--color-star);font-size:0.8rem;"></i>`
      ).join('');
    }

    // Build slides
    track.innerHTML = '';
    TESTIMONIALS_DATA.forEach(t => {
      const card = document.createElement('div');
      card.className = 'testimonial-card';
      card.innerHTML = `
        <div class="testimonial-card__quote">"</div>
        <p class="testimonial-card__text">${escapeHtml(t.text)}</p>
        <div class="testimonial-card__author">
          <img
            class="testimonial-card__avatar"
            src="${t.avatar}"
            alt="${escapeHtml(t.name)}"
            loading="lazy"
            onerror="this.src='assets/images/customers/customer-1.jpg'"
          />
          <div class="testimonial-card__info">
            <strong>${escapeHtml(t.name)}</strong>
            <span>${escapeHtml(t.role)}</span>
            <div class="testimonial-card__rating">${renderStars(t.rating)}</div>
          </div>
        </div>
      `;
      track.appendChild(card);
    });

    // Build dots
    if (dotsContainer) {
      dotsContainer.innerHTML = '';
      const totalDots = Math.ceil(TESTIMONIALS_DATA.length / slidesVisible());
      for (let i = 0; i < totalDots; i++) {
        const dot = document.createElement('button');
        dot.className = `testimonials__dot${i === 0 ? ' active' : ''}`;
        dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
        dot.addEventListener('click', () => goToSlide(i));
        dotsContainer.appendChild(dot);
      }
    }

    function goToSlide(index) {
      const total  = TESTIMONIALS_DATA.length;
      const vis    = slidesVisible();
      const maxIdx = Math.max(0, total - vis);
      currentSlide = Math.max(0, Math.min(index, maxIdx));

      const firstCard = track.children[0];
      const cardWidth = firstCard ? firstCard.getBoundingClientRect().width : 0;
      const gap       = parseFloat(getComputedStyle(track).gap) || 24;
      track.style.transform = `translateX(-${currentSlide * (cardWidth + gap)}px)`;

      // Update dots
      if (dotsContainer) {
        const totalDots = Math.ceil(total / vis);
        const dotIdx    = Math.min(index, totalDots - 1);
        dotsContainer.querySelectorAll('.testimonials__dot').forEach((d, i) => {
          d.classList.toggle('active', i === dotIdx);
        });
      }
    }

    function next() {
      const vis    = slidesVisible();
      const maxIdx = Math.max(0, TESTIMONIALS_DATA.length - vis);
      goToSlide(currentSlide + vis > maxIdx ? 0 : currentSlide + 1);
    }

    function prev() {
      const vis    = slidesVisible();
      const maxIdx = Math.max(0, TESTIMONIALS_DATA.length - vis);
      goToSlide(currentSlide <= 0 ? maxIdx : currentSlide - 1);
    }

    if (nextBtn) nextBtn.addEventListener('click', next);
    if (prevBtn) prevBtn.addEventListener('click', prev);

    // Auto-play
    let autoPlay = setInterval(next, 5000);

    track.addEventListener('mouseenter', () => clearInterval(autoPlay));
    track.addEventListener('mouseleave', () => { autoPlay = setInterval(next, 5000); });

    // Responsive rebuild
    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        currentSlide = 0;
        goToSlide(0);
        // Rebuild dots
        if (dotsContainer) {
          dotsContainer.innerHTML = '';
          const totalDots = Math.ceil(TESTIMONIALS_DATA.length / slidesVisible());
          for (let i = 0; i < totalDots; i++) {
            const dot = document.createElement('button');
            dot.className = `testimonials__dot${i === 0 ? ' active' : ''}`;
            dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
            dot.addEventListener('click', () => goToSlide(i));
            dotsContainer.appendChild(dot);
          }
        }
      }, 300);
    });

    // Touch swipe
    let touchStart = 0;
    track.addEventListener('touchstart', (e) => { touchStart = e.changedTouches[0].clientX; }, { passive: true });
    track.addEventListener('touchend', (e) => {
      const dx = e.changedTouches[0].clientX - touchStart;
      if (Math.abs(dx) > 50) { if (dx < 0) next(); else prev(); }
    }, { passive: true });
  }

  // ===================== BACK TO TOP =====================
  function initBackToTop() {
    const btn = document.getElementById('back-to-top');
    if (!btn) return;

    window.addEventListener('scroll', () => {
      btn.classList.toggle('visible', window.scrollY > 400);
    }, { passive: true });

    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

})(); // end Main
