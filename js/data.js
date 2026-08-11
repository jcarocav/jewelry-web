/* ============================================================
   Marcela Alcaíno · Joyas de Autor — datos del sitio
   ============================================================ */

const SITE = {
  name: 'Marcela Alcaíno',
  nameFull: 'Marcela Alcaíno · Joyas de Autor',
  tagline: 'Joyas de Autor · Orfebrería de Madre e Hija',

  // ── Ubicación ──────────────────────────────────────────────────────
  direccion: 'Maipú 851',
  ciudad: 'Punta Arenas',
  region: 'Magallanes',
  pais: 'Chile',
  codigoPostal: '6212741',
  location: 'Punta Arenas, Magallanes · Chile',
  // Coordenadas de Maipú 851 — se usan para el mapa y para el SEO.
  lat: -53.1562232,
  lng: -70.8993993,

  // ── Contacto ───────────────────────────────────────────────────────
  // El número puede llevar +, espacios o guiones: el código lo limpia solo.
  whatsapp: '+56 9 9905 4510',
  // 👉 PENDIENTE: correo real del taller (hoy es de ejemplo).
  email: 'contacto@marcelaalcaino.cl',

  // ── Redes sociales ─────────────────────────────────────────────────
  instagram: 'https://www.instagram.com/marcela_alcaino_joyas/',
  instagramHandle: '@marcela_alcaino_joyas',
  facebook: 'https://www.facebook.com/maralcainojoyasdeautor/',

  // ── Horario de atención ────────────────────────────────────────────
  // 👉 PENDIENTE: confirmar el horario real con la clienta.
  horarios: [
    { dias: 'EJEMPLO — Lunes a viernes', horas: '10:00 - 13:00 y 15:00 - 19:00' },
    { dias: 'EJEMPLO — Sábado', horas: '10:00 - 14:00' },
    { dias: 'Domingo y feriados', horas: 'Cerrado' },
  ],
};

// ─────────────────────────────────────────────────────────────────────────
// 👉 Fotos del collage, organizadas por categoría ("anillos", "collares",
//    "aros"). Son fotos de stock de Unsplash — reemplázalas por fotos
//    reales de las piezas antes de publicar el sitio.
//
// 👉 PARA AGREGAR/QUITAR UNA FOTO: agrega o borra un bloque { ... } dentro
//    del arreglo de la categoría que corresponda. `ratio` es solo una guía
//    visual (vertical / cuadrada / horizontal) para que el collage se vea
//    variado — no necesita ser exacta.
// ─────────────────────────────────────────────────────────────────────────
const GALLERY_PHOTOS = {
  anillos: [
    { image: 'img/anillos/anillo-01.jpg', alt: 'Anillo de plata hecho a mano', ratio: 'tall' },
    { image: 'img/anillos/anillo-02.jpg', alt: 'Anillo de plata hecho a mano', ratio: 'tall' },
    { image: 'img/anillos/anillo-03.jpg', alt: 'Anillo de plata hecho a mano', ratio: 'square' },
    { image: 'img/anillos/anillo-04.jpg', alt: 'Anillo de plata hecho a mano', ratio: 'tall' },
    { image: 'img/anillos/anillo-05.jpg', alt: 'Anillo de plata hecho a mano', ratio: 'tall' },
    { image: 'img/anillos/anillo-06.jpg', alt: 'Anillo de plata hecho a mano', ratio: 'tall' },
    { image: 'img/anillos/anillo-07.jpg', alt: 'Anillo de plata hecho a mano', ratio: 'tall' },
    { image: 'img/anillos/anillo-08.jpg', alt: 'Anillo de plata hecho a mano', ratio: 'square' },
    { image: 'img/anillos/anillo-09.jpg', alt: 'Anillo de plata hecho a mano', ratio: 'square' },
    { image: 'img/anillos/anillo-10.jpg', alt: 'Anillo de plata hecho a mano', ratio: 'wide' },
    { image: 'img/anillos/anillo-11.jpg', alt: 'Anillo de plata hecho a mano', ratio: 'tall' },
    { image: 'img/anillos/anillo-12.jpg', alt: 'Anillo de plata hecho a mano', ratio: 'tall' },
    { image: 'img/anillos/anillo-13.jpg', alt: 'Anillo de plata hecho a mano', ratio: 'wide' },
    { image: 'img/anillos/anillo-14.jpg', alt: 'Anillo de plata hecho a mano', ratio: 'square' },
    { image: 'img/anillos/anillo-15.jpg', alt: 'Anillo de plata hecho a mano', ratio: 'wide' },
  ],
  collares: [
    { image: 'img/collares/collar-01.jpg', alt: 'Collar de plata hecho a mano', ratio: 'tall' },
    { image: 'img/collares/collar-02.jpg', alt: 'Collar de plata hecho a mano', ratio: 'wide' },
    { image: 'img/collares/collar-03.jpg', alt: 'Collar de plata hecho a mano', ratio: 'tall' },
    { image: 'img/collares/collar-04.jpg', alt: 'Collar de plata hecho a mano', ratio: 'wide' },
    { image: 'img/collares/collar-05.jpg', alt: 'Collar de plata hecho a mano', ratio: 'wide' },
    { image: 'img/collares/collar-06.jpg', alt: 'Collar de plata hecho a mano', ratio: 'wide' },
    { image: 'img/collares/collar-07.jpg', alt: 'Collar de plata hecho a mano', ratio: 'tall' },
    { image: 'img/collares/collar-08.jpg', alt: 'Collar de plata hecho a mano', ratio: 'wide' },
    { image: 'img/collares/collar-09.jpg', alt: 'Collar de plata hecho a mano', ratio: 'wide' },
    { image: 'img/collares/collar-10.jpg', alt: 'Collar de plata hecho a mano', ratio: 'square' },
    { image: 'img/collares/collar-11.jpg', alt: 'Collar de plata hecho a mano', ratio: 'tall' },
    { image: 'img/collares/collar-12.jpg', alt: 'Collar de plata hecho a mano', ratio: 'tall' },
    { image: 'img/collares/collar-13.jpg', alt: 'Collar de plata hecho a mano', ratio: 'tall' },
    { image: 'img/collares/collar-14.jpg', alt: 'Collar de plata hecho a mano', ratio: 'tall' },
  ],
  aros: [
    { image: 'img/aros/aro-01.jpg', alt: 'Aros de plata hechos a mano', ratio: 'tall' },
    { image: 'img/aros/aro-02.jpg', alt: 'Aros de plata hechos a mano', ratio: 'wide' },
    { image: 'img/aros/aro-03.jpg', alt: 'Aros de plata hechos a mano', ratio: 'wide' },
    { image: 'img/aros/aro-04.jpg', alt: 'Aros de plata hechos a mano', ratio: 'tall' },
    { image: 'img/aros/aro-05.jpg', alt: 'Aros de plata hechos a mano', ratio: 'tall' },
    { image: 'img/aros/aro-06.jpg', alt: 'Aros de plata hechos a mano', ratio: 'tall' },
    { image: 'img/aros/aro-07.jpg', alt: 'Aros de plata hechos a mano', ratio: 'tall' },
    { image: 'img/aros/aro-08.jpg', alt: 'Aros de plata hechos a mano', ratio: 'tall' },
    { image: 'img/aros/aro-09.jpg', alt: 'Aros de plata hechos a mano', ratio: 'tall' },
    { image: 'img/aros/aro-10.jpg', alt: 'Aros de plata hechos a mano', ratio: 'square' },
    { image: 'img/aros/aro-11.jpg', alt: 'Aros de plata hechos a mano', ratio: 'square' },
    { image: 'img/aros/aro-12.jpg', alt: 'Aros de plata hechos a mano', ratio: 'square' },
    { image: 'img/aros/aro-13.jpg', alt: 'Aros de plata hechos a mano', ratio: 'tall' },
    { image: 'img/aros/aro-14.jpg', alt: 'Aros de plata hechos a mano', ratio: 'tall' },
    { image: 'img/aros/aro-15.jpg', alt: 'Aros de plata hechos a mano', ratio: 'wide' },
    { image: 'img/aros/aro-16.jpg', alt: 'Aros de plata hechos a mano', ratio: 'wide' },
    { image: 'img/aros/aro-17.jpg', alt: 'Aros de plata hechos a mano', ratio: 'tall' },
    { image: 'img/aros/aro-18.jpg', alt: 'Aros de plata hechos a mano', ratio: 'tall' },
  ],
};

// ─────────────────────────────────────────────────────────────────────────
// 👉 PREMIOS Y RECONOCIMIENTOS
//
//    ⚠️ IMPORTANTE: estos son EJEMPLOS DE RELLENO, inventados solo para
//    que se vea cómo queda la sección. NO son premios reales.
//    Reemplázalos por los reconocimientos verdaderos de la orfebre ANTES
//    de publicar el sitio — atribuirle premios que no ganó sería un
//    problema serio de credibilidad para ella.
//
//    Si por ahora no tiene premios formales, igual sirve: participación
//    en ferias, exposiciones, muestras colectivas, notas de prensa,
//    talleres dictados, o sellos como "Hecho en Chile" / "Sello Artesanía
//    Indígena" también dan respaldo.
//
//    Para quitar la sección completa (si prefieren no mostrarla todavía),
//    deja este arreglo vacío así:  const AWARDS = [];
// ─────────────────────────────────────────────────────────────────────────
const AWARDS = [
  {
    year: '2023',
    title: 'Premio Artes y Cultura a la trayectoria.',
    org: 'Ministerio de las Culturas, las Artes y el Patrimonio',
    scope: 'Nacional',
    detail: 'Reconocimiento a la calidad y originalidad del trabajo en orfebrería contemporánea.',
    // 👉 Foto que se muestra de fondo cuando esta tarjeta se resalta.
    image: 'img/premio1.jpg',
  },
  {
    year: '2015',
    title: 'Premio Maestra Artesana Contemporánea.',
    org: 'Gobierno Regional de Magallanes',
    scope: 'Regional',
    detail: 'Distinción por la colección inspirada en la flora del bosque magallánico.',
    image: 'img/premio3.jpg',
  },
  {
    year: '2016',
    title: 'Sello de Excelencia',
    org: 'Centro Cultural de Punta Arenas',
    scope: 'Regional',
    detail: 'Muestra colectiva de oficios tradicionales de la Patagonia austral.',
    image: 'img/premio2.jpg',
  },
];

// ─────────────────────────────────────────────────────────────────────────
// 👉 MUESTRAS Y COLECCIONES
//    Exposiciones, ferias y colecciones en las que ha participado el taller.
//
//    ⚠️ Los textos de abajo los redacté yo a partir de lo que se ve en las
//    fotos (el afiche, el año, el lugar). Revísalos con Marcela antes de
//    publicar: los detalles de fechas, instituciones y descripciones
//    pueden no ser exactos.
// ─────────────────────────────────────────────────────────────────────────
const MUESTRAS = [
  {
    titulo: 'Karukinka',
    subtitulo: 'Artists of the Land Where the Trees Talk',
    lugar: 'National Museum of the American Indian · Smithsonian, Estados Unidos',
    // 👉 Esta foto es vertical (un afiche) y con el ancho completo se veía
    //    mucho más grande que las otras dos. Se reduce a la mitad para que
    //    las tres queden a un tamaño parecido.
    anchoFoto: '50%',
    year: '2014',
    texto:
      'Una muestra dedicada a la artesanía ancestral patagónica, donde el trabajo ' +
      'de los orfebres de Magallanes cruzó el continente para representar a Chile. ' +
      'Las piezas de la Patagonia austral se exhibieron junto a las de otros pueblos ' +
      'originarios del continente americano.',
    fotos: [
      'img/muestras/karukinka-01.jpg',
      'img/muestras/karukinka-02.jpg',
      'img/muestras/karukinka-03.jpg',
    ],
  },
  {
    titulo: 'Extrema Joyería Austral',
    subtitulo: 'La Retrospectiva · 1992 – 2022',
    lugar: 'Punta Arenas, Magallanes',
    year: '2022',
    texto:
      'Treinta años de oficio reunidos en una sola sala: bocetos, herramientas, ' +
      'matrices y piezas que cuentan cómo se fue formando un lenguaje propio en el ' +
      'extremo sur. Una retrospectiva que no solo muestra joyas, sino el camino ' +
      'recorrido para llegar a ellas.',
    fotos: [
      'img/muestras/retrospectiva-01.jpg',
      'img/muestras/retrospectiva-02.jpg',
      'img/muestras/retrospectiva-03.jpg',
      'img/muestras/retrospectiva-04.jpg',
    ],
  },
  {
    titulo: 'Colección Aonikenk',
    subtitulo: 'Rescatando Diseños Ancestrales',
    lugar: 'Colección propia',
    year: '',
    texto:
      'Una colección dedicada a rescatar los diseños del pueblo Aónikenk: sus ' +
      'signos, sus proporciones y su forma de entender el territorio, traducidos ' +
      'a la plata. No es una copia del pasado, sino una conversación con él.',
    fotos: [
      'img/muestras/aonikenk-01.jpg',
    ],
  },
];

// ─────────────────────────────────────────────────────────────────────────
// 👉 HITO ANTÁRTICO
//
//    ⚠️ IMPORTANTE: este bloque está escrito a partir de lo que me contaste,
//    pero NO tengo los datos concretos (año, nombre exacto del reconocimiento,
//    institución que lo entregó, ni fotos). Complétalo con Marcela antes de
//    publicar y reemplaza la foto — hoy usa una de las muestras como
//    marcador de posición.
// ─────────────────────────────────────────────────────────────────────────
const ANTARTICA = {
  etiqueta: 'Hasta el fin del mundo',
  titulo: 'Del taller a la Antártica',
  texto:
    'El oficio de la orfebrería austral no se detuvo en el continente. El trabajo ' +
    'de Marcela llegó hasta el Territorio Antártico Chileno, el punto más austral ' +
    'donde ha llegado esta tradición, y ese recorrido fue distinguido con un ' +
    'reconocimiento a nivel nacional.',
  // 👉 PENDIENTE: año, nombre del reconocimiento e institución.
  reconocimiento: 'Conmemoración - Visita del Museo Itinerante de las Artes y Oficios del Fuego.',
  institucion: 'Antartica Chilena · Ministerio de las Culturas, las Artes y el Patrimonio',
  year: 'Diciembre - 2023',
  // 👉 PENDIENTE: reemplazar por una foto real del hito antártico.
  foto: 'img/antartica.png',
};
