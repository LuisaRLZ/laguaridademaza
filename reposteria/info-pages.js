// Comportamiento compartido de las páginas informativas de M Repostería.
const menuButton = document.querySelector('.menu-button');
const navigation = document.querySelector('.main-nav');

if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const isOpen = navigation.classList.toggle('main-nav--open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
  });

  navigation.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navigation.classList.remove('main-nav--open');
      menuButton.setAttribute('aria-expanded', 'false');
    });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      navigation.classList.remove('main-nav--open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.focus();
    }
  });
}

const year = document.querySelector('#current-year');
if (year) year.textContent = new Date().getFullYear();


// Botones para copiar los datos de pago.
document.querySelectorAll('[data-copy-payment]').forEach((button) => {
  button.addEventListener('click', async () => {
    const value = button.dataset.copyPayment;
    const status = button.parentElement.querySelector('[data-copy-status]');

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(value);
      } else {
        const temporaryField = document.createElement('textarea');
        temporaryField.value = value;
        temporaryField.setAttribute('readonly', '');
        temporaryField.style.position = 'fixed';
        temporaryField.style.opacity = '0';
        document.body.appendChild(temporaryField);
        temporaryField.select();
        document.execCommand('copy');
        temporaryField.remove();
      }

      if (status) status.textContent = '¡Copiado! Ya puedes pegarlo donde lo necesites.';
      const originalText = button.textContent;
      button.textContent = '✓ Copiado';
      window.setTimeout(() => {
        button.textContent = originalText;
        if (status) status.textContent = '';
      }, 2800);
    } catch (error) {
      if (status) status.textContent = 'No se pudo copiar automáticamente. Mantén presionado el número para copiarlo.';
    }
  });
});
