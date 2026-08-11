/* ============================================================
   Marcela Alcaíno · Joyas de Autor
   Secciones "Muestras y colecciones" y "Del taller a la Antártica".
   Los datos vienen de js/data.js (MUESTRAS y ANTARTICA). Si alguno
   falta o está vacío, su sección se oculta sola.
   ============================================================ */

(function initMuestras() {
  const cont = document.querySelector('[data-muestras]');
  const seccion = document.querySelector('[data-muestras-section]');
  if (!cont || !seccion) return;

  if (typeof MUESTRAS === 'undefined' || !MUESTRAS.length) {
    seccion.style.display = 'none';
    return;
  }

  cont.innerHTML = MUESTRAS.map((m, i) => {
    const principal = m.fotos && m.fotos[0];
    const resto = (m.fotos || []).slice(1);

    return (
      '<article class="muestra reveal" data-muestra="' + i + '">' +
        '<div class="muestra__media">' +
          (principal
            ? '<img class="muestra__foto" src="' + principal + '" alt="' +
              m.titulo + ' — ' + (m.lugar || '') + '" loading="lazy"' +
              // Algunas fotos (como el afiche vertical de Karukinka) se ven
              // desproporcionadas a ancho completo — si la muestra trae un
              // "anchoFoto", se limita y se centra para igualar el tamaño
              // visual con las demás.
              (m.anchoFoto
                ? ' style="max-width:' + m.anchoFoto + ';margin:0 auto;display:block;"'
                : '') +
              ' />'
            : '') +
          (resto.length
            ? '<div class="muestra__tira">' +
                resto.map((f, j) =>
                  '<button type="button" class="muestra__mini" data-mini="' + (j + 1) + '">' +
                    '<img src="' + f + '" alt="' + m.titulo + ', imagen ' + (j + 2) + '" loading="lazy" />' +
                  '</button>'
                ).join('') +
              '</div>'
            : '') +
        '</div>' +
        '<div class="muestra__texto">' +
          (m.year ? '<span class="muestra__year">' + m.year + '</span>' : '') +
          '<h3 class="muestra__titulo">' + m.titulo + '</h3>' +
          (m.subtitulo ? '<p class="muestra__subtitulo">' + m.subtitulo + '</p>' : '') +
          (m.lugar ? '<p class="muestra__lugar">' + m.lugar + '</p>' : '') +
          (m.texto ? '<p class="muestra__descripcion">' + m.texto + '</p>' : '') +
        '</div>' +
      '</article>'
    );
  }).join('');

  // Al tocar una miniatura, esa foto pasa a ser la principal. Se
  // intercambian, así ninguna se pierde de la tira.
  cont.addEventListener('click', (e) => {
    const mini = e.target.closest('.muestra__mini');
    if (!mini) return;
    const art = mini.closest('.muestra');
    const grande = art.querySelector('.muestra__foto');
    const chica = mini.querySelector('img');
    if (!grande || !chica) return;

    const srcGrande = grande.src;
    const altGrande = grande.alt;
    grande.src = chica.src;
    grande.alt = chica.alt;
    chica.src = srcGrande;
    chica.alt = altGrande;
  });

  // Animación de entrada
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add('is-visible');
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12 });
    cont.querySelectorAll('.reveal').forEach((el) => io.observe(el));
  } else {
    cont.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-visible'));
  }
})();


(function initAntartica() {
  const sec = document.querySelector('[data-antartica]');
  if (!sec) return;

  if (typeof ANTARTICA === 'undefined' || !ANTARTICA.titulo) {
    sec.style.display = 'none';
    return;
  }

  const set = (sel, valor) => {
    const el = sec.querySelector(sel);
    if (!el) return;
    if (valor) el.textContent = valor;
    else el.remove();
  };

  set('[data-ant-etiqueta]', ANTARTICA.etiqueta);
  set('[data-ant-titulo]', ANTARTICA.titulo);
  set('[data-ant-texto]', ANTARTICA.texto);
  set('[data-ant-reconocimiento]', ANTARTICA.reconocimiento);
  set('[data-ant-institucion]', ANTARTICA.institucion);
  set('[data-ant-year]', ANTARTICA.year);

  const foto = sec.querySelector('[data-ant-foto]');
  if (foto) {
    if (ANTARTICA.foto) {
      foto.src = ANTARTICA.foto;
      foto.alt = ANTARTICA.titulo;
    } else {
      foto.closest('.antartica__media')?.remove();
    }
  }
})();
