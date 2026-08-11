/* ============================================================
   Marcela Alcaíno · Joyas de Autor — comportamiento compartido
   Menú móvil, sombra del header al scrollear, aviso de privacidad, y
   animación de aparición al hacer scroll.
   ============================================================ */

// ─── Header: sombra al hacer scroll ────────────────────────────────────
(function initNavScrollShadow() {
  const nav = document.querySelector('.nav');
  if (!nav) return;
  const update = () => nav.classList.toggle('is-scrolled', window.scrollY > 40);
  window.addEventListener('scroll', update, { passive: true });
  update();
})();

// ─── Menú móvil (hamburguesa) ───────────────────────────────────────────
(function initMobileMenu() {
  const toggle = document.querySelector('[data-mobile-toggle]');
  const menu = document.querySelector('[data-mobile-menu]');
  if (!toggle || !menu) return;

  toggle.addEventListener('click', () => {
    const isOpen = menu.classList.toggle('is-open');
    toggle.innerHTML = isOpen ? icon('x', 22) : icon('menu', 22);
    toggle.setAttribute('aria-label', isOpen ? 'Cerrar menú' : 'Abrir menú');
  });

  // Cerrar el menú al tocar cualquier link de adentro
  menu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      menu.classList.remove('is-open');
      toggle.innerHTML = icon('menu', 22);
    });
  });
})();

// ─── Aviso de privacidad ────────────────────────────────────────────────
(function initPrivacyNotice() {
  const STORAGE_KEY = 'taller-austral-privacy-ack';
  const el = document.querySelector('[data-privacy-notice]');
  if (!el) return;

  let acknowledged = false;
  try {
    acknowledged = Boolean(window.localStorage.getItem(STORAGE_KEY));
  } catch {
    acknowledged = false;
  }
  if (acknowledged) {
    el.style.display = 'none';
    return;
  }

  // Mientras el aviso está visible ocupa la franja de abajo, justo donde
  // vive el botón de WhatsApp. Esta clase lo sube para que no quede tapado
  // (ver .privacy-open .whatsapp-btn en el CSS).
  document.body.classList.add('privacy-open');

  const closeBtn = el.querySelector('[data-privacy-close]');
  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      el.style.display = 'none';
      document.body.classList.remove('privacy-open');
      try {
        window.localStorage.setItem(STORAGE_KEY, '1');
      } catch {
        // Si el almacenamiento falla, el aviso simplemente vuelve a
        // aparecer en la próxima visita — no es grave.
      }
    });
  }
})();

// ─── Aparición al hacer scroll ──────────────────────────────────────────
(function initRevealOnScroll() {
  const items = document.querySelectorAll('.reveal');
  if (!items.length) return;

  if (typeof IntersectionObserver === 'undefined') {
    items.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  items.forEach((el) => observer.observe(el));
})();
