/* ============================================================
   Marcela Alcaíno · Joyas de Autor — fondo en loop de "Sobre Nosotras"
   Varias fotos de fondo que se van cruzando (crossfade) detrás del
   texto, igual que el hero de cafedelbueno pero con más de una foto.
   ============================================================ */

(function initAboutBackground() {
  const container = document.querySelector('[data-about-bg]');
  if (!container || typeof ABOUT_BG_PHOTOS === 'undefined' || !ABOUT_BG_PHOTOS.length) return;

  ABOUT_BG_PHOTOS.forEach((src, i) => {
    const img = document.createElement('img');
    img.src = src;
    img.alt = '';
    img.loading = i === 0 ? 'eager' : 'lazy';
    img.className = 'about-hero__bg-img' + (i === 0 ? ' is-active' : '');
    container.appendChild(img);
  });

  if (ABOUT_BG_PHOTOS.length < 2) return;

  const imgs = container.querySelectorAll('img');
  let current = 0;

  setInterval(() => {
    const next = (current + 1) % imgs.length;
    imgs[current].classList.remove('is-active');
    imgs[next].classList.add('is-active');
    current = next;
  }, 6000);
})();
