import {venue,categories,products,methods,ask,priceLabel,drinks,confirmation} from './data.js'
import {scenes} from './scenes.js'
import {brand,footer,page} from './layout.js'
import {icon,external,seal,sandwich,sceneImage} from './components.js'

const close=`<button type="button" class="round dismiss" aria-label="Cerrar" autofocus>${icon('close')}</button>`
const stepper=`<div class="stepper"><button type="button" data-minus aria-label="Restar uno">${icon('minus')}</button><output>1</output><button type="button" data-plus aria-label="Sumar uno">${icon('plus')}</button></div>`
const price=p=>`<p class="price">${priceLabel(p)}</p>`
const entries=products.map((p,i)=>`<article data-id="${p.id}">
  <a class="entry" href="?producto=${p.slug}" aria-haspopup="dialog">
    <div class="entry-art">${sandwich(p,'(max-width:680px) 36vw, 20vw',i<2?'high':'low')}</div>
    <div><h3>${p.name}</h3><p>${p.detail}</p>${price(p)}</div>
  </a>
  <button type="button" class="quick round" aria-label="Sumar ${p.name} al pedido">${icon('plus')}</button>
</article>`).join('')
const detail=`<dialog class="detail" aria-labelledby="detail-name">${close}
  <div class="detail-body">
    <div class="detail-image"></div>
    <div class="detail-copy">
      <h2 id="detail-name"></h2>
      <p class="recipe"></p>
      <p class="price"></p>
      <div class="adding">${stepper}<button class="btn btn--xl add">Agregar al pedido</button></div>
      <a class="inline consult" ${external}>${icon('whatsapp')} Consultar por WhatsApp</a>
      <small>Imagen ilustrativa. Consultá disponibilidad y precio actualizado.</small>
    </div>
  </div>
</dialog>`
const ticket=`<dialog class="ticket cream" aria-labelledby="ticket-name">${close}
  <div class="ticket-body">
    <h2 id="ticket-name">Tu pedido</h2>
    <div class="empty">${seal}<p>Todavía no elegiste una focca.</p><button class="return btn btn--xl">Explorar la carta</button></div>
    <div class="filled">
      <div class="rows"></div>
      <template><div class="row">
        <img alt="" width="76" height="76">
        <div><h3></h3><p class="unit"></p><button class="remove">Quitar</button></div>
        <div>${stepper}<p class="partial"></p></div>
      </div></template>
      <div class="sums" aria-live="polite"></div>
      <div class="ticket-links"><button class="return">Seguir eligiendo</button><button class="clear">Vaciar pedido</button></div>
      <fieldset><legend>¿Cómo lo querés?</legend>
        ${['takeaway','delivery'].map(method=>`<label><input type="radio" name="method" value="${method}"><span>${methods[method]}</span></label>`).join('')}
      </fieldset>
      <p class="method-hint"></p>
      <div class="fields">
        <label>Nombre (opcional)<input id="customer" maxlength="70" autocomplete="off"></label>
        <label id="address-label">Dirección de entrega (opcional)<input id="address" maxlength="180" autocomplete="off"></label>
        <label>Observaciones (opcional)<textarea rows="2" id="notes" maxlength="300" autocomplete="off"></textarea></label>
      </div>
      <p>${confirmation}</p>
      <a class="send btn btn--xl" ${external}>${icon('whatsapp')} Abrir WhatsApp</a>
      <small>Revisá y editá el mensaje antes de enviarlo.</small>
    </div>
  </div>
</dialog>`
export function menuPage(){
  const content=`<header class="menu-nav frame" id="top">
    <a class="skip-link" href="#carta">Saltar a la carta</a>
    ${brand.replace('href="index.html"','href="../index.html"')}
    <nav aria-label="Carta"><a class="inline" href="../index.html">${icon('back')} Inicio</a>
      <a class="inline" href="${ask()}" ${external} aria-label="WhatsApp de La Focca">${icon('whatsapp')} <span>WhatsApp</span></a>
      <button class="open-ticket" aria-haspopup="dialog">${icon('bag')} <span>Pedido</span> <b class="count">0</b></button></nav>
  </header>
  <main id="carta" tabindex="-1" class="frame wrap">
    <div class="menu-title">
      <h1>Elegí tu focca.</h1>${seal}
      <p>${venue.hours}<br><small>Propuesta web no oficial</small></p>
    </div>
    <div class="browse">
      <div role="group" aria-label="Categorías">${Object.entries(categories).map(([key,name])=>`<button data-filter="${key}" aria-pressed="${key==='todos'}">${name}</button>`).join('')}</div>
      <label class="query">${icon('search')}<input type="search" maxlength="90" placeholder="Buscar producto o ingrediente" aria-label="Buscar producto, ingrediente o categoría"></label>
    </div>
    <p class="notice">Precios de referencia en ${venue.currency}, a confirmar por WhatsApp. Imágenes ilustrativas.</p>
    <div class="results" role="status"></div>
    <section class="catalog" aria-label="Focaccias">${entries}</section>
    <section class="bar">
      ${sceneImage(scenes[2],'(max-width:680px) 90vw, 32vw','low')}
      <div><h2>Vermutería y bebidas</h2>
        <p>Consultá qué hay para tomar hoy y cuánto sale.</p>
        <a class="btn btn--xl" href="${drinks}" ${external}>${icon('whatsapp')} Consultar bebidas</a>
        <small>Alcohol solo para mayores de 18 años. Tomá con moderación.</small>
      </div>
    </section>
    <div class="no-match" hidden><h2>No encontramos esa opción.</h2><button class="reset btn btn--xl">Ver toda la carta</button></div>
    <p class="note">${confirmation}</p>
    <p class="storage-note" role="status" hidden>Este navegador solo conserva el pedido mientras estés en esta página.</p>
    <div class="sr-only" id="updated" role="status"></div>
  </main>
  <button class="open-ticket dock" hidden aria-haspopup="dialog">${icon('bag')} <b class="count"></b> Ver pedido ${icon('next')}</button>
  ${detail}${ticket}
  ${footer().replace('href="#como"','href="../index.html#como"').replace('href="menu/"','href="#carta"')}`
  return page('Carta',content.replaceAll('assets/photos/','../assets/photos/'),true)
}
