/* ==========================================================================
   NEPLE Motion — Lightweight Reveal Controller
   Zero RAF scroll loops; native smooth scroll + GPU IntersectionObserver only.
   ========================================================================== */

(function () {
  'use strict';

  var reducedMotion =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function initStaggerIndices() {
    var containers = document.querySelectorAll('[data-nm-stagger]');
    containers.forEach(function (container) {
      var items = container.querySelectorAll('.nm-reveal');
      items.forEach(function (item, idx) {
        item.style.setProperty('--nm-stagger-i', String(idx));
      });
    });
  }

  function initScrollReveal() {
    var targets = document.querySelectorAll('.nm-reveal');
    if (!targets.length) return;

    if (reducedMotion || typeof window.IntersectionObserver !== 'function') {
      targets.forEach(function (el) {
        el.classList.add('is-visible');
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -30px 0px'
      }
    );

    targets.forEach(function (el) {
      observer.observe(el);
    });
  }

  function boot() {
    initStaggerIndices();
    initScrollReveal();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
