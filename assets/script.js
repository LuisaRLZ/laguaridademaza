/*
  JAVASCRIPT = pequeñas acciones.
  Esta página solo lo usa para dos cosas sencillas:
  1. Abrir y cerrar la ayuda de edición.
  2. Poner el año actual en el pie de página.
*/

// Buscamos el botón y el panel por sus nombres de clase/id.
const helpButton = document.querySelector('.edit-help__button');
const helpPanel = document.querySelector('#edit-help-panel');

// “Si el botón y el panel existen, haz lo siguiente...”
if (helpButton && helpPanel) {
  helpButton.addEventListener('click', () => {
    // hidden=true significa escondido. Aquí lo cambiamos por su contrario.
    const willOpen = helpPanel.hidden;
    helpPanel.hidden = !willOpen;

    // Esto ayuda a los lectores de pantalla a saber si el panel está abierto.
    helpButton.setAttribute('aria-expanded', String(willOpen));
  });
}

// Así no necesitas cambiar “2026” manualmente cada Año Nuevo.
const yearPlace = document.querySelector('#current-year');
if (yearPlace) {
  yearPlace.textContent = new Date().getFullYear();
}
