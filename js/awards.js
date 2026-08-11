/* ============================================================
   Marcela Alcaíno · Joyas de Autor — premios y reconocimientos

   La sección tiene un fondo que va cambiando de foto, y la tarjeta
   cuya foto está en pantalla se ilumina. Así el fondo y la tarjeta
   destacada siempre corresponden.

   Los datos viven en js/data.js (const AWARDS). Si el arreglo está
   vacío, la sección se oculta sola.
   ============================================================ */

(function initAwards() {
  const section = document.querySelector('[data-awards-section]');
  const grid = document.querySelector('[data-awards-grid]');
  if (!section || !grid) return;

  if (typeof AWARDS === 'undefined' || !AWARDS.length) {
    section.style.display = 'none';
    return;
  }

  const CICLO_MS = 4500;
  const sinMovimiento =
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ── Tarjetas ────────────────────────────────────────────────────
  grid.innerHTML = AWARDS.map((a, i) => (
    '<article class="award" data-award-index="' + i + '">' +
      '<div class="award__top">' +
        '<span class="award__year">' + a.year + '</span>' +
        (a.scope ? '<span class="award__scope">' + a.scope + '</span>' : '') +
      '</div>' +
      '<h3 class="award__title">' + a.title + '</h3>' +
      (a.org ? '<p class="award__org">' + a.org + '</p>' : '') +
      (a.detail ? '<p class="award__detail">' + a.detail + '</p>' : '') +
    '</article>'
  )).join('');

  const cards = grid.querySelectorAll('.award');

  // ── Fondo ───────────────────────────────────────────────────────
  // Una capa por premio, apiladas; solo la activa tiene opacidad.
  const conFoto = AWARDS.filter((a) => a.image);
  if (!conFoto.length) return;   // sin fotos, quedan las tarjetas normales

  const bg = document.createElement('div');
  bg.className = 'awards__bg';
  bg.setAttribute('aria-hidden', 'true');

  AWARDS.forEach((a, i) => {
    if (!a.image) return;
    const capa = document.createElement('div');
    capa.className = 'awards__bg-img';
    capa.style.backgroundImage = 'url("' + a.image + '")';
    capa.dataset.bgIndex = String(i);
    bg.appendChild(capa);
  });

  const scrim = document.createElement('div');
  scrim.className = 'awards__scrim';
  scrim.setAttribute('aria-hidden', 'true');

  section.classList.add('awards--with-bg');
  section.prepend(scrim);
  section.prepend(bg);

  const capas = bg.querySelectorAll('.awards__bg-img');
  const indices = Array.from(capas).map((c) => Number(c.dataset.bgIndex));

  let pos = 0;
  let timer = null;

  function destacar(n) {
    const idx = indices[n];
    capas.forEach((c, i) => c.classList.toggle('is-active', i === n));
    cards.forEach((card) =>
      card.classList.toggle(
        'is-highlighted',
        Number(card.dataset.awardIndex) === idx
      )
    );
  }

  function avanzar() {
    pos = (pos + 1) % capas.length;
    destacar(pos);
  }

  function arrancar() {
    if (timer) clearInterval(timer);
    if (sinMovimiento) return;   // queda fijo en el primer premio
    timer = setInterval(avanzar, CICLO_MS);
  }

  function detener() {
    if (timer) clearInterval(timer);
    timer = null;
  }

  destacar(0);
  arrancar();

  // Al pasar el mouse por una tarjeta, el fondo salta a su foto y el
  // ciclo se pausa — se siente como que la tarjeta manda.
  cards.forEach((card) => {
    const idx = Number(card.dataset.awardIndex);
    const n = indices.indexOf(idx);
    if (n === -1) return;

    card.addEventListener('mouseenter', () => {
      detener();
      pos = n;
      destacar(pos);
    });
    card.addEventListener('mouseleave', arrancar);
  });

  // No seguir rotando cuando la pestaña no está a la vista.
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) detener();
    else arrancar();
  });
})();
