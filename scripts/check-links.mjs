// Revisa enlaces rotos: recorre las páginas del sitio y prueba cada enlace y recurso interno (href, src, manifest, sitemap).
// Uso: node scripts/check-links.mjs [https://bodegas-mk.vercel.app]   (por defecto el servidor local de scripts/serve.mjs)
const base=(process.argv[2]||'http://localhost:4173').replace(/\/$/,'');
const seen=new Map(),pages=['/','/privacidad/','/terminos/','/plano3d/','/picking/','/404.html','/sitemap.xml','/manifest.webmanifest'],queue=[...pages],broken=[];
const get=async u=>{try{const r=await fetch(u,{redirect:'follow'});return {ok:r.ok,status:r.status,type:r.headers.get('content-type')||'',text:r.ok?await r.text():''};}catch(e){return {ok:false,status:'sin conexión'};}};
while(queue.length){const p=queue.shift();if(seen.has(p))continue;const res=await get(base+p);seen.set(p,res.status);
 if(!res.ok){broken.push(p+' → '+res.status);continue;}
 const refs=[...res.text.matchAll(/\s(?:href|src)=["']([^"'#?${}]+)["']|<loc>([^<]+)<\/loc>|"(?:src|url|start_url)"\s*:\s*"([^"]+)"/g)].map(m=>m[1]||m[2]||m[3]);
 for(let u of refs){if(/^(mailto:|tel:|data:|blob:|javascript:)/.test(u))continue;
  if(u.startsWith(base))u=u.slice(base.length)||'/';if(u.startsWith('https://bodegas-mk.vercel.app'))u=u.slice(29)||'/';
  if(/^https?:/.test(u)){if(!seen.has(u)){const r=await get(u);seen.set(u,r.status);if(!r.ok)broken.push(u+' → '+r.status+'  (en '+p+')');}continue;}
  if(!u.startsWith('/'))u=new URL(u,base+p).pathname;
  if(!seen.has(u)&&!queue.includes(u)){if(/\.html$|\/$|\.xml$|\.webmanifest$/.test(u))queue.push(u);else{const r=await get(base+u);seen.set(u,r.status);if(!r.ok)broken.push(u+' → '+r.status+'  (en '+p+')');}}}}
console.log('Revisados: '+seen.size);
if(broken.length){console.log('Enlaces rotos:\n  '+broken.join('\n  '));process.exitCode=1;}else console.log('Sin enlaces rotos ✔');
