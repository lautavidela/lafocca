import { venue, products, scenes, photo, ask } from './data.js'
import { shell, seal, posterModo, posterPlan, rays, brush, flash, sceneImage, sandwich, icon, external, order, facts } from './components.js'

const paper='#fff4df', blue='#0626a1', orange='#ff702e'

function cover(href, number, title, art) {
  return `<a href="${href}.html" class="cover ${href}" aria-label="Ver propuesta ${number} · ${title}">
    <div class="poster" aria-hidden="true">${art}</div>
    <div class="open"><span>Propuesta ${number}</span>${icon('arrow')}</div>
  </a>`
}
export function index() {
  return shell({id:'index', title:'Elegí una propuesta', theme:paper,
    body:`<h1 data-enter-whole>${rays}Elegí una propuesta${rays}</h1>
      <div class="covers">
        ${cover('sandwich','01','No es un sándwich más',`
          <div class="big-type"><span>No es un</span><span>sándwich más.</span></div>
          <div class="snack">${sandwich(products[0],'(max-width: 700px) 43vw, 30vw')}</div>${rays}<span class="seal-sticker">${seal}</span>`)}
        ${cover('modo','02','Modo Focca',`
          <div class="arc">${posterModo}</div>${flash}${flash}${flash}${seal}`)}
        ${cover('plan','03','Buena miga. Mejor plan.',`
          <div class="street">${sceneImage(scenes[0],'(max-width: 700px) 95vw, 33vw')}</div>
          <div class="italic">${posterPlan}${brush}</div>`)}
      </div>`})
}

export function productHero() {
  const current = products[0]
  return shell({id:'sandwich',title:'No es un sándwich más',theme:blue,
    body:`<div class="campaign hero-text">
        <h1 data-enter-whole><span>No es un</span> <span>sándwich</span> <span>más.</span></h1>
        <div class="showcase" data-product="${current.id}">
          <div class="float">
            <div class="develop" data-moment="picture-develops" data-moment-opts='{"look":"film","duration":1120}'>${sandwich(current,'(max-width: 800px) 75vw, 49vw')}</div>
          </div>
          <div class="tag"><span aria-live="polite" aria-atomic="true">${current.name}</span>
            <svg viewBox="0 0 115 68" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M108 5Q94 58 6 49M25 31 5 49 24 65"/></svg>
          </div>
          ${rays}
          <button type="button" class="seal-sticker" aria-label="Brindá con la foca">${seal}${flash}${flash}</button>
        </div>
        <div class="choice">
          <fieldset><legend>Elegí tu focca</legend>
          ${products.map((p,i)=>`<label><input type="radio" name="focca" value="${p.id}" ${i===0?'checked':''}><span>${p.name}</span></label>`).join('')}
          </fieldset>
          ${order('Pedí esta focca',current.name)}
        </div>
      </div>
      ${facts()}`})
}

function miniMenu() {
  return `<dialog aria-labelledby="pick">
    <div class="sheet">
      <button class="btn dismiss" aria-label="Cerrar opciones">${icon('close')}</button>
      <h2 id="pick">Elegí tu focca</h2>
      <p>Consultá por WhatsApp para pedir.</p>
      ${products.map(p=>`<a class="dish" href="${ask(p.name)}" ${external} aria-label="Consultar por ${p.name} en WhatsApp">
        <img width="86" height="86" loading="lazy" src="${photo(p.id,480)}" alt="">
        <div><h3>${p.name}</h3><span>${p.detail || 'Consultá los ingredientes.'}</span></div>
        ${icon('whatsapp')}</a>`).join('')}
    </div>
  </dialog>`
}

export function mascotHero() {
  return shell({id:'modo',title:'Modo Focca',theme:orange,
    body:`<div class="chill hero-text">
      <h1 data-enter-whole aria-label="Modo Focca."><svg viewBox="0 0 1200 375" aria-hidden="true">
        <defs><path id="onda" d="M55 358 Q600 60 1145 358"/></defs>
        <text text-anchor="middle" textLength="1100" lengthAdjust="spacingAndGlyphs"><textPath href="#onda" startOffset="50%" textLength="1100" lengthAdjust="spacingAndGlyphs">MODO FOCCA.</textPath></text>
      </svg></h1>
      <div class="cheers">
        <button class="friend" aria-label="Brindá con la foca">${seal}</button>
        <div class="lunch"><div data-moment="picture-develops" data-moment-opts='{"look":"film","duration":1120}'>${sandwich(products[1],'(max-width:800px) 46vw, 30vw')}</div></div>
        ${flash}${flash}${flash}
      </div>
      <p class="slogan"><span>Comé bien.</span><br><span>Viví tranqui.</span>${brush}</p>
    </div>
    <div class="mode-cta">
      <button class="btn btn--xl activate" aria-haspopup="dialog">Activá modo Focca ${icon('plus')}</button>
      ${order('Pedí tu focca','','secondary')}
    </div>
    ${facts()}`,after:miniMenu()})
}

export function planHero() {
  return shell({id:'plan',title:'Buena miga. Mejor plan.',theme:paper,
    body:`<div class="spread hero-text">
        <div class="headline"><h1 data-enter-whole><span>Buena miga.</span> <span>Mejor plan.${brush}</span></h1></div>
        <div class="collage">
          <div class="snapshot main-photo"><div data-moment="picture-develops" data-moment-opts='{"look":"film","duration":1120}'>${sceneImage(scenes[0],'(max-width: 840px) 73vw, 48vw')}</div></div>
          <div class="snapshot detail-photo">${sceneImage(scenes[1],'(max-width: 840px) 42vw, 24vw')}</div>
          <span class="sticker" aria-hidden="true">${seal}</span>
          <button class="swap btn" aria-label="Cambiar escena"><span>Otra postal</span> ${icon('swap')}</button>
          <span class="sr-only" role="status"></span>
        </div>
        <div class="visit">${facts()}
          <div class="visit-cta">
            <a href="${venue.map}" ${external} class="btn btn--xl directions">${icon('pin')} Vení a La Focca</a>
            ${order('Pedí tu focca','','secondary')}
          </div>
        </div>
      </div>`})
}
