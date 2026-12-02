/* ============================================================
   THE AZURE TABLE – CONTACT MODULE
   js/contact.js
   ============================================================ */

(function ContactModule() {
  'use strict';

  const form = document.getElementById('contact-form');
  if (!form) return;

  // ===================== VALIDATORS =====================
  function validateRequired(value, label) {
    if (!value.trim()) return `${label} is required.`;
    return '';
  }

  function validateEmail(value) {
    if (!value.trim()) return 'Email address is required.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Enter a valid email address.';
    return '';
  }

  function validateMinLength(value, min, label) {
    if (!value.trim()) return `${label} is required.`;
    if (value.trim().length < min) return `${label} must be at least ${min} characters.`;
    return '';
  }

  function showFieldError(id, msg) {
    const el = document.getElementById(id);
    if (!el) return;
    el.textContent = msg;
    if (msg) {
      const field = el.previousElementSibling;
      if (field) field.style.borderColor = 'var(--color-error)';
    }
  }

  function clearFieldError(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.textContent = '';
    const field = el.previousElementSibling;
    if (field) field.style.borderColor = '';
  }

  // Real-time validation
  const realTimeFields = [
    { fieldId: 'ct-name',    errId: 'ct-name-error',    fn: (v) => validateRequired(v, 'Name') },
    { fieldId: 'ct-email',   errId: 'ct-email-error',   fn: (v) => validateEmail(v) },
    { fieldId: 'ct-subject', errId: 'ct-subject-error', fn: (v) => validateRequired(v, 'Subject') },
    { fieldId: 'ct-message', errId: 'ct-message-error', fn: (v) => validateMinLength(v, 10, 'Message') }
  ];

  realTimeFields.forEach(({ fieldId, errId, fn }) => {
    const field = document.getElementById(fieldId);
    if (!field) return;
    field.addEventListener('blur', () => {
      const err = fn(field.value);
      if (err) showFieldError(errId, err);
      else     clearFieldError(errId);
    });
    field.addEventListener('input', () => {
      const err = fn(field.value);
      if (!err) clearFieldError(errId);
    });
  });

  // ===================== SUBMIT =====================
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name    = document.getElementById('ct-name');
    const email   = document.getElementById('ct-email');
    const subject = document.getElementById('ct-subject');
    const message = document.getElementById('ct-message');

    const validations = [
      { field: name,    errId: 'ct-name-error',    msg: validateRequired(name?.value || '', 'Name') },
      { field: email,   errId: 'ct-email-error',   msg: validateEmail(email?.value || '') },
      { field: subject, errId: 'ct-subject-error', msg: validateRequired(subject?.value || '', 'Subject') },
      { field: message, errId: 'ct-message-error', msg: validateMinLength(message?.value || '', 10, 'Message') }
    ];

    let valid = true;
    let firstInvalid = null;

    validations.forEach(({ field, errId, msg }) => {
      showFieldError(errId, msg);
      if (msg) {
        valid = false;
        if (!firstInvalid && field) firstInvalid = field;
      }
    });

    if (!valid) {
      if (firstInvalid) firstInvalid.focus();
      showToast('Please fix the errors before submitting.', 'error');
      return;
    }

    const submission = {
      id:        'MSG-' + Date.now().toString(36).toUpperCase(),
      name:      name.value.trim(),
      email:     email.value.trim(),
      subject:   subject.value.trim(),
      message:   message.value.trim(),
      submittedAt: new Date().toISOString()
    };

    // Save to LocalStorage
    try {
      const messages = JSON.parse(localStorage.getItem('azureTableMessages') || '[]');
      messages.unshift(submission);
      localStorage.setItem('azureTableMessages', JSON.stringify(messages));
    } catch(e) {}

    // Success
    showToast('Message saved! (Demo – not sent to real email)', 'success', 4000);

    // Visual feedback on button
    const submitBtn = form.querySelector('button[type="submit"]');
    if (submitBtn) {
      const original = submitBtn.innerHTML;
      submitBtn.innerHTML = '<i class="fas fa-check"></i> Message Sent!';
      submitBtn.style.background = 'var(--color-success)';
      submitBtn.disabled = true;
      setTimeout(() => {
        submitBtn.innerHTML = original;
        submitBtn.style.background = '';
        submitBtn.disabled = false;
      }, 3000);
    }

    form.reset();
  });
})();
