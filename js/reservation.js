/* ============================================================
   THE AZURE TABLE – RESERVATION MODULE
   js/reservation.js
   ============================================================ */

(function ReservationModule() {
  'use strict';

  const form = document.getElementById('reservation-form');
  if (!form) return;

  // Set min date to today
  const dateInput = document.getElementById('res-date');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
  }

  // ===================== VALIDATION =====================
  function validateName(value) {
    if (!value.trim()) return 'Full name is required.';
    if (value.trim().length < 2) return 'Name must be at least 2 characters.';
    return '';
  }

  function validateEmail(value) {
    if (!value.trim()) return 'Email address is required.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Enter a valid email address.';
    return '';
  }

  function validatePhone(value) {
    if (!value.trim()) return 'Phone number is required.';
    if (!/^[6-9]\d{9}$/.test(value.trim())) return 'Enter a valid 10-digit Indian mobile number.';
    return '';
  }

  function validateDate(value) {
    if (!value) return 'Please select a reservation date.';
    const parts = value.split('-').map(Number);
    if (parts.length !== 3 || parts.some(isNaN)) return 'Invalid date format.';
    const selected = new Date(parts[0], parts[1] - 1, parts[2]);
    const today    = new Date();
    today.setHours(0, 0, 0, 0);
    if (selected < today) return 'Date cannot be in the past.';
    return '';
  }

  function validateTime(value) {
    if (!value) return 'Please select a reservation time.';
    return '';
  }

  function validateGuests(value) {
    if (!value) return 'Please select the number of guests.';
    return '';
  }

  function showFieldError(id, msg) {
    const el = document.getElementById(id);
    if (el) {
      el.textContent = msg;
      if (msg) {
        const field = el.previousElementSibling;
        if (field) field.style.borderColor = 'var(--color-error)';
      }
    }
  }

  function clearFieldError(id) {
    const el = document.getElementById(id);
    if (el) {
      el.textContent = '';
      const field = el.previousElementSibling;
      if (field) field.style.borderColor = '';
    }
  }

  // Real-time validation
  function bindRealTimeValidation() {
    const fields = [
      { id: 'res-name',   errId: 'res-name-error',   validate: (v) => validateName(v) },
      { id: 'res-email',  errId: 'res-email-error',   validate: (v) => validateEmail(v) },
      { id: 'res-phone',  errId: 'res-phone-error',   validate: (v) => validatePhone(v) },
      { id: 'res-date',   errId: 'res-date-error',    validate: (v) => validateDate(v) },
      { id: 'res-time',   errId: 'res-time-error',    validate: (v) => validateTime(v) },
      { id: 'res-guests', errId: 'res-guests-error',  validate: (v) => validateGuests(v) }
    ];

    fields.forEach(({ id, errId, validate }) => {
      const field = document.getElementById(id);
      if (!field) return;

      // Validate on blur
      field.addEventListener('blur', () => {
        const err = validate(field.value);
        if (err) showFieldError(errId, err);
        else     clearFieldError(errId);
      });

      // Clear or revalidate immediately on input / change
      const clearEvent = field.tagName === 'SELECT' ? 'change' : 'input';
      field.addEventListener(clearEvent, () => {
        const err = validate(field.value);
        if (!err) clearFieldError(errId);
      });
    });
  }

  // ===================== SUBMIT =====================
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name    = document.getElementById('res-name');
    const email   = document.getElementById('res-email');
    const phone   = document.getElementById('res-phone');
    const date    = document.getElementById('res-date');
    const time    = document.getElementById('res-time');
    const guests  = document.getElementById('res-guests');
    const requests= document.getElementById('res-requests');

    const errorEntries = [
      { field: name,   errId: 'res-name-error',   msg: validateName(name?.value || '') },
      { field: email,  errId: 'res-email-error',  msg: validateEmail(email?.value || '') },
      { field: phone,  errId: 'res-phone-error',  msg: validatePhone(phone?.value || '') },
      { field: date,   errId: 'res-date-error',   msg: validateDate(date?.value || '') },
      { field: time,   errId: 'res-time-error',   msg: validateTime(time?.value || '') },
      { field: guests, errId: 'res-guests-error', msg: validateGuests(guests?.value || '') }
    ];

    let valid = true;
    let firstInvalidField = null;

    errorEntries.forEach(({ field, errId, msg }) => {
      showFieldError(errId, msg);
      if (msg) {
        valid = false;
        if (!firstInvalidField && field) {
          firstInvalidField = field;
        }
      }
    });

    if (!valid) {
      if (firstInvalidField) firstInvalidField.focus();
      showToast('Please fix the errors in the form.', 'error');
      return;
    }

    // Format time for display
    const timeMap = {
      '11:00':'11:00 AM','12:00':'12:00 PM','13:00':'1:00 PM','14:00':'2:00 PM',
      '15:00':'3:00 PM','18:00':'6:00 PM','19:00':'7:00 PM','20:00':'8:00 PM',
      '21:00':'9:00 PM','22:00':'10:00 PM'
    };

    const booking = {
      id:       'RES-' + Date.now().toString(36).toUpperCase(),
      name:     name.value.trim(),
      email:    email.value.trim(),
      phone:    phone.value.trim(),
      date:     date.value,
      time:     time.value,
      guests:   guests.value,
      requests: requests?.value.trim() || '',
      createdAt: new Date().toISOString()
    };

    // Save to LocalStorage
    try {
      const bookings = JSON.parse(localStorage.getItem('azureTableBookings') || '[]');
      bookings.unshift(booking);
      localStorage.setItem('azureTableBookings', JSON.stringify(bookings));
    } catch(e) {}

    // Show confirmation modal
    const modal      = document.getElementById('booking-modal');
    const detailsEl  = document.getElementById('booking-details');

    if (detailsEl) {
      const displayDate = new Date(booking.date + 'T00:00:00').toLocaleDateString('en-IN', {
        weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
      });
      detailsEl.innerHTML = `
        <strong>Booking ID:</strong> ${booking.id}<br>
        <strong>Name:</strong> ${escapeHtml(booking.name)}<br>
        <strong>Date:</strong> ${displayDate}<br>
        <strong>Time:</strong> ${timeMap[booking.time] || booking.time}<br>
        <strong>Guests:</strong> ${booking.guests}<br>
        <strong>Contact:</strong> ${escapeHtml(booking.phone)}<br>
        ${booking.requests ? `<strong>Requests:</strong> ${escapeHtml(booking.requests)}` : ''}
      `;
    }

    if (modal) {
      modal.classList.add('open');
      document.body.style.overflow = 'hidden';
    }

    // Reset form
    form.reset();
    if (dateInput) dateInput.setAttribute('min', new Date().toISOString().split('T')[0]);
  });

  // Booking modal close
  const bookingModal  = document.getElementById('booking-modal');
  const bookingClose  = document.getElementById('booking-modal-close');
  const bookingDone   = document.getElementById('booking-done-btn');
  const bookingOverlay= document.getElementById('booking-overlay');

  function closeBookingModal() {
    if (bookingModal) {
      bookingModal.classList.remove('open');
      document.body.style.overflow = '';
    }
  }

  if (bookingClose)   bookingClose.addEventListener('click', closeBookingModal);
  if (bookingDone)    bookingDone.addEventListener('click', closeBookingModal);
  if (bookingOverlay) bookingOverlay.addEventListener('click', closeBookingModal);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && bookingModal?.classList.contains('open')) {
      closeBookingModal();
    }
  });

  bindRealTimeValidation();
})();
