/* ============================================
   NiMo — Page Loader
   ============================================ */

(function() {
  'use strict';

  const loader = document.getElementById('pageLoader');

  function hideLoader() {
    if (loader) {
      loader.classList.add('hidden');
      document.body.classList.remove('loading');

      // Remove from DOM after transition
      setTimeout(() => {
        if (loader.parentNode) {
          loader.parentNode.removeChild(loader);
        }
      }, 600);
    }
  }

  // Hide loader when page is fully loaded
  window.addEventListener('load', function() {
    // Minimum display time for branding effect
    setTimeout(hideLoader, 800);
  });

  // Fallback: hide after 3 seconds regardless
  setTimeout(hideLoader, 3000);
})();
