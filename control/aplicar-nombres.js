// Pone (o actualiza) el ajuste universal de nombres en TODAS las webs: muestras, demos, panel (exportWeb). Se puede correr las veces que haga falta.
// Uso: node control/aplicar-nombres.js [archivos extra .html]
const fs=require('fs'),path=require('path');const ROOT=path.resolve(__dirname,'..');
const src=fs.readFileSync(path.join(__dirname,'nombres-fit.js'),'utf8').trim();
const TAG='<script id="digi-nombres-fit">'+src+'<\/script>';
const RE=/<script id="digi-nombres-fit">[\s\S]*?<\/script>/;
const lista=[];
for(const d of ['muestras/d','muestras/f'])if(fs.existsSync(path.join(ROOT,d)))fs.readdirSync(path.join(ROOT,d)).filter(f=>f.endsWith('.html')).forEach(f=>lista.push(path.join(ROOT,d,f)));
if(fs.existsSync(path.join(ROOT,'demos')))fs.readdirSync(path.join(ROOT,'demos')).forEach(d=>{const f=path.join(ROOT,'demos',d,'index.html');if(fs.existsSync(f))lista.push(f)});
process.argv.slice(2).forEach(f=>lista.push(path.resolve(f)));
let n=0;for(const f of lista){let h=fs.readFileSync(f,'utf8');const nuevo=RE.test(h)?h.replace(RE,()=>TAG):h.replace(/<\/body>(?![\s\S]*<\/body>)/,()=>TAG+'</body>');if(nuevo!==h){fs.writeFileSync(f,nuevo);n++}}
// panel: exportWeb (web-inv.js) agrega lo mismo al final de cada web que arma
const wi=path.join(ROOT,'panel/web-inv.js');let w=fs.readFileSync(wi,'utf8');
const lit='const NOMBRES_FIT='+JSON.stringify(TAG)+';';
if(/const NOMBRES_FIT=.*;\n/.test(w))w=w.replace(/const NOMBRES_FIT=.*;\n/,()=>lit+'\n');else w=w.replace('async function toDataUrl',()=>lit+'\nasync function toDataUrl');
w=w.replace(/rsvpHook\(d,title\)\+fitJs\(d\.tamNombre\)(\+NOMBRES_FIT)?\+'<\/body>'/,"rsvpHook(d,title)+fitJs(d.tamNombre)+NOMBRES_FIT+'</body>'");
fs.writeFileSync(wi,w);
console.log('webs actualizadas:',n,'de',lista.length);
