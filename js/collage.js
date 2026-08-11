/* ============================================================
   Marcela Alcaíno · Joyas de Autor — collage de creaciones
   Masonry en columnas CSS (cada foto conserva su ratio, sin recortarse)
   + pestañas de categoría.

   Cada categoría (Anillos, Collares, Aros) muestra TODAS sus fotos a la
   vez — ya no rota nada mientras quepan. Solo la vista "Todas" junta las
   tres categorías y, si no caben todas juntas, pasa a la siguiente
   página cada 10 segundos: la grilla completa se desvanece y vuelve a
   aparecer con el siguiente grupo, siempre en el mismo orden (nunca al
   azar) y todas las fotos cambian a la vez, no una por una.
   ============================================================ */

(function initCollage() {
  const grid = document.querySelector('[data-collage-grid]');
  const tabs = document.querySelectorAll('[data-collage-tab]');
  if (!grid || !tabs.length || typeof GALLERY_PHOTOS === 'undefined') return;

  const ALL_KEY = 'todos';
  // Alcanza para que cualquier categoría individual (Anillos, Collares o
  // Aros) quepa completa sin tener que ocultar ninguna foto.
  const MAX_VISIBLE = 18;
  const CICLO_MS = 10000;   // cada 10 segundos, la página siguiente
  const FADE_MS = 1000;     // 1 segundo de fundido entre una página y otra

  const allPhotos = [].concat(
    GALLERY_PHOTOS.anillos.map((p) => ({ ...p, category: 'anillos' })),
    GALLERY_PHOTOS.collares.map((p) => ({ ...p, category: 'collares' })),
    GALLERY_PHOTOS.aros.map((p) => ({ ...p, category: 'aros' }))
  );

  // Mezcla las tres categorías de a una por vez (anillo, collar, aro,
  // anillo, collar, aro...) para que la vista "Todas" no salga en tres
  // bloques separados. El orden queda fijo una vez calculado.
  function ordenMezclado(pool) {
    const byCat = { anillos: [], collares: [], aros: [] };
    pool.forEach((p) => byCat[p.category].push(p));
    const mixed = [];
    let i = 0;
    while (mixed.length < pool.length) {
      ['anillos', 'collares', 'aros'].forEach((cat) => {
        if (byCat[cat][i]) mixed.push(byCat[cat][i]);
      });
      i++;
    }
    return mixed;
  }

  function ordenPara(category) {
    if (category === ALL_KEY) return ordenMezclado(allPhotos);
    return (GALLERY_PHOTOS[category] || []).map((p) => ({ ...p, category }));
  }

  // Devuelve la página `n` de un arreglo, dando la vuelta al llegar al
  // final. Si todo cabe en una sola página, siempre devuelve el mismo
  // arreglo completo (no hay nada que paginar).
  function pagina(lista, tamano, n) {
    const total = lista.length;
    if (total <= tamano) return lista.slice();
    const inicio = (n * tamano) % total;
    const fin = inicio + tamano;
    if (fin <= total) return lista.slice(inicio, fin);
    return lista.slice(inicio).concat(lista.slice(0, fin - total));
  }

  // Si el sistema pide reducir el movimiento (ajuste de accesibilidad),
  // no paginamos nada: se muestra una selección fija.
  const sinMovimiento =
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let currentCategory = ALL_KEY;
  let orden = [];
  let pag = 0;
  let timers = [];

  function pararTimers() {
    timers.forEach((t) => { clearInterval(t); clearTimeout(t); });
    timers = [];
  }

  function renderItem(photo) {
    const item = document.createElement('div');
    item.className = 'collage__item collage__item--' + (photo.ratio || 'square');
    const img = document.createElement('img');
    img.src = photo.image;
    img.alt = photo.alt;
    img.loading = 'lazy';
    img.draggable = false;
    item.appendChild(img);
    return item;
  }

  function dibujar(fotos) {
    grid.innerHTML = '';
    fotos.forEach((photo) => grid.appendChild(renderItem(photo)));
  }

  // Pasa a la página siguiente. Toda la grilla se desvanece, cambia de
  // contenido, y vuelve a aparecer — nunca una foto sola, siempre todas
  // juntas, y siempre en el mismo orden (sin nada al azar).
  function avanzarPagina() {
    if (orden.length <= MAX_VISIBLE) return;   // todo cabe, no hay qué paginar
    pag += 1;

    const siguientes = pagina(orden, MAX_VISIBLE, pag);
    siguientes.forEach((f) => { const pre = new Image(); pre.src = f.image; });

    grid.classList.add('is-fading');
    const t = setTimeout(() => {
      dibujar(siguientes);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => grid.classList.remove('is-fading'));
      });
    }, FADE_MS);
    timers.push(t);
  }

  function arrancarTimer() {
    pararTimers();
    if (sinMovimiento) return;
    if (orden.length <= MAX_VISIBLE) return;   // nada que paginar
    timers.push(setInterval(avanzarPagina, CICLO_MS));
  }

  function render() {
    orden = ordenPara(currentCategory);
    pag = 0;
    dibujar(pagina(orden, MAX_VISIBLE, pag));
    arrancarTimer();
  }

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const category = tab.getAttribute('data-collage-tab');
      if (category === currentCategory) return;
      currentCategory = category;
      tabs.forEach((t) => t.classList.toggle('is-active', t === tab));
      render();
    });
  });

  // Si la pestaña del navegador queda en segundo plano, no tiene sentido
  // seguir pasando páginas que nadie ve (y gasta datos en el celular).
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) pararTimers();
    else arrancarTimer();
  });

  render();
})();
