// Control "texto sobre zona limpia" (Sandra 6/12): ningún texto de la tarjeta (JPG, PDF portada, animada, video) puede quedar
// encima de dibujos, nubes, ondas, cunas, estrellas o brillos. Compara el fondo solo con la tarjeta completa:
// donde hay letras, el fondo (con un margen de aire) tiene que ser liso.
// Plantillas con destellos/burbujas chicas del fondo cerca de la letra (tpl.destellos, vistas por Sandra 6/12): tope 3.5% en vez de 0.8%.
// Uso: node control/texto-limpio.js [repo] [ids...]   ·   sale con error si alguna plantilla falla.
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
module.exports=async function textoLimpio(repo='.',only=[]){
 const R=path.resolve(repo);const b=await chromium.launch();const p=await b.newPage({viewport:{width:1200,height:900}});
 await p.route('http://local/**',r=>{const u=new URL(r.request().url());let f=R+decodeURIComponent(u.pathname);if(f.endsWith('/'))f+='index.html';if(fs.existsSync(f))r.fulfill({path:f});else r.fulfill({status:404,body:''})});
 await require('./fuentes-locales.js')(p,process.env.FUENTES);
 await p.goto('http://local/panel/',{waitUntil:'networkidle'});await p.waitForTimeout(1200);
 await p.evaluate(async()=>{await document.fonts.ready;await Promise.all(['Great Vibes','Pinyon Script','Fredoka','Cormorant Garamond','Montserrat','Allura','Playfair Display'].map(f=>document.fonts.load('40px "'+f+'"').catch(()=>0)))});
 if(process.env.DBG)await p.evaluate(()=>window.__DBG=1);
 const ids=only.length?only:await p.evaluate(()=>TEMPLATES.filter(t=>t.img&&t.zone).map(t=>t.id));
 const res=[];
 for(const id of ids){
  const r=await p.evaluate(async id=>{state.foto=null;state.touched=false;selectTpl(id);await new Promise(ok=>setTimeout(ok,60));
   const tpl=curTpl(),d=state.data,wm=window.__WM;window.__WM=null;
   const A=document.createElement('canvas');A.width=W;A.height=H;const a=A.getContext('2d');a.save();drawBackground(a,tpl,d,null);a.restore();if(tpl.over&&typeof W18!=='undefined'&&W18[tpl.id]&&W18[tpl.id].grad)web18Grad(a,W18[tpl.id]);/* el degradé oscuro es fondo, no letra */
   const B=document.createElement('canvas');B.width=W;B.height=H;render(B.getContext('2d'),tpl,d,null);window.__WM=wm;
   const s=4,w=Math.floor(W/s),h=Math.floor(H/s);const sm=c=>{const k=document.createElement('canvas');k.width=w;k.height=h;const x=k.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(c,0,0,w,h);return x.getImageData(0,0,w,h).data};
   const da=sm(A),db=sm(B);const L=new Float32Array(w*h),T=new Uint8Array(w*h);
   for(let i=0;i<w*h;i++){const j=i*4;L[i]=.299*da[j]+.587*da[j+1]+.114*da[j+2];T[i]=(Math.abs(da[j]-db[j])+Math.abs(da[j+1]-db[j+1])+Math.abs(da[j+2]-db[j+2]))>40?1:0}
   // "ocupado": bordes del dibujo (Sobel) en la escala reducida
   const G=new Float32Array(w*h);for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){const i=y*w+x;const gx=L[i-w+1]+2*L[i+1]+L[i+w+1]-L[i-w-1]-2*L[i-1]-L[i+w-1];const gy=L[i+w-1]+2*L[i+w]+L[i+w+1]-L[i-w-1]-2*L[i-w]-L[i-w+1];G[i]=Math.hypot(gx,gy)}
   // aire: margen de ~24 px alrededor de cada letra
   const M=6,D=new Uint8Array(w*h);for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(T[y*w+x])for(let dy=-M;dy<=M;dy++){const yy=y+dy;if(yy<0||yy>=h)continue;for(let dx=-M;dx<=M;dx++){const xx=x+dx;if(xx>=0&&xx<w)D[yy*w+xx]=1}}
   let n=0,bad=0,rows={};for(let i=0;i<w*h;i++)if(D[i]){n++;if(G[i]>70){bad++;const y=Math.floor(i/w);rows[Math.floor(y*s/H*20)]=(rows[Math.floor(y*s/H*20)]||0)+1}}
   const zonas=Object.entries(rows).filter(([k,v])=>v>=12).map(([k])=>Math.round(k*5)+'%');
   let dbg=null;if(window.__DBG){const C=document.createElement('canvas');C.width=w;C.height=h;const x=C.getContext('2d');x.drawImage(B,0,0,w,h);const im=x.getImageData(0,0,w,h);for(let i=0;i<w*h;i++)if(D[i]&&G[i]>70){im.data[i*4]=255;im.data[i*4+1]=0;im.data[i*4+2]=0}x.putImageData(im,0,0);dbg=C.toDataURL('image/png')}
   return{id,pct:n?bad/n*100:0,zonas,dbg,lim:tpl.destellos?3.5:0.8}},id);
  if(r.dbg){fs.writeFileSync(path.join(process.env.DBG,r.id+'.png'),Buffer.from(r.dbg.split(',')[1],'base64'))}delete r.dbg;res.push(r)}
 await b.close();return res};
if(require.main===module){const [repo='.',...ids]=process.argv.slice(2);module.exports(repo,ids).then(rs=>{let f=0;rs.forEach(r=>{const ok=r.pct<r.lim;if(!ok)f++;console.log((ok?'✓':'✗')+' '+r.id.padEnd(26)+r.pct.toFixed(2)+'%'+(ok?'':'  texto encimado cerca de: '+r.zonas.join(', ')))});console.log(f?f+' plantilla(s) con texto sobre dibujos.':'✓ Todo el texto está sobre zonas limpias.');process.exit(f?1:0)}).catch(e=>{console.error(e);process.exit(1)})}
