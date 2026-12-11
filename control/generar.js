// Genera JPG, PDF, video y web de muestra de cada plantilla del panel.
// Uso: python3 -m http.server 8811 &  y luego  node control/generar.js http://localhost:8811/panel/ . [ids...]
// Sin servidor: node control/generar.js local . [ids...]   ·   Solo PDF: SOLO=pdf node control/generar.js local .   ·   Solo imagen animada y video: SOLO=video
// PDF (28/11, opción B de Sandra): varias hojas; la vista previa <id>-pdf.jpg las muestra una debajo de la otra.
const {chromium}=require('playwright');const fs=require('fs');const {spawn}=require('child_process');
(async()=>{let [url,repo,...only]=process.argv.slice(2);const SOLO=process.env.SOLO||'';
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1200,height:900}});
if(url==='local'){const R=require('path').resolve(repo);await p.route('http://local/**',r=>{const u=new URL(r.request().url());let f=R+decodeURIComponent(u.pathname);if(f.endsWith('/'))f+='index.html';if(fs.existsSync(f))r.fulfill({path:f});else r.fulfill({status:404,body:''})});url='http://local/panel/'}
await p.goto(url,{waitUntil:'networkidle'});await p.waitForTimeout(1500);
await p.evaluate(async()=>{await document.fonts.ready;await Promise.all(['Yellowtail','Outfit','Anton','Great Vibes','Pinyon Script','Fredoka','Cormorant Garamond','Montserrat','Allura','Playfair Display'].map(f=>document.fonts.load('40px "'+f+'"').catch(()=>0)));
 window.__WM='soft';window.__CAP={};window.download=async(blob,name)=>{window.__CAP.blob=blob;window.__CAP.name=name};
 const O=window.jspdf.jsPDF;window.jspdf={...window.jspdf,jsPDF:function(...a){const q=new O(...a);const oa=q.addImage.bind(q);q.addImage=(d,...r)=>{(window.__CAP.pdfimgs=window.__CAP.pdfimgs||[]).push(d);return oa(d,...r)};return q}}});
const ids=only.length?only:await p.evaluate(()=>TEMPLATES.map(t=>t.id));
const b64=async(expr,arg)=>Buffer.from((await p.evaluate(expr,arg)).split(',')[1],'base64');
for(const id of ids){
 await p.evaluate(id=>{state.foto=null;state.touched=false;selectTpl(id)},id);
 if(SOLO!=='video'){
 const W=await p.evaluate(()=>{const c=fullCanvas();window.__C=c;window.__CAP.pdfimgs=[];return 1});
 if(!SOLO)fs.writeFileSync(`${repo}/muestras/d/${id}.jpg`,await b64(()=>window.__C.toDataURL('image/jpeg',.95)));
 if(!SOLO)fs.writeFileSync(`${repo}/img/t-${id}.jpg`,await b64(()=>{const c=document.createElement('canvas');c.width=540;c.height=960;const x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(window.__C,0,0,540,960);return c.toDataURL('image/jpeg',.86)}));
 // pdf
 await p.evaluate(()=>exportPdf());
 fs.writeFileSync(`${repo}/muestras/d/${id}.pdf`,await b64(()=>new Promise(ok=>{const r=new FileReader();r.onload=()=>ok(r.result);r.readAsDataURL(window.__CAP.blob)})));
 fs.writeFileSync(`${repo}/muestras/d/${id}-pdf.jpg`,await b64(()=>Promise.all(window.__CAP.pdfimgs.map(src=>new Promise(ok=>{const i=new Image();i.onload=()=>ok(i);i.onerror=()=>ok(null);i.src=src}))).then(ims=>{ims=ims.filter(Boolean);const w=540,g=18;const hs=ims.map(i=>Math.round(i.height*w/i.width));const c=document.createElement('canvas');c.width=w;c.height=hs.reduce((a,h)=>a+h,0)+g*(ims.length-1);const x=c.getContext('2d');x.fillStyle='#0b0a09';x.fillRect(0,0,c.width,c.height);let y=0;ims.forEach((i,k)=>{x.drawImage(i,0,y,w,hs[k]);y+=hs[k]+g});return c.toDataURL('image/jpeg',.84)})));
 if(SOLO==='pdf'){console.log('ok pdf',id);continue}
 // web
 await p.evaluate(()=>exportWeb());
 let html=await p.evaluate(()=>window.__CAP.blob.text());
 html=html.replace(/<!--WM-->[\s\S]*?<!--\/WM-->/g,'');
 const WM=fs.readFileSync(__dirname+'/wm.html','utf8').trim();
 const FIT='<script id="digi-nombres-fit">'+fs.readFileSync(__dirname+'/nombres-fit.js','utf8').trim()+'<\/script>';
 html=html.replace(/<script id="digi-nombres-fit">[\s\S]*?<\/script>/,'');
 html=html.replace(/<\/body>\s*<\/html>\s*$/i,()=>WM+FIT+'</body></html>');
 if(!html.includes('digiWM'))html+=WM;
 fs.writeFileSync(`${repo}/muestras/d/${id}.html`,html);if(SOLO==="web"){console.log("ok web",id);continue}
 }
 // imagen animada (10 s, como siempre): cuadros fijos a 30 fps
 {const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-c:v','libx264','-pix_fmt','yuv420p','-preset','medium','-crf','24','-movflags','+faststart',`${repo}/muestras/d/${id}.mp4`]);
 const fin=new Promise(ok=>ff.on('close',ok));
 await p.evaluate(()=>{const c=document.createElement('canvas');c.width=540;c.height=960;window.__V=c});
 for(let f=0;f<300;f++){const buf=await b64(f=>{const c=window.__V,x=c.getContext('2d'),t=f/30,S=540/W;x.setTransform(S,0,0,S,0,0);x.clearRect(0,0,W,H);render(x,curTpl(),state.data,t);sparkles(x,t,curTpl());return c.toDataURL('image/jpeg',.9)},f);if(!ff.stdin.write(buf))await new Promise(ok=>ff.stdin.once('drain',ok))}
 ff.stdin.end();await fin}
 // Video (formato aparte desde el 3/12, aprobado por Sandra): ~45 s con las escenas del PDF y piano suave (panel/musica-video.m4a)
 const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-',...(/^(xv|inf|boda|com)-|^web-(comunion|gamer|arcade|18-finca|18-azul|18-dorado)$/.test(id)?['-i',`${repo}/panel/musica-${/^inf-|^web-(gamer|arcade|18-finca|18-azul|18-dorado)$/.test(id)?'cumple':/^boda-/.test(id)?'boda':/comun|^com-/.test(id)?'comunion':'video'}.m4a`,'-map','0:v','-map','1:a','-c:a','copy','-shortest']:['-an']),'-c:v','libx264','-pix_fmt','yuv420p','-preset','medium','-crf','27','-movflags','+faststart',`${repo}/muestras/d/${id}-video.mp4`]);
 const fin=new Promise(ok=>ff.on('close',ok));
 const NF=await p.evaluate(()=>{const c=document.createElement('canvas');c.width=540;c.height=960;window.__V=c;window.__E=videoEscenas(curTpl(),state.data);return Math.ceil(window.__E.total*30)});
 for(let f=0;f<NF;f++){const buf=await b64(f=>{const c=window.__V,x=c.getContext('2d'),S=540/W;x.setTransform(S,0,0,S,0,0);videoFrame(x,window.__E,f/30);return c.toDataURL('image/jpeg',.9)},f);if(!ff.stdin.write(buf))await new Promise(ok=>ff.stdin.once('drain',ok))}
 ff.stdin.end();await fin;console.log('ok',id);
}
await b.close()})().catch(e=>{console.error(e);process.exit(1)});
