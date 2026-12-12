---
name: "La Focca"
description: "Tres afiches interactivos para una focaccería y vermutería de General Alvear."
colors:
  blue: "#0626a1"
  ink-index: "#092893"
  p-ink: "#061c82"
  ink-modo: "#061971"
  ink-plan: "#072997"
  ink-order: "#041650"
  navy: "#06196b"
  orange: "#ff702e"
  orange-plan: "#df4a0d"
  p-accent: "#f16726"
  menu-hover: "#ffdfae"
  paper: "#fff4df"
  photo-paper: "#fffaf2"
typography:
  display-index:
    fontFamily: "Dela, sans-serif"
    fontSize: "clamp(37px, min(4.8vw, 7.7svh), 100px)"
    fontWeight: 400
    lineHeight: 1.12
    letterSpacing: "-0.04em"
  display-sandwich:
    fontFamily: "Anton, sans-serif"
    fontSize: "13.2cqi"
    fontWeight: 400
    lineHeight: 1.13
    letterSpacing: "-0.027em"
  display-modo:
    fontFamily: "Lilita, sans-serif"
    fontSize: "188px"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "-5px"
  display-plan:
    fontFamily: "Barlow, sans-serif"
    fontSize: "11.1cqi"
    fontWeight: 900
    lineHeight: 0.87
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Lilita, sans-serif"
    fontSize: "clamp(28px, 7vw, 46px)"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Lilita, sans-serif"
    fontSize: "24px"
    fontWeight: 400
    lineHeight: 1.1
  body:
    fontFamily: "DM, sans-serif"
    fontSize: "16px"
    fontWeight: 550
    lineHeight: 1.3
  nav:
    fontFamily: "DM, sans-serif"
    fontSize: "clamp(14px, 1.05vw, 20px)"
    fontWeight: 750
    lineHeight: 1.3
  label:
    fontFamily: "DM, sans-serif"
    fontSize: "clamp(15px, 1.15vw, 21px)"
    fontWeight: 950
    lineHeight: 1.3
    letterSpacing: "0.015em"
  choice:
    fontFamily: "DM, sans-serif"
    fontSize: "clamp(14px, 1.17cqi, 23px)"
    fontWeight: 750
    lineHeight: 1.3
  annotation:
    fontFamily: "Caveat, cursive"
    fontSize: "4.4cqi"
    fontWeight: 700
    lineHeight: 1
  swap:
    fontFamily: "Caveat, cursive"
    fontSize: "clamp(23px, 2.03cqi, 38px)"
    fontWeight: 700
    lineHeight: 1
  label-plan:
    fontFamily: "DM, sans-serif"
    fontSize: "clamp(14px, 1.16cqi, 23px)"
    fontWeight: 950
    lineHeight: 1.3
    letterSpacing: "0.015em"
  label-order:
    fontFamily: "DM, sans-serif"
    fontSize: "clamp(15px, 1.24cqi, 24px)"
    fontWeight: 950
    lineHeight: 1.3
    letterSpacing: "0.015em"
rounded:
  cover: "clamp(10px, 1.05vw, 18px)"
  menu: "18px"
  pill: "50px"
  action: "60px"
  round: "50%"
spacing:
  pad: "clamp(24px, 4.5vw, 100px)"
  head: "clamp(86px, 11.8svh, 138px)"
  icon-gap: "0.65em"
  mobile-gap: "10px"
  menu-gap: "14px"
components:
  button-order:
    backgroundColor: "{colors.orange}"
    textColor: "{colors.ink-order}"
    typography: "{typography.label-order}"
    rounded: "{rounded.action}"
    padding: "0 1.6em"
  button-order-hover:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink-order}"
  button-modo:
    backgroundColor: "{colors.ink-modo}"
    textColor: "{colors.paper}"
    typography: "{typography.label}"
    rounded: "{rounded.action}"
    padding: "0 1.6em"
  button-modo-hover:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink-modo}"
  button-modo-secondary:
    textColor: "{colors.ink-modo}"
    typography: "{typography.label}"
    rounded: "{rounded.action}"
    padding: "0 1.6em"
  button-modo-secondary-hover:
    backgroundColor: "{colors.ink-modo}"
    textColor: "{colors.paper}"
  button-plan:
    backgroundColor: "{colors.ink-plan}"
    textColor: "{colors.paper}"
    typography: "{typography.label-plan}"
    rounded: "{rounded.action}"
    padding: "0 1.35em"
  button-plan-hover:
    backgroundColor: "{colors.orange}"
    textColor: "{colors.navy}"
  button-plan-secondary:
    textColor: "{colors.ink-plan}"
    typography: "{typography.label-plan}"
    rounded: "{rounded.action}"
    padding: "0 1.35em"
  button-plan-secondary-hover:
    backgroundColor: "{colors.ink-plan}"
    textColor: "{colors.paper}"
  button-postal:
    backgroundColor: "{colors.blue}"
    textColor: "{colors.paper}"
    typography: "{typography.swap}"
    rounded: "{rounded.pill}"
    padding: "0 1.2em"
  choice:
    textColor: "{colors.paper}"
    typography: "{typography.choice}"
    rounded: "{rounded.pill}"
  choice-selected:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.blue}"
  nav-back:
    typography: "{typography.nav}"
    rounded: "{rounded.pill}"
    padding: "0 1.15em"
  cover-modo:
    backgroundColor: "{colors.orange}"
    textColor: "{colors.p-ink}"
    rounded: "{rounded.cover}"
  mascot:
    textColor: "{colors.ink-modo}"
    rounded: "{rounded.round}"
  menu:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink-modo}"
    rounded: "{rounded.menu}"
    padding: "clamp(17px, 4vw, 32px)"
  menu-item-hover:
    backgroundColor: "{colors.menu-hover}"
---

# Sistema de diseño de La Focca

## Overview

**«El afiche de la vereda»**

El cartel de chapa, las mesas naranjas y la carta crema le dan identidad a La Focca. La marca conserva su silueta y la foca brinda en reposera, con anteojos y vaso en mano.

Cada afiche tiene un protagonista. En el primero se ve la miga, en el segundo brinda la foca y en el tercero se comparte la mesa. Las tres portadas usan voseo y mantienen a la vista la dirección, el horario y el acceso a WhatsApp.

**Rasgos compartidos**

- Titulares grandes con una tipografía propia por propuesta.
- Fondos lisos, recortes de producto y fotos del local.
- Controles redondeados con texto e íconos de trazo simple.

## Colors

### Primary

El **azul de fachada** llena la portada del sándwich. El índice y las postales llevan azules próximos sobre crema. El azul más oscuro sostiene el texto sobre naranja, tanto en Modo Focca como en el botón de pedido.

### Secondary

El **naranja de las mesas** aparece en el título y la marca sobre azul, en el fondo de Modo Focca y en la calcomanía. El naranja tostado destaca «Mejor plan.» sobre crema. El durazno señala la opción de la carta bajo el puntero.

### Neutral

El **crema de la carta** sirve de fondo en el índice, las postales y el diálogo. También identifica la focca elegida sobre azul. El blanco cálido enmarca las fotos.

**Color de fondo.** Usá azul detrás del sándwich, naranja detrás de la foca y crema detrás de las postales.

## Typography

- En el **comparador**, Dela Gothic One centra la invitación entre dos juegos de rayos.
- En **Sándwich**, Anton en mayúsculas ocupa tres líneas en escritorio y dos en vertical.
- En **Modo Focca**, Lilita One sigue un arco dentro de un SVG de 1200 × 375. La misma familia nombra los productos de la carta.
- En **Plan**, las dos líneas en Barlow Condensed Black Italic giran −5°. Un trazo a mano subraya la segunda.
- **DM Sans** pasa del texto base (550) a los enlaces (750) y los botones (950). **Caveat** (700) rotula la focca, la frase de la mascota y «Otra postal».

**Una voz por afiche.** Repetí la tipografía de cada portada en su miniatura y mantené DM Sans en la navegación.

## Layout

La cabecera y el afiche comparten un ancho máximo de 1860 px. Los márgenes laterales de las portadas crecen con la ventana (4,5 vw en escritorio y 5 vw en celular). El conjunto ocupa como mínimo una pantalla (100 svh). Los títulos de producto y de plan escalan con el ancho de su contenedor.

- El índice pasa de tres columnas a tres franjas horizontales apiladas hasta 700 px.
- En vertical o en una pantalla cuadrada, la imagen queda entre el título y las acciones. También se aplica hasta 800 px en Sándwich y 840 px en Modo y Plan.
- La ciudad pasa de la cabecera a la dirección hasta 900 px en las portadas. Las acciones se apilan hasta 700 px en Modo y 600 px en Plan.

## Elevation & Depth

Las sombras difusas siguen el recorte de la focaccia o el borde del papel. Las postales se superponen con giros opuestos (+5° y −10°). El diálogo oscurece la escena con una capa azul translúcida.

**Sombras de objetos.** Reservá el volumen para el producto, las postales y la calcomanía. Dejá planos los botones.

## Shapes

Los afiches del índice y el diálogo tienen esquinas suaves. Las fotos conservan las esquinas rectas. Los botones y las opciones tienen extremos semicirculares. La calcomanía de la foca y el cierre de la carta son circulares.

## Components

- En la **navegación**, el logo y «Propuestas» vuelven al índice. La dirección se subraya al enfocar o pasar el puntero. Cada afiche del índice funciona como enlace completo y su flecha invierte los colores.
- El **botón principal** lleva fondo pleno. El secundario lleva borde azul (2 px) y se rellena al pasar el puntero. El foco general usa un contorno de 3 px separado 5 px.
- En el **selector**, elegir una de las cuatro focaccias cambia el nombre, la imagen y el mensaje de WhatsApp. El foco se separa 2 px del borde.
- Tocar la **foca** anima el brindis. «Activá modo Focca» abre un diálogo de hasta 540 px con cuatro enlaces de consulta y un cierre de 44 px.
- **«Otra postal»** cambia ambas fotos y anuncia la escena nueva. La preferencia de movimiento reducido desactiva animaciones y transiciones.

## Do's and Don'ts

### Hacé

- Conservá la silueta del logo y los detalles de la foca de los SVG de marca.
- Mostrá el local con fotos auténticas e identificá las recreaciones de producto en el texto alternativo.
- Mantené la selección y el foco visibles con teclado y movimiento reducido.

### Evitá

- No sustituyas el logo por texto compuesto con la fuente del título.
- No presentes una consulta por WhatsApp como un pedido confirmado.
