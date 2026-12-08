/* ============ Webs de Sandra: JPG, animada, PDF y video con los datos del cliente (8/12/2026) ============
   Antes la imagen de estas webs traía el nombre y los datos de ejemplo pegados ("Mateo").
   Ahora la imagen es solo el dibujo (sin nombre, edad ni datos) y acá se escriben los del cliente,
   con la letra y el estilo de la web. Posiciones medidas sobre la portada real de la web (1080x1920). */
const WEB_TXT={
 'web-gamer':{font:'Anton',fin:3,
  main:{name:{x:184.5,y:372.3,w:711.1,fs:155.8},age:{x:493.2,y:667.1,w:93.5,h:94.2,fs:94.2},datos:{y:880.6,h:1038.5}},
  portada:{name:{x:184.5,y:891.5,w:711.1,fs:155.8},age:{x:493.2,y:1186.3,w:93.5,h:94.2,fs:94.2}},
  ink:'#ffffff',sub:'#cfc2ff',acc:'#ffe14a',dk:'#0e0730',end:'¡Te espero en la partida!'}};
const WT_IC={cal:['M3 8a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3z','M3 10h18M8 3v4M16 3v4'],clk:['M12 3a9 9 0 1 0 .01 0z','M12 7v5l3.5 2'],pin:['M12 22s7-6.6 7-12a7 7 0 1 0-14 0c0 5.4 7 12 7 12z']};
function wtIcono(x,k,cx,cy,s,col){x.save();x.translate(cx-s/2,cy-s/2);x.scale(s/24,s/24);x.strokeStyle=col;x.lineWidth=1.5;x.lineCap='round';x.lineJoin='round';WT_IC[k].forEach(p=>x.stroke(new Path2D(p)));if(k==='pin'){x.fillStyle=col;x.beginPath();x.arc(12,10,2.6,0,7);x.fill()}x.restore()}
function wtDatos(d,C){const f=parseDate(d.fecha);const cap=s=>s?s[0].toUpperCase()+s.slice(1):s;const ini=d.hora||'';let hora='';
  if(ini){const [h,m]=ini.split(':').map(Number);const fin=String(Math.min(23,(h||0)+(C.fin||3))).padStart(2,'0')+':'+String(m||0).padStart(2,'0');hora=ini+' a '+fin+' hs'}
  return {fecha:f?cap(DIAS[f.getDay()])+' '+f.getDate()+' de '+MESES[f.getMonth()]:'',hora,lugar:d.lugar||'',dir:d.direccion||''}}
function webTexto(x,tpl,d,t,cual){const C=WEB_TXT[tpl.id];if(!C)return;const P=C[cual];if(!P)return;const F=1080/390;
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
document.fonts&&document.fonts.load('400 80px Anton').catch(()=>0);
