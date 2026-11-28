// Genera la web Premium de muestra (sobre, música y fotos) de cada boda con versión Premium.
// Uso: python3 -m http.server 8811 &  y luego  node control/generar-premium.js http://localhost:8811/panel/ . [ids...]
// Sin ids: rehace todas las muestras/d/*-premium.html que ya existen.
const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const [url,repo,...only]=process.argv.slice(2);
const ids=only.length?only:fs.readdirSync(repo+'/muestras/d').filter(f=>f.endsWith('-premium.html')).map(f=>f.replace('-premium.html',''));
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1200,height:900}});
await p.goto(url,{waitUntil:'networkidle'});await p.waitForTimeout(1500);
await p.evaluate(()=>{window.__CAP={};window.download=async(blob,name)=>{window.__CAP.blob=blob;window.__CAP.name=name}});
const WM=fs.readFileSync(__dirname+'/wm.html','utf8').trim();
for(const id of ids){
 await p.evaluate(id=>{state.foto=null;state.touched=false;selectTpl(id);state.data.premium=true},id);
 await p.evaluate(()=>exportWeb());
 let html=await p.evaluate(()=>window.__CAP.blob.text());
 html=html.replace(/<!--WM-->[\s\S]*?<!--\/WM-->/g,'').replace(/<\/body>\s*<\/html>\s*$/i,WM+'</body></html>');
 fs.writeFileSync(`${repo}/muestras/d/${id}-premium.html`,html);console.log('ok',id);
}
await b.close()})().catch(e=>{console.error(e);process.exit(1)});
