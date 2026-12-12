import {products} from './data.js'
import {rays,sandwich,seal,flash,order,facts} from './components.js'
export function hero(){
  const current=products[0]
  return `<div class="campaign hero-text">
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
      ${facts()}`
}
