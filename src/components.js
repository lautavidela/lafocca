import { readFileSync } from 'node:fs'
import { ask, venue, photo, srcset } from './data.js'

const read = file => readFileSync(file, 'utf8')
export const logo = read('src/brand/logo.svg')
export const seal = read('src/brand/foca.svg')
const marks = {
  minus:'<path d="M3 12h18"/>',
  menu:'<path d="M2 6h20M2 12h20M2 18h20"/>',
  bag:'<path d="M4 7h16l1 15H3L4 7Zm4 3V6a4 4 0 0 1 8 0v4"/>',
  search:'<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>',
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
  return `<img width="1254" height="1254" class="food" ${priority==="low"?'loading="lazy"':""} fetchpriority="${priority}" sizes="${sizes}" srcset="${srcset(product.mainImage)}" src="${photo(product.mainImage,880)}" alt="Recreación del sándwich ${product.name} en pan de focaccia">`
}
export function sceneImage(scene, sizes, priority='high') {
  return `<img class="${scene.id}" srcset="${srcset(scene.id,scene.sizes)}" sizes="${sizes}" src="${photo(scene.id,scene.sizes[1])}" width="900" height="1200" ${priority==="low"?'loading="lazy"':""} fetchpriority="${priority}" alt="${scene.alt}">`
}
export function order(label, product='', style='') {
  return `<a class="order btn btn--xl ${style}" href="${ask(product)}" ${external} aria-label="${label}${product?' · '+product:''} por WhatsApp">${icon('whatsapp')} ${label}</a>`
}
export function facts() {
  return `<div class="facts">
    <a class="link-text" href="${venue.map}" ${external} aria-label="Cómo llegar a ${venue.address}, ${venue.city}">${icon('pin')}<span>${venue.address} <span class="small-city">${venue.city}</span></span></a>
    <small>Propuesta web no oficial</small>
    <span>${icon('clock')}${venue.hours}</span>
  </div>`
}

