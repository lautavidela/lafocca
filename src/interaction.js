import './kit/motion.js'
import * as lib from '../assets/moments/lib.js'
import develop from '../assets/moments/picture-develops/moment.js'
import {products, scenes, ask, srcset, photo} from './data.js'

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
const fine = window.matchMedia('(pointer:fine) and (hover:hover)')

// Local files can't import ES modules in Chrome. Use the same effect bundled for offline viewing.
function developLocally() {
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
  const order = document.querySelector('.order')
  const sticker = stage.querySelector('.seal-sticker')
  sticker.addEventListener('click',()=>cheers(sticker))
  let request=0
  const select = async radio => {
    const product = products.find(p=>p.id===radio.value)
    const pending = ++request
    order.href = ask(product.name)
    order.setAttribute('aria-label','Pedí esta focca · ' + product.name + ' por WhatsApp')
    try {
      const next = await prepare(photo,product.id)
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

function mascot(friend) {
  drift(friend,14)
  function toast() {
    cheers(friend)
    document.querySelectorAll('.cheers .flash').forEach(s=>animate(s,[{scale:1},{scale:1.65},{scale:1}],720))
  }
  friend.addEventListener('click',toast)
  const activate=document.querySelector('.activate')
  activate.addEventListener('pointerenter',toast)
  const menu=document.querySelector('dialog')
  activate.addEventListener('click',()=>menu.showModal())
  menu.querySelector('.dismiss').addEventListener('click',()=>menu.close())
  menu.addEventListener('click',e=>{if(e.target===menu) menu.close()})
}

function postcards(collage) {
  drift(collage,19)
  const frames=[...collage.querySelectorAll('.snapshot img')]
  const status=collage.querySelector('[role=status]')
  let request=0
  const pairs=[[0,1],[2,3],[1,0],[3,2]]
  collage.querySelector('.swap').addEventListener('click',async()=>{
    const pending=++request
    const pair=pairs[pending%pairs.length].map(i=>scenes[i])
    try {
      const images=await Promise.all(pair.map((s,i)=>prepare(frames[i],s.id,s.sizes)))
      if(pending!==request) return
      frames.forEach((img,i)=>{
        replace(img,images[i],pair[i].alt)
        img.className=pair[i].id
        animate(img.closest('.snapshot'),[
          {translate:i?'-9% 4%':'6% -3%',clipPath:'inset(0 0 90% 0)'},
          {translate:'0 0',clipPath:'inset(0)'}
        ],i?730:560)
      })
      status.textContent=pair.map(s=>s.alt).join('. ')
    } catch {
      status.textContent='No pudimos cargar la postal. Probá de nuevo.'
    }
  })
}

const showcase=document.querySelector('.showcase')
const friend=document.querySelector('.friend')
const collage=document.querySelector('.collage')
if(showcase) productChoice(showcase)
if(friend) mascot(friend)
if(collage) postcards(collage)
