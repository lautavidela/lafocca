export function landing(reduced,animate,cheers){
  const nav=document.querySelector('#mobile-nav')
  const opener=document.querySelector('.burger')
  opener.onclick=()=>{
    nav.showModal()
    opener.setAttribute('aria-expanded','true')
  }
  nav.addEventListener('close',()=>opener.setAttribute('aria-expanded','false'))
  nav.addEventListener('click',event=>{
    if(event.target===nav || event.target.closest('a,button')) nav.close()
  })
  const friend=document.querySelector('.companion')
  friend.addEventListener('click',()=>cheers(friend))

  const choices=[...document.querySelectorAll('[data-pick]')]
  const plates=document.querySelectorAll('.platter figure')
  choices.forEach((button,i)=>{
    button.addEventListener('click',()=>{
      if(!plates[i].hidden) return
      choices.forEach((b,j)=>{
        b.setAttribute('aria-pressed',j===i)
        plates[j].hidden=j!==i
      })
      animate(plates[i].querySelector('img'),[{rotate:'-18deg',scale:.68,translate:'10% 5%'},{rotate:'0deg',scale:1,translate:'0 0'}],600)
      animate(plates[i].querySelector('figcaption'),[{opacity:0,translate:'0 8px'},{opacity:1,translate:'0 0'}])
    })
    button.addEventListener('keydown',e=>{
      const direction={ArrowUp:-1,ArrowDown:1,ArrowLeft:-1,ArrowRight:1}[e.key]
      if(!direction) return
      e.preventDefault()
      const next=choices[(i+direction+choices.length)%choices.length]
      next.focus({preventScroll:true})
      next.click()
    })
  })
  const stack=document.querySelector('#stack')
  const toggle=document.querySelector('.stack-actions button')
  toggle.onclick=()=>{
    const expanded=stack.classList.toggle('open')
    toggle.setAttribute('aria-expanded',expanded)
    toggle.querySelector('span').textContent=expanded?'Volvé a armarla':'Separá las capas'
  }
  const unfold=document.querySelector('.unfold')
  const unwrap=unfold.closest('section')
  let navigation
  unfold.addEventListener('pointermove',e=>{
    if(reduced.matches || e.pointerType!=='mouse') return
    const r=unfold.getBoundingClientRect()
    unfold.style.setProperty('--x',((e.clientX-r.left)/r.width-.5)*16+'deg')
    unfold.style.setProperty('--y',(.5-(e.clientY-r.top)/r.height)*14+'deg')
  })
  unfold.addEventListener('click',e=>{
    if(reduced.matches||e.button||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey) return
    if(navigation) return
    navigation=setTimeout(()=>location.assign(unfold.href),900)
    e.preventDefault()
    unwrap.classList.add('opening')
  })
  function reset(){
    clearTimeout(navigation)
    navigation=null
    unwrap.classList.remove('opening')
  }
  window.addEventListener('pageshow',reset)
  window.addEventListener('pagehide',reset)
  document.addEventListener('keydown',e=>{if(e.key==='Escape' && navigation) reset()})

  if('IntersectionObserver' in window){
    const io=new IntersectionObserver(entries=>{
      for(const {target,isIntersecting} of entries) if(isIntersecting){
        io.unobserve(target)
        animate(target,[{clipPath:'inset(0 0 92% 0)',translate:'0 22px'},{clipPath:'inset(-20%)',translate:'0 0'}],740)
      }
    },{threshold:.1})
    document.querySelectorAll('.intro figure,.vermouth figure,.visit figure').forEach(el=>io.observe(el))
  }
  const glass=document.querySelector('.glass img')
  if(!reduced.matches && 'ViewTimeline' in window){
    glass.animate([{translate:'-5% 14%',rotate:'-13deg'},{translate:'0 0',rotate:'0deg'},{translate:'0 0',rotate:'0deg'},{translate:'6% -12%',rotate:'8deg'}],{timeline:new ViewTimeline({subject:glass,axis:'block'}),duration:'auto'})
  }
}
