export const venue = {
  brand:'La Focca', phone:'+54 9 2625 590073', currency:'ARS',
  address: 'Av. Alvear Este 116',
  city: 'General Alvear, Mendoza', country: 'Argentina',
  hours: 'Todos los días de 19:00 a 01:00',
  instagram: 'https://www.instagram.com/lafocca_focacceria/',
  map: 'https://maps.app.goo.gl/kyZqkwL1DnrDRZ5A8',
  whatsapp: 'https://wa.me/5492625590073'
}


export const methods = {local:'En el local', takeaway:'Takeaway', delivery:'Delivery'}
export const categories = {todos:'Todos',focaccias:'Focaccias',bebidas:'Vermutería y bebidas'}
export const confirmation = 'La disponibilidad, el importe final y las condiciones del pedido se confirman por WhatsApp.'
export const whatsapp = text => venue.whatsapp + '?text=' + encodeURIComponent(text)
export const ask = name => whatsapp('¡Hola, '+venue.brand+'! Quería consultar por ' + (name ? 'el sándwich ' + name : 'las focaccias y hacer un pedido') + '.')
export const delivery = whatsapp('¡Hola, '+venue.brand+'! ¿Me cuentan las condiciones para pedir por delivery?')
export const drinks = whatsapp('¡Hola, '+venue.brand+'! ¿Qué vermuts y bebidas tienen hoy y cuánto salen?')

function focaccia(id, name, order, observedPrice, fillings) {
  const ingredients=fillings.length ? ['Pan de focaccia', ...fillings] : []
  const detail=fillings.length ? fillings.slice(0,-1).join(', ')+' y '+fillings.at(-1)+'.' : 'Consultanos por WhatsApp para conocer los ingredientes y el precio.'
  return {id,slug:id,name,order,category:'focaccias',ingredients,detail,mainImage:id,additionalImages:[],
    imageOrigin:'Recreación a partir de la foto original',observedPrice,confirmedPrice:null,
    priceStatus:observedPrice===null?'unknown':'observed',updatedAt:null,available:null,published:true}
}
export const products = [
  focaccia('salitroso','Salitroso',1,14800,['Jamón crudo','queso roquefort','rúcula fresca','mayonesa de ajos asados']),
  focaccia('boule','Boule',2,10000,['Mortadela','crema de ricota batida','pesto de pistacho','hilo de miel','ralladura de limón']),
  focaccia('km0','KM 0',3,10000,['Jamón cocido','mozzarella','manteca aromatizada con orégano, pimentón y ralladura de limón']),
  focaccia('atuel','Atuel',4,null,[])
].filter(p=>p.published).sort((a,b)=>a.order-b.order)
export const byId = id=>products.find(p=>p.id===id)
export const priceOf = p=>p.priceStatus==='confirmed' ? p.confirmedPrice : p.observedPrice
export const money = number=>'$'+number.toLocaleString('es-AR')
export const priceLabel = p=>priceOf(p)==null?'Consultá el precio':money(priceOf(p))+(p.priceStatus==='confirmed'?'':' de referencia')
export const photo = (id, width) => 'assets/photos/' + id + '-' + width + '.webp'
export const srcset = (id, sizes = [480,880,1254]) => sizes.map(w => photo(id, w) + ' ' + w + 'w').join(', ')
