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

  /* Close mobile nav on link click */
  navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => navLinks.classList.remove('open'));
  });

  /* ---------- Active nav link on scroll ---------- */
  const sections = document.querySelectorAll('section[id]');
  const navItems = navLinks.querySelectorAll('a');

  function setActiveNav() {
    let current = '';
    sections.forEach(sec => {
      const top = sec.offsetTop - 120;
      if (window.scrollY >= top) current = sec.id;
    });
    navItems.forEach(a => {
      a.classList.toggle('active', a.getAttribute('href') === '#' + current);
    });
  }
  window.addEventListener('scroll', setActiveNav);

  /* ---------- Counter animation ---------- */
  const counters = document.querySelectorAll('.stat-num');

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
        /* ease-out quad */
        const ease = 1 - (1 - progress) * (1 - progress);
        el.textContent = Math.floor(ease * target);
        if (progress < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    });
  }
  window.addEventListener('scroll', runCounters);

  /* ---------- Scroll reveal ---------- */
  const reveals = document.querySelectorAll(
    '.about-text, .about-visual, .product-card, .adv-card, .ci-item, .contact-form, .highlight'
  );
  reveals.forEach(el => el.classList.add('reveal'));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  reveals.forEach(el => observer.observe(el));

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

})();
