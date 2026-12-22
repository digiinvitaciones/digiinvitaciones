// Prueba con las letras reales cuando la red no deja bajar Google Fonts (21/12).
// Uso: FUENTES=/carpeta/con/node_modules/@fontsource node control/texto-limpio.js ...  (cada familia: carpeta "great-vibes", etc.)
const fs=require('fs');const path=require('path');
module.exports=async function(page,dir){
 if(!dir)return;
 await page.route(/fonts\.googleapis\.com\/css2?/,r=>{const u=new URL(r.request().url());const fam=u.searchParams.getAll('family').map(f=>f.split(':')[0].replace(/\+/g,' '));let css='';
  for(const f of fam){const slug=f.toLowerCase().replace(/ /g,'-');const base=path.join(dir,slug,'files');if(!fs.existsSync(base))continue;
   for(const file of fs.readdirSync(base)){const m=/^(.+)-latin-(\d+)-(normal|italic)\.woff2$/.exec(file);if(!m)continue;
    css+=`@font-face{font-family:'${f}';font-style:${m[3]};font-weight:${m[2]};src:url(data:font/woff2;base64,${fs.readFileSync(path.join(base,file)).toString('base64')}) format('woff2')}\n`}}
  r.fulfill({status:200,contentType:'text/css',body:css})});
 await page.route(/fonts\.gstatic\.com/,r=>r.fulfill({status:404,body:''}));
};
