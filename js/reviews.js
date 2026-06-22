/* ============================================
   NiMo — Reviews Slider
   ============================================ */

(function() {
  'use strict';

  const track = document.getElementById('reviewTrack');
  const prevBtn = document.getElementById('reviewPrev');
  const nextBtn = document.getElementById('reviewNext');
  const dotsContainer = document.getElementById('reviewDots');

  if (!track) return;

  const cards = track.querySelectorAll('.review-card');
  let currentSlide = 0;
  let slidesPerView = 3;
  let totalSlides = 0;
  let autoPlayInterval;

  function calculateSlidesPerView() {
    const width = window.innerWidth;
    if (width <= 480) return 1;
    if (width <= 768) return 1;
    if (width <= 1024) return 2;
    return 3;
  }

  function setup() {
    slidesPerView = calculateSlidesPerView();
    totalSlides = Math.max(1, cards.length - slidesPerView + 1);
    currentSlide = Math.min(currentSlide, totalSlides - 1);

    // Create dots
    if (dotsContainer) {
      dotsContainer.innerHTML = '';
      for (let i = 0; i < totalSlides; i++) {
        const dot = document.createElement('button');
        dot.className = 'reviews__dot' + (i === currentSlide ? ' active' : '');
        dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
        dot.addEventListener('click', () => goToSlide(i));
        dotsContainer.appendChild(dot);
      }
    }

    goToSlide(currentSlide);
  }

  function goToSlide(index) {
    currentSlide = index;

    // Calculate card width including margins
    const card = cards[0];
    if (!card) return;

    const cardStyle = window.getComputedStyle(card);
    const cardWidth = card.offsetWidth + parseFloat(cardStyle.marginLeft) + parseFloat(cardStyle.marginRight);
    const offset = -currentSlide * cardWidth;

    track.style.transform = `translateX(${offset}px)`;

    // Update dots
    const dots = dotsContainer ? dotsContainer.querySelectorAll('.reviews__dot') : [];
    dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === currentSlide);
    });
  }

  function nextSlide() {
    goToSlide(currentSlide >= totalSlides - 1 ? 0 : currentSlide + 1);
  }

  function prevSlide() {
    goToSlide(currentSlide <= 0 ? totalSlides - 1 : currentSlide - 1);
  }

  // Auto-play
  function startAutoPlay() {
    autoPlayInterval = setInterval(nextSlide, 5000);
  }

  function stopAutoPlay() {
    clearInterval(autoPlayInterval);
  }

  // Event Listeners
  if (prevBtn) prevBtn.addEventListener('click', () => { prevSlide(); stopAutoPlay(); startAutoPlay(); });
  if (nextBtn) nextBtn.addEventListener('click', () => { nextSlide(); stopAutoPlay(); startAutoPlay(); });

  // Pause on hover
  const slider = document.getElementById('reviewSlider');
  if (slider) {
    slider.addEventListener('mouseenter', stopAutoPlay);
    slider.addEventListener('mouseleave', startAutoPlay);
  }

  // Touch support
  let touchStartX = 0;
  let touchEndX = 0;

  if (track) {
    track.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
      stopAutoPlay();
    }, { passive: true });

    track.addEventListener('touchend', (e) => {
      touchEndX = e.changedTouches[0].screenX;
      const diff = touchStartX - touchEndX;

      if (Math.abs(diff) > 50) {
        if (diff > 0) nextSlide();
        else prevSlide();
      }

      startAutoPlay();
    }, { passive: true });
  }

  // Responsive
  window.addEventListener('resize', () => {
    setup();
  });

  // Initialize
  setup();
  startAutoPlay();
})();
