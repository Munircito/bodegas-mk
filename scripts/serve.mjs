// Servidor local que imita a Vercel (cabeceras de vercel.json, 404.html propia, barra final) para probar antes de publicar.
// Uso: node scripts/serve.mjs [puerto]
import http from 'node:http';import fs from 'node:fs';import path from 'node:path';import url from 'node:url';
const root=path.resolve(path.dirname(url.fileURLToPath(import.meta.url)),'..');
const cfg=JSON.parse(fs.readFileSync(path.join(root,'vercel.json'),'utf8'));
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.png':'image/png','.svg':'image/svg+xml','.ico':'image/x-icon','.json':'application/json','.xml':'application/xml','.txt':'text/plain','.webmanifest':'application/manifest+json'};
const rx=s=>new RegExp('^'+s.replace(/\(\.\*\)/g,'(.*)')+'$');
const port=+process.argv[2]||4173;
http.createServer((q,r)=>{let p=decodeURIComponent(new URL(q.url,'http://x').pathname);
 for(const h of cfg.headers)if(rx(h.source).test(p))for(const k of h.headers)r.setHeader(k.key,k.value);
 if(!path.extname(p)&&!p.endsWith('/')){r.writeHead(308,{Location:p+'/'});return r.end();}
 let f=path.join(root,p.endsWith('/')?p+'index.html':p);
 if(!f.startsWith(root)||!fs.existsSync(f)||fs.statSync(f).isDirectory()||/\/(\.git|\.mk-roles|scripts)\//.test(f)){r.writeHead(404,{'Content-Type':types['.html']});return r.end(fs.readFileSync(path.join(root,'404.html')));}
 r.writeHead(200,{'Content-Type':types[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(r);
}).listen(port,()=>console.log('http://localhost:'+port));
