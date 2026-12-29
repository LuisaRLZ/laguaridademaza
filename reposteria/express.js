// El inicio y el menú comparten el selector de pasteles.
document.querySelectorAll('.express').forEach(section => {
  const photo = section.querySelector('.ex-preview img');
  const order = section.querySelector('.ex-wa');
  const groups = section.querySelectorAll('.ex-options');
  const selected = group => group.querySelector('[aria-pressed="true"]');

  function updateCake() {
    const style = selected(groups[0]).value;
    const flavor = selected(groups[1]);
    const custom = style === 'personalizado';
    photo.src = './menu/pastel-' + flavor.value + '-' + style + '.png';
    photo.alt = 'Pastel de ' + flavor.textContent + (custom ? ' con imagen personalizada' : ' con decorado sencillo');
    section.querySelectorAll('[data-description]').forEach(p => {
      p.hidden = p.dataset.description !== style;
    });
    const message = '¡Hola, M Repostería! Quiero un pastel exprés ' + style + ' de ' + flavor.textContent +
      '. ¿Qué tamaños y precios tienen disponibles para hoy? Lo necesito a las ___.' +
      (custom ? ' Mi frase es ___, la imagen o personaje es ___ y los colores son ___.' : '');
    order.href = 'https://wa.me/523313981078?text=' + encodeURIComponent(message);
  }

  groups.forEach(group => {
    const buttons = group.querySelectorAll('button');
    buttons.forEach(button => button.addEventListener('click', () => {
      buttons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
      updateCake();
    }));
  });
  updateCake();
});
