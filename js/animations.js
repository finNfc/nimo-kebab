/* ============================================
   NiMo — Scroll Animations
   ============================================ */

(function() {
  'use strict';

  // ─── Scroll Reveal via IntersectionObserver ───
  const revealElements = document.querySelectorAll('.reveal, .stagger');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        // Don't unobserve to allow re-animation if needed
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => {
    revealObserver.observe(el);
  });

  // ─── Parallax Hero Background ───
  const heroBg = document.getElementById('heroBg');

  function handleParallax() {
    if (!heroBg) return;

    const scrollY = window.scrollY;
    const heroSection = heroBg.closest('.hero');

    if (heroSection && scrollY < heroSection.offsetHeight) {
      const offset = scrollY * 0.4;
      heroBg.style.transform = `translateY(${offset}px) scale(1.1)`;
    }
  }

  window.addEventListener('scroll', handleParallax, { passive: true });

  // ─── Animated Counters ───
  const counters = document.querySelectorAll('[data-counter]');

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(counter => counterObserver.observe(counter));

  function animateCounter(element) {
    const target = parseFloat(element.getAttribute('data-counter'));
    const isFloat = target % 1 !== 0;
    const duration = 2000;
    const startTime = performance.now();

    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeOut = 1 - Math.pow(1 - progress, 3);
      const current = target * easeOut;

      element.textContent = isFloat ? current.toFixed(1) : Math.floor(current);

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        element.textContent = isFloat ? target.toFixed(1) : target;
      }
    }

    requestAnimationFrame(update);
  }

  // ─── Review Bar Animations ───
  const barFills = document.querySelectorAll('.reviews__bar-fill');

  const barObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const width = entry.target.getAttribute('data-width');
        setTimeout(() => {
          entry.target.style.width = width + '%';
        }, 300);
        barObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  barFills.forEach(bar => barObserver.observe(bar));

  // ─── Initial parallax ───
  handleParallax();
})();
