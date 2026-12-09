// Localize browser validation without translating or replacing any field values.
// The browser's own date/file chooser remains controlled by the user's device.
(() => {
  function clear(field) {
    if (field?.dataset?.localizedValidity === 'true') {
      field.setCustomValidity('');
      delete field.dataset.localizedValidity;
    }
  }
  document.addEventListener('invalid', event => {
    const field = event.target;
    if (!field?.form || typeof field.setCustomValidity !== 'function') return;
    clear(field);
    if (!document.documentElement.lang.toLowerCase().startsWith('en')) return;
    const v = field.validity;
    let message = '';
    if (v.valueMissing) message = field.type === 'checkbox' ? 'Please select this checkbox to continue.' : field.tagName === 'SELECT' || field.type === 'radio' ? 'Please select an option.' : 'Please complete this field.';
    else if (v.typeMismatch) message = field.type === 'email' ? 'Please enter a valid email address.' : field.type === 'url' ? 'Please enter a valid URL.' : 'Please check the format of this entry.';
    else if (v.tooShort) message = `Please enter at least ${field.minLength} characters.`;
    else if (v.tooLong) message = `Please use no more than ${field.maxLength} characters.`;
    else if (v.patternMismatch) message = 'Please use the format described for this field.';
    else if (v.rangeUnderflow) message = `Please enter a value on or after ${field.min}.`;
    else if (v.rangeOverflow) message = `Please enter a value on or before ${field.max}.`;
    else if (v.stepMismatch || v.badInput) message = 'Please enter a valid value.';
    if (message) {
      field.setCustomValidity(message);
      field.dataset.localizedValidity = 'true';
    }
  }, true);
  document.addEventListener('input', event => clear(event.target), true);
  document.addEventListener('change', event => clear(event.target), true);
  new MutationObserver(() => {
    for (const field of document.querySelectorAll('[data-localized-validity]')) clear(field);
  }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
