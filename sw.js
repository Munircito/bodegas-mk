// Gemelo B-CDMK: guarda la app para usarla sin conexión. Las páginas se muestran desde lo guardado y se actualizan en segundo plano.
const CACHE='mk-20261227a';
const PRE=["/", "/icons/apple-touch-icon.png", "/icons/icon-192.png", "/icons/icon-512.png", "/icons/maskable-512.png", "/manifest.webmanifest", "/picking/", "/plano3d/", "/vendor/three.min.js", "/vendor/jspdf.umd.min.js", "/vendor/xlsx.full.min.js", "/aviso.js", "/legal.css", "/favicon.ico", "/privacidad/", "/terminos/", "/404.html"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(PRE)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin)return;
 if(r.mode==='navigate'||r.destination==='document'){// red primero (para tener la última versión), y si no hay red, lo guardado
  e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp));return res;}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match(u.pathname.endsWith('/')?u.pathname:u.pathname+'/')||caches.match('/'))));
  return;}
 e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp));}return res;})));
});
