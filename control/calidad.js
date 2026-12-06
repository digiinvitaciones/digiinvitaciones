// Control de calidad de diseño (6/12, Sandra): los mismos filtros del panel corren sobre cada diseño del catálogo,
// con sus datos de ejemplo y con un nombre largo: texto encimado, cortado, muy chico o sin contraste en la imagen,
// y nombre cortado o texto fuera de pantalla en la web (celular y computadora).
const {chromium}=require('playwright');
module.exports=async(URL)=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});const f=[];
 await p.goto(URL+'panel/');await p.waitForTimeout(2500);
 const img=await p.evaluate(()=>{const o=[];for(const t of allTpls()){for(const nom of [null,'María de los Ángeles y Juan Bautista']){selectTpl(t.id);state.blank=false;if(nom)state.data.nombre=nom;
   disenoImagen().filter(x=>x.n===2||!nom).forEach(x=>o.push(t.id+(nom?' (nombre largo)':'')+': '+x.txt))}}return o});
 img.forEach(x=>f.push('✗ Calidad imagen '+x));
 const ws=await p.evaluate(()=>WEBS.map(w=>w.id));
 for(const id of ws){const r=await p.evaluate(async id=>{selectWeb(id);state.blank=false;state.client.items=['web','webp','webh'];return (await disenoWeb()).map(x=>x.txt)},id);r.forEach(x=>f.push('✗ Calidad web '+id+': '+x))}
 await b.close();console.log('Control de calidad: '+ws.length+' webs y todas las imágenes del panel');return f};
