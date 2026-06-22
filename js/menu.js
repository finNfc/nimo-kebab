/* ============================================
   NiMo — Menu Filtering & Favorites
   ============================================ */

(function() {
  'use strict';

  const menuTabs = document.querySelectorAll('#menuTabs .filter-tab');
  const menuCards = document.querySelectorAll('.menu-card');
  const favButtons = document.querySelectorAll('.fav-btn');

  // ─── Category Filtering ───
  menuTabs.forEach(tab => {
    tab.addEventListener('click', function() {
      const filter = this.getAttribute('data-filter');

      // Update active tab
      menuTabs.forEach(t => t.classList.remove('active'));
      this.classList.add('active');

      // Filter cards with animation
      menuCards.forEach((card, index) => {
        const category = card.getAttribute('data-category');
        const shouldShow = filter === 'all' || category === filter;

        if (shouldShow) {
          card.classList.remove('hidden');
          card.style.opacity = '0';
          card.style.transform = 'translateY(20px)';

          setTimeout(() => {
            card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, index * 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'scale(0.95)';
          setTimeout(() => {
            card.classList.add('hidden');
          }, 300);
        }
      });
    });
  });

  // ─── Favorite Button Toggle ───
  favButtons.forEach(btn => {
    btn.addEventListener('click', function(e) {
      e.preventDefault();
      e.stopPropagation();

      this.classList.toggle('active');

      if (this.classList.contains('active')) {
        this.textContent = '♥';
        this.style.color = '';
      } else {
        this.textContent = '♡';
      }
    });
  });
})();
