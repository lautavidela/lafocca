# La Focca · Sitio y carta digital

Demostración comercial privada. La primera propuesta con la foca es la portada. La versión de la etapa anterior se conserva en `La-Focca-Etapa-1.zip`.

## Abrir la demo

Extraé completo `La-Focca-Etapa-2.zip` y abrí `index.html` con Chrome. Mantené juntas las carpetas `assets` y `menu`. La carta también se puede abrir directamente desde `menu/index.html`. Solo necesitás conexión al seguir enlaces a WhatsApp, Google Maps o Instagram.

Para presentar, usá el servidor local si está disponible. Conserva las rutas limpias, la navegación con parámetros y el mismo origen para el carrito.

| Acceso local | Contenido |
| --- | --- |
| [Portada](http://127.0.0.1:4173/) | Nueve secciones y pie. `/sandwich.html` conserva el acceso directo anterior. |
| [Capas](http://127.0.0.1:4173/#capas) | Separá y volvé a armar la Boule. |
| [Envoltorio](http://127.0.0.1:4173/#abrir) | Tocá el paquete o usá Enter. El enlace alternativo abre la carta sin animación. |
| [Carta](http://127.0.0.1:4173/menu/) | Acceso independiente. El servidor redirige `/menu` conservando los parámetros. |
| [Boule](http://127.0.0.1:4173/menu/?producto=boule) | Ficha directa, cantidad y consulta. |
| [Buscar](http://127.0.0.1:4173/menu/?categoria=focaccias&q=rucula) | Categoría y búsqueda. La categoría de bebidas se llama `bebidas`. |
| [Delivery](http://127.0.0.1:4173/menu/?modalidad=delivery) | También se admite `takeaway`. Agregá `&pedido=1` para ver el pedido guardado en este navegador. |

## Construcción y pruebas

Desde PowerShell, en la raíz del proyecto fuente, con Node.js 22 y npm. Las dependencias se necesitan para desarrollo y pruebas. Los archivos estáticos listos para abrir se encuentran en `dist/`.

```powershell
npm.cmd ci
npm.cmd run assets
npm.cmd run build
npm.cmd run dev
```

El servidor escucha en [127.0.0.1:4173](http://127.0.0.1:4173/) y lee `dist/`. Detenelo con Ctrl+C. Repetí `npm.cmd run build` al cambiar datos, CSS, plantillas o scripts. Solo hace falta repetir `npm.cmd run assets` si cambiás los originales, los recortes o las fuentes.

- Con Chrome instalado, `npm.cmd test` usa Playwright y un servidor temporal para probar la versión compilada. Bloquea destinos HTTPS externos. También abre el índice por archivo local.
- Con el servidor de desarrollo activo en su puerto habitual, `npm.cmd run review` crea capturas de escritorio, tablet y celular en `.impeccable/review/site/`.
- [Validación de la segunda etapa](docs/validacion-etapa-2.md) registra el alcance y los límites observados.

## Dónde editar

| Fuente | Función |
| --- | --- |
| `src/data.js` | Local, enlaces, modalidades, categorías, productos, disponibilidad, imágenes y precios en ARS. |
| `src/scenes.js` | Fotos documentales, tamaños y descripciones. |
| `src/brand/`, `src/components.js`, `src/layout.js` | Marca y mascota redibujadas, íconos, cabecera, metadatos y pie. |
| `src/hero.js`, `src/pages.js` | Portada elegida y escenas de la landing. |
| `src/interaction.js`, `src/landing.js` | Selección, brindis, galería, animación de ingredientes, apertura e historial de regreso. |
| `src/menu-page.js`, `src/menu.js` | Carta, filtros, vistas de detalle, diálogos, estado de navegación y controles. |
| `src/cart.js` | Validación, persistencia del pedido y generación del borrador. |
| `assets/shared.css`, `site.css`, `sandwich.css`, `landing.css`, `menu.css` | Tipografía, composición, adaptación y movimiento reducido. |
| `scripts/optimize.js`, `build.js`, `serve.js` | Sharp genera WebP con procedencia XMP, esbuild compila JavaScript y el servidor sirve solo las vistas y sus recursos. |

El catálogo comparte los identificadores de producto en la portada, el muestrario, la carta y la comanda. Cada registro distingue `observedPrice`, `confirmedPrice`, `priceStatus`, `updatedAt`, `available` y `published`. Actualizá el valor confirmado, el estado a `confirmed` y la fecha solo tras la validación del local. Mantené identificadores estables. Una futura administración puede sustituir el módulo de datos. El MVP carece de panel, servidor de pedidos, inventario en tiempo real y pagos.

## Cómo se prepara el pedido

La comanda es un mapa de identificadores a cantidades enteras positivas. En `localStorage` se guardan solo pares como `[["boule",2],["salitroso",1],["atuel",1]]` bajo `lafocca:pedido:v1`. Se descartan productos desconocidos y valores inválidos. Sin almacenamiento disponible, el pedido funciona en memoria. Con archivos locales la persistencia depende del navegador y de la ruta de extracción.

La modalidad se refleja en la URL. El nombre, la dirección y las observaciones son opcionales y solo se usan en el documento actual para componer el enlace de WhatsApp. La dirección se omite en takeaway. La página no los almacena ni los remite a un servidor del proyecto. El enlace usa `encodeURIComponent`, cantidades, nombres y una consulta por disponibilidad, precio final y condiciones. WhatsApp recibe el texto al abrir el enlace. La persona decide si lo edita y lo envía. El carrito sigue disponible hasta que se quite su contenido.

## Qué necesita validación del local

- [Transcripción de la carta](docs/carta-etapa-2.md). Tres importes de referencia. Faltan precios vigentes, ingredientes y precio del Atuel, identificación del renglón cortado, catálogo de bebidas, disponibilidad y condiciones de entrega.
- Las fotografías de las mesas, la fachada y el equipo provienen de las referencias originales. Los cuatro recortes gastronómicos son recreaciones de esas fotos. La descomposición de la Boule, el envoltorio personalizado y el vaso son ilustraciones conceptuales. Se conservan los originales en `originales/` y las recreaciones y sus instrucciones en `generados/`. El patrón se compone con SVG y la textura del papel. La carta impresa se usó para transcribir datos.
- La demo usa fuentes locales Anton, DM Sans y Caveat. Los logotipos sociales proceden de Simple Icons. Las licencias acompañan los archivos. Se incluyen recursos de movimiento de design-taste-frontend y la revisión de Impeccable.
- Confirmá derechos de uso de fotos, marca y materiales, datos comerciales y destino público antes de publicar. Las etiquetas `noindex` y las cabeceras locales desalientan la indexación. La privacidad requiere control de acceso. No se configuró un dominio público ni se emitió un QR.
