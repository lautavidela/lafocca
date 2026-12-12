import {venue, products, byId, drinks, methods, delivery} from './data.js'
import {scenes} from './scenes.js'
import {header,footer,page,social} from './layout.js'
import {hero} from './hero.js'
import {seal,flash,brush,rays,sandwich,sceneImage,icon,external} from './components.js'
function adaptive(id,widths,maximum,estimate){
  const image=w=>'assets/photos/'+id+(w===maximum?'':'-'+w)+'.webp'
  const set=[...widths,maximum].map(w=>image(w)+' '+w+'w').join(', ')
  return 'loading="lazy" decoding="async" sizes="auto, '+estimate+'" srcset="'+set+'" src="'+image(maximum)+'"'
}
const picture=(i,size='(max-width: 800px) 94vw, 48vw')=>sceneImage(scenes[i],size,'low')
const btn=(href,label,mark='next',type='')=>`<a class="btn btn--xl ${type}" href="${href}" ${href.startsWith('https')?external:''}>${label} ${icon(mark)}</a>`
const dish=p=>'menu/?producto='+p.slug
const title=words=>`<h2>${words}</h2>`
const intro=`<section class="scene apricot intro" id="la-focca" style="--h:1">
  <div class="frame">
    <figure>${picture(1)}<figcaption>${venue.city}${brush}</figcaption></figure>
    <div>${title('Esto es<br>La Focca.')}
      <p class="lead">Focaccias para comer con las dos manos, vermut con hielo y una mesa en la vereda. Traé a tu gente, que de la comida nos ocupamos acá.</p>
      <a href="#ubicacion" class="inline">${icon('pin')} ${venue.address} ${icon('arrow')}</a>
    </div>${rays}
  </div>
</section>`

const lineup=`<section class="scene cream lineup" id="focaccias" style="--h:1">
  <div class="frame">
    ${title(`Entre panes, <span>todo mejor.${brush}</span>`)}
    <div class="flavors" aria-label="Compará las focaccias" role="group">
      ${products.map((p,i)=>`<button aria-pressed="${!i}" aria-controls="plato-${p.id}" data-pick="${i}"><small>0${i+1}</small>${p.name}${icon('next')}</button>`).join('')}
    </div>
    <div class="platter" aria-live="polite">
      ${products.map((p,i)=>`<figure id="plato-${p.id}" ${i?'hidden':''}>
        <a class="dish-link" aria-label="Ver ${p.name} en la carta" href="${dish(p)}">${sandwich(p,'(max-width:800px) 70vw, 40vw','low')}${rays}</a>
        <figcaption><p>${p.detail}</p>${btn(dish(p),'Ver '+p.name+' en la carta','arrow')}</figcaption>
      </figure>`).join('')}
    </div>
  </div>
</section>`

const boule=byId('boule')
const layers=['Focaccia','Ricota y limón','Mortadela','Pesto de pistacho y miel','Focaccia']
const stack=`<section class="scene layers" id="capas" style="--h:1"><div class="frame">
  <div class="stack-copy">
    ${title('La magia <br>está entre <br>las capas.')}
  </div>
  <div class="stack" id="stack" role="img" aria-label="Ilustración de la ${boule.name}. ${boule.ingredients.join(', ')}.">
    ${layers.map((text,i)=>`<div class="layer" aria-hidden="true">
      <img ${adaptive('capa-'+i,[300,480,720],1024,'(max-width:800px) 56vw, 33vw')} width="1024" height="${[251,182,269,145,184][i]}" alt="">
      <span>${text}</span></div>`).join('')}
  </div>
  <div class="stack-actions">
    <button class="btn btn--xl" aria-controls="stack" aria-expanded="false"><span>Separá las capas</span> ${icon('plus')}</button>
    <a class="inline" href="${dish(boule)}">Ver ${boule.name} en la carta ${icon('next')}</a>
    <small>Ingredientes de la ${boule.name}. Las proporciones son ilustrativas.</small>
  </div>
</div></section>`

const parcel=`<span class="parcel" aria-hidden="true">
    <span class="paper">${`<i><img ${adaptive('papel',[240,400,600,840],1597,'(max-width:800px) 90vw, 50vw')} width="1597" height="985" alt=""></i>`.repeat(4)}</span>
    <span class="stamp">${seal}</span>
  </span>`
const unwrap=`<section class="scene apricot unwrap" id="abrir" style="--h:1"><div class="frame">
  ${title('Abrí el hambre.')}
  <a class="unfold" href="menu/" aria-label="Desenvolvé el menú">
    ${sandwich(products[0],'(max-width:800px) 90vw, 50vw','low')}${parcel}
    <span class="hand">Desenvolvé el menú
      <svg viewBox="0 0 112 84" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="5" aria-hidden="true"><path d="M106 77Q84 7 6 22M27 5 5 22 32 38"/></svg></span>
  </a>
  <div><a class="inline" href="menu/">Ir directo a la carta ${icon('next')}</a><small>Envoltorio conceptual</small></div>
</div></section>`

const vermouth=`<section class="scene cream vermouth" id="vermuteria" style="--h:1"><div class="frame">
  <figure>${picture(2)}</figure>
  <div>${title('Buena miga.<br>Buen vermut.')}
    <p class="lead">¿Qué vas a tomar? Buscá una mesa en la vereda y elegí con qué acompañar tu focca.</p>
    ${btn(drinks,'Consultá por bebidas','whatsapp')}
    <small>Solo para mayores de 18 años. Tomá con moderación.<br>Imagen ilustrativa.</small>
  </div>
  <div class="glass"><img ${adaptive('vaso',[240,400,600,840],1166,'(max-width:800px) 37vw, 23vw')} width="1166" height="1349" alt="Recreación de un vermut con naranja y hielo">${rays}</div>
</div></section>`
const gallery=`<section id="modo" data-moment="photo-chapters"><div class="frame mo-ph">
  <div class="mo-ph__head">${title('Modo Focca.')}${social}
    <button class="companion" aria-label="Brindá con la foca">${seal}${flash}${flash}</button>
  </div>
  <ol class="mo-ph__list">${[[3,'Salen las foccas.'],[0,'Mitad y mitad.'],[1,'Una mesa más.']].map(([i,name])=>`<li class="mo-ph__ch"><figure class="mo-ph__pic">${picture(i,'95vw')}</figure><h3>${name}</h3></li>`).join('')}</ol>
</div></section>`

const ways=`<section class="scene cream ways" id="como" style="--h:1"><div class="frame">
  ${title('Donde quieras,<br>como quieras.')}
  <div class="options">
    ${[[venue.map,'El plan es acá.','Cómo llegar',picture(0)],['menu/?modalidad=takeaway','La Focca va con vos.','Pedir para retirar',parcel],['menu/?modalidad=delivery','Vos ponés el lugar. La Focca, el sabor.','Pedir delivery',sandwich(products[1],'(max-width:800px) 60vw, 38vw','low')]].map(([href,label,action,img],i)=>`<a class="way" href="${href}" ${i===0?external:''}>
      <span class="way-art" aria-hidden="true">${img}</span>
      <span class="way-copy"><strong>${Object.values(methods)[i]}</strong><span>${label}</span></span>
      <span class="way-action">${action} ${icon('arrow')}</span>
    </a>`).join('')}
  </div>
  <a class="inline delivery" href="${delivery}" ${external}>${icon('whatsapp')} Consultá por el delivery ${icon('arrow')}</a>
</div></section>`
const visit=`<section class="scene visit" id="ubicacion" style="--h:1"><div class="frame">
  <figure>${picture(3)}</figure>
  <div class="address">${title('Hoy pinta<br>Focca.')}
    <address>
      <a href="${venue.map}" ${external}>${icon('pin')} ${venue.address} · ${venue.city}, ${venue.country}</a>
      <p>${icon('clock')} ${venue.hours}</p>
      <a href="${venue.whatsapp}" ${external}>${icon('whatsapp')} ${venue.phone}</a>
      ${social}
    </address>
    <p>Local, takeaway y delivery</p>
    <div>${btn('menu/','Pedí tu focca')}${btn(venue.map,'Cómo llegar','arrow','secondary')}</div>
  </div>
</div></section>`
export function landing(){
  return page('No es un sándwich más',`${header()}
    <main id="top" tabindex="-1">
      <section class="hero" data-enter style="--h:1"><div class="wrap">${hero()}</div></section>
      ${intro}${lineup}${stack}${unwrap}${vermouth}${gallery}${ways}${visit}
    </main>${footer()}`)
}
