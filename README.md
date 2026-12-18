# Pandora Clothing · Propuesta web

Demo no oficial de Mi Negocio Web para Pandora Clothing, en Alvear 125, Cruz del Eje. Abrir `index.html` desde esta carpeta. La página funciona con los archivos incluidos, sin instalación ni compilación. Los enlaces a las fuentes necesitan conexión.

Para probar desde un servidor local, ejecutar `python -m http.server 8764 --bind 127.0.0.1` desde esta carpeta y abrir `http://127.0.0.1:8764/`.

## Recorrido de la demo

Elegir un filtro, abrir una prenda, indicar un talle deseado y agregarla al carrito. En «Carrito» se pueden ajustar cantidades, quitar prendas y ver el mensaje de ejemplo. El carrito dura mientras permanece abierta la página. Los nombres describen las prendas fotografiadas. La disponibilidad, el precio y los talles vigentes quedan sujetos a confirmación de Pandora. La demo no envía mensajes, cobra ni reserva prendas.

## Fuentes de la tienda y de las fotos

- Dirección, horario y perfil comercial de [Pandora en Instagram](https://www.instagram.com/pandoracruzdeleje/). La bio indica Alvear 125 y atención de lunes a sábado de 9 a 13 y de 17 a 21. Se tomó el horario de la bio por ser un canal directo del comercio. La dirección coincide con [Google Maps](https://www.google.com/maps/search/?api=1&query=Pandora%20Clothing%2C%20Alvear%20125%2C%20Cruz%20del%20Eje).
- La foto de portada y las fotos de producto proceden de las publicaciones del comercio. Cada ficha enlaza su publicación y el identificador correspondiente está en `catalogo.js`.
- La sección del local indica «Falta foto del local» hasta recibir una imagen actual de Pandora.
- El perfil de Instagram está confirmado. Falta confirmar si el negocio tiene Facebook o un enlace oficial de WhatsApp.
- El nombre de la marca se presenta con una serif de estilo similar a la del perfil. La demo usa Georgia y Geist, con una paleta editorial propia en chocolate, rosa suave y crema.
- Para convertir la demo en el sitio oficial, confirmar con Pandora las imágenes autorizadas, los nombres de las prendas y los datos vigentes.

## Organización

- `index.html` contiene el recorrido y los textos fijos.
- `styles.css` contiene la presentación adaptable.
- `catalogo.js` contiene la selección de prendas y sus fuentes.
- `app.js` implementa los filtros, las fichas y la consulta simulada.
- `assets/` contiene las fotos y la tipografía Geist con su licencia SIL Open Font License.
