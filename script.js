const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#primary-nav');

if (menuButton && navigation) {
  const isOpen = () => menuButton.getAttribute('aria-expanded') === 'true';

  function setMenu(open) {
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    navigation.classList.toggle('is-open', open);
  }

  menuButton.addEventListener('click', () => setMenu(!isOpen()));

  navigation.addEventListener('click', (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (!link || !isOpen()) return;

    setMenu(false);
    const target = document.getElementById(link.hash.slice(1));
    if (target) {
      target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isOpen()) {
      setMenu(false);
      menuButton.focus();
    }
  });

  window.matchMedia('(max-width: 700px)').addEventListener('change', () => setMenu(false));
}

const form = document.querySelector('#service-form');
const formStatus = document.querySelector('#form-status');

if (form) {
  const serviceField = form.elements.namedItem('service-type');
  for (const link of document.querySelectorAll('a[data-service]')) {
    link.addEventListener('click', () => {
      serviceField.value = link.dataset.service;
    });
  }

  const requiredDetails = ['name', 'message'].map((name) => form.elements.namedItem(name));
  for (const field of requiredDetails) {
    field.addEventListener('input', () => field.setCustomValidity(''));
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const blankField = requiredDetails.find((field) => !field.value.trim());
    if (blankField) {
      blankField.setCustomValidity('Enter the requested information.');
      blankField.reportValidity();
      return;
    }

    const data = new FormData(form);
    const value = (name) => String(data.get(name) ?? '').trim();
    const subject = `Fit Shop service request — ${value('name')}`;
    const details = [
      ['Name', value('name')],
      ['Email', value('email')],
      ['Phone', value('phone')],
      ['City or ZIP code', value('city')],
      ['Service', value('service-type')],
      ['Equipment', value('equipment')],
      ['Manufacturer and model', value('model')]
    ];
    const body = [
      ...details.filter(([, text]) => text).map(([label, text]) => `${label}: ${text}`),
      '',
      'Details:',
      value('message')
    ].join('\r\n');

    if (formStatus) {
      formStatus.textContent = 'Review and send the draft in your email app. If it didn’t open, use the email address listed here.';
    }
    window.location.href = `mailto:fitshoprepair@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
}

const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();
