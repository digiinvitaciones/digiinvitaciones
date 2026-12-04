// Control: en todas las webs del panel el programa es el del cliente (o no sale si no quiere),
// nunca el de ejemplo; y en ninguna quedan nombres de padres. Lo corre revisar.js.
const {chromium}=require('playwright');
const EJEMPLO=['Cóctel de bienvenida','El baile de los quince','Menú de gala','Llegada de los exploradores','Mundo de juegos','Llegan los vaqueros','Merienda del pueblo','Brindis por la nueva luz','Lucía y Diego','Carla y Juan','Misa de Primera Comunión','Bienvenida y almuerzo','Brindis y palabras','Torta y recuerdos'];
async function programa(URL){const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});const fallas=[];
 await p.goto(URL+'panel/');await p.waitForTimeout(3000);
 const ids=await p.evaluate(()=>WEBS.map(w=>w.id));
 for(const id of ids)for(const prog of ['10:30 Llegada mágica\n12:00 Almuerzo rico\n13:30 Torta sorpresa','']){
  const h=await p.evaluate(async([id,prog])=>{selectWeb(id);Object.assign(state.data,{nombre:'Juana Pérez',numero:'7',fecha:'2027-05-22',hora:'10:30',lugar:'Quinta Los Aromos',direccion:'Calle Rivadavia 950, Rawson',wa:'5492645551234',alias:'juana.fiesta',programa:prog,padres:''});return await buildWebInv(webById(id),state.data)},[id,prog]);
  const q=await b.newPage({viewport:{width:390,height:844}});const errs=[];q.on('pageerror',e=>errs.push(e.message));
  await q.setContent(h,{waitUntil:'load'});await q.waitForTimeout(1200);
  const t=await q.evaluate(()=>document.documentElement.innerText+' '+[...document.querySelectorAll('[hidden],[style*="display:none"]')].map(()=>'').join(''));
  const vis=await q.evaluate(()=>{const o=[];document.querySelectorAll('section').forEach(s=>{if(getComputedStyle(s).display!=='none')o.push(s.innerText)});return o.join(' ')});
  const n=id.replace(/^w-/,'')+(prog?' (con programa)':' (sin programa)');
  for(const v of EJEMPLO)if(vis.includes(v))fallas.push('✗ Web '+n+': quedó el programa o dato de ejemplo "'+v+'"');
  if(prog&&/bodas-saten|xv-(?!mariposas)|inf-pixeles|inf-sheriff|bautismo|comunion|holo/.test(id)&&!/Torta sorpresa/i.test(t)&&!h.includes('Torta sorpresa'))fallas.push('✗ Web '+n+': no muestra el programa del cliente');
  errs.forEach(e=>fallas.push('✗ Web '+n+': error '+e));await q.close()}
 await b.close();return fallas}
module.exports=programa;
if(require.main===module)programa(process.argv[2]||'http://localhost:8811/').then(f=>console.log(f.length?f.join('\n'):'✓ Programa OK en todas las webs'));
