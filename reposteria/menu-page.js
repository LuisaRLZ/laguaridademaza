const orderTemplate = `🍰 PEDIDO M REPOSTERÍA

Fecha de entrega:
Hora:
Tamaño:
Forma:
Sabor del pan:
Sabor de la cubierta:
Relleno:
Tipo de pan (americano o 3 leches):
Frase:
Diseño:
Modificaciones del diseño (opcional):
Número de teléfono o WhatsApp:
Pedido a nombre de:
Anticipo:`;

const copyButtons = document.querySelectorAll('[data-copy-order]');
const copyStatuses = document.querySelectorAll('[data-copy-status]');

async function copyOrderTemplate() {
  try {
    await navigator.clipboard.writeText(orderTemplate);
  } catch (error) {
    const temporaryField = document.createElement('textarea');
    temporaryField.value = orderTemplate;
    temporaryField.setAttribute('readonly', '');
    temporaryField.style.position = 'fixed';
    temporaryField.style.opacity = '0';
    document.body.appendChild(temporaryField);
    temporaryField.select();
    document.execCommand('copy');
    temporaryField.remove();
  }

  copyButtons.forEach((button) => {
    const label = button.querySelector('strong');
    label.textContent = '¡Formulario copiado!';
    window.setTimeout(() => {
      label.textContent = 'Copiar formulario de pedido';
    }, 2400);
  });

  copyStatuses.forEach((status) => {
    status.textContent = '¡Listo! Pégalo en WhatsApp y completa tus datos.';
    window.setTimeout(() => {
      status.textContent = '';
    }, 4500);
  });
}

copyButtons.forEach((button) => button.addEventListener('click', copyOrderTemplate));

const sheets = [...document.querySelectorAll('[data-menu-image]')];
const dialog = document.querySelector('#menu-dialog');
const dialogImage = dialog?.querySelector('img');
const dialogTitle = dialog?.querySelector('#menu-dialog-title');
const closeButton = dialog?.querySelector('.menu-dialog__close');
const previousButton = dialog?.querySelector('.menu-dialog__nav--previous');
const nextButton = dialog?.querySelector('.menu-dialog__nav--next');
let activeIndex = 0;

function showSheet(index) {
  if (!dialog || !dialogImage || !dialogTitle || sheets.length === 0) return;

  activeIndex = (index + sheets.length) % sheets.length;
  const sheet = sheets[activeIndex];
  const preview = sheet.querySelector('img');

  dialogImage.src = sheet.dataset.src;
  dialogImage.alt = preview?.alt || sheet.dataset.title;
  dialogTitle.textContent = sheet.dataset.title;
}

function openSheet(index) {
  if (!dialog) return;
  showSheet(index);
  dialog.showModal();
}

sheets.forEach((sheet, index) => {
  sheet.addEventListener('click', () => openSheet(index));
});

closeButton?.addEventListener('click', () => dialog.close());
previousButton?.addEventListener('click', () => showSheet(activeIndex - 1));
nextButton?.addEventListener('click', () => showSheet(activeIndex + 1));

dialog?.addEventListener('click', (event) => {
  if (event.target === dialog) dialog.close();
});

document.addEventListener('keydown', (event) => {
  if (!dialog?.open) return;
  if (event.key === 'ArrowLeft') showSheet(activeIndex - 1);
  if (event.key === 'ArrowRight') showSheet(activeIndex + 1);
});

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
}

document.querySelector('#current-year').textContent = new Date().getFullYear();
