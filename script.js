const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#primary-nav');

if (menuButton && navigation) {
  const isOpen = () => menuButton.getAttribute('aria-expanded') === 'true';

  function setMenu(open) {
    menuButton.setAttribute('aria-expanded', String(open));
    navigation.classList.toggle('is-open', open);
  }

  menuButton.addEventListener('click', () => setMenu(!isOpen()));

  navigation.addEventListener('click', (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (link && isOpen()) {
      setMenu(false);
      const target = document.getElementById(link.hash.slice(1));
      if (target) {
        target.setAttribute('tabindex', '-1');
        target.focus({ preventScroll: true });
      }
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isOpen()) {
      setMenu(false);
      menuButton.focus();
    }
  });

  document.documentElement.classList.add('js');
}

const form = document.querySelector('#service-form');
const formStatus = document.querySelector('#form-status');

if (form) {
  const serviceType = form.elements.namedItem('service-type');
  const requiredDetails = ['name', 'city', 'message'].map((name) => form.elements.namedItem(name));

  for (const field of requiredDetails) {
    field.addEventListener('input', () => field.setCustomValidity(''));
  }

  if (serviceType) {
    for (const link of document.querySelectorAll('a[data-service]')) {
      link.addEventListener('click', () => {
        serviceType.value = link.dataset.service;
      });
    }
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const blankField = requiredDetails.find((field) => !field.value.trim());
    if (blankField) {
      blankField.setCustomValidity('Enter the requested information.');
      blankField.reportValidity();
      return;
    }

    const fields = new FormData(form);
    const value = (name) => String(fields.get(name) ?? '').trim();
    const service = value('service-type');
    const subject = service ? `Fit Shop service request: ${service}` : 'Fit Shop service request';
    const details = [
      ['Name', value('name')],
      ['Email', value('email')],
      ['Phone', value('phone')],
      ['City or ZIP', value('city')],
      ['Service', service],
      ['Equipment and model', value('equipment')],
    ];
    const body = [
      ...details.filter(([, text]) => text).map(([label, text]) => `${label}: ${text}`),
      '',
      'What is happening with the equipment?',
      value('message'),
    ].join('\r\n');
    const draft = `mailto:fitshoprepair@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    if (formStatus) {
      formStatus.textContent = 'Review and send the draft in your email app. If it didn’t open, email us directly using the address on this page.';
    }
    window.location.href = draft;
  });

  form.hidden = false;
}

const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();
