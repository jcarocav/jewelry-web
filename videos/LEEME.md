# Carpeta de videos — actualmente sin uso

El hero (portada) ahora usa una **imagen fija** con el texto encima sobre un
fondo oscurecido, igual que el sitio de Café del Bueno. Los 3 videos del
proceso que estaban antes se eliminaron a pedido.

Esta carpeta queda por si más adelante quieren volver a mostrar los videos
del proceso en alguna sección del sitio. Si no piensan usarlos, se puede
borrar la carpeta completa sin ningún problema — nada en el código la
referencia hoy.

## Para cambiar la imagen de portada

Está en `index.html`, dentro de la sección Hero:

```html
<div class="hero__bg" aria-hidden="true">
  <img src="..." alt="" />
</div>
```

Reemplaza esa URL por una foto real del taller o de una pieza destacada.
Recomendaciones: orientación horizontal, al menos 1900px de ancho, y que el
lado izquierdo de la foto no tenga detalles importantes (ahí va el texto
encima, sobre el velo oscuro).
