import {createServer} from 'node:http'
import {readFile} from 'node:fs/promises'
import {extname} from 'node:path'
const types={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.svg':'image/svg+xml','.webp':'image/webp','.woff2':'font/woff2'}
const port=Number(process.env.PORT || 4173)
export function server(){
  return createServer(async(req,res)=>{
    res.setHeader('X-Robots-Tag','noindex, nofollow')
    res.setHeader('X-Content-Type-Options','nosniff')
    try{
      const {pathname,search}=new URL(req.url,'http://localhost')
      if(pathname==='/menu') return res.writeHead(308,{location:'/menu/'+search}).end()
      const file=pathname.endsWith('/')?pathname+'index.html':pathname
      if(!/^\/(index|sandwich|menu\/index)\.html$|^\/assets\/(?:[\w-]+\/)*[\w-]+\.[a-z0-9]+$/.test(file)) throw new Error()
      const data=await readFile('dist'+file)
      res.writeHead(200,{'Content-Type':types[extname(file)] || 'text/plain'}).end(data)
    }catch{res.writeHead(404).end('No se encontró la página')}
  })
}
if(process.argv[1]?.endsWith('serve.js')) server().listen(port,'127.0.0.1',()=>console.log('La Focca · http://127.0.0.1:'+port))
