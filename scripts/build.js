import { cp, writeFile, mkdir } from 'node:fs/promises'
import { build } from 'esbuild'
import { index, productHero, mascotHero, planHero } from '../src/pages.js'
import { seal } from '../src/components.js'

await mkdir('dist',{recursive:true})
await build({entryPoints:['src/interaction.js'],bundle:true,format:'iife',target:'es2020',outfile:'assets/interaction.js',minify:true})
await writeFile('assets/foca.svg',seal.replace('stroke="currentColor"', 'style="color:#061c82;--fur:#ff702e" stroke="currentColor"'))
await cp('assets','dist/assets',{recursive:true})
for (const [file,page] of Object.entries({index,sandwich:productHero,modo:mascotHero,plan:planHero})) {
  const html=page()
  await writeFile(file+'.html',html)
  await writeFile('dist/'+file+'.html',html)
}
console.log('La Focca · cuatro vistas en index.html y dist/')
