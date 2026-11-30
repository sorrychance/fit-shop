const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#primary-nav');

if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
    navigation.classList.toggle('is-open', !isOpen);
  });

  navigation.addEventListener('click', (event) => {
    if (event.target.closest('a')) {
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open navigation');
      navigation.classList.remove('is-open');
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open navigation');
      navigation.classList.remove('is-open');
      menuButton.focus();
    }
  });
}

const form = document.querySelector('#service-form');
const formNote = document.querySelector('#form-note');
if (form) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const subject = `Fit Shop service request — ${data.get('name')}`;
    const body = [
      `Name: ${data.get('name')}`,
      `Phone: ${data.get('phone') || 'Not provided'}`,
      `Email: ${data.get('email')}`,
      `Equipment: ${data.get('equipment') || 'Not selected'}`,
      `Service: ${data.get('service-type') || 'Not selected'}`,
      '',
      'Details:',
      data.get('message')
    ].join('\n');
    if (formNote) formNote.textContent = 'Your email app should open with the request ready. Please send the message to complete your request.';
    window.location.href = `mailto:fitshoprepair@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
}

const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();
