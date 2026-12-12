GATE: OPEN 33 (rounds used up)

# Validación de La Focca · Etapa 2

12 de diciembre de 2026. La revisión independiente de Impeccable dio **ship** tras verificar las correcciones. La herramienta de consistencia de design-taste-frontend agotó tres pasadas con 33 hallazgos abiertos y 36 avisos. Se conservó la dirección de campaña elegida por el cliente.

## Portada actualizada

La portada actual muestra la Boule sin selector, nombre visible ni flecha. El botón «Pedí esta focca» prepara la consulta por la Boule. La selección de las cuatro focaccias se mantiene en «Entre panes, todo mejor». Se repitieron las pruebas de Chrome en escritorio y emulación táctil, y se comprobó que la portada entra en la pantalla sin desbordar en anchos de 320, 360, 390, 768, 1366, 1440 y 1920 px. Las métricas y el control de consistencia registrados más abajo corresponden a la versión anterior a este ajuste.

## Evidencia

Las vistas de [escritorio](muestra-escritorio.jpg) y [celular](muestra-celular.jpg) reúnen nueve secciones, la carta, el detalle y el pedido. [Apertura del papel](apertura.jpg) incluye fotogramas de la transición al pulsar Enter.

Se capturó Chrome con Playwright en 1920 × 1080, 1440 × 900, 1366 × 768, 768 × 1024, 390 × 844 y 360 × 800. También se comprobó el ancho del documento en resoluciones intermedias, 320 × 640 y horizontal. La galería se capturó a mitad del recorrido y se revisó la alternativa con movimiento reducido.

La revisión independiente pidió WhatsApp directo en delivery y ubicación, quitar la frase previa al título de capas, sincronizar foto y epígrafe y anunciar la cantidad del pedido en móvil. Se corrigieron los cuatro puntos. Se revisaron el subrayado del título del muestrario, el contraste en la escena del local, márgenes móviles y el foco. Se optimizaron capas, vaso y papel y se reservó espacio para la fuente de la carta.

## Pruebas funcionales

Se ejecutaron `npm.cmd run assets`, `npm.cmd run build`, `npm.cmd test` y `npm.cmd run review`. La prueba final pasó en Chrome de escritorio a 1366 px y en emulación táctil de 390 px con movimiento reducido. Se validaron indexación, rutas, secciones, producto destacado y consulta, destinos comerciales, menú móvil, flechas del muestrario, capas, paquete, regreso, filtros, búsqueda sin tildes y estado sin resultados. Se abrieron fichas desde enlaces directos y se probaron Escape, recarga, atrás y adelante.

Se probaron cantidades, eliminación individual, última unidad, vaciado, persistencia, datos opcionales y modalidad. El reloj se fijó a mediodía de Mendoza. El sitio indica el horario hasta la 01:00 y deja consultar a cualquier hora. No muestra estado de apertura en tiempo real.

El pedido de dos Boule, un Salitroso y un Atuel resultó en 4 unidades y $34.800 de subtotal orientativo por las tres con precio relevado. El Atuel quedó a confirmar. Se comprobaron los nombres, cantidades, saltos, tildes, signos especiales, omisión de campos vacíos y de la dirección en takeaway. El enlace prepara el borrador sin importe y conserva el pedido. Las pruebas bloquearon las solicitudes HTTPS externas. No se enviaron mensajes ni se verificó el servicio de terceros.

Se probó además la navegación por archivo local en Chrome. Los recorridos finales pasaron sin errores de consola o de JavaScript. Se revisaron rutas locales y 52 WebP con procedencia XMP. Quedan sin probar dispositivos físicos, Safari, Firefox y lectores de pantalla reales. Las pruebas de accesibilidad cubren teclado, atributos, contraste, foco, interacción táctil emulada y movimiento reducido. No constituyen una certificación.

## Rendimiento local

Una medición por ancho con `perf.mjs --root dist --runs 1`. Las cifras de laboratorio local pueden variar y no predicen una conexión pública.

| Página | Ancho | Transferencia | LCP local | CLS | Peticiones rotas |
| --- | ---: | ---: | ---: | ---: | ---: |
| Inicio | 1440 | 2166,8 KiB | 356 ms | 0,000 | 0 |
| Inicio | 390 | 840,3 KiB | 252 ms | 0,000 | 0 |
| Carta | 1440 | 557,6 KiB | 164 ms | 0,011 | 0 |
| Carta | 390 | 555,9 KiB | 124 ms | 0,000 | 0 |

El control de rendimiento de [portada](perf-portada.txt) registró 0 fallos y 6 avisos por peso en escritorio, tipografías y el Salitroso que se amplía al abrir el papel. El de [carta](perf-carta.txt) dio 0 fallos y 2 avisos de familias por la fuente de respaldo. Una medición preliminar servía solo la subcarpeta de la carta y no encontraba recursos compartidos. Se repitió con la raíz correcta.

## Diseño y texto

Sitio de un local gastronómico. El color de la fachada se combina con el crema de la carta y el naranja de las mesas. La portada aprobada usa Anton, DM Sans y notas en Caveat. La foca brinda en la portada y la galería. El producto se revela con `picture-develops` y las postales usan `photo-chapters`. La voz emplea voseo argentino y acciones concretas para pedir o visitar el local.

El control de texto de ambas vistas terminó con 0 fallos y 0 avisos. La comprobación de composición de la [portada](layout-portada.txt) en 1440, 1024, 820, 768 y 390 px no señaló problemas de distribución. En la [carta](layout-carta.txt) señaló alturas de secciones, el inicio del catálogo debajo de filtros y la presencia de secciones contiguas. Se preservó la navegación compacta solicitada para poder empezar a elegir de inmediato.

La marca y los datos comerciales parten del material aportado. La carta fotografiada queda como fuente interna. Faltan precios vigentes, datos del Atuel, el nombre cortado y la carta de bebidas. No se añadieron ofertas, costos o tiempos de entrega ni horarios de retiro. No hay formulario de envío, dominio definitivo, fotos temporales ni publicación.

## Excepciones del control de consistencia

- `gaming-suspect` en el JavaScript por la función de captura del módulo de movimiento incluido sin cambios.
- `tilt` en el sándwich por el ángulo de la primera portada.
- `tilt` en los tres trazos porque apuntan al producto.
- `street-number` en la presentación porque el domicilio figura en el pedido.
- Se propuso exceptuar `phone-number` en el pie por tratarse del WhatsApp aportado. La última detección correspondió al mismo número en la sección de ubicación y quedó abierta.

## Hallazgos abiertos

El control evalúa una landing de tres a seis pantallas. El pedido especifica nueve secciones, galería al desplazarse, inclinaciones, rótulos, ingredientes junto a las fotos y titulares monumentales. Se mantuvieron esos rasgos. «Todo mejor» pertenece al título pedido en español y el detector lo interpretó como tarea pendiente. El papel es visible sobre el sándwich hasta abrirlo. Se inspeccionó la apertura en el navegador.

La lista refleja la tercera pasada de consistencia, anterior a los últimos ajustes de carga de imágenes y tipografía. El [registro completo](consistencia.txt) contiene los motivos y las reglas aplicadas.

1. `empty-visual` · `section#abrir > div.frame`
2. `placeholder` · `section#focaccias > div.frame > h2`
3. `spill` · `figure#plato-salitroso > a.dish-link > img.food`
4. `spill` · `div.frame > a.unfold > span.hand > svg`
5. `spill` · `section#vermuteria > div.frame > div.glass > svg.rays`
6. `scroll-linked` · `section#vermuteria > div.frame > div.glass > img`
7. `scroll-reveal` · `section#la-focca > div.frame > figure`
8. `scroll-reveal` · `section#vermuteria > div.frame > figure`
9. `scroll-reveal` · `section#ubicacion > div.frame > figure`
10. `no-visual` · `section#como`
11. `button-styles` · `(the page)`
12. `copy-headings` · `section#capas > div.frame > div.stack-copy > h2`
13. `heading-scale` · `section#abrir > div.frame > h2`
14. `heading-scale` · `section#ubicacion > div.frame > div.address > h2`
15. `visual-caption` · `section#la-focca > div.frame > figure > figcaption`
16. `visual-caption` · `figure#plato-salitroso > figcaption`
17. `phone-number` · `div.frame > div.address > address > a:nth-of-type(2)`
18. `section-height` · `main#top`
19. `one-heading` · `section#focaccias > div.frame > h2`
20. `container-edges` · `section#la-focca`
21. `container-edges` · `section#abrir`
22. `container-edges` · `footer`
23. `container-edges` · `div.wrap > div.campaign.hero-text > div.showcase > button.seal-sticker`
24. `container-edges` · `section#abrir > div.frame > a.unfold > span.hand`
25. `container-edges` · `section#abrir > div.frame > h2`
26. `container-edges` · `section#la-focca > div.frame > figure > img.fachada`
27. `row-lines` · `div.wrap > div.campaign.hero-text > div.showcase > button.seal-sticker`
28. `split-pair` · `section#vermuteria > div.frame`
29. `split-pair` · `section#ubicacion > div.frame`
30. `spill` · `div.campaign.hero-text > div.showcase > button.seal-sticker > svg.seal`
31. `button-styles` · `div.wrap > div.campaign.hero-text > div.choice > a.order.btn`
32. `heading-scale` · `section#la-focca > div.frame > div > h2`
33. `tilt` · `div.wrap > div.campaign.hero-text > div.showcase > button.seal-sticker`
