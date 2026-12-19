/* Genera panel/catalogo.js a partir de index.html (el catálogo): lista de diseños por evento, en el mismo orden, con nombre y código.
   Uso: servir la carpeta (python3 -m http.server 8765) y correr: node control/gen-catalogo.js
   El panel usa ese archivo para que el paso 2 sea igual al catálogo. Correrlo cada vez que cambie la lista de diseños del catálogo. */
const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();const p=await b.newPage();await p.goto('http://localhost:8765/index.html');await p.waitForTimeout(2500);
const o=await p.evaluate(()=>{const rk=d=>d.last?-1:d.prem?2:d.demo?1:0,r={};
EVENTOS.forEach(e=>{r[e]=DISENOS.filter(d=>d.ev===e).map((d,i)=>[d,i]).sort((a,b)=>rk(b[0])-rk(a[0])||a[1]-b[1]).map(x=>x[0]).map(d=>[digiCod(d),d.n,d.g||'',(d.demo||d.pal)?1:0])});return r});
fs.writeFileSync('panel/catalogo.js','/* GENERADO por control/gen-catalogo.js desde index.html. No editar a mano. [código, nombre, grupo, tiene web] */\nwindow.DIGI_CAT='+JSON.stringify(o)+';\n');
console.log(Object.entries(o).map(([k,v])=>k+': '+v.length).join(' | '));await b.close()})();
