# Marcela Alcaíno · Joyas de Autor — landing page (HTML / CSS / JS)

Una sola página, sin carrito ni checkout — inspirada en pranavajewels.cl.
Sin `npm install`, sin paso de compilación.

## Cómo verla

No abras `index.html` con doble clic — usa un servidor local simple:

**VS Code:** clic derecho en `index.html` → "Open with Live Server".

**Terminal (si tienes Python):**
```bash
python3 -m http.server 8000
```
y abre `http://localhost:8000`.

## Estructura de la página

1. **Hero** — imagen de portada a pantalla completa, con el texto
   ("Cada pieza, una historia entre dos manos") encima sobre un velo
   oscuro, igual que el hero de Café del Bueno.
2. **Nuestras creaciones** — collage tipo mosaico con pestañas para filtrar
   por Anillos / Collares / Aros. Cada recuadro tiene su propio reloj: unos
   cambian de foto cada 3 segundos y otros cada 4, con un pequeño desfase
   entre ellos, así el collage nunca parpadea todo junto. Cada foto conserva
   su propio ratio de aspecto y nunca se recorta.

   ⚠️ **Para que las fotos roten, cada categoría necesita más fotos de las
   que muestra.** El código deja siempre 2 en reserva: si una categoría
   tiene 6 fotos, muestra 4 y va rotando entre las 6. Mientras más fotos
   cargues en `js/data.js`, más variedad se ve. Con menos de 4 fotos en una
   categoría, esa categoría no rota (no se rompe, simplemente queda fija).
3. **Sobre Nosotras** — texto a la izquierda sobre varias fotos de fondo
   que se van cruzando en loop; el oscurecido está solo detrás del texto,
   así que las fotos se siguen viendo con nitidez del lado derecho.
4. **Encuéntranos aquí** — mapa interactivo de Google Maps (se puede
   arrastrar y hacer zoom), dirección, horario, WhatsApp y botón
   "Llévame para allá" que abre la ruta en Google Maps.
5. **Premios y reconocimientos** — el fondo de la sección va cambiando de
   foto, y la tarjeta que corresponde a la foto en pantalla se ilumina y
   sube un poco; las demás quedan atenuadas. Al pasar el mouse sobre una
   tarjeta, el fondo salta a su foto y el ciclo se pausa.
   Cada premio en `js/data.js` tiene un campo `image` con esa foto.
6. **Comisiones** — llamada a la acción para encargos personalizados.
7. **Footer** con dirección y botones de Instagram y Facebook, botón
   flotante de WhatsApp, y aviso de privacidad.

## El logo

El logo original venía en un solo JPEG vertical (la flor arriba, la firma
abajo) con fondo blanco. Se separó en tres PNG con fondo transparente:

| Archivo | Dónde se usa |
|---|---|
| `img/logo.svg` | Logo completo — pie de página |
| `img/logo-simbolo.svg` | Solo la flor — barra superior y favicon |
| `img/logo-firma.svg` | Solo la firma — barra superior, junto al símbolo |
| `img/favicon.png` / `img/apple-touch-icon.png` | Ícono de la pestaña y del celular |
| `img/og-image.png` | Vista previa al compartir el link (WhatsApp, Facebook) |

Los tres SVG se generaron a partir del logo original separando sus grupos de
color: rojo + amarillo forman el símbolo, y el negro es la firma. Al ser
vectores se ven nítidos en cualquier tamaño y pantalla.

El logo vertical no cabe en una barra de 72px de alto, por eso arriba se usa
el símbolo y la firma uno al lado del otro. En pantallas muy angostas
(menos de 400px) la firma se oculta y queda solo el símbolo.

Los colores del logo (rojo `#BF0312` y amarillo `#FEEF00`) quedaron
declarados en el CSS como `--brand-red` y `--brand-yellow`, y se usan con
moderación — el sitio sigue siendo blanco y negro para que las fotos de las
piezas sean las protagonistas.

## Archivos

```
index.html
css/styles.css
js/
  data.js       → fotos del collage (por categoría), fotos de fondo de
                  "Sobre Nosotras", y datos de contacto del sitio
  icons.js      → iconos SVG
  collage.js    → collage con pestañas + cambio de fotos en loop
  about-bg.js   → fondo rotativo de "Sobre Nosotras"
  awards.js     → sección de premios y reconocimientos
  find-us.js    → mapa, dirección, horario y enlaces del footer
  collage.js    → mosaico de creaciones con rotación por recuadro
  awards.js     → premios, fondo rotativo y tarjeta destacada
  main.js       → menú móvil, aviso de privacidad, animaciones al scroll
videos/         → sin uso actualmente (ver videos/LEEME.md)
```

## Para actualizar las fotos del collage

Abre `js/data.js` → `GALLERY_PHOTOS`. Cada categoría (`anillos`, `collares`,
`aros`) es una lista de fotos — agrega, quita o reemplaza bloques `{ ... }`
según corresponda. El campo `ratio` (`tall` / `square` / `wide`) es solo una
guía de altura antes de que cargue la foto real; no recorta nada.

## SEO

El sitio incluye datos estructurados `JewelryStore` de schema.org con la
dirección real, coordenadas y redes sociales; Open Graph para que el link se
vea bien al compartirlo por WhatsApp; y etiquetas geográficas.

⚠️ Hay dos cosas que hay que ajustar cuando se contrate el dominio: las URLs
`https://talleraustral.cl/` que aparecen en el `<head>` (canonical, og:url,
og:image y dentro del JSON-LD).

La ficha de **Google Business Profile** pesa más que el sitio para aparecer
en el mapa. Conviene que la dueña la cree o reclame, con la misma dirección
y horario que están acá.

## Antes de publicar

- ⚠️ **Los premios de `js/data.js` (`AWARDS`) son ejemplos inventados**, solo
  para mostrar cómo se ve la sección. Reemplázalos por los reconocimientos
  reales de la orfebre — o deja el arreglo vacío (`const AWARDS = [];`) y la
  sección se oculta sola.
- Reemplaza las fotos de ejemplo (Unsplash) por fotos reales de las piezas
  y del taller, en `js/data.js`.
- Reemplaza la imagen de portada del hero en `index.html` (ver
  `videos/LEEME.md` para las recomendaciones de la foto).
- ⚠️ El **horario de atención** en `js/data.js` (`SITE.horarios`) está
  marcado como `EJEMPLO —`. Confirmar el real con la clienta.
- ⚠️ El **correo** en `js/data.js` es de ejemplo (`contacto@marcelaalcaino.cl`).
- Ajustar las URLs del dominio en el `<head>` (ver sección SEO).

## Publicarlo

HTML/CSS/JS puro — se aloja gratis en Vercel, Netlify, Cloudflare Pages o
GitHub Pages, subiendo esta carpeta tal cual.
