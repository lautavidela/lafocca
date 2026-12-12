import {byId,whatsapp,methods,venue} from './data.js'
const key='lafocca:pedido:v1'
export function validCart(raw){
  const items=new Map()
  if(Array.isArray(raw)) for(const row of raw){
    if(!Array.isArray(row)) continue
    const [id,qty]=row
    if(byId(id) && Number.isSafeInteger(qty) && qty>0) items.set(id,qty)
  }
  return items
}
export function loadCart(){
  try{return validCart(JSON.parse(localStorage.getItem(key)))}catch{return new Map()}
}
export function saveCart(cart){
  try{localStorage.setItem(key,JSON.stringify([...cart]));return true}catch{return false}
}
export function draft(cart,method,{customer='',address='',notes=''}={}){
  const lines=[`¡Hola, ${venue.brand}! Quería consultar por el siguiente pedido:`,'']
  for(const [id,quantity] of cart) lines.push(quantity+' x '+byId(id).name)
  lines.push('','Modalidad: '+methods[method]+'.')
  if(customer.trim()) lines.push('Nombre: '+customer.trim())
  if(method==='delivery' && address.trim()) lines.push('Dirección: '+address.trim())
  if(notes.trim()) lines.push('Observaciones: '+notes.trim())
  lines.push('','¿Me confirman disponibilidad, precio final y condiciones de '+(method==='delivery'?'entrega':'retiro')+'? ¡Gracias!')
  return whatsapp(lines.join('\n'))
}
