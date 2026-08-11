/* ============================================================
   Marcela Alcaíno · Joyas de Autor — iconos
   Antes venían de lucide-react. Ahora son SVG simples, dibujados a
   mano, sin depender de ninguna librería externa.
   ============================================================ */

const ICON_PATHS = {
  menu: '<line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>',
  x: '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
  'arrow-right': '<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>',
  'arrow-left': '<line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>',
  'chevron-down': '<polyline points="6 9 12 15 18 9"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><polyline points="2 7 12 13 22 7"/>',
  instagram: '<rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><line x1="17.5" y1="6.5" x2="17.5" y2="6.501"/>',
  'shopping-bag': '<path d="M6 2 4 7v13a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7l-2-5Z"/><line x1="3" y1="7" x2="21" y2="7"/><path d="M8 11a4 4 0 0 0 8 0"/>',
  check: '<polyline points="20 6 9 17 4 12"/>',
  'trash-2': '<polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>',
  copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
};

function icon(name, size) {
  size = size || 20;
  const inner = ICON_PATHS[name] || '';
  return (
    '<svg class="icon" width="' + size + '" height="' + size + '" viewBox="0 0 24 24" ' +
    'aria-hidden="true">' + inner + '</svg>'
  );
}
