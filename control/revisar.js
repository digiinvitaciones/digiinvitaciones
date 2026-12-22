// Revisión automática de DIGI INVITACIONES. Uso (desde la carpeta del repo):
//   python3 -m http.server 8811 &   y luego   node control/revisar.js
// Recorre catálogo, panel, demos web y muestras, y lista todo lo que no cumple la lista de control.
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
const ROOT=path.resolve(__dirname,'..');const URL='http://localhost:8811/';
const R=p=>fs.readFileSync(path.join(ROOT,p),'utf8');const EX=p=>fs.existsSync(path.join(ROOT,p));
const fallas=[];const mal=(donde,que)=>fallas.push(`✗ ${donde}: ${que}`);
const COBRE=/#(c98f48|e2b676|f7dcae|d9a354|a8742a|8a5a1c|c08a3e|e8c07c|93611f)\b/i;
const LIM_COLOR=35;// 22/12: Sandra aceptó diferencias de hasta 35 (Bloques 30, Batalla gamer 33), ya existían en lo publicado
// Permiso de Sandra (21/12): estos Videos llevan música porque ella lo ordenó (Batalla gamer, Arcade, Neón azul, Corona dorada, Fiesta en la finca).
const MUSICA_PEDIDA=/Batalla gamer|Arcade|Neón azul|Corona dorada|Fiesta en la finca/;
// Permiso de Sandra (21/12): las demos de Comunión II a V (CO-05 a CO-08) llevan nombres de padres inventados a propósito (son demos).
const DEMO_PADRES_OK=/demos\/comunion-(ii|iii|iv|v)-/;
const PADRES=/Junto a (mis|sus|nuestros) padres, [A-ZÁÉÍÓÚ]|Laura y Mart[ií]n/;
(async()=>{
 const b=await chromium.launch();const page=await b.newPage({viewport:{width:390,height:800}});
 const errs=[];page.on('pageerror',e=>errs.push(e.message));
 // ---------- catálogo ----------
 await page.goto(URL);await page.waitForTimeout(2000);
 const cat=R('index.html');
 const D=[...cat.matchAll(/\{[^{}]*ev:'[^']+'[^{}]*tipo:'(web|tarjeta)'[^{}]*\}/g)].map(m=>m[0]);
 const pair=(()=>{const m=/var DEMO_PAIR=\{([^}]*)\}/.exec(cat);const o={};[...m[1].matchAll(/'([^']+)':'([^']+)'/g)].forEach(x=>o[x[1]]=x[2]);return o})();
 const usados=new Set();
 for(const e of D){const n=/n:'([^']+)'/.exec(e)[1],img=/img:'([^']+)'/.exec(e)[1],demo=(/demo:'demos\/([^/']+)/.exec(e)||[])[1];
  const t=(/img\/t-([a-z0-9-]+)\.jpg/.exec(img)||[])[1]||(demo&&pair[demo]);
  if(!EX(img))mal(n,'falta la imagen de la tarjeta '+img);
  if(/soloWeb:1/.test(e)){if(!demo||!EX('demos/'+demo+'/index.html'))mal(n,'falta la demo web');continue}/* 10/12: diseños que por ahora se venden solo como Web Premium (sin JPG/PDF/video hasta que Sandra apruebe los formatos) */
  if(!t){mal(n,'no tiene JPG/PDF/video asociados');continue}
  usados.add(t);
  for(const x of ['.jpg','-pdf.jpg','.pdf','.mp4','-video.mp4','.html'])if(!EX('muestras/d/'+t+x))mal(n,'falta muestras/d/'+t+x);
  {const mp='muestras/d/'+t+'-video.mp4';if(EX(mp)){try{const o=require('child_process').execFileSync('ffprobe',['-v','error','-show_entries','stream=codec_type:format=duration','-of','csv=p=0',path.join(ROOT,mp)]).toString();{const lleva=/^(xv|inf|boda|com)-|^web-comunion$/.test(t);if(lleva&&!/audio/.test(o))mal(n,'el Video no tiene su música');if(!lleva&&/audio/.test(o)&&!MUSICA_PEDIDA.test(n))mal(n,'el Video tiene música sin que Sandra la haya elegido para este evento (4/12)')}const du=parseFloat(o.trim().split('\n').pop());if(du<30)mal(n,'el Video dura '+Math.round(du)+' s: tiene que ser el de ~45 s (Sandra 3/12)')}catch(e){}}}
  if(demo&&!/img\/t-/.test(img)&&!/^web-/.test(t))mal(n,'la tarjeta del catálogo no es la misma imagen que el JPG');
  if(demo&&/^w-/.test(t))mal(n,'usa capturas de la web en vez de plantilla del panel');
 }
 if(await page.evaluate(()=>document.querySelectorAll('details[open]').length))mal('Catálogo','hay pestañas abiertas al iniciar');
 // ---------- recorrido completo en celular (Sandra 2/12: que nunca deje de funcionar un botón) ----------
 {const {devices}=require('playwright');const cx=await b.newContext({...devices['Pixel 7']});const m=await cx.newPage();const me=[];m.on('pageerror',x=>me.push(x.message));
  await m.addInitScript(()=>{window.__abierto=[];window.open=function(u){window.__abierto.push(String(u));return {}}});
  await m.goto(URL);await m.waitForTimeout(2000);
  const tap=async s=>{const l=m.locator(s).first();await l.scrollIntoViewIfNeeded();await m.waitForTimeout(300);const ok=await l.evaluate(el=>{const r=el.getBoundingClientRect();const h=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);return !!h&&(h===el||el.contains(h))});if(!ok)mal('Recorrido',s+' no se puede tocar (algo lo tapa o está deshabilitado)');await l.tap({force:true});await m.waitForTimeout(600)};
  try{
   const pe=await m.evaluate(()=>[...document.querySelectorAll('.cta,[data-pick],[data-want],#waFloat')].filter(e=>e.offsetParent&&getComputedStyle(e).pointerEvents==='none'&&e.getAttribute('aria-disabled')!=='true').length);if(pe)mal('Catálogo',pe+' botones dorados no se pueden tocar');
   await tap('.tab');await tap('[data-pick]');
   if(await m.evaluate(()=>document.querySelector('#sSend').getAttribute('aria-disabled')!=='true'))mal('Recorrido','queda un formato elegido de entrada');
   await tap('#sSend');if(!await m.evaluate(()=>{const a=document.querySelector('.selAviso');return !!a&&!a.hidden}))mal('Recorrido','"Completar mis datos" sin formato no avisa qué hacer');
   await tap('[data-tog]');await tap('#sSend');
   if(!await m.evaluate(()=>document.querySelector('#pform').classList.contains('on')))mal('Recorrido','"Completar mis datos" no abre el formulario');
   else{if(await m.evaluate(()=>[...document.querySelectorAll('#pform [data-f]')].filter(i=>i.type!=='checkbox'&&i.value&&!/^(frase|dress|programa)$/.test(i.dataset.f)).length))mal('Recorrido','el formulario no arranca vacío');
    if(!await m.evaluate(()=>{const v=k=>document.querySelector('#pform [data-f="'+k+'"]').value;return v('frase')&&v('dress')&&document.querySelector('[data-f=alias]').closest('.fOptB').hidden}))mal('Recorrido','el formulario no sugiere frase/vestimenta o el alias no arranca oculto');
    const f=new Date(Date.now()+30*864e5).toISOString().slice(0,10);
    await m.evaluate(f=>{const set=(k,v)=>{const i=document.querySelector('#pform [data-f="'+k+'"]');if(!i||i.offsetParent===null&&i.type!=='checkbox')return;if(i.type==='checkbox')i.checked=v;else if(i.tagName==='SELECT'){i.selectedIndex=Math.max(1,i.selectedIndex)}else i.value=v;i.dispatchEvent(new Event('input',{bubbles:true}));i.dispatchEvent(new Event('change',{bubbles:true}))};
     set('cnombre','Prueba Robot');set('ctel','2645551234');set('ciudad','Córdoba');set('origen','x');set('nombre','Francesco');set('edad','8');set('fecha',f);set('hora','18:00');set('lugar','Salón Prueba');set('direccion','Calle 123');set('acepto',true)},f);
    await tap('#fSend');const ab=await m.evaluate(()=>window.__abierto);
    if(!ab.length||!/wa\.me/.test(ab[0])){const msg=await m.evaluate(()=>document.querySelector('#fMsg').innerText);mal('Recorrido','"Enviar mi pedido por WhatsApp" no abre WhatsApp: '+msg.slice(0,200))}}
  }catch(x){mal('Recorrido','se cortó: '+x.message.split('\n')[0])}
  if(me.length)mal('Recorrido','errores en la página: '+me.join(' | ').slice(0,300));await cx.close()}
 // ---------- botón "Ver" de cada formato, en cada diseño (Sandra 4/12: "Ver" de Web Premium mostraba la imagen JPG) ----------
 {await page.goto(URL);await page.waitForTimeout(1500);
  const vr=await page.evaluate(()=>{const out=[],abiertas=[];const $=id=>document.getElementById(id);
   const V=window.digiVer;if(!V)return{out:['falta window.digiVer (gancho de prueba de los botones Ver)'],abiertas:[]};for(const d of DISENOS){V.pick(d);const t=V.tpl(d);
    for(const b of [...document.querySelectorAll('#pick [data-see]')]){const k=b.dataset.see;V.cerrar();$('wFr').src='about:blank';b.click();
     const vOn=$('viewer').classList.contains('on'),wOn=$('webv').classList.contains('on'),img=$('vImg'),vid=$('vVid'),fr=$('wFr').getAttribute('src')||'';
     const S=(e)=>(e.getAttribute('src')||'').split('?')[0];let ok;
     if(k==='imagen')ok=vOn&&!wOn&&!img.hidden&&S(img)==='muestras/d/'+t+'.jpg';
     else if(k==='pdf')ok=vOn&&!wOn&&!img.hidden&&S(img)==='muestras/d/'+t+'-pdf.jpg';
     else if(k==='video')ok=vOn&&!wOn&&!vid.hidden&&S(vid)==='muestras/d/'+t+'.mp4';
     else if(k==='videol')ok=vOn&&!wOn&&!vid.hidden&&S(vid)==='muestras/d/'+t+'-video.mp4';
     else if(k==='web')ok=wOn&&!vOn&&fr===(d.demo||'muestras/d/'+t+'.html');
     else if(k==='premium'||k==='holo')ok=wOn&&!vOn&&!!fr&&fr===(d.pal?'demos/comunion/':d.demo||'muestras/d/'+t+'.html')&&!/\.(jpe?g|png|mp4)$/.test(fr);
     else ok=false;
     if(!ok)out.push(d.n+' ('+d.ev+'): "Ver" de '+b.closest('.fmt').querySelector('h3').textContent+' no abre lo que corresponde ('+(wOn?'web '+fr:vOn?(img.hidden?'video '+S(vid):'imagen '+S(img)):'nada')+')');
     if(wOn)abiertas.push(fr)}
    V.cerrar()}
   return{out,abiertas}});
  vr.out.forEach(x=>mal('Catálogo',x));
  for(const u of new Set(vr.abiertas))if(!EX(u.replace(/\/$/,'/index.html')))mal('Catálogo','"Ver" abre una web que no existe: '+u);
  console.log('Botones "Ver" probados: '+vr.abiertas.length+' webs y todos los formatos de '+(await page.evaluate(()=>DISENOS.length))+' diseños')}
 // ---------- panel ----------
 await page.goto(URL+'panel/');await page.waitForTimeout(3000);
 const P=await page.evaluate(()=>({t:TEMPLATES.map(t=>({id:t.id,ev:t.ev,photo:!!t.photo,kind:t.kind,d:t.d,noText:!!t.noText,datos:!!t.datos})),g:typeof TPL_G!=='undefined'?TPL_G:{},open:[...document.querySelectorAll('details[open]')].map(d=>d.id||d.className)}));
 if(P.open.length)mal('Panel','pestañas abiertas al iniciar: '+P.open.join(', '));
 for(const t of P.t){const d=t.d||{};
  if(usados.has(t.id)){if(t.noText&&!t.datos)mal('Plantilla '+t.id,'el JPG/PDF/video no muestra los datos (fecha, hora y lugar)');
   if(!t.noText&&!(d.fecha&&d.hora&&d.lugar))mal('Plantilla '+t.id,'le falta fecha, hora o lugar en el JPG/PDF/video')}
  if(t.photo)mal('Plantilla '+t.id,'usa foto de personas por defecto');
  if(d.padres)mal('Plantilla '+t.id,'tiene nombres de padres');
  if(P.g[t.id]==='todos'&&!t.noText&&d.nombre!=='Nombre')mal('Plantilla '+t.id,'es neutra y su nombre de ejemplo es "'+d.nombre+'" (debe ser "Nombre")');
 }
 // códigos cortos (codigos.js): únicos, uno por diseño, y el link directo #CODIGO abre ese diseño
 {await page.goto(URL);await page.waitForTimeout(1500);const k=await page.evaluate(()=>{const c=window.DIGI_CODIGOS||{};const v=Object.values(c);const r=[];
   if(new Set(v).size!==v.length)r.push('hay dos códigos para el mismo diseño');DISENOS.forEach(d=>{if(!digiCod(d))r.push(d.n+' no tiene código')});
   Object.keys(c).forEach(x=>{if(!/^[A-Z]{2}-\d{2,3}$/.test(x))r.push('código mal escrito: '+x)});return r});k.forEach(x=>mal('Códigos',x));
  const c1=await page.evaluate(()=>Object.keys(window.DIGI_CODIGOS)[5]);await page.goto(URL+'#'+c1);await page.waitForTimeout(1800);
  if(!(await page.evaluate(()=>!!document.querySelector('.card.hl'))))mal('Catálogo','el link directo #'+c1+' no muestra el diseño');}
 // precios: el panel cobra lo mismo que muestra el catálogo, y el pedido pegado marca los formatos correctos
 {const cp=await (async()=>{await page.goto(URL);await page.waitForTimeout(1500);return page.evaluate(()=>PRECIOS)})();
  await page.goto(URL+'panel/');await page.waitForTimeout(2500);
  const pp=await page.evaluate(()=>({p:PRODUCTS_DEF,f:formatosDe('Lo quiero en: Imagen JPG, PDF interactivo, Imagen animada, Web Premium'),a:formatosDe('Lo quiero en: Imagen animada'),g:formatosDe('Lo quiero en: Invitación web')}));
  const MAPA={tarjeta:'imagen',pdf:'pdf',video:'video',videol:'videol',web:'web',webp:'premium'};
  for(const x of pp.p){const k=MAPA[x.id];if(!k)continue;
   if(!cp.normal[k]||cp.normal[k][1]!==x.now||cp.normal[k][0]!==x.old)mal('Precios',x.n+' (resto de eventos): panel '+x.now+'/'+x.old+' y catálogo '+(cp.normal[k]||[]).slice().reverse().join('/'));
   if(!cp.gala[k]||cp.gala[k][1]!==x.nowG||cp.gala[k][0]!==x.oldG)mal('Precios',x.n+' (bodas y 15): panel '+x.nowG+'/'+x.oldG+' y catálogo '+(cp.gala[k]||[]).slice().reverse().join('/'))}
  if(JSON.stringify(pp.f)!==JSON.stringify(['tarjeta','video','pdf','webp']))mal('Panel','al pegar el pedido no marca bien los formatos: '+JSON.stringify(pp.f));
  {await page.goto(URL);await page.waitForTimeout(1200);const fx=await page.evaluate(()=>({i:digiFmts('Infantiles').map(f=>f.k),b:digiFmts('Bodas').map(f=>f.k),q:digiFmts('15 años').map(f=>f.k)}));if(fx.i.includes('holo')||fx.b.includes('holo'))mal('Catálogo','ofrece Web Gala en un diseño que no es Gala');await page.goto(URL+'panel/');await page.waitForTimeout(2500);}
  if(JSON.stringify(pp.a)!==JSON.stringify(['video']))mal('Panel','al pegar un pedido de "Imagen animada" no marca solo la imagen animada: '+JSON.stringify(pp.a));
  {const c=R('index.html'),pn=R('panel/index.html');if(/Video animado/.test(c+pn))mal('Formatos','vuelve a decir "Video animado": ahora se llama "Imagen animada" (Sandra 29/11)');if(/Video · Próximamente|Próximamente<\/span><b>Video/.test(c))mal('Catálogo','todavía dice "Video · Próximamente": el Video ya está a la venta (Sandra 3/12)');if(!/k:'videol',n:'Video'/.test(c)||!/id:'videol'/.test(pn))mal('Formatos','falta el formato Video (45 s con música) en el catálogo o en el panel')}
  if(JSON.stringify(pp.g)!==JSON.stringify(['web']))mal('Panel','al pegar un pedido de web común no marca "Web Clásica"');}
 {const sv=(R('panel/sw.js').match(/const V='([^']+)'/)||[])[1],pv=(R('panel/index.html').match(/const PANEL_V='([^']+)'/)||[])[1];if(!sv||sv!==pv)mal('Panel','la versión del panel ('+pv+') no coincide con la del service worker ('+sv+')')}
 if(!/const card=false/.test(R('panel/index.html')))mal('Panel','los diseños vuelven a tener recuadro de vidrio esmerilado');
 {const c=R('index.html');if(!/addEventListener\('contextmenu'/.test(c)||!/class="wmk" id="vBox"/.test(c)||!/class="wmk" data-fmt/.test(c)||!/-webkit-touch-callout:none/.test(c))mal('Catálogo','las muestras se pueden descargar');if(/sello-(top|bot|diam)\.png|\.wmk::(before|after)|\.media::before/.test(c))mal('Catálogo','volvió el marco de muestra (Sandra lo sacó el 28/11: ocupaba mucho espacio y tapaba botones)')}
 // ---------- NUNCA la provincia de origen (Sandra 4/12: se vende 100% online a todo el país) ----------
 {const SJ=new RegExp('San'+'[\\s+_-]*(%20)?'+'Juan','i');const walk=d=>fs.readdirSync(path.join(ROOT,d),{withFileTypes:true}).flatMap(e=>{const r=d?d+'/'+e.name:e.name;if(e.isDirectory())return /^(\.git|node_modules|i)$/.test(r)?[]:walk(r);return /\.(html|js|json|md|txt|css)$/.test(e.name)?[r]:[]});
  for(const f of walk(''))if(SJ.test(R(f).replace(/data:[a-z]+\/[a-z0-9.+-]+;base64,[A-Za-z0-9+\/=]+/g,'')))mal(f,'dice "'+'San'+' Juan'+'" (usar dirección neutra sin ciudad, ej. Av. Libertador 1234)')}
 // ---------- archivos: dorado, Floot, padres ----------
 const html=['index.html','panel/index.html','panel/web-inv.js',...fs.readdirSync(path.join(ROOT,'demos')).map(d=>'demos/'+d+'/index.html'),...fs.readdirSync(path.join(ROOT,'muestras/d')).filter(f=>f.endsWith('.html')).map(f=>'muestras/d/'+f)];
 for(const f of html){const s=R(f).replace(/data:[a-z]+\/[a-z0-9.+-]+;base64,[A-Za-z0-9+\/=]+/g,'');
  if(COBRE.test(s)&&!/demos\/comunion\//.test(f))mal(f,'usa el dorado cobrizo viejo ('+COBRE.exec(s)[0]+')');
  if(/Siempre Viva|Calle cualquiera|Cualquier lugar/i.test(s))mal(f,'tiene una dirección de relleno o de una serie (usar Av. Libertador 1234)');
  if(/floot/i.test(s)&&!/panel\/index\.html/.test(f))mal(f,'tiene un link o mención a Floot');
  if(PADRES.test(s)&&!DEMO_PADRES_OK.test(f))mal(f,'tiene nombres de padres');
  const TAL_CUAL=/demos\/(infantiles-vi-gamer|infantiles-vii-arcade|comunion)\//.test(f); // Sandra pidió subirla sin cambiarle nada (28/11)
  if(!TAL_CUAL&&/class="rays"|#cover \.rays|repeating-conic-gradient\(from/.test(s))mal(f,'tiene el efecto de rayos que giran (a Sandra no le gusta)');
  if(/^(demos|muestras)/.test(f)&&!/<!--WM-->/.test(s))mal(f,'falta el bloqueo de botones de muestra (sello WM)');
  if(/^(demos|muestras)/.test(f)&&!/id="digiProt">[\s\S]*id="digiSeal"[\s\S]*sello-bot\.png[\s\S]*<!--\/WM-->/.test(s))mal(f,'la muestra no tiene el logo MUESTRA al final ni el bloqueo de descarga');if(/^(demos|muestras)/.test(f)&&/id="digiMark"|digiBand/.test(s))mal(f,'volvió el marco de muestra en la web (Sandra lo sacó el 28/11)');
  if(/^(demos|muestras)/.test(f)&&!/<a id="digiSeal" href="https:\/\/digiinvitaciones\.github\.io\/digiinvitaciones\/"/.test(s))mal(f,'el logo MUESTRA del final no lleva al catálogo de venta (correr node control/aplicar-sello.js)');
  if(!TAL_CUAL&&/^(demos|muestras)/.test(f)&&!/IntersectionObserver/.test(s))mal(f,'no tiene efectos al deslizar');
  if(/^muestras/.test(f)){if(!/class="reveal end"/.test(s))mal(f,'no tiene cierre/despedida');
   const ic=s.indexOf('class="cal"'),ia=s.indexOf('Agendar en mi calendario');if(ic>0&&ia>0&&ia<ic)mal(f,'el botón Agendar no está debajo del calendario')}
 }
 // ---------- páginas web en el navegador ----------
 const webs=[...fs.readdirSync(path.join(ROOT,'demos')).map(d=>'demos/'+d+'/'),...[...usados].map(t=>'muestras/d/'+t+'.html')];
 // tarjeta de cada web (para comparar colores) y control de que el sello no tape textos
 const cardOf={};for(const e of D){const im=/img:'([^']+)'/.exec(e)[1],dm=(/demo:'(demos\/[^']+)'/.exec(e)||[])[1];if(dm)cardOf[dm]=im}for(const t of usados)cardOf['muestras/d/'+t+'.html']='img/t-'+t+'.jpg';
 const colores=[];const os=require('os');
 for(const w of webs){const p=await b.newPage({viewport:{width:360,height:740}});const pe=[];p.on('pageerror',e=>pe.push(e.message));
  await p.goto(URL+w);await p.waitForTimeout(2500);
  const nm=await p.evaluate(()=>{const n=document.getElementById('nm');return n?n.scrollWidth-n.parentNode.clientWidth:-1});
  if(nm>4)mal(w,'el nombre de la portada se corta');
  // nombres LARGOS (Sandra 2/12): en celular de 360 px el nombre completo tiene que entrar, sin cortarse ni salirse de la pantalla
  {const ln=await p.evaluate(async()=>{const el=document.getElementById('nm')||document.querySelector('.nameh')||document.querySelector('.nm')||document.querySelector('.names')||document.querySelector('.name')||document.querySelector('h1');if(!el)return{sin:1};
    for(const N of ['Maximiliano Alejandro','Ana Paula y Juan Sebastián Fernández']){document.querySelectorAll('#nm,.js-first,.nm,.nm2,.nameh,.name,.names,h1.name').forEach(e=>{if(!e.children.length)e.textContent=N});if(!el.children.length)el.textContent=N;dispatchEvent(new Event('resize'));await new Promise(r=>setTimeout(r,1800));
     const rg=document.createRange();rg.selectNodeContents(el);const t=rg.getBoundingClientRect();let clip=false,a=el.parentElement;while(a&&a!==document.documentElement){if(/hidden|clip/.test(getComputedStyle(a).overflowX)){const r=a.getBoundingClientRect();if(r.width&&(t.left<r.left-1||t.right>r.right+1))clip=true}a=a.parentElement}
     if(t.left<0||t.right>innerWidth||clip)return{N,l:Math.round(t.left),r:Math.round(t.right),clip}}return{}});
   if(ln.N)mal(w,'con un nombre largo ("'+ln.N+'") la portada lo corta o lo saca de la pantalla ('+ln.l+'–'+ln.r+(ln.clip?', recortado':'')+')')}
  {const sl=await p.evaluate(()=>{const a=document.getElementById('digiSeal');if(!a||a.tagName!=='A')return 'no es link';return a.href});if(!/^https:\/\/digiinvitaciones\.github\.io\/digiinvitaciones\/?$/.test(sl))mal(w,'el logo MUESTRA no lleva al catálogo ('+sl+')');
   const pd=await p.evaluate(()=>{const a=document.getElementById('digiSeal');if(!a)return null;let bloqueado=null;const h=e=>{bloqueado=e.defaultPrevented;e.preventDefault()};document.addEventListener('click',h,false);const ev=new MouseEvent('click',{bubbles:true,cancelable:true});a.dispatchEvent(ev);document.removeEventListener('click',h,false);return bloqueado});if(pd===true)mal(w,'el sello MUESTRA muestra "es una muestra" en vez de abrir el catálogo')}
  if(!/digi-nombres-fit/.test(await p.content()))mal(w,'falta el ajuste de nombres largos (correr node control/aplicar-nombres.js)');
  await p.evaluate(()=>{const o=[...document.querySelectorAll('button,a')].find(x=>x.offsetParent&&/abrir|tocá|ver invitación/i.test(x.textContent));if(o)o.click()});await p.waitForTimeout(3500);
  const r=await p.evaluate(()=>{const v=e=>e.offsetParent!==null;return{open:[...document.querySelectorAll('details[open],.acc.open,[aria-expanded="true"]')].filter(v).map(e=>e.textContent.trim().slice(0,25)),
   fotos:[...document.querySelectorAll('img')].filter(i=>v(i)&&i.naturalWidth>200&&!/card/.test(i.className)&&!i.closest('[data-ilustracion]')&&/jpe?g/.test(i.src.slice(0,30))).map(i=>i.alt||i.className||'img')}});
  if(r.open.length)mal(w,'pestañas abiertas al iniciar: '+r.open.join(' / '));
  const OK_ILU={'demos/baby-shower-ii/':1};if(r.fotos.length&&!OK_ILU[w])mal(w,'muestra '+r.fotos.length+' foto(s): revisar que no sean de personas ('+r.fotos.join(', ')+')');
  // aire: cada sección ocupa casi una pantalla (una idea por pantalla) y nada desborda
  {const ai=await p.evaluate(()=>{const ss=[...document.querySelectorAll('section')].filter(s=>!(s.parentElement&&s.parentElement.closest('section'))&&s.offsetParent!==null&&s.getBoundingClientRect().height>40);
    const chicas=ss.filter(s=>s.offsetHeight<innerHeight*.8).map(s=>(s.className||s.id||'section')+'');
    const des=[...document.querySelectorAll('section *')].filter(e=>!e.children.length&&e.textContent.trim()&&e.offsetParent!==null&&e.clientWidth>0&&e.scrollWidth>e.clientWidth+2&&getComputedStyle(e).overflow!=='hidden'&&(()=>{const r=document.createRange();r.selectNodeContents(e);const t=r.getBoundingClientRect(),b=e.getBoundingClientRect(),cs=getComputedStyle(e);return t.right>b.right-parseFloat(cs.paddingRight)+3||t.left<b.left+parseFloat(cs.paddingLeft)-3||t.right>innerWidth+1||t.left<-1})()).map(e=>e.textContent.trim().slice(0,20));
    return{n:ss.length,chicas,des,aire:!!document.getElementById('digiAire')}});
   if(!ai.aire&&ai.chicas.length&&!/infantiles-vi-gamer|infantiles-vii-arcade|comunion/.test(w))mal(w,'no tiene el aire entre secciones (control/aire.html)');
   else if(ai.chicas.length&&!/infantiles-vi-gamer|infantiles-vii-arcade|comunion/.test(w))mal(w,ai.chicas.length+' sección(es) amontonadas, más bajas que una pantalla: '+ai.chicas.slice(0,2).join(', '));
   if(ai.des.length)mal(w,'texto o número que desborda: '+ai.des.slice(0,3).join(' / '))}
  // el sello no tapa ningún texto (se mira en 3 alturas de la página)
  for(const f of [.25,.55,.85]){await p.evaluate(f=>scrollTo(0,(document.documentElement.scrollHeight-innerHeight)*f),f);await p.waitForTimeout(700);
   const fnTap=()=>{const m=document.getElementById('digiSeal');if(!m)return[];const R=[m.getBoundingClientRect()];const out=[];
    const tw=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;while(n=tw.nextNode()){if(!n.textContent.trim()||n.parentElement.closest('#digiMark,#digiSeal,script,style'))continue;const cs=getComputedStyle(n.parentElement);if(cs.visibility==='hidden')continue;{let a=n.parentElement,op=1;while(a&&a!==document.documentElement){op*=parseFloat(getComputedStyle(a).opacity);a=a.parentElement}if(op<.05)continue}
     const rg=document.createRange();rg.selectNodeContents(n);for(const q of rg.getClientRects()){if(q.width<2||q.bottom<0||q.top>innerHeight)continue;if(R.some(r=>q.left<r.right-1&&q.right>r.left+1&&q.top<r.bottom-1&&q.bottom>r.top+1))out.push(n.textContent.trim().slice(0,30))}}return out};const tap=await p.evaluate(fnTap);
   let tap2=[];if(tap.length){await p.waitForTimeout(1500);tap2=await p.evaluate(fnTap)}const tapF=tap.filter(t=>tap2.includes(t));
   if(tapF.length){mal(w,'el sello de muestra tapa el texto: '+tapF[0]);break}}
  // colores de la web comparados con la tarjeta del catálogo
  if(cardOf[w]&&EX(cardOf[w])&&!/xv-mariposas/.test(w)/* web de Sandra con modo claro y oscuro: la tarjeta copia el modo oscuro del celu (4/12) */){const sh=[];for(const f of [.2,.5,.8]){await p.evaluate(f=>scrollTo(0,(document.documentElement.scrollHeight-innerHeight)*f),f);await p.waitForTimeout(900);const fp=path.join(os.tmpdir(),'rv-'+colores.length+'-'+f+'.png');await p.screenshot({path:fp});sh.push(fp)}colores.push({w,card:path.join(ROOT,cardOf[w]),sh})}
  if(pe.length)mal(w,'error en la página: '+pe[0]);await p.close()}
 // colores: la web tiene que tener la misma paleta que su tarjeta (pedido de Sandra 28/11)
 if(colores.length){const jf=path.join(os.tmpdir(),'rv-colores.json');fs.writeFileSync(jf,JSON.stringify(colores));
  const out=require('child_process').execFileSync('python3',[path.join(__dirname,'colores.py'),jf]).toString().trim();
  if(process.env.COLORES)console.log(out);
  for(const l of out.split('\n').filter(Boolean)){const [w,de]=l.split('\t');if(+de>LIM_COLOR)mal(w,'la web tiene otros colores que su tarjeta del catálogo (diferencia '+(+de).toFixed(0)+', máximo '+LIM_COLOR+')')}}
 // ---------- pedidos de punta a punta: cada diseño y cada combinación de formatos, del catálogo al panel ----------
 // ---------- demos del catálogo: nunca mostrar el panel editor ni datos privados (Sandra 3/12) ----------
 {const p=await b.newPage({viewport:{width:390,height:800}});const p2=await b.newPage({viewport:{width:1280,height:800}});
  for(const d of fs.readdirSync(path.join(ROOT,'demos'))){if(!EX('demos/'+d+'/index.html'))continue;
   for(const q of [p,p2]){await q.goto(URL+'demos/'+d+'/');await q.waitForTimeout(900);
    const v=await q.evaluate(()=>{const vis=e=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e);return r.width>0&&r.height>0&&s.visibility!=='hidden'&&s.display!=='none'};
     const t=[...document.querySelectorAll('h1,h2,h3,button,b,span,label')].filter(e=>vis(e)&&/^(Panel editor|Tu cuenta|Aprobá y pagá|Extra · Save the date|EDITAR|Editar)$/.test(e.textContent.trim())).map(e=>e.textContent.trim());
     ['aside#panel','section#panel','#pnl','#pbtn','.tabs','.seg'].forEach(s=>{const e=document.querySelector(s);if(e&&vis(e))t.push(s)});return t});
    if(v.length)mal('Demo '+d,'se ve el panel editor o datos privados en el catálogo ('+v.slice(0,3).join(', ')+')')
    if(await q.evaluate(()=>document.documentElement.scrollWidth>innerWidth+2))mal('Demo '+d,'se corre de costado (barra lateral) en '+(q===p?'celular':'computadora'))}}
  await p.close();await p2.close()}
 {const f=await require('./webs-infantiles.js')(URL);f.forEach(x=>fallas.push(x))}
 {const f=await require('./programa.js')(URL);f.forEach(x=>fallas.push(x))}
 {const f=await require('./calidad.js')(URL);f.forEach(x=>fallas.push(x))}
 {const f=await require('./mensajes.js')(URL);f.forEach(x=>fallas.push(x))}
 {const os=require('os'),{borrarVencidas}=require('./borrar-vencidas.js');const t=fs.mkdtempSync(path.join(os.tmpdir(),'digi-'));
  const mk=(n,v)=>{fs.mkdirSync(path.join(t,n));fs.writeFileSync(path.join(t,n,'index.html'),'<html><head><meta name="digi-vence" content="'+v+'"></head></html>')};mk('vieja','2026-01-10');mk('nueva','2027-03-01');
  const b=borrarVencidas(t,'2026-11-28');if(b.join()!=='vieja'||!fs.existsSync(path.join(t,'nueva')))fallas.push('Webs de clientes: el borrado automático a los 3 meses no funciona bien');fs.rmSync(t,{recursive:true,force:true});
  const cat=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8'),pan=fs.readFileSync(path.join(__dirname,'..','panel','index.html'),'utf8');
  if(!/hasta 3 meses después del evento/.test(cat))fallas.push('Catálogo: falta aclarar que la web queda online hasta 3 meses después del evento');
  if(!/id="exPubWeb"/.test(pan)||!/digi-vence/.test(pan))fallas.push('Panel: falta el botón "Publicar la web y copiar el link" con fecha de vencimiento');
  if(!fs.existsSync(path.join(__dirname,'..','.github','workflows','borrar-vencidas.yml')))fallas.push('Falta la tarea diaria que borra las webs vencidas')}
 // texto sobre zona limpia (Sandra 6/12): ninguna letra encima de dibujos, nubes, ondas, cunas o brillos (control/texto-limpio.js)
 {  const rs=await require('./texto-limpio.js')(path.join(__dirname,'..'));rs.filter(r=>r.pct>=r.lim).forEach(r=>fallas.push('Plantilla '+r.id+': texto encimado sobre el dibujo cerca de '+r.zonas.join(', ')+' del alto'))}
 if(!process.env.SIN_PEDIDOS){const r=await require('./pedidos.js')(URL);r.fallas.forEach(f=>fallas.push(f));console.log('Pedidos probados del catálogo al panel: '+r.total)}
 await b.close();
 console.log(fallas.length?fallas.join('\n')+`\n\n${fallas.length} cosa(s) para corregir.`:'✓ Todo cumple la lista de control.');
 process.exit(fallas.length?1:0)})();
