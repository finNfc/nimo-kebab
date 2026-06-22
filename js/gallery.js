/* ============================================
   NiMo — Gallery & Lightbox
   ============================================ */

(function() {
  'use strict';

  const galleryTabs = document.querySelectorAll('#galleryTabs .filter-tab');
  const galleryItems = document.querySelectorAll('.gallery__item');
  const lightbox = document.getElementById('lightbox');
  const lightboxImage = document.getElementById('lightboxImage');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');

  let currentIndex = 0;
  let visibleItems = [];

  // ─── Gallery Filtering ───
  galleryTabs.forEach(tab => {
    tab.addEventListener('click', function() {
      const filter = this.getAttribute('data-gfilter');

      galleryTabs.forEach(t => t.classList.remove('active'));
      this.classList.add('active');

      galleryItems.forEach((item, index) => {
        const category = item.getAttribute('data-gcategory');
        const shouldShow = filter === 'all' || category === filter;

        if (shouldShow) {
          item.classList.remove('hidden');
          item.style.opacity = '0';
          item.style.transform = 'scale(0.9)';

          setTimeout(() => {
            item.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
            item.style.opacity = '1';
            item.style.transform = 'scale(1)';
          }, index * 60);
        } else {
          item.style.opacity = '0';
          setTimeout(() => {
            item.classList.add('hidden');
          }, 300);
        }
      });

      updateVisibleItems();
    });
  });

  // ─── Lightbox ───
  function updateVisibleItems() {
    visibleItems = Array.from(galleryItems).filter(item => !item.classList.contains('hidden'));
  }

  function openLightbox(index) {
    currentIndex = index;
    const item = visibleItems[index];
    const img = item.querySelector('img');
    const caption = item.getAttribute('data-caption') || '';

    lightboxImage.src = img.src;
    lightboxImage.alt = img.alt;
    lightboxCaption.textContent = caption;
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }

  function navigateLightbox(direction) {
    currentIndex += direction;

    if (currentIndex < 0) currentIndex = visibleItems.length - 1;
    if (currentIndex >= visibleItems.length) currentIndex = 0;

    const item = visibleItems[currentIndex];
    const img = item.querySelector('img');
    const caption = item.getAttribute('data-caption') || '';

    // Smooth transition
    lightboxImage.style.opacity = '0';
    lightboxImage.style.transform = 'scale(0.95)';

    setTimeout(() => {
      lightboxImage.src = img.src;
      lightboxImage.alt = img.alt;
      lightboxCaption.textContent = caption;
      lightboxImage.style.opacity = '1';
      lightboxImage.style.transform = 'scale(1)';
    }, 200);
  }

  // Event Listeners
  galleryItems.forEach((item, index) => {
    item.addEventListener('click', () => {
      updateVisibleItems();
      const visibleIndex = visibleItems.indexOf(item);
      openLightbox(visibleIndex);
    });
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxPrev) lightboxPrev.addEventListener('click', () => navigateLightbox(-1));
  if (lightboxNext) lightboxNext.addEventListener('click', () => navigateLightbox(1));

  // Close on background click
  if (lightbox) {
    lightbox.addEventListener('click', function(e) {
      if (e.target === lightbox) closeLightbox();
    });
  }

  // Keyboard navigation
  document.addEventListener('keydown', function(e) {
    if (!lightbox || !lightbox.classList.contains('open')) return;

    switch(e.key) {
      case 'Escape':
        closeLightbox();
        break;
      case 'ArrowLeft':
        navigateLightbox(-1);
        break;
      case 'ArrowRight':
        navigateLightbox(1);
        break;
    }
  });

  // Initialize
  updateVisibleItems();
})();
