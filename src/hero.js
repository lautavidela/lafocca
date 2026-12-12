import {byId} from './data.js'
import {rays,sandwich,seal,flash,order,facts} from './components.js'
export function hero(){
  const boule=byId('boule')
  return `<div class="campaign hero-text">
        <h1 data-enter-whole><span>No es un</span> <span>sándwich</span> <span>más.</span></h1>
        <div class="showcase" data-product="${boule.id}">
          <div class="float">
            <div class="develop" data-moment="picture-develops" data-moment-opts='{"look":"film","duration":1120}'>${sandwich(boule,'(max-width: 800px) 75vw, 49vw')}</div>
          </div>
          ${rays}
          <button type="button" class="seal-sticker" aria-label="Brindá con la foca">${seal}${flash}${flash}</button>
        </div>
        ${order('Pedí esta focca',boule.name)}
      </div>
      ${facts()}`
}
