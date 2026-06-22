/* ============================================
   NiMo — Reservation Form
   ============================================ */

(function() {
  'use strict';

  const form = document.getElementById('reservationForm');
  const successOverlay = document.getElementById('reservationSuccess');
  const btnText = document.getElementById('reserveBtnText');
  const btnLoader = document.getElementById('reserveBtnLoader');

  if (!form) return;

  // Set minimum date to today
  const dateInput = document.getElementById('resDate');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
  }

  // ─── Validation ───
  function validateField(field) {
    const value = field.value.trim();
    const group = field.closest('.form-group');

    if (!group) return true;

    let isValid = true;

    if (field.hasAttribute('required') && !value) {
      isValid = false;
    }

    if (field.type === 'email' && value) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      isValid = emailRegex.test(value);
    }

    if (field.type === 'tel' && value) {
      const phoneRegex = /^[\+]?[\d\s\-()]{8,}$/;
      isValid = phoneRegex.test(value);
    }

    if (isValid) {
      group.classList.remove('error');
    } else {
      group.classList.add('error');
    }

    return isValid;
  }

  // Real-time validation
  form.querySelectorAll('.form-input').forEach(input => {
    input.addEventListener('blur', function() {
      validateField(this);
    });

    input.addEventListener('input', function() {
      const group = this.closest('.form-group');
      if (group && group.classList.contains('error')) {
        validateField(this);
      }
    });
  });

  // ─── Form Submission ───
  form.addEventListener('submit', function(e) {
    e.preventDefault();

    const fields = form.querySelectorAll('.form-input[required]');
    let allValid = true;

    fields.forEach(field => {
      if (!validateField(field)) {
        allValid = false;
      }
    });

    // Also validate email if filled
    const emailField = document.getElementById('resEmail');
    if (emailField && emailField.value.trim()) {
      if (!validateField(emailField)) {
        allValid = false;
      }
    }

    if (!allValid) {
      // Scroll to first error
      const firstError = form.querySelector('.form-group.error');
      if (firstError) {
        firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }

    // Show loading state
    if (btnText) btnText.style.display = 'none';
    if (btnLoader) btnLoader.style.display = 'inline-flex';

    // Simulate submission (demo)
    setTimeout(() => {
      if (btnText) btnText.style.display = '';
      if (btnLoader) btnLoader.style.display = 'none';

      // Show success
      if (successOverlay) {
        successOverlay.classList.add('show');
      }

      // Reset form
      form.reset();
      form.querySelectorAll('.form-group').forEach(g => g.classList.remove('error'));
    }, 1500);
  });
})();
