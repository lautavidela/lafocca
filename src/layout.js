import {venue} from './data.js'
import {logo,seal,icon,external} from './components.js'

export function page(title,content,menu=false) {
  const root=menu?'../':''
  const description=venue.brand+' · Focaccería y vermutería en '+venue.city+'. '+venue.address+'. '+venue.hours+'. Propuesta web no oficial.'
  const styles=menu?['shared','site','menu']:['motion/motion','moments/picture-develops/moment','moments/photo-chapters/moment','shared','sandwich','site','landing']
  return `<!doctype html>
<html lang="es-AR" data-type="place" data-radius="soft" data-buttons="arrow" data-motion="live">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <meta name="robots" content="noindex, nofollow, noarchive">
  <meta name="site-kind" content="other">
  <meta name="page-type" content="place">
  <meta name="page-kind" content="place">
  <title>${title} · ${venue.brand}</title>
  <meta name="description" content="${description}">
  <meta name="theme-color" content="#0626a1">
  <meta property="og:title" content="${title} · ${venue.brand}">
  <meta property="og:description" content="${description}">
  <meta property="og:type" content="website">
  <meta property="og:image" content="${root}assets/photos/amigos-1250.webp">
  <link rel="icon" href="${root}assets/foca.svg" type="image/svg+xml">
  ${styles.map(s=>`<link rel="stylesheet" href="${root}assets/${s}.css">`).join('\n  ')}
  ${menu?'':`<script>document.documentElement.classList.add('m-enter');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700)</script>`}
  <script defer src="${root}assets/${menu?'menu':'interaction'}.js"></script>
</head>
<body class="page-${menu?'menu':'sandwich'}">
  ${content}
</body>
</html>`
}

const links=[['#la-focca','La Focca'],['#focaccias','Focaccias'],['#vermuteria','Vermutería'],['#modo','Modo Focca'],['#ubicacion','Ubicación']]
export const brand=`<div class="brand"><a class="home" href="index.html" aria-label="La Focca · Inicio">${logo}</a><span>Focaccería<br>&amp; Vermutería</span></div>`
export const social=`<a href="${venue.instagram}" ${external} class="inline">${icon('instagram')} @lafocca_focacceria</a>`
export function header(){
  return `<header class="top nav nav-split"><div class="wrap">
    <a class="skip-link" href="#top">Saltar al contenido</a>
    ${brand.replace('index.html','#top')}
    <nav aria-label="Principal">
      ${links.filter((_,i)=>[1,2,4].includes(i)).map(([url,name])=>`<a class="link-text" href="${url}">${name}</a>`).join('')}
      <a class="insta btn" href="${venue.instagram}" ${external} aria-label="Instagram de La Focca">${icon('instagram')}</a>
      <a class="nav-menu btn" href="menu/">Menú ${icon('next')}</a>
      <button class="burger btn" aria-label="Abrir navegación" aria-controls="mobile-nav" aria-expanded="false" aria-haspopup="dialog">${icon('menu')}</button>
    </nav>
  </div></header>
  <dialog id="mobile-nav" aria-label="Navegación">
    <button class="round dismiss" aria-label="Cerrar navegación" autofocus>${icon('close')}</button>
    <nav>${links.map(([url,name])=>`<a href="${url}">${name}</a>`).join('')}<a href="menu/">Ver menú ${icon('next')}</a></nav>
    ${social}${seal}
  </dialog>`
}
export function footer(){
  return `<footer><div class="frame">
    <div class="foot-links">
      <a href="#top" class="up">Volver arriba ${icon('next')}</a>
      <div><a href="menu/">Menú</a><a href="#como">Local, takeaway y delivery</a>
      <a href="${venue.map}" ${external}>${venue.address} · ${venue.city}</a>${venue.hours}</div>
      <div>${social}<a href="${venue.whatsapp}" ${external}>${icon('whatsapp')} ${venue.phone}</a></div>
    </div>
    <div class="sign">${logo}${seal}</div>
    <p>Propuesta web no oficial · Las imágenes de producto son ilustrativas.</p>
  </div></footer>`
}
