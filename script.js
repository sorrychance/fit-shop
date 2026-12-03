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
    const body = [
      `Name: ${value('name')}`,
      `Phone: ${value('phone') || 'Not provided'}`,
      `Email: ${value('email')}`,
      `Equipment: ${value('equipment') || 'Not selected'}`,
      `Service: ${value('service-type') || 'Not selected'}`,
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
