import './kit/motion.js'
import * as lib from '../assets/moments/lib.js'
import develop from '../assets/moments/picture-develops/moment.js'
import chapters from '../assets/moments/photo-chapters/moment.js'
import {landing} from './landing.js'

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

if(location.protocol==='file:'){
  document.querySelectorAll('a[href^="menu/"]').forEach(link=>link.setAttribute('href',link.getAttribute('href').replace('menu/','menu/index.html')))
}
drift(document.querySelector('.showcase .float'),32)
const sticker=document.querySelector('.showcase .seal-sticker')
sticker.addEventListener('click',()=>cheers(sticker))
landing(reduced,animate,cheers)
