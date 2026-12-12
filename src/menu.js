import {products,byId,priceOf,priceLabel,money,ask,categories,venue,photo} from './data.js'
import {draft,loadCart,saveCart} from './cart.js'

const $=(selector,root=document)=>root.querySelector(selector)
const all=(selector,root=document)=>[...root.querySelectorAll(selector)]
const detail=$('.detail'),ticket=$('.ticket'),query=$('.query input')
const local=location.protocol==='file:'
const cart=loadCart()
let current,quantity,method,route
const normalize=value=>value.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim()
const filters=all('[data-filter]')
const entries=all('article[data-id]')

function applyFilters(){
  const category=route.get('categoria')||'todos'
  filters.forEach(el=>el.setAttribute('aria-pressed',el.dataset.filter===category))
  const tokens=normalize(query.value).split(' ')
  const matches=text=>tokens.every(t=>normalize(text).replace('km 0','km0').includes(t))
  let count=0
  for(const el of entries){
    const p=byId(el.dataset.id)
    el.hidden=(category!=='todos'&&category!==p.category)||!matches([p.name,p.slug,categories[p.category],p.ingredients.length?'sándwich pan de focaccia':'sándwich',...p.ingredients].join(' '))
    if(!el.hidden) count++
  }
  $('.catalog').hidden=!count
  const drinks=category!=='focaccias'&&matches(categories.bebidas+' vermut')
  $('.bar').hidden=!drinks
  $('.no-match').hidden=!!(count||drinks)
  $('.results').textContent=query.value.trim() ? (count||drinks ?
    [count?count+' focaccia'+(count===1?'':'s'):'',drinks?'Vermutería y bebidas':''].filter(Boolean).join(' · '):'Sin resultados'):''
}

function setRoute(changes,mode='push'){
  for(const [k,v] of Object.entries(changes)) v?route.set(k,v):route.delete(k)
  const url=new URL(location.href)
  if(local) url.hash='?'+route
  else {url.search=route;url.hash=''}
  const overlay=!!(changes.producto||changes.pedido)
  const state=mode==='push'?{overlay}:history.state
  history[mode+'State'](state,'',url)
  sync()
}
function sync(){
  route=new URLSearchParams(local&&location.hash.startsWith('#?')?location.hash.slice(2):location.search)
  if(!Object.hasOwn(categories,route.get('categoria'))) route.delete('categoria')
  query.value=(route.get('q')||'').slice(0,90)
  method=route.get('modalidad')==='delivery'?'delivery':'takeaway'
  applyFilters()
  const p=products.find(p=>p.slug===route.get('producto'))
  const active=route.get('pedido')==='1'?ticket:p?detail:null
  for(const d of [ticket,detail]) if(d.open&&d!==active) d.close()
  if(active===detail && (!detail.open||p!==current)) showProduct(p)
  updateMethod()
  if(active&&!active.open){
    active.showModal()
    active.scrollTop=0
  }
}
function closeOverlay(){
  if(history.state?.overlay) history.back()
  else setRoute({pedido:null,producto:null},'replace')
}

filters.forEach(button=>button.onclick=()=>setRoute({categoria:button.dataset.filter==='todos'?null:button.dataset.filter}))
query.oninput=()=>setRoute({q:query.value},'replace')
$('.reset').onclick=()=>{setRoute({categoria:null,q:null});query.focus()}
for(const el of entries){
  const p=byId(el.dataset.id)
  $('.entry',el).onclick=e=>{
    if(e.metaKey||e.ctrlKey||e.altKey||e.shiftKey) return
    e.preventDefault()
    setRoute({producto:p.slug,pedido:null})
  }
  $('.quick',el).onclick=()=>change(p,1)
}
for(const d of [ticket,detail]){
  $('.dismiss',d).onclick=closeOverlay
  d.oncancel=e=>{e.preventDefault();closeOverlay()}
  d.onclick=e=>{if(e.target===d) closeOverlay()}
  let startY
  d.addEventListener('touchstart',e=>{
    startY=d.scrollTop<=0&&e.touches.length===1&&!e.target.closest('button,a,input,textarea')?e.touches[0].clientY:null
  },{passive:true})
  d.addEventListener('touchend',e=>{
    if(startY!=null&&e.changedTouches[0].clientY-startY>90&&d.scrollTop<=0) closeOverlay()
    startY=null
  },{passive:true})
}
all('.open-ticket').forEach(b=>b.onclick=()=>setRoute({pedido:'1',producto:null}))
all('.return').forEach(b=>b.onclick=closeOverlay)

function showProduct(p){
  current=p
  const img=$('article[data-id="'+p.id+'"] img').cloneNode()
  img.loading='eager'
  img.sizes='(max-width: 700px) 76vw, 480px'
  $('.detail-image').replaceChildren(img)
  $('#detail-name').textContent=p.name
  $('.recipe').textContent=p.ingredients.length?'En pan de focaccia. '+p.detail:p.detail
  $('.price',detail).textContent=priceLabel(p)
  $('.consult').href=ask(p.name)
  selectQuantity(1)
}
function selectQuantity(q){
  quantity=Math.max(1,q)
  $('output',detail).value=quantity
  $('[data-minus]',detail).disabled=quantity===1
}
$('[data-plus]',detail).onclick=()=>selectQuantity(quantity+1)
$('[data-minus]',detail).onclick=()=>selectQuantity(quantity-1)
$('.add').onclick=()=>{change(current,quantity);closeOverlay()}

function updateDraft(){
  const link=$('.send')
  if(!cart.size) return link.removeAttribute('href')
  link.href=draft(cart,method,{customer:$('#customer').value,address:$('#address').value,notes:$('#notes').value})
}
function updateMethod(){
  $('input[value="'+method+'"]',ticket).checked=true
  $('#address-label').hidden=method!=='delivery'
  $('.method-hint').textContent=method==='delivery'?'Consultá la zona y el costo de envío por WhatsApp.':'Retirá en '+venue.address+'. Coordiná el horario por WhatsApp.'
  updateDraft()
}
$('fieldset',ticket).onchange=e=>setRoute({modalidad:e.target.value},'replace')
$('.fields').oninput=updateDraft

function change(p,delta){
  const qty=(cart.get(p.id)||0)+delta
  if(!Number.isSafeInteger(qty)) return
  if(qty<=0) cart.delete(p.id)
  else cart.set(p.id,qty)
  save()
  $('#updated').textContent=p.name+' en tu pedido: '+Math.max(0,qty)
}
function save(){
  $('.storage-note').hidden=saveCart(cart)
  renderCart()
}
$('.clear').onclick=()=>{cart.clear();save()}

function createRow(p){
  const row=$('template',ticket).content.firstElementChild.cloneNode(true)
  row.dataset.row=p.id
  $('img',row).src='../'+photo(p.mainImage,480)
  $('h3',row).textContent=p.name
  $('.unit',row).textContent=priceLabel(p)
  for(const [selector,label,delta] of [['[data-minus]','Restar',-1],['[data-plus]','Sumar',1],['.remove','Quitar',0]]){
    const control=$(selector,row)
    control.setAttribute('aria-label',label+' '+p.name)
    control.onclick=()=>change(p,delta||-cart.get(p.id))
  }
  $('.rows').append(row)
  return row
}
function renderCart(){
  let known=0,total=0,units=0
  for(const row of all('[data-row]')) if(!cart.has(row.dataset.row)){
    const focused=row.contains(document.activeElement)
    row.remove()
    if(focused) $('.dismiss',ticket).focus({preventScroll:true})
  }
  for(const [id,n] of cart){
    const p=byId(id),amount=priceOf(p)
    const row=$('[data-row="'+id+'"]')||createRow(p)
    $('output',row).value=n
    $('.partial',row).textContent=amount==null?'A confirmar':money(amount*n)
    if(amount!=null){known+=n;total+=n*amount}
    units+=n
  }
  $('.sums').textContent=known ?
    (units===known?'Subtotal orientativo':'Subtotal orientativo de productos con precio')+' · '+money(total)+(units>known?'\nFalta confirmar el resto.':'') :
    'Importe a confirmar por WhatsApp.'
  $('.empty').hidden=!!units
  $('.filled').hidden=!units
  $('.dock').hidden=!units
  document.body.classList.toggle('has-cart',!!units)
  all('.open-ticket').forEach(button=>{
    $('.count',button).textContent=units
    button.setAttribute('aria-label','Ver pedido, '+units+(units===1?' focaccia':' focaccias'))
  })
  if(!units) all('.fields input,.fields textarea').forEach(el=>el.value='')
  updateDraft()
}

window.addEventListener('popstate',sync)
window.addEventListener('pageshow',sync)
window.addEventListener('storage',e=>{
  if(e.key!==null&&e.key!=='lafocca:pedido:v1') return
  cart.clear()
  for(const [key,n] of loadCart()) cart.set(key,n)
  renderCart()
})
sync()
renderCart()
