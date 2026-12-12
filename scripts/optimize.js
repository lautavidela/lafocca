import { copyFile, mkdir, readFile } from 'node:fs/promises'
import sharp from 'sharp'

const prompts=JSON.parse(await readFile('generados/prompts.json','utf8'))
function provenance(source, prompt) {
  const text=(prompt || 'Fotografía original de La Focca. ' + source)
    .replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
  return `<x:xmpmeta xmlns:x="adobe:ns:meta/"><rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#">
    <rdf:Description rdf:about="" xmlns:dc="http://purl.org/dc/elements/1.1/" dc:source="${source}">
      <dc:description><rdf:Alt><rdf:li xml:lang="x-default">${text}</rdf:li></rdf:Alt></dc:description>
    </rdf:Description></rdf:RDF></x:xmpmeta>`
}

const formats = {
  salitroso: [480, 880, 1254],
  boule: [480, 880, 1254],
  km0: [480, 880, 1254],
  atuel: [480, 880, 1254],
  amigos: [720, 1250, 1800],
  sesion: [720, 1250, 1800],
  fachada: [600, 1066],
  cenital: [600, 1066]
}
await mkdir('assets/photos', {recursive: true})
for (const [item, sizes] of Object.entries(formats)) {
  const cutout = sizes.includes(1254)
  const source = cutout ? 'generados/' + item + '.png' : 'originales/' + item + '.jpg'
  for (const width of sizes) {
    const {size} = await sharp(source).rotate().resize({width, withoutEnlargement:true})
      .withXmp(provenance(source,prompts[item]))
      .webp({quality: cutout ? 89 : 84, effort: 5}).toFile('assets/photos/' + item + '-' + width + '.webp')
    console.log(item, width, Math.round(size/1024) + ' KiB')
  }
}

const faces = [
  ['anton'], ['lilita-one'], ['dela-gothic-one'], ['barlow-condensed','900','italic'],
  ['caveat','700'], ['dm-sans','wght']
]
await mkdir('assets/fonts',{recursive:true})
for(const [name,weight='400',style='normal'] of faces) {
  const base = 'node_modules/@fontsource' + (weight==='wght' ? '-variable/' : '/') + name
  await copyFile(base + '/files/' + [name,'latin',weight,style].join('-') + '.woff2', 'assets/fonts/'+name+'.woff2')
  await copyFile(base + '/LICENSE', 'assets/fonts/'+name+'-license.txt')
}
await copyFile('node_modules/simple-icons/LICENSE.md','assets/simple-icons-license.md')
