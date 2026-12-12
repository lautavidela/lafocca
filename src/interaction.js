import './kit/motion.js'
import * as lib from '../assets/moments/lib.js'
import develop from '../assets/moments/picture-develops/moment.js'
import chapters from '../assets/moments/photo-chapters/moment.js'
import {products, ask, srcset, photo} from './data.js'

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
const fine = window.matchMedia('(pointer:fine) and (hover:hover)')

// Local files can't import ES modules in Chrome. Use the same effect bundled for offline viewing.
function developLocally() {
  chapters(document.querySelector('#modo'),{},lib)
  document.querySelectorAll('[data-moment="picture-develops"]').forEach(frame=>{
    develop(frame,JSON.parse(frame.dataset.momentOpts),lib)
  })
}
if (location.protocol==='file:') developLocally()
else import(new URL('assets/moments/moments.js',document.baseURI).href).catch(developLocally)

function animate(node, frames, duration=480, easing='cubic-bezier(.22,1,.36,1)'){
  if (reduced.matches) return
  node.getAnimations().filter(a=>!a.animationName && !a.transitionProperty).forEach(a=>a.cancel())
  node.animate(frames,{duration,easing})
}

function drift(layer, strength) {
  const stage = layer.closest('.hero')
  const set = (x,y) => {
    layer.style.setProperty('--dx', x + 'px')
    layer.style.setProperty('--dy', y + 'px')
  }
  stage.addEventListener('pointermove', e=>{
    if(reduced.matches || !fine.matches || e.pointerType !== 'mouse') return
    set((e.clientX / innerWidth - .5)*strength, (e.clientY / innerHeight - .5)*strength)
  })
  stage.addEventListener('pointerleave',()=>set(0,0))
  reduced.addEventListener('change',()=>set(0,0))
}

// Decode off-screen first so rapid changes can never leave a blank frame.
async function prepare(image, id, sizes) {
  const next = new Image()
  next.sizes = image.sizes
  next.srcset = srcset(id,sizes)
  next.src = photo(id,sizes?.[1] ?? 880)
  await next.decode()
  return next
}
function replace(image, next, alt) {
  image.srcset=next.srcset
  image.src=next.src
  image.alt=alt
}

function productChoice(stage) {
  drift(stage.querySelector('.float'),32)
  const photo = stage.querySelector('img')
  const name = stage.querySelector('.tag span')
  const order = document.querySelector('.choice .order')
  const sticker = stage.querySelector('.seal-sticker')
  sticker.addEventListener('click',()=>cheers(sticker))
  let request=0
  const select = async radio => {
    const product = products.find(p=>p.id===radio.value)
    const pending = ++request
    order.href = ask(product.name)
    order.setAttribute('aria-label','Pedí esta focca · ' + product.name + ' por WhatsApp')
    try {
      const next = await prepare(photo,product.mainImage)
      if(pending!==request) return
      replace(photo,next,'Recreación del sándwich ' + product.name + ' en pan de focaccia')
      stage.dataset.product=product.id
      name.textContent=product.name
      cheers(sticker)
      animate(stage.querySelector('.develop'),[
        {clipPath:'inset(0 0 0 84% round 30%)',translate:'8% 0',scale:.94},
        {clipPath:'inset(0 round 0%)',translate:'0 0',scale:1}
      ],560)
      animate(stage.querySelector('.tag'),[{translate:'0 12px',opacity:0},{translate:'0 0',opacity:1}])
      stage.querySelectorAll('.rays').forEach(el=>animate(el,[{scale:.3},{scale:1.08},{scale:1}]))
    } catch {
      if(pending===request) name.textContent=product.name + ' · Sin foto'
    }
  }
  const controls = document.querySelector('fieldset')
  controls.addEventListener('change',e=>select(e.target))
  window.addEventListener('pageshow',()=>{
    const selected=controls.querySelector(':checked')
    if(selected.value!==stage.dataset.product) select(selected)
  })
}

function cheers(friend) {
  animate(friend.querySelector('.toast'),[
    {rotate:'0deg'},{rotate:'9deg',offset:.35},{rotate:'4deg',offset:.55},{rotate:'8deg',offset:.7},{rotate:'0deg'}
  ],900,'ease-in-out')
  animate(friend.querySelector('.shades'),[{translate:'0 0'},{translate:'0 -16px'},{translate:'0 0'}],720)
  friend.querySelectorAll('.flash').forEach(star=>{
    if(reduced.matches) {
      star.animate([{opacity:1},{opacity:1}],800)
    } else {
      animate(star,[{scale:.4,opacity:0},{scale:1,opacity:1,offset:.35},{scale:1,opacity:1,offset:.65},{scale:1,opacity:0}],900,'ease-in-out')
    }
  })
}

import {landing} from './landing.js'
if(location.protocol==='file:'){
  document.querySelectorAll('a[href^="menu/"]').forEach(link=>link.setAttribute('href',link.getAttribute('href').replace('menu/','menu/index.html')))
}
productChoice(document.querySelector('.showcase'))
landing(reduced,animate,cheers)
