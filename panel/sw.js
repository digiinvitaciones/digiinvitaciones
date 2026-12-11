const V='panel-v159';
const CORE=['./','index.html','manifest.json','jspdf.umd.min.js','web-inv.js','web-texto.js','arcade.js','icon-192.png','icon-512.png','musica-video.m4a','musica-cumple.m4a','musica-boda.m4a','musica-comunion.m4a','img/logo-digi.png','img/sello-top.png','img/sello-bot.png','img/sello-diam.png','img/paloma-celeste.jpg','img/paloma-rosa.jpg','img/cuna-celeste.jpg','img/cuna-rosa.jpg','img/boda1.jpg','img/boda2.jpg','img/boda3.jpg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
/* 8/12 Sandra: fotos que se comparten desde WhatsApp (Compartir -> panel). Quedan solo en este celu (caché), nunca en internet */
const SH='digi-compartidas';
self.addEventListener('fetch',e=>{
  if(e.request.method==='POST'&&new URL(e.request.url).pathname.endsWith('/compartir')){e.respondWith((async()=>{
    let n=0;try{const fd=await e.request.formData();const fs=fd.getAll('fotos').filter(f=>f&&f.type&&f.type.startsWith('image/'));const c=await caches.open(SH);
      for(const k of await c.keys())await c.delete(k);
      for(const f of fs){await c.put('./compartida-'+n,new Response(f,{headers:{'Content-Type':f.type}}));n++}}catch(err){}
    return Response.redirect('./?compartido='+n,303)})());return}
  if(e.request.method!=='GET')return;
  // primero internet (para recibir mejoras), si no hay conexión usa lo guardado
  // siempre pide la versión nueva al servidor (sin la copia vieja del navegador)
  const u=new URL(e.request.url),mismo=u.origin===location.origin;
  const req=!mismo?e.request:e.request.mode==='navigate'?new Request(e.request.url,{cache:'no-cache',credentials:'same-origin'}):new Request(e.request,{cache:'no-cache'});
  e.respondWith(fetch(req).then(r=>{const cp=r.clone();caches.open(V).then(c=>c.put(e.request,cp)).catch(()=>{});return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))));
});
