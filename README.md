# La Focca · Etapa 1

Abrí [index.html](index.html) en un navegador actual. Si usás el ZIP, extraelo completo antes de abrir el índice. Los recursos se cargan desde la carpeta `assets` contigua. Solo hace falta conexión al seguir un enlace a WhatsApp, Maps o Instagram.

| Vista | Qué probar |
| --- | --- |
| [No es un sándwich más](sandwich.html) | Elegí una de las cuatro focaccias con un toque o con Tab y las flechas. La foca brinda al cambiar de sabor y también cuando la tocás. El botón de WhatsApp incluye la selección en una consulta editable. |
| [Modo Focca](modo.html) | Tocá la foca para brindar. Activá el modo para ver las cuatro opciones, o entrá a WhatsApp desde el botón directo. Escape cierra la selección. |
| [Buena miga. Mejor plan.](plan.html) | Cambiá la escena con «Otra postal». «Vení a La Focca» abre Maps. |

Volvé al índice desde el logo o «Propuestas». Ninguna acción envía mensajes sin intervención del visitante. Los archivos incluyen `noindex` y la demo queda en local.

## Desarrollo en Windows

El proyecto se probó con Node.js 22.19.0. Desde PowerShell, en la raíz del proyecto con los archivos fuente, ejecutá los siguientes comandos.

```powershell
npm.cmd ci
npm.cmd run build
npm.cmd run dev
```

Entrá a [127.0.0.1:4173](http://127.0.0.1:4173). El servidor escucha en la máquina local. Detenelo con Ctrl+C. El comando de compilación genera los cuatro HTML y el JavaScript en la raíz y copia la demo en `dist/`. Repetilo después de modificar plantillas, datos o interacciones. Al cambiar CSS basta con recargar para verlo en el servidor y volver a compilar para actualizar la copia de distribución.

- `npm.cmd run assets` regenera las versiones WebP y las fuentes locales. Ejecutalo antes de compilar si actualizás imágenes o fuentes. Los originales y los archivos generados se conservan.
- `npm.cmd test` abre la copia de `dist/` con Playwright y Chrome instalado. La variable `BROWSER_PATH` admite la ruta a un ejecutable compatible con Chromium. Las capturas quedan en `.impeccable/review/`.
- `npm.cmd test -- --quick` comprueba la presentación en tres tamaños. La prueba completa también cubre las interacciones.
- Para compartir la demo basta con comprimir el contenido de `dist/`. Los archivos de desarrollo, los originales y la transcripción de la carta se guardan aparte.

## Dónde editar

| Archivo | Contenido |
| --- | --- |
| `src/data.js` | Datos del local, enlaces oficiales, borradores de consulta, productos y escenas |
| `src/pages.js` y `src/components.js` | Composiciones, navegación, datos visibles y pictogramas |
| `src/interaction.js` | Selección, brindis, cambio de postales y animaciones |
| `src/brand/` | Reconstrucciones SVG del letrero y la foca. Los dos archivos `afiche-*.svg` contienen los títulos decorativos del comparador trazados desde Lilita One y Barlow Condensed |
| `assets/shared.css` y `assets/<vista>.css` | Tipografías, colores y composición adaptable |
| `originales/` | Diez referencias del negocio, incluida la carta impresa |
| `generados/` | Cuatro PNG transparentes y [prompts de recreación](generados/prompts.json) |
| `assets/photos/` | WebP de producto y fotos reales con procedencia en los metadatos XMP |
| `src/kit/`, `assets/motion/` y `assets/moments/` | Movimiento y revelado fotográfico de design-taste-frontend. La apertura directa desde archivo usa el efecto empaquetado |
| `assets/fonts/` y `assets/simple-icons-license.md` | Fuentes locales y licencias de tipografía e iconos |

La información del menú para la siguiente etapa se guarda en [carta-etapa-2.md](docs/carta-etapa-2.md). Los importes necesitan confirmación. La cuarta fila de la carta está cortada y queda separada de Atuel.

Consultá la [guía visual](DESIGN.md) y el [informe de pruebas](docs/validacion.md) para continuar con la propuesta elegida.

