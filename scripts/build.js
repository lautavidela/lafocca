import { cp, writeFile, mkdir } from 'node:fs/promises'
import { build } from 'esbuild'
import { landing } from '../src/pages.js'
import { menuPage } from '../src/menu-page.js'
import { seal,logo } from '../src/components.js'

await mkdir('dist/menu',{recursive:true})
await mkdir('menu',{recursive:true})
await build({entryPoints:['src/interaction.js','src/menu.js'],bundle:true,format:'iife',target:'es2020',outdir:'assets',minify:true})
await writeFile('assets/foca.svg',seal.replace('stroke="currentColor"', 'style="color:#061c82;--fur:#ff702e" stroke="currentColor"'))
const mark=(svg,x,y,w,h,c)=>svg.replace('<svg ',`<svg x="${x}" y="${y}" width="${w}" height="${h}" color="${c}" `)
await writeFile('assets/patron.svg',`<svg xmlns="http://www.w3.org/2000/svg" width="320" height="240" viewBox="0 0 320 240" style="--fur:transparent">
<g transform="rotate(-10 160 120)">${mark(logo,13,54,165,40,'#0626a1')}${mark(seal,192,42,108,100,'#fc6724')}
${mark(seal,19,96,108,100,'#0626a1')}${mark(logo,150,168,165,40,'#fc6724')}</g></svg>`)
for (const asset of ['shared.css','site.css','sandwich.css','landing.css','menu.css','interaction.js','menu.js','photos','foca.svg','patron.svg','fonts','moments','motion','simple-icons-license.md']){
  await cp('assets/'+asset,'dist/assets/'+asset,{recursive:true,filter:path=>!/(lilita-one|dela-gothic-one|barlow-condensed)/.test(path)})
}
const home=landing()
for (const [file,html] of Object.entries({'index.html':home,'sandwich.html':home,'menu/index.html':menuPage()})) {
  await writeFile(file,html)
  await writeFile('dist/'+file,html)
}
console.log('La Focca · sitio y carta generados en dist/')
