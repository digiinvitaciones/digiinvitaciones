/* ============ Webs de Sandra: JPG, animada, PDF y video con los datos del cliente (8/12/2026) ============
   Antes la imagen de estas webs traía el nombre y los datos de ejemplo pegados ("Mateo").
   Ahora la imagen es solo el dibujo (sin nombre, edad ni datos) y acá se escriben los del cliente,
   con la letra y el estilo de la web. Posiciones medidas sobre la portada real de la web (1080x1920). */
const WEB_TXT={
 'web-gamer':{font:'Anton',fin:3,
  main:{name:{x:184.5,y:392,w:711.1,fs:120},age:{x:493.2,y:697,w:93.5,h:94.2,fs:94.2},datos:{y:880.6,h:1038.5}},
  portada:{name:{x:184.5,y:911,w:711.1,fs:120},age:{x:493.2,y:1216,w:93.5,h:94.2,fs:94.2}},
  ink:'#ffffff',sub:'#cfc2ff',acc:'#ffe14a',dk:'#0e0730',end:'¡Te espero en la partida!'}};
const WT_IC={cal:['M3 8a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3z','M3 10h18M8 3v4M16 3v4'],clk:['M12 3a9 9 0 1 0 .01 0z','M12 7v5l3.5 2'],pin:['M12 22s7-6.6 7-12a7 7 0 1 0-14 0c0 5.4 7 12 7 12z']};
function wtIcono(x,k,cx,cy,s,col){x.save();x.translate(cx-s/2,cy-s/2);x.scale(s/24,s/24);x.strokeStyle=col;x.lineWidth=1.5;x.lineCap='round';x.lineJoin='round';WT_IC[k].forEach(p=>x.stroke(new Path2D(p)));if(k==='pin'){x.fillStyle=col;x.beginPath();x.arc(12,10,2.6,0,7);x.fill()}x.restore()}
function wtDatos(d,C){const f=parseDate(d.fecha);const cap=s=>s?s[0].toUpperCase()+s.slice(1):s;const ini=d.hora||'';let hora='';
  if(ini){const [h,m]=ini.split(':').map(Number);const fin=String(Math.min(23,(h||0)+(C.fin||3))).padStart(2,'0')+':'+String(m||0).padStart(2,'0');hora=ini+' a '+fin+' hs'}
  return {fecha:f?cap(DIAS[f.getDay()])+' '+f.getDate()+' de '+MESES[f.getMonth()]:'',hora,lugar:d.lugar||'',dir:d.direccion||''}}

/* ===== 18 años (10/12): JPG, animada, PDF y video de las 3 webs de 18 con los datos del cliente ===== */
const W18={
 'web-18-finca':{k18:1,kind:'finca',font:'Cormorant Garamond',ink:'#fff6dc',sub:'#f1e3b8',acc:'#f6dc94',end:'¡Te esperamos!',
  nameInk:'#27351d',nameGlow:'rgba(247,226,186,.9)',dateInk:'#4a3a14',kicker:'Te invito a celebrar mis',num:'18-finca-num',
  name:{y:405,w:900,fs:70,ls:.14},datos:{y:1260,h:600},grad:['rgba(30,45,22,0)','rgba(22,34,16,.93)',1000]},
 'web-18-azul':{k18:1,kind:'noche',font:'Montserrat',ink:'#e8f0ff',sub:'#9fb8e6',acc:'#8fb6ff',
  name:{y:1745,w:880,fs:104,font:'Anton',ls:.04,fill:['#ffffff','#9aa6bb','#eef2f8'],glow:'rgba(120,180,255,.95)'},datos:{y:1300,h:340},grad:['rgba(5,7,13,0)','rgba(5,7,13,.8)',1180]},
 'web-18-dorado':{k18:1,kind:'noche',font:'Montserrat',ink:'#fff3d0',sub:'#e6cd8a',acc:'#d6ae5a',
  name:{y:1745,w:880,fs:104,font:'Anton',ls:.04,fill:['#fbe7a6','#d6ae5a','#b8913f'],glow:'rgba(246,220,148,.7)'},datos:{y:1300,h:340}}};
/* Degradé oscuro bajo los datos (21/12): la letra queda sobre fondo liso y no sobre el dibujo/foto. Es parte del fondo. */
function web18Grad(x,C){if(!C.grad)return;const g=x.createLinearGradient(0,C.grad[2],0,H);g.addColorStop(0,C.grad[0]);g.addColorStop(.25,C.grad[1]);g.addColorStop(1,C.grad[1]);x.fillStyle=g;x.fillRect(0,C.grad[2],W,H-C.grad[2])}
function web18(x,tpl,d,t,cual,C){
 if(cual==='main')web18Grad(x,C);
 const ap=i=>{if(t==null)return 1;const st=.5+i*.4;return Math.max(0,Math.min(1,(t-st)/.9))};
 const nom=String(d.nombre||'').toUpperCase().trim();const D=wtDatos(d,{fin:3});
 x.save();x.textAlign='center';x.textBaseline='middle';
 if(C.kind==='finca'){
  {const a=ap(0);x.save();x.globalAlpha=a;x.font=`italic 500 50px "${C.font}"`;x.fillStyle='#4a3a1a';x.fillText(C.kicker,W/2,112);
   const im=IMGS[C.num];if(im){const h=215,w=im.width*h/im.height;x.drawImage(im,W/2-w/2,142,w,h)}x.restore()}
  {const a=ap(1);if(nom){x.save();x.globalAlpha=a;const n=C.name;let fs=n.fs;x.font=`600 ${fs}px "${C.font}"`;x.letterSpacing=(n.ls*fs)+'px';let w=x.measureText(nom).width;if(w>n.w){fs=Math.max(34,fs*n.w/w);x.font=`600 ${fs}px "${C.font}"`;x.letterSpacing=(n.ls*fs)+'px'}
   x.shadowColor=C.nameGlow;x.shadowBlur=22;x.fillStyle=C.nameInk;x.fillText(nom,W/2+(n.ls*fs)/2,n.y);x.restore()}}
  {const a=ap(2);if(D.fecha){x.save();x.globalAlpha=a;x.font='600 26px Montserrat';x.letterSpacing='7px';x.fillStyle=C.dateInk;x.shadowColor=C.nameGlow;x.shadowBlur=14;const f=parseDate(d.fecha);const ab=f?DIAS[f.getDay()].slice(0,3).toUpperCase()+' '+f.getDate()+' DE '+MESES[f.getMonth()].toUpperCase():'';x.fillText(ab+(d.hora?' · '+d.hora+' HS':''),W/2+3,n0(C.name.y)+56);x.restore()}}
 }else{
  const n=C.name;{const a=ap(0);if(nom){x.save();x.globalAlpha=a;let fs=n.fs;x.font=`400 ${fs}px ${n.font}`;x.letterSpacing=(n.ls*fs)+'px';let w=x.measureText(nom).width;if(w>n.w){fs=Math.max(40,fs*n.w/w);x.font=`400 ${fs}px ${n.font}`;x.letterSpacing=(n.ls*fs)+'px'}
   const gg=x.createLinearGradient(0,n.y-fs/2,0,n.y+fs/2);gg.addColorStop(0,n.fill[0]);gg.addColorStop(.6,n.fill[1]);gg.addColorStop(1,n.fill[2]);x.shadowColor=n.glow;x.shadowBlur=26;x.fillStyle=gg;x.fillText(nom,W/2+(n.ls*fs)/2,n.y);x.restore()}}
 }
 /* fecha, hora y lugar con íconos finos (solo en la imagen y las hojas, no en la portada del PDF/video) */
 if(cual==='main'){const rows=[['cal',D.fecha],['clk',D.hora],['pin',D.lugar,D.dir]].filter(r=>r[1]);const s=2.4,P=C.datos;
  x.font=`500 ${19*s}px ${C.font}`;x.letterSpacing='0px';
  const rh=r=>(r[2]?(19*1.25+3+13*1.3):19*1.25)*s+14*s,tot=rows.reduce((a,r)=>a+rh(r),0)+(C.end?(16+30*1.2)*s:0);
  const wmax=Math.max(0,...rows.map(r=>{x.font=`500 ${19*s}px ${C.font}`;return Math.max(x.measureText(r[1]).width,r[2]?(x.font=`500 ${13*s}px ${C.font}`,x.measureText(r[2]).width):0)}));
  let y=P.y+Math.max(0,(P.h-tot)/2);const left=W/2-(Math.min(wmax,W-260)+44*s)/2;x.textAlign='left';
  rows.forEach((r,i)=>{const a=ap(3+i);const h=rh(r);if(a>0){x.save();x.globalAlpha=a;x.translate(0,(1-a)*24);const cy=y+h/2;x.shadowColor='rgba(0,0,0,.5)';x.shadowBlur=8;
   wtIcono(x,r[0],left+15*s,cy,30*s,C.acc);x.font=`500 ${19*s}px ${C.font}`;x.fillStyle=C.ink;
   if(r[2]){x.fillText(r[1],left+44*s,cy-9*s);x.font=`500 ${13*s}px ${C.font}`;x.fillStyle=C.sub;x.fillText(r[2],left+44*s,cy+16*s)}else x.fillText(r[1],left+44*s,cy);x.restore()}y+=h});
  if(C.end){const a=ap(3+rows.length);if(a>0){x.save();x.globalAlpha=a;x.textAlign='center';x.font=`400 ${30*s}px "Pinyon Script"`;x.fillStyle=C.acc;x.shadowColor='rgba(0,0,0,.5)';x.shadowBlur=8;x.fillText(C.end,W/2,y+(16+30*.7)*s);x.restore()}}}
 x.restore()}
function n0(v){return v}
function webTexto(x,tpl,d,t,cual){if(W18[tpl.id])return web18(x,tpl,d,t,cual,W18[tpl.id]);const C=WEB_TXT[tpl.id];if(!C)return;const P=C[cual];if(!P)return;const F=1080/390;
  const ap=(i)=>{if(t==null)return 1;const st=.5+i*.4;return Math.max(0,Math.min(1,(t-st)/.9))};
  x.save();x.textAlign='center';x.textBaseline='middle';
  /* nombre: como el título de la web (mayúsculas, inclinado, borde oscuro y sombra) */
  {const a=ap(0);const nom=String(d.nombre||'').toUpperCase().trim();if(a>0&&nom){const n=P.name;let fs=n.fs;x.font=`400 ${fs}px ${C.font}`;const w=x.measureText(nom).width;if(w>n.w)fs=Math.max(n.fs*.38,fs*n.w/w);
    x.save();x.globalAlpha=a;x.translate(n.x+n.w/2,n.y+n.fs*.52+(1-a)*30);x.transform(1,0,-Math.tan(8*Math.PI/180),1,0,0);x.font=`400 ${fs}px ${C.font}`;const k=fs/74.1;
    x.fillStyle=C.dk;x.fillText(nom,4*k,4*k);x.lineJoin='round';x.lineWidth=4*k;x.strokeStyle=C.dk;x.strokeText(nom,0,0);x.fillStyle=C.ink;x.fillText(nom,0,0);x.restore()}}
  /* edad en el hexágono */
  {const a=ap(1);const e=(String(d.numero||'').match(/\d+/)||[''])[0];if(a>0&&e){const g=P.age;x.save();x.globalAlpha=a;x.font=`400 ${g.fs*(e.length>2?.75:1)}px ${C.font}`;x.fillStyle=C.dk;x.fillText(e,g.x+g.w/2,g.y+g.h*.55);x.restore()}}
  /* fecha, hora y lugar con íconos finos, dentro de la invitación */
  if(P.datos){const D=wtDatos(d,C);const rows=[['cal',D.fecha],['clk',D.hora],['pin',D.lugar,D.dir]].filter(r=>r[1]);const s=F;
    x.font=`400 ${18*s}px ${C.font}`;const wmax=Math.max(0,...rows.map(r=>x.measureText(r[1]).width),...rows.map(r=>{x.font=`400 ${12.5*s}px ${C.font}`;const v=r[2]?x.measureText(r[2]).width:0;x.font=`400 ${18*s}px ${C.font}`;return v}));
    const rh=r=>(r[2]?(18*1.25+3+12.5*1.3):18*1.25)*s+14*s,tot=rows.reduce((a,r)=>a+rh(r),0)+(C.end?(14+19*1.3)*s:0);
    let y=P.datos.y+(P.datos.h-tot)/2;const left=W/2-(wmax+44*s)/2;x.textAlign='left';
    rows.forEach((r,i)=>{const a=ap(2+i);const h=rh(r);if(a>0){x.save();x.globalAlpha=a;x.translate(0,(1-a)*24);const cy=y+h/2;x.shadowColor='rgba(0,0,0,.18)';x.shadowBlur=3*s;x.shadowOffsetY=1*s;
      wtIcono(x,r[0],left+15*s,cy,30*s,C.acc);x.font=`400 ${18*s}px ${C.font}`;x.fillStyle=C.ink;
      if(r[2]){x.fillText(r[1],left+44*s,cy-9*s);x.font=`400 ${12.5*s}px ${C.font}`;x.fillStyle=C.sub;x.fillText(r[2],left+44*s,cy+14*s)}else x.fillText(r[1],left+44*s,cy);x.restore()}y+=h});
    if(C.end){const a=ap(2+rows.length);if(a>0){x.save();x.globalAlpha=a;x.textAlign='center';x.font=`400 ${19*s}px ${C.font}`;x.fillStyle=C.acc;x.shadowColor='rgba(0,0,0,.18)';x.shadowBlur=3*s;x.fillText(C.end,W/2,y+(14+19*.65)*s);x.restore()}}}
  x.restore()}
document.fonts&&document.fonts.load('400 80px "Pinyon Script"').catch(()=>0);document.fonts&&document.fonts.load('italic 500 50px "Cormorant Garamond"').catch(()=>0);document.fonts&&document.fonts.load('400 80px Anton').catch(()=>0);
