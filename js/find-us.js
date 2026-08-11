/* ============================================================
   Marcela Alcaíno · Joyas de Autor — sección "Encuéntranos aquí"
   Todo sale de SITE (js/data.js): dirección, coordenadas, horario
   y WhatsApp. Para cambiar la ubicación basta editar ahí.
   ============================================================ */

(function initFindUs() {
  const section = document.querySelector('#encuentranos');
  if (!section || typeof SITE === 'undefined') return;

  const { lat, lng, direccion, ciudad, region, pais } = SITE;

  // ── Dirección ────────────────────────────────────────────────
  const addressEl = section.querySelector('[data-address]');
  const cityEl = section.querySelector('[data-city]');
  if (addressEl) addressEl.textContent = direccion;
  if (cityEl) cityEl.textContent = `${ciudad}, ${region}, ${pais}`;

  // ── Mapa interactivo ─────────────────────────────────────────
  // El embed de Google Maps con ?output=embed no necesita clave de API
  // y permite arrastrar y hacer zoom dentro del mismo mapa.
  const map = section.querySelector('[data-map]');
  if (map) {
    const query = encodeURIComponent(`${direccion}, ${ciudad}, ${region}, ${pais}`);
    map.src = `https://www.google.com/maps?q=${query}&hl=es&z=17&output=embed`;
  }

  // ── Botón "Llévame para allá" ────────────────────────────────
  // Abre Google Maps ya con la ruta hacia el taller. En el celular
  // salta directo a la app de Maps.
  const directions = section.querySelector('[data-directions]');
  if (directions) {
    directions.href =
      `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
  }

  // ── WhatsApp ─────────────────────────────────────────────────
  const wa = section.querySelector('[data-find-whatsapp]');
  const waLabel = section.querySelector('[data-whatsapp-label]');
  if (wa) {
    const digits = SITE.whatsapp.replace(/\D/g, '');
    const msg = encodeURIComponent(
      `¡Hola! Vi el sitio de ${SITE.name} y quisiera hacer una consulta.`
    );
    wa.href = `https://wa.me/${digits}?text=${msg}`;
  }
  if (waLabel) waLabel.textContent = SITE.whatsapp;

  // ── Horario ──────────────────────────────────────────────────
  // Si no hay horario cargado, se oculta el bloque completo en vez
  // de dejar un título suelto sin contenido.
  const hoursList = section.querySelector('[data-hours]');
  const hoursBlock = section.querySelector('[data-hours-block]');
  if (hoursList && Array.isArray(SITE.horarios) && SITE.horarios.length) {
    hoursList.innerHTML = SITE.horarios
      .map((h) => `<li><span>${h.dias}</span><span>${h.horas}</span></li>`)
      .join('');
  } else if (hoursBlock) {
    hoursBlock.style.display = 'none';
  }
})();

/* ============================================================
   Footer — enlaces de contacto y redes sociales
   Toma los valores de SITE para no repetirlos en el HTML.
   ============================================================ */

(function initFooterLinks() {
  if (typeof SITE === 'undefined') return;

  const digits = SITE.whatsapp.replace(/\D/g, '');
  const msg = encodeURIComponent(
    `¡Hola! Vi el sitio de ${SITE.name} y quisiera hacer una consulta.`
  );

  const wa = document.querySelector('[data-footer-whatsapp]');
  if (wa) wa.href = `https://wa.me/${digits}?text=${msg}`;

  const waLabel = document.querySelector('[data-footer-whatsapp-label]');
  if (waLabel) waLabel.textContent = SITE.whatsapp;

  const ig = document.querySelector('[data-footer-instagram]');
  if (ig) {
    if (SITE.instagram) ig.href = SITE.instagram;
    else ig.remove();          // si no hay cuenta, no dejar un botón muerto
  }

  const fb = document.querySelector('[data-footer-facebook]');
  if (fb) {
    if (SITE.facebook) fb.href = SITE.facebook;
    else fb.remove();
  }
})();
