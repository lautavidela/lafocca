GATE: PASS (versión inicial)

GATE: OFF (no build active) en la actualización de la mascota. La verificación de ese cambio se hizo con Playwright en Chrome y revisión visual de capturas.

# La Focca · Comprobación de la primera etapa

El control inicial de design-taste-frontend para [No es un sándwich más](../sandwich.html) pasó con cinco excepciones y tres avisos. Las cuatro vistas se comprobaron también con Playwright. El veredicto de cierre de la revisión independiente de Impeccable fue **ship** para la corrección solicitada. En 320 px el rótulo «Salitroso» queda completo sobre azul.

## Excepciones del control de diseño

- `gaming-suspect` corresponde a la detección de capturas de `motion.js`, incluida sin cambios. El sitio usa `data-motion="live"` para conservar el mismo comportamiento en el navegador y durante las pruebas.
- `tilt` en el sándwich responde a la inclinación del producto pedida en la primera propuesta.
- `tilt` en los tres trazos de énfasis corresponde a la dirección del dibujo hacia la focaccia.
- `street-number` se conserva porque la dirección aportada es Av. Alvear Este 116.
- `phone-number` se conserva porque el enlace oficial aportado es [el de WhatsApp de La Focca](https://wa.me/5492625590073).

Los avisos se refieren al verbo «Pedí», a la extensión de una pantalla y a «Elegí tu focca». Se mantienen el imperativo en voseo, la extensión que pide la etapa y la leyenda del grupo de opciones necesaria para identificar el selector. El control de textos `copy-lint` no registró errores ni avisos en las cuatro páginas.

## Pruebas de la demo

Se ejecutaron la optimización, la compilación y la prueba completa con Chrome y Playwright. Se revisaron capturas con movimiento reducido, estados posteriores a las entradas animadas y respuestas al toque emulado.

| Entorno | Tamaños en píxeles |
| --- | --- |
| Escritorio y notebook | 1920 × 1080, 1440 × 900, 1366 × 768, 1024 × 768 |
| Tablet | 820 × 1180, 768 × 1024 |
| Celular vertical | 390 × 844, 360 × 800, 320 × 640 |
| Celular horizontal | 844 × 390 |

Las 40 combinaciones de página y tamaño quedaron sin desbordamiento horizontal. En 844 × 390 se permite desplazamiento vertical para mantener legibles los controles. El verificador de composición de la propuesta 01 pasó en 1440, 1024, 820, 768 y 390 px. La prueba de Chrome terminó sin errores de consola ni excepciones de JavaScript en el recorrido de escritorio.

- Se probaron el salto al contenido, los tres accesos desde el índice y el regreso mediante «Propuestas».
- Se comprobaron el cambio de producto con flechas, clic y toque, el nombre seleccionado y su correspondencia con la consulta de WhatsApp.
- Se probó el brindis, la apertura del diálogo, los cuatro enlaces de consulta y el cierre con botón o Escape. Escape devuelve el foco al botón de apertura.
- Se recorrieron las cuatro combinaciones de la composición fotográfica y el cambio con toque.
- Se activaron los 19 enlaces externos de los HTML y se interceptaron sus solicitudes de navegación en Chrome. Se comprobó que cada pestaña apuntara al destino previsto y se revisó el texto de los borradores. No se enviaron mensajes ni se hicieron pedidos. La disponibilidad de las cuentas, las aplicaciones de terceros y la redirección final de Maps quedan fuera de la prueba.
- El servidor en 127.0.0.1 devolvió los 51 archivos de distribución con contenido idéntico a `dist/`. Los HTML incluyen `noindex`. El servidor respondió 404 para la foto de la carta. Los 51 archivos del ZIP coinciden con la compilación mediante SHA-256.

Chrome se probó en esta máquina. El modo táctil se emuló en el navegador. Queda pendiente la comprobación en equipos físicos con iOS y Android y en navegadores de otros motores.

## Actualización de la propuesta elegida

La propuesta 01 incorpora la foca como calcomanía en el borde superior derecho del producto. Se comprobó su posición y su respuesta con las cuatro focaccias en nueve tamaños, de 320 a 1920 px. El brindis se puede activar con un toque o con Enter. Con movimiento reducido, dos destellos aparecen por un instante sin desplazar la ilustración.

## Medición local de la versión inicial

El verificador de rendimiento de design-taste-frontend midió tres cargas por ancho, desde un servidor local con textos comprimidos y Chrome por CPU. FCP indica la primera aparición de contenido y LCP la del mayor elemento visible que registró Chrome. Son medianas de laboratorio, sin medición de red móvil ni de usuarios reales.

| Vista | Ancho | Transferencia | FCP | LCP |
| --- | ---: | ---: | ---: | ---: |
| Índice | 1440 | 293,6 KiB | 88 ms | 88 ms |
| Índice | 390 | 292,1 KiB | 68 ms | 68 ms |
| Sándwich | 1440 | 402,8 KiB | 84 ms | 264 ms |
| Sándwich | 390 | 237,3 KiB | 84 ms | 144 ms |
| Modo | 1440 | 230,8 KiB | 96 ms | 152 ms |
| Modo | 390 | 229,2 KiB | 76 ms | 132 ms |
| Plan | 1440 | 317,9 KiB | 104 ms | 196 ms |
| Plan | 390 | 316,3 KiB | 80 ms | 148 ms |

Las ocho mediciones finales registraron cero solicitudes rotas y desplazamiento de diseño de 0,000. Quedó un aviso por el uso de tres familias tipográficas en cada vista. Se conservan para diferenciar títulos, anotaciones y textos funcionales. El índice redujo de cinco a tres las familias descargadas al trazar dos rótulos como ilustraciones.

## Decisiones de diseño y contenido

El proyecto se trató como sitio de un local gastronómico. La voz combina invitaciones breves en voseo argentino con datos de visita y consulta. El frente del local, el menú y la foca guiaron la elección de los colores. La ilustración original aporta muestras próximas a `#F16726` y `#2149AB`. Para los afiches se ajustaron el azul a `#0626A1`, el naranja a `#FF702E` y el fondo claro a `#FFF4DF`, con variantes para texto y contraste.

Se consultaron las referencias creativas, entre ellas [Mana](https://en.manayerbamate.com/) y [Extrafazant](https://www.extrafazant.nl/). La referencia de Pire no se pudo abrir. La dirección que se implementó parte del material de La Focca. Se adaptaron las sugerencias de las dos guías a las tres composiciones y a la identidad solicitada. El cargador de contexto de Impeccable falló al crear su caché. Se leyeron los archivos directamente y se usaron las capturas de Playwright y la revisión independiente para verificar la interfaz.

| Vista | Tipografía, fondo y movimiento |
| --- | --- |
| Comparación | Dela Gothic One sobre crema, tres afiches que reaccionan al puntero y al foco |
| Sándwich | Anton naranja sobre azul, nombre en Caveat. El Salitroso inicial cruza la última letra del titular. La comida cambia con una máscara y sigue suavemente al puntero |
| Modo | Lilita One en arco sobre naranja. El brindis mueve el vaso y los anteojos junto a la Boule |
| Plan | Barlow Condensed en cursiva sobre crema. Dos fotos superpuestas cambian de encuadre y posición a pedido |

DM Sans organiza la navegación y los controles. El efecto de revelado `picture-develops` acompaña la entrada de una foto en cada una de las tres propuestas. Los afiches del índice entran con CSS. El movimiento usa CSS, SVG y Web Animations, sin dependencia de WebGL.

### Recursos

El archivo de la carta queda reservado para [la transcripción de la segunda etapa](carta-etapa-2.md). Las diez referencias originales se conservaron en `originales/`. En el comparador se trazaron los títulos decorativos de Modo y Plan en SVG con OpenType.js. Los encabezados de las propias propuestas conservan sus fuentes. El logo y la mascota son reconstrucciones vectoriales, sujetas a cotejo si el local dispone de los originales editables. Las cuatro imágenes de producto son recreaciones de IA basadas en las referencias respectivas. Las escenas del local y de la vereda proceden de fotos aportadas. Se verificaron los metadatos XMP de las 22 imágenes WebP frente a los [prompts](../generados/prompts.json) o a la ruta de la fotografía original.

No se usaron imágenes de stock, datos de prueba, formularios, precios publicados, promociones ni recetas inventadas. La elección inicial de Salitroso y Boule es artística. Para una futura publicación conviene que el local valide la fidelidad de cada recreación y confirme ingredientes y precios. El dominio público queda fuera de esta etapa.

