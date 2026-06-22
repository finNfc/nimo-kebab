/* ============================================
   NiMo — Main App Controller
   ============================================ */

(function() {
  'use strict';

  // ─── Dynamic Open/Closed Status ───
  function updateOpenStatus() {
    const badge = document.getElementById('statusBadge');
    if (!badge) return;

    const now = new Date();
    const day = now.getDay(); // 0=Sun, 1=Mon, ... 6=Sat
    const hour = now.getHours();
    const minute = now.getMinutes();
    const time = hour + minute / 60;

    let openHour = 11;
    let closeHour = (day >= 5 || day === 0) ? 22 : 21; // Fri-Sun close at 22:00

    const isOpen = time >= openHour && time < closeHour;

    if (isOpen) {
      badge.textContent = '● Open Now';
      badge.className = 'badge badge--open';
    } else {
      badge.textContent = '● Closed';
      badge.className = 'badge badge--closed';
    }
  }

  // ─── Button Ripple Effect ───
  document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
      const rect = this.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      this.style.setProperty('--ripple-x', x + '%');
      this.style.setProperty('--ripple-y', y + '%');
    });
  });

  // ─── Lightbox Image Transition ───
  const lightboxImg = document.getElementById('lightboxImage');
  if (lightboxImg) {
    lightboxImg.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
  }

  // ─── Smooth Image Loading ───
  document.querySelectorAll('img[loading="lazy"]').forEach(img => {
    img.addEventListener('load', function() {
      this.style.opacity = '1';
    });
    img.style.opacity = '0';
    img.style.transition = 'opacity 0.5s ease';

    // If already cached
    if (img.complete) {
      img.style.opacity = '1';
    }
  });

  // ─── Initialize ───
  updateOpenStatus();
  setInterval(updateOpenStatus, 60000); // Update every minute

  console.log('%c🔥 NiMo Kebab & Steak House', 'font-size: 20px; font-weight: bold; color: #D4A017;');
  console.log('%cPremium Restaurant Website', 'font-size: 12px; color: #999;');
})();
