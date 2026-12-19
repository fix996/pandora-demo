# Pandora Clothing · Propuesta web

Demo no oficial de Mi Negocio Web para Pandora Clothing, en Alvear 125, Cruz del Eje. Abrir `index.html` desde esta carpeta. La página funciona con los archivos incluidos, sin instalación ni compilación. Los enlaces a las fuentes necesitan conexión.

Para probar desde un servidor local, ejecutar `python -m http.server 8764 --bind 127.0.0.1` desde esta carpeta y abrir `http://127.0.0.1:8764/`.

## Recorrido de la demo

Elegir un filtro, abrir una prenda y seleccionar color, talle y cantidad. «Agregar al carrito» permite seguir mirando. «Comprar» carga la prenda elegida y abre el pedido. El carrito queda accesible en la cabecera y muestra subtotales y total. Se pueden ajustar cantidades dentro del stock de ejemplo y quitar prendas. El carrito dura mientras permanece abierta la página.

La ficha describe el corte a partir de la foto de Pandora. Los nombres de las telas son datos de ejemplo del catálogo. Los precios de prueba se definen en pesos argentinos en `catalogo.js`. El carrito pide elegir efectivo, transferencia o Mercado Pago y muestra el retiro en Alvear 125. «Abrir en WhatsApp» lleva al contacto de prueba de Mi Negocio Web con cantidades, precios unitarios, subtotales, total, enlaces de las prendas, forma de pago elegida y dirección de retiro. Cada enlace abre la ficha con el parámetro `producto`. El visitante puede editar el mensaje antes de enviarlo. El local confirma el pedido y coordina el pago y el retiro.

## Fuentes de la tienda y de las fotos

- Dirección, horario y perfil comercial de [Pandora en Instagram](https://www.instagram.com/pandoracruzdeleje/). La bio indica Alvear 125 y atención de lunes a sábado de 9 a 13 y de 17 a 21. Se tomó el horario de la bio por ser un canal directo del comercio. La dirección coincide con [Google Maps](https://www.google.com/maps/search/?api=1&query=Pandora%20Clothing%2C%20Alvear%20125%2C%20Cruz%20del%20Eje).
- La foto de portada y las fotos de producto proceden de las publicaciones del comercio. Cada ficha enlaza su publicación y el identificador correspondiente está en `catalogo.js`.
- Hay dos vistas generadas por prenda en `assets/vistas/`. Se usó ImageGen con la publicación original como referencia visual. La instrucción común fue conservar el color, el corte, el largo, los detalles y el aspecto de la tela de cada prenda. Para la lateral se pidió un giro moderado. Para el detalle se pidió un encuadre cercano del rasgo visible de cada prenda, como el ribete, los botones, el bolsillo o la abertura. Las fichas identifican estas vistas como generadas y las muestran junto a la foto original.
- La sección del local indica «Falta foto del local» hasta recibir una imagen actual de Pandora.
- El perfil de Instagram está confirmado. El WhatsApp del carrito corresponde a Mi Negocio Web para pedidos de prueba. El de Pandora queda pendiente de confirmar para un sitio oficial.
- Las tres reseñas de cinco estrellas y el avatar público de Ana urx vienen de la [pestaña Reseñas de Pandora en Google Maps](https://www.google.com/maps/place/Pandora+Clothing/@-30.7245593,-64.8039687,17z/data=!4m8!3m7!1s0x942dc37be1e10aad:0x9fcc50710e700041!8m2!3d-30.7245593!4d-64.8039687!9m1!1b1!16s%2Fg%2F11gdkjnt6c). La reseña larga se muestra como extracto. Para opinar se usa la ficha de Google.
- El nombre de la marca se presenta con una serif de estilo similar a la del perfil. La demo usa Georgia y Geist, con una paleta editorial propia en chocolate, rosa suave y crema.
- Para convertir la demo en el sitio oficial, confirmar con Pandora las imágenes autorizadas, los nombres de las prendas y los datos vigentes.

## Organización

- `index.html` contiene el recorrido y los textos fijos.
- `styles.css` contiene la presentación adaptable.
- `catalogo.js` contiene la selección de prendas, los precios, las fuentes, la URL pública y el destino de prueba del pedido.
- `app.js` implementa el menú y los filtros.
- `ficha.js` maneja las vistas y el selector de variantes.
- `carrito.js` aplica los límites de cantidad del catálogo de ejemplo y prepara el mensaje para WhatsApp.
- `assets/` contiene las fotos y la tipografía Geist con su licencia SIL Open Font License.
