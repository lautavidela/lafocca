import { readFileSync } from 'node:fs'
import { ask, venue, photo, srcset } from './data.js'

const read = file => readFileSync(file, 'utf8')
export const logo = read('src/brand/logo.svg')
export const seal = read('src/brand/foca.svg')
export const posterModo = read('src/brand/afiche-modo.svg')
export const posterPlan = read('src/brand/afiche-plan.svg')
const marks = {
  arrow: '<path d="M4 20 20 4M5 4h15v15"/>',
  next: '<path d="M2 12h20m-8-8 8 8-8 8"/>',
  back: '<path d="M22 12H2m8-8-8 8 8 8"/>',
  plus: '<path d="M12 3v18M3 12h18"/>',
  close: '<path d="m5 5 14 14M5 19 19 5"/>',
  pin:'<path d="M20 10c0 5.3-8 12-8 12S4 15.3 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.9"/>',
  clock:'<circle cx="12" cy="12" r="9.5"/><path d="M12 6v6l4 2"/>',
  swap:'<path d="M21 3v6h-6M3 21v-6h6M4 9a8.5 8.5 0 0 1 16.6-.7M3.4 15.7A8.5 8.5 0 0 0 20 15"/>'
}
export function icon(name) {
  if (marks[name]) return '<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">'+marks[name]+'</svg>'
  return read('node_modules/simple-icons/icons/' + name + '.svg').replace('role="img"', 'aria-hidden="true" fill="currentColor" class="icon"').replace(/<title>.*?<\/title>/,'')
}

export const rays = '<svg viewBox="0 0 68 62" class="rays" aria-hidden="true" stroke="currentColor" stroke-width="7" stroke-linecap="round" fill="none"><path d="M52 21 42 5M36 34 9 21M33 51 5 55"/></svg>'
export const brush = '<svg class="brush" viewBox="0 0 290 33" fill="none" aria-hidden="true"><path d="M4 26Q75 2 248 6Q280 7 284 10Q241 8 101 24" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>'
export const flash = '<svg aria-hidden="true" viewBox="0 0 80 96" class="flash" fill="currentColor"><path d="M40 0C42 31 49 44 80 48C49 51 43 64 40 96C37 65 31 53 0 48C31 44 37 31 40 0Z"/></svg>'
export const external = 'target="_blank" rel="noopener noreferrer"'

export function sandwich(product, sizes, priority = 'high') {
  return `<img width="1254" height="1254" class="food" fetchpriority="${priority}" sizes="${sizes}" srcset="${srcset(product.id)}" src="${photo(product.id,880)}" alt="Recreación del sándwich ${product.name} en pan de focaccia">`
}
export function sceneImage(scene, sizes, priority='high') {
  return `<img class="${scene.id}" srcset="${srcset(scene.id,scene.sizes)}" sizes="${sizes}" src="${photo(scene.id,scene.sizes[1])}" width="900" height="1200" fetchpriority="${priority}" alt="${scene.alt}">`
}
export function order(label, product='', style='') {
  return `<a class="order btn btn--xl ${style}" href="${ask(product)}" ${external} aria-label="${label}${product?' · '+product:''} por WhatsApp">${icon('whatsapp')} ${label}</a>`
}
export function header(page) {
  const brand = page==='index'
    ? `<div role="img" aria-label="La Focca">${logo}</div>`
    : `<a class="home" href="index.html" aria-label="La Focca · Volver a propuestas">${logo}</a>`
  return `<header class="top nav nav-split"><div class="wrap">
    <a class="skip-link" href="#top">Saltar al contenido</a>
    <div class="brand">${brand}<span>Focaccería<br>&amp; Vermutería</span></div>
    <nav aria-label="La Focca">
      <a class="loc link-text" href="${venue.map}" ${external}>${icon('pin')} ${venue.city}</a>
      <a class="insta btn" href="${venue.instagram}" ${external} aria-label="Instagram de La Focca">${icon('instagram')}</a>
      ${page==='index'?'':`<a class="back btn" href="index.html">${icon('back')} Propuestas</a>`}
    </nav>
  </div></header>`
}
export function facts() {
  return `<div class="facts">
    <a class="link-text" href="${venue.map}" ${external} aria-label="Cómo llegar a ${venue.address}, ${venue.city}">${icon('pin')}<span>${venue.address} <span class="small-city">${venue.city}</span></span></a>
    <span>${icon('clock')}${venue.hours}</span>
  </div>`
}

export function shell({id,title,body,after='',theme}) {
  const description = 'La Focca, focaccería y vermutería en ' + venue.city + '. ' + venue.address + '. ' + venue.hours + '.'
  return `<!doctype html>
<html lang="es-AR" data-type="place" data-radius="soft" data-buttons="arrow" data-motion="live">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <meta name="robots" content="noindex, nofollow, noarchive">
  <meta name="site-kind" content="other">
  <meta name="page-type" content="place">
  <meta name="page-kind" content="place">
  <title>${title} · La Focca</title>
  <meta name="description" content="${description}">
  <meta name="theme-color" content="${theme}">
  <meta property="og:title" content="${title} · La Focca">
  <meta property="og:description" content="${description}">
  <meta property="og:type" content="website">
  <meta property="og:image" content="assets/photos/amigos-1250.webp">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" href="assets/foca.svg" type="image/svg+xml">
  <link rel="stylesheet" href="assets/motion/motion.css">
  <link rel="stylesheet" href="assets/moments/picture-develops/moment.css">
  <link rel="stylesheet" href="assets/shared.css">
  <link rel="stylesheet" href="assets/${id}.css">
  <script>document.documentElement.classList.add('m-enter');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700)</script>
  <script defer src="assets/interaction.js"></script>
</head>
<body class="page-${id}">
  ${header(id)}
  <main id="top" tabindex="-1">
    <section class="hero" data-enter style="--h:1"><div class="wrap">${body}</div></section>
  </main>
  ${after}
</body>
</html>\n`
}
