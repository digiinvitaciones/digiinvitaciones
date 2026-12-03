// Chequeo de CALIDAD de las webs (ver ESTRUCTURA-DE-DISENOS.md). No exige un diseño igual:
// solo que no falte contenido ni haya cortes. Las webs hechas por Sandra no se modifican por este informe.
// Uso, desde la carpeta del repo:  python3 -m http.server 8811 &   y   node control/estructura/revisar-estructura.js [filtro]
// Recorre todas las webs (demos/ y muestras/d/*.html) y lista qué le falta a cada una.
// Por ahora es un INFORME: no frena la publicación. Cuando Sandra apruebe aplicar la estructura a todo,
// se suma a control/revisar.js.
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
const ROOT=path.resolve(__dirname,'..','..');const URL='http://localhost:8811/';const filtro=process.argv[2]||'';
const R=p=>fs.readFileSync(path.join(ROOT,p),'utf8').replace(/data:[a-z]+\/[a-z0-9.+-]+;base64,[A-Za-z0-9+\/=]+/g,'');
// Reglas estáticas: [nombre, prueba que tiene que dar true]
const REGLAS=[
 ['cuenta regresiva',s=>/setInterval/.test(s)&&/d[ií]as/i.test(s)],
 ['botón Google Maps',s=>/google\.[a-z.]+\/maps|maps\.google|Google Maps/i.test(s)],
 ['botón Waze',s=>/waze/i.test(s)],
 ['Agendar en mi calendario',s=>/Agendar|Agregar al calendario/i.test(s)],
 ['confirmar asistencia',s=>/confirm/i.test(s)],
 ['cierre / despedida',s=>/reveal end|Te esperamos|Te espero|¡Gracias/i.test(s)],
 ['pie con link a DIGI INVITACIONES',s=>/digiinvitaciones\.github\.io\/digiinvitaciones/.test(s.replace(/<!--WM-->[\s\S]*?<!--\/WM-->/g,''))],
 ['efectos al deslizar',s=>/IntersectionObserver/.test(s)],
 ['respeta "reducir movimiento"',s=>/prefers-reduced-motion/.test(s)],
 ['sin rayos que giran',s=>!/class="rays"|repeating-conic-gradient\(from/.test(s)],
];
(async()=>{
 const webs=[...fs.readdirSync(path.join(ROOT,'demos')).map(d=>'demos/'+d+'/index.html'),
  ...fs.readdirSync(path.join(ROOT,'muestras/d')).filter(f=>f.endsWith('.html')).map(f=>'muestras/d/'+f)].filter(f=>f.includes(filtro)&&fs.existsSync(path.join(ROOT,f)));
 const b=await chromium.launch();const res=[];
 for(const f of webs){const s=R(f);const falta=REGLAS.filter(([,t])=>!t(s)).map(([n])=>n);
  // en el celu de Sandra con letra grande (260x560): nada desborda, nombre entero, acordeones cerrados
  const p=await b.newPage({viewport:{width:260,height:560}});
  try{await p.goto(URL+f.replace(/index\.html$/,''),{waitUntil:'load',timeout:20000});await p.waitForTimeout(1800);
   const r=await p.evaluate(()=>{const W=document.documentElement.clientWidth;const anchos=[...document.querySelectorAll('h1,h2,.nm,#nm,b,strong')].filter(e=>e.offsetParent&&e.scrollWidth>e.clientWidth+4&&getComputedStyle(e).overflow!=='visible').length;
    const foto=[...document.querySelectorAll('body *')].some(e=>e.offsetParent&&e.children.length===0&&/^\s*Tu foto/i.test(e.textContent));
    return{foto,desb:document.documentElement.scrollWidth>W+2,cortes:anchos,open:document.querySelectorAll('details[open]').length}});
   if(r.desb)falta.push('la página se corre de costado en 260 px');
   if(r.cortes)falta.push(r.cortes+' texto(s) cortados en 260 px');
   if(r.foto)falta.push('muestra un recuadro "Tu foto"');
   if(r.open)falta.push('acordeones abiertos al iniciar');
  }catch(e){falta.push('no abre: '+e.message.slice(0,60))}
  await p.close();res.push([f,falta])}
 await b.close();
 let ok=0;for(const [f,fa] of res){if(!fa.length){ok++;continue}console.log('✗ '+f+'\n   falta: '+fa.join(' · '))}
 console.log(`\n${ok} de ${res.length} webs cumplen la lista de calidad.`);
})();
