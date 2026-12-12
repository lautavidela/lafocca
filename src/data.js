export const venue = {
  address: 'Av. Alvear Este 116',
  city: 'General Alvear, Mendoza',
  hours: 'Todos los días de 19:00 a 01:00',
  instagram: 'https://www.instagram.com/lafocca_focacceria/',
  map: 'https://maps.app.goo.gl/kyZqkwL1DnrDRZ5A8',
  whatsapp: 'https://wa.me/5492625590073'
}

export function ask(name) {
  const message = name
    ? '¡Hola, La Focca! Quería consultar por el sándwich ' + name + '.'
    : '¡Hola, La Focca! Quería consultar por las focaccias y hacer un pedido.'
  return venue.whatsapp + '?text=' + encodeURIComponent(message)
}

export const products = [
  { id: 'salitroso', name: 'Salitroso', detail: 'Jamón crudo, roquefort, rúcula fresca y mayonesa de ajos asados.' },
  { id: 'boule', name: 'Boule', detail: 'Mortadela, crema de ricota batida, pesto de pistacho, miel y ralladura de limón.' },
  { id: 'km0', name: 'KM 0', detail: 'Jamón cocido, mozzarella y manteca con orégano, pimentón y ralladura de limón.' },
  { id: 'atuel', name: 'Atuel', detail: '' }
]

export const scenes = [
  {id:'amigos', alt:'Dos personas comparten focaccias en una mesa naranja de la vereda', sizes:[720,1250,1800]},
  {id:'fachada', alt:'Amigos en las mesas frente al cartel de La Focca', sizes:[600,1066]},
  {id:'cenital', alt:'Una ronda de focaccias y vasos con hielo y naranja', sizes:[600,1066]},
  {id:'sesion', alt:'El equipo muestra cuatro focaccias frente al local en una sesión de fotos', sizes:[720,1250,1800]}
]

export const photo = (id, width) => 'assets/photos/' + id + '-' + width + '.webp'
export const srcset = (id, sizes = [480,880,1254]) => sizes.map(w => photo(id, w) + ' ' + w + 'w').join(', ')
