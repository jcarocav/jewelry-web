# Últimos cambios

## Trayectoria — tarjetas parejas
Las 3 tarjetas de premios quedaban agrupadas a la izquierda porque el CSS
tenía una grilla de 4 columnas fijas para solo 3 tarjetas (la 4ª columna
quedaba vacía a la derecha). Se cambió a `auto-fit`, que reparte las
tarjetas en todo el ancho disponible sin importar cuántas haya — sirve
igual si en el futuro agregan un 4º premio.

## Collage de "Nuestras creaciones"
- **Tamaño reducido**: más columnas (3 en celular, 4 en tablet, 6 en
  escritorio) en vez de 2/3/4 — las fotos quedan más chicas y caben mejor.
- **Ya no rota al azar.** Ahora cada categoría (Anillos, Collares, Aros)
  muestra **todas** sus fotos a la vez, sin ocultar ninguna. Solo la vista
  "Todas" — que junta las 47 fotos de las tres categorías — no cabe entera,
  así que pasa a la página siguiente **cada 10 segundos**: la grilla
  completa se desvanece y cambia junta, siempre en el mismo orden (nunca al
  azar), hasta dar la vuelta completa y volver a empezar.
- Los tiempos están en `js/collage.js` (`MAX_VISIBLE`, `CICLO_MS`).

## Karukinka a la mitad de tamaño
La foto principal de Karukinka es un afiche vertical, y a ancho completo
se veía bastante más grande que las otras dos muestras. Se agregó un campo
`anchoFoto: '50%'` en su entrada dentro de `MUESTRAS` (`js/data.js`) que
limita y centra la foto — se puede usar el mismo campo en cualquier otra
muestra que tenga el mismo problema.

## Se eliminó "Nuestro taller"
Se quitó toda la sección "Sobre Nosotras" (la de texto a la izquierda
sobre fondo en loop, con la historia de madre e hija) — el HTML, su CSS,
su script (`about-bg.js`) y sus datos (`ABOUT_BG_PHOTOS`) en `data.js`.
También se sacó del menú de navegación.

## Pendiente de antes
Sigue faltando completar la sección "Del taller a la Antártica" (año,
nombre del reconocimiento, institución y foto reales) y revisar con
Marcela los textos que redacté para "Muestras y colecciones".

## Nota aparte
Esta versión no incluye la función de "tocar una foto del collage para
consultarla por WhatsApp" que habíamos armado antes — el ZIP que subiste
partía de una versión anterior a esa función. Si la quieres de vuelta,
avísame y la agrego sobre esta base.
