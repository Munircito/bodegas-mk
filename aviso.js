// Aviso de almacenamiento local (no hay cookies de seguimiento ni publicidad). Se muestra una vez y se recuerda en este navegador.
(function(){var K='mk_aviso_ok';try{if(localStorage.getItem(K))return;}catch(e){return;}
 function show(){var d=document.createElement('div');d.id='mkAviso';d.setAttribute('role','region');d.setAttribute('aria-label','Aviso de privacidad');
  d.style.cssText='position:fixed;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom));z-index:10000;max-width:560px;margin:0 auto;background:#111827;color:#f9fafb;border:1px solid #f5b31a;border-radius:14px;padding:12px 14px;box-shadow:0 10px 30px rgba(0,0,0,.45);font:14px/1.45 system-ui,sans-serif;display:flex;gap:12px;align-items:center;flex-wrap:wrap';
  var t=document.createElement('span');t.style.flex='1 1 240px';
  t.appendChild(document.createTextNode('Esta app no usa cookies de seguimiento ni publicidad. Guarda tus cambios solo en este dispositivo para funcionar sin conexión. '));
  var a=document.createElement('a');a.href='/privacidad/';a.textContent='Política de privacidad';a.style.color='#7cc4f5';t.appendChild(a);
  var b=document.createElement('button');b.type='button';b.textContent='Entendido';
  b.style.cssText='background:#f5b31a;color:#1a1405;border:0;border-radius:10px;padding:9px 16px;font:700 14px system-ui,sans-serif;cursor:pointer';
  b.onclick=function(){try{localStorage.setItem(K,String(Date.now()));}catch(e){}d.remove();};
  d.appendChild(t);d.appendChild(b);document.body.appendChild(d);}
 if(document.body)show();else document.addEventListener('DOMContentLoaded',show);
})();
