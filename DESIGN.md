---
name: "La Focca"
description: "Sitio y carta de la focaccería y vermutería de General Alvear."
colors:
  blue: "#0626a1"
  p-ink: "#061c82"
  ink-order: "#041650"
  navy: "#06196b"
  orange: "#ff702e"
  p-accent: "#f16726"
  paper: "#fff4df"
typography:
  display-sandwich:
    fontFamily: "Anton, sans-serif"
    fontSize: "13.2cqi"
    fontWeight: 400
    lineHeight: 1.13
    letterSpacing: "-0.027em"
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
  label-order:
    fontFamily: "DM, sans-serif"
    fontSize: "clamp(15px, 1.24cqi, 24px)"
    fontWeight: 950
    lineHeight: 1.3
    letterSpacing: "0.015em"
rounded:
  cover: "clamp(10px, 1.05vw, 18px)"
  menu: "20px"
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
  mascot:
    textColor: "{colors.navy}"
    rounded: "{rounded.round}"
  menu:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.navy}"
    rounded: "{rounded.menu}"
    padding: "clamp(17px, 4vw, 32px)"
---

# Sistema de diseño de La Focca

## Overview

La fachada, la carta impresa y las mesas de la vereda de General Alvear dan forma a la propuesta. La primera portada elegida se extiende a nueve escenas y una carta que también funciona de forma independiente.

## Colors

El azul de la fachada es el fondo de la portada, la Boule, la galería, la ubicación y la carta. El naranja de las mesas destaca títulos, acciones y la foca. El azul oscuro sostiene el texto sobre naranja. El crema de la carta enmarca la selección, la vermutería, las modalidades y el pedido.

## Typography

Anton en mayúsculas ocupa tres líneas en la portada de escritorio y dos en vertical. DM Sans va de 550 para texto a 950 para acciones. Caveat de peso 700 identifica el sándwich, anota los ingredientes y acompaña las postales. La marca y la foca conservan sus siluetas en SVG.

## Layout

La portada conserva márgenes de 4,5 vw en escritorio y 5 vw en celular. Cada escena ocupa al menos una pantalla. En vertical el producto queda entre el título y las acciones. La carta tiene dos columnas en escritorio y una hasta los 960 px. El indicador de pedido respeta el margen del sistema.

## Elevation & Depth

Las sombras siguen los recortes de producto y las esquinas del papel. Las capas se separan en vertical y los pliegues se abren hacia afuera. Los diálogos oscurecen la escena con azul translúcido.

## Shapes

Fotografías de bordes rectos y títulos compactos. Botones con extremos semicirculares, cierres redondos y un sello circular en el envoltorio.

## Components

- La **navegación** enlaza secciones y la carta. En pantallas pequeñas se despliega desde el ícono de menú.
- El **selector** cambia la imagen, el rótulo y la consulta de WhatsApp. El muestrario enlaza las fichas de la carta.
- La **foca** brinda al tocarla. La galería avanza al desplazarse y se ve completa con movimiento reducido.
- El **envoltorio** abre la carta al hacer clic. Se puede omitir la transición con el enlace directo.
- La **carta** combina filtros y búsqueda. El detalle de producto amplía la foto y permite elegir cantidad. La comanda muestra cantidades, importes orientativos, modalidad y acceso al borrador de WhatsApp.

## Do's and Don'ts

### Hacé

- Conservá la silueta del logo y los detalles de la foca de los SVG de marca.
- Mostrá el local con fotos auténticas e identificá las recreaciones de producto en el texto alternativo.
- Mantené la selección y el foco visibles con teclado y movimiento reducido.

### Evitá

- No sustituyas el logo por texto compuesto con la fuente del título.
- No presentes una consulta por WhatsApp como un pedido confirmado.
