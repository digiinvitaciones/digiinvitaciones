// Pone (o actualiza) el bloque del sello de muestra (control/wm.html) en TODAS las demos y muestras web. Se puede correr las veces que haga falta.
// El logo MUESTRA del final lleva al catálogo de venta (Sandra 3/12). Las webs reales del panel no lo llevan: el panel quita <!--WM-->…<!--/WM--> al entregar.
const fs=require('fs'),path=require('path');const ROOT=path.resolve(__dirname,'..');
const WM=fs.readFileSync(path.join(__dirname,'wm.html'),'utf8').trim();const RE=/<!--WM-->[\s\S]*?<!--\/WM-->/g;
const lista=[];
fs.readdirSync(path.join(ROOT,'demos')).forEach(d=>{const f=path.join(ROOT,'demos',d,'index.html');if(fs.existsSync(f))lista.push(f)});
fs.readdirSync(path.join(ROOT,'muestras/d')).filter(f=>f.endsWith('.html')).forEach(f=>lista.push(path.join(ROOT,'muestras/d',f)));
let n=0;for(const f of lista){const h=fs.readFileSync(f,'utf8');if(!RE.test(h)){RE.lastIndex=0;continue}RE.lastIndex=0;const nuevo=h.replace(RE,()=>WM);if(nuevo!==h){fs.writeFileSync(f,nuevo);n++}}
console.log('webs con el sello actualizado:',n,'de',lista.length);
