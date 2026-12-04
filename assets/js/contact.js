/* ============================================================
   contact.js  -  CONTACT PAGE ONLY
     1. Send the form (web3forms, or WhatsApp if no key yet)
   ============================================================ */
const contactForm = document.getElementById('contact-form');
const successBox = document.getElementById('form-success');

function showSuccess(text) {
  contactForm.style.display = 'none';
  if (text) successBox.querySelector('span').textContent = text;
  successBox.style.display = 'block';
  successBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

/* ── 1. Form submit ── */
contactForm.addEventListener('submit', function (e) {
  e.preventDefault();
  const data = new FormData(contactForm);
  const key = data.get('access_key');

  // No web3forms key yet -> send the details through WhatsApp instead
  if (!key || key === 'YOUR_WEB3FORMS_ACCESS_KEY') {
    const addons = data.getAll('Optional-Addons').join(', ') || '-';
    const message =
      '👋 Hello! Kanishka Web Studio\n' +
      '\nFirst name: ' + data.get('First-name') +
      '\nLast name: ' + data.get('Last-name') +
      '\nEmail: ' + (data.get('Email') || '-') +
      '\nPhone: ' + data.get('Phone-number') +
      '\nAdd-ons: ' + addons +
      '\nService: ' + data.get('Service') +
      '\nDetails: ' + (data.get('Message') || '-');
    const link = whatsappLink(message);
    window.open(link, '_blank', 'noopener');
    showSuccess('Almost done! Press send in WhatsApp to deliver your message. ');
    const again = document.createElement('a');
    again.href = link;
    again.target = '_blank';
    again.rel = 'noopener';
    again.className = 'd-block mt-2 text-decoration-underline';
    again.textContent = 'WhatsApp did not open? Click here';
    successBox.appendChild(again);
    return;
  }

  const button = contactForm.querySelector('.btn-contact-submit');
  button.disabled = true;

  fetch('https://api.web3forms.com/submit', { method: 'POST', body: data })
    .then(response => response.json())
    .then(result => {
      if (result.success) {
        showSuccess();
      } else {
        alert('Something went wrong. Please try again: ' + result.message);
        button.disabled = false;
      }
    })
    .catch(error => {
      console.error('Error:', error);
      alert('An error occurred. Please check your connection.');
      button.disabled = false;
    });
});
