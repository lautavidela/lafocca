import {createServer} from 'node:http'
import {readFile} from 'node:fs/promises'
import {extname} from 'node:path'
const types={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.svg':'image/svg+xml','.webp':'image/webp','.woff2':'font/woff2'}
const port=Number(process.env.PORT || 4173)
createServer(async(req,res)=>{
  const path=new URL(req.url,'http://localhost').pathname
  const file=path==='/'?'/index.html':path
  res.setHeader('X-Robots-Tag','noindex, nofollow')
  try{
    if(!/^\/(index|sandwich|modo|plan)\.html$|^\/assets\/[\w./-]+$/.test(file)) throw new Error()
    const data=await readFile('.'+file)
    res.writeHead(200,{'Content-Type':types[extname(file)] || 'text/plain'}).end(data)
  } catch {res.writeHead(404).end('No se encontró la página')}
}).listen(port,'127.0.0.1',()=>console.log('La Focca · http://127.0.0.1:'+port))
