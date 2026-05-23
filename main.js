/* ========== main.js ========== */
(() => {
  'use strict';

  /* ---------- Navbar scroll effect ---------- */
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navLinks  = document.getElementById('navLinks');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  });

  /* Mobile nav toggle */
  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });

  /* Mobile dropdown toggle */
  navLinks.querySelectorAll('.has-dropdown > a').forEach(a => {
    a.addEventListener('click', (e) => {
      if (window.innerWidth <= 1024) {
        e.preventDefault();
        a.parentElement.classList.toggle('open');
      }
    });
  });

  /* Close mobile nav on link click */
  navLinks.querySelectorAll('.dropdown a').forEach(a => {
    a.addEventListener('click', () => navLinks.classList.remove('open'));
  });

  /* ---------- Active nav link on scroll ---------- */
  const sections = document.querySelectorAll('section[id]');
  const navItems = navLinks.querySelectorAll('a[href^="#"]');

  function setActiveNav() {
    let current = '';
    sections.forEach(sec => {
      const top = sec.offsetTop - 140;
      if (window.scrollY >= top) current = sec.id;
    });
    navItems.forEach(a => {
      a.classList.toggle('active', a.getAttribute('href') === '#' + current);
    });
  }
  window.addEventListener('scroll', setActiveNav);

  /* ---------- Hero Slider ---------- */
  const slides = document.querySelectorAll('.hero-slide');
  const dots   = document.querySelectorAll('.dot');
  const prevBtn = document.getElementById('heroPrev');
  const nextBtn = document.getElementById('heroNext');
  let currentSlide = 0;
  const slideCount = slides.length;
  let slideInterval;
  let isTransitioning = false;

  function showSlide(index) {
    if (isTransitioning) return;
    isTransitioning = true;
    slides.forEach((s, i) => {
      s.classList.toggle('active', i === index);
    });
    dots.forEach((d, i) => d.classList.toggle('active', i === index));
    currentSlide = index;
    setTimeout(() => { isTransitioning = false; }, 800);
  }

  function nextSlide() { showSlide((currentSlide + 1) % slideCount); }
  function prevSlide() { showSlide((currentSlide - 1 + slideCount) % slideCount); }

  function startAutoSlide() {
    slideInterval = setInterval(nextSlide, 5000);
  }
  function resetAutoSlide() {
    clearInterval(slideInterval);
    startAutoSlide();
  }

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => { showSlide(i); resetAutoSlide(); });
  });

  prevBtn.addEventListener('click', () => { prevSlide(); resetAutoSlide(); });
  nextBtn.addEventListener('click', () => { nextSlide(); resetAutoSlide(); });

  /* Touch/swipe support */
  let touchStartX = 0;
  const heroEl = document.getElementById('hero');
  heroEl.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
  heroEl.addEventListener('touchend', e => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      diff > 0 ? nextSlide() : prevSlide();
      resetAutoSlide();
    }
  }, { passive: true });

  startAutoSlide();

  /* ---------- Counter animation ---------- */
  const counters = document.querySelectorAll('.st-num');

  function runCounters() {
    counters.forEach(el => {
      if (el.dataset.done) return;
      const rect = el.getBoundingClientRect();
      if (rect.top > window.innerHeight) return;

      el.dataset.done = '1';
      const target = +el.dataset.target;
      const duration = 2000;
      const start = performance.now();

      function tick(now) {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const ease = 1 - (1 - progress) * (1 - progress);
        el.textContent = Math.floor(ease * target).toLocaleString();
        if (progress < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    });
  }
  window.addEventListener('scroll', runCounters);

  /* ---------- Scroll reveal ---------- */
  const reveals = document.querySelectorAll(
    '.about-text, .about-visual, .product-card, .solution-card, .partner-card, .news-card, .stat-card, .market-stat-card, .highlight, .ci-item, .contact-form, .section-header'
  );
  reveals.forEach(el => el.classList.add('reveal'));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

  reveals.forEach(el => observer.observe(el));

  /* ---------- Back to top ---------- */
  const backBtn = document.createElement('div');
  backBtn.className = 'back-to-top';
  backBtn.textContent = '↑';
  backBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  document.body.appendChild(backBtn);

  window.addEventListener('scroll', () => {
    backBtn.classList.toggle('show', window.scrollY > 600);
  });

  /* ---------- Smooth scroll for anchor links ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const href = a.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const offset = navbar.offsetHeight + 20;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  /* ---------- Contact form (demo) ---------- */
  const form = document.getElementById('contactForm');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    btn.textContent = '提交成功 ✓';
    btn.style.pointerEvents = 'none';
    setTimeout(() => {
      btn.textContent = '提交留言';
      btn.style.pointerEvents = '';
      form.reset();
    }, 3000);
  });

  /* ---------- Parallax on hero ---------- */
  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    if (scrolled < window.innerHeight) {
      const activeSlide = document.querySelector('.hero-slide.active');
      if (activeSlide) {
        activeSlide.style.backgroundPositionY = scrolled * 0.3 + 'px';
      }
    }
  }, { passive: true });

  /* ---------- Partners vertical infinite scroll (wheel-based) ---------- */
  const pvContainer = document.getElementById('partnersVertical');
  const pvContent = document.getElementById('pvContent');

  if (pvContainer && pvContent) {
    /* 先复制一份内容，确保有足够的滚动长度 */
    const originalRows = pvContent.querySelectorAll('.pv-row');
    originalRows.forEach(row => {
      pvContent.appendChild(row.cloneNode(true));
    });

    pvContainer.addEventListener('wheel', (e) => {
      e.preventDefault();
      const delta = e.deltaY;
      pvContainer.scrollTop += delta;

      const rows = pvContent.querySelectorAll('.pv-row');
      if (!rows.length) return;
      const rowH = rows[0].offsetHeight + 20; /* 含gap */

      /* 滚到顶部附近 → 补底 */
      if (pvContainer.scrollTop < rowH) {
        const lastRow = rows[rows.length - 1];
        pvContent.insertBefore(lastRow.cloneNode(true), pvContent.firstChild);
        pvContainer.scrollTop += rowH;
        pvContent.removeChild(lastRow);
      }

      /* 滚到底部附近 → 补顶 */
      const maxScroll = pvContent.scrollHeight - pvContainer.clientHeight;
      if (pvContainer.scrollTop > maxScroll - rowH) {
        const firstRow = rows[0];
        pvContent.appendChild(firstRow.cloneNode(true));
        pvContainer.scrollTop -= rowH;
        pvContent.removeChild(firstRow);
      }
    }, { passive: false });
  }

})();
