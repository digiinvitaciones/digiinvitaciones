/* ============ Infantiles VII · Arcade (web de Sandra, IN-30) ============
   JPG, imagen animada, PDF y video dibujados en canvas con el mismo look de la web
   (neón, grilla, tarjeta de jugador, letra gamer sin acentos) y los datos de cada cliente.
   Muestras aprobadas por Sandra el 8/12/2026. Se diseña en medidas de celular (390x693) y se escala a 1080x1920. */
const ARC=(()=>{
const K=1080/390,VW=390,VH=693;
const P={bg:'#0a0618',pink:'#ff2bd6',cyan:'#19f3ff',lime:'#b6ff2b',violet:'#7a3cff',g1:'#33106b',g2:'#06404f',text:'#f4eeff'};
const PX='"Press Start 2P", "Courier New", monospace',RB='Rubik, system-ui, sans-serif';
const sinAc=s=>String(s||'').normalize('NFD').replace(/[̀-̂̄-ͯ]/g,'').normalize('NFC');
const rgba=(h,a)=>{const n=parseInt(h.slice(1),16);return `rgba(${n>>16&255},${n>>8&255},${n&255},${a})`};
const cl=v=>v<0?0:v>1?1:v,eo=p=>1-Math.pow(1-cl(p),3),back=p=>{p=cl(p);const c=1.7;return 1+(c+1)*Math.pow(p-1,3)+c*Math.pow(p-1,2)};
let ROOM=null;
const ROOM_SVG=`<svg xmlns="http://www.w3.org/2000/svg" width="720" height="640" viewBox="0 0 360 320"> <defs> <radialGradient id="mglow" cx="50%" cy="30%" r="60%"><stop offset="0" stop-color="#19f3ff" stop-opacity=".55"/><stop offset="1" stop-color="#19f3ff" stop-opacity="0"/></radialGradient> <linearGradient id="scr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7a3cff"/><stop offset="1" stop-color="#05030d"/></linearGradient> </defs> <rect width="360" height="320" fill="#120a28"/> <rect y="262" width="360" height="58" fill="#0a0618"/> <ellipse cx="200" cy="292" rx="120" ry="18" fill="#7a3cff" opacity=".25"/> <line x1="0" y1="14" x2="360" y2="14" stroke-width="4" stroke="#ff2bd6"/> <rect x="16" y="44" width="78" height="72" rx="4" fill="#050314" stroke="#2c1f55" stroke-width="4"/> <line x1="55" y1="44" x2="55" y2="116" stroke="#2c1f55" stroke-width="3"/> <circle cx="76" cy="64" r="9" fill="#fff" opacity=".85"/><circle cx="80" cy="61" r="8" fill="#050314"/> <g fill="#fff"><rect x="26" y="58" width="2" height="2"/><rect x="40" y="88" width="2" height="2"/><rect x="66" y="96" width="2" height="2"/><rect x="34" y="104" width="2" height="2"/></g> <g transform="translate(300,40)"><rect width="44" height="56" fill="#05030d" stroke="#19f3ff" stroke-width="2"/> <g fill="#ff2bd6"><rect x="12" y="14" width="6" height="6"/><rect x="26" y="14" width="6" height="6"/><rect x="8" y="20" width="28" height="6"/><rect x="12" y="26" width="20" height="6"/><rect x="18" y="32" width="8" height="6"/></g> <rect x="8" y="44" width="28" height="4" fill="#b6ff2b"/></g> <rect x="296" y="112" width="52" height="5" fill="#2c1f55"/> <g fill="#b6ff2b"><rect x="306" y="94" width="14" height="10"/><rect x="311" y="104" width="4" height="5"/><rect x="307" y="109" width="12" height="3"/></g> <rect x="328" y="96" width="12" height="16" fill="#7a3cff"/> <rect x="0" y="206" width="86" height="60" rx="6" fill="#1d1340"/> <rect x="0" y="196" width="70" height="22" rx="8" fill="#7a3cff" opacity=".8"/> <rect x="0" y="218" width="86" height="12" fill="#ff2bd6" opacity=".55"/> <rect x="62" y="200" width="22" height="14" rx="5" fill="#e9e4ff" opacity=".8"/> <ellipse cx="210" cy="170" rx="120" ry="95" fill="url(#mglow)"/> <rect x="136" y="96" width="140" height="88" rx="6" fill="#05030d" stroke="#3a2b70" stroke-width="4"/> <rect x="142" y="102" width="128" height="76" fill="url(#scr)"/> <g fill="#b6ff2b" opacity=".9"><rect x="142" y="166" width="128" height="4"/><rect x="170" y="156" width="14" height="10"/><rect x="228" y="150" width="10" height="16"/></g> <g><rect x="150" y="128" width="16" height="6" fill="#19f3ff"/><rect x="154" y="122" width="6" height="6" fill="#19f3ff"/><rect x="166" y="130" width="6" height="2" fill="#ff2bd6"/></g> <g fill="#fff"><rect x="200" y="112" width="2" height="2"/><rect x="246" y="120" width="2" height="2"/><rect x="226" y="108" width="2" height="2"/></g> <rect x="198" y="184" width="16" height="16" fill="#2a1f55"/><rect x="184" y="198" width="44" height="5" fill="#2a1f55"/> <rect x="282" y="122" width="54" height="40" rx="4" fill="#05030d" stroke="#3a2b70" stroke-width="3" transform="rotate(8 309 142)"/> <rect x="287" y="127" width="44" height="30" fill="#7a3cff" opacity=".75" transform="rotate(8 309 142)"/> <rect x="104" y="204" width="240" height="9" rx="2" fill="#3a2b70"/> <rect x="112" y="213" width="7" height="58" fill="#2a1f55"/><rect x="330" y="213" width="7" height="58" fill="#2a1f55"/> <rect x="164" y="196" width="96" height="9" rx="2" fill="#0b0a24" stroke="#19f3ff" stroke-width="1"/> <g><rect x="168" y="198" width="8" height="4" fill="#ff2bd6"/><rect x="180" y="198" width="8" height="4" fill="#19f3ff"/><rect x="192" y="198" width="8" height="4" fill="#b6ff2b"/><rect x="204" y="198" width="8" height="4" fill="#ff2bd6"/><rect x="216" y="198" width="8" height="4" fill="#19f3ff"/><rect x="228" y="198" width="8" height="4" fill="#b6ff2b"/><rect x="240" y="198" width="14" height="4" fill="#7a3cff"/></g> <rect x="266" y="196" width="10" height="9" rx="4" fill="#0b0a24" stroke="#ff2bd6"/> <g transform="translate(118,190)"><rect width="34" height="14" rx="7" fill="#0b0a24" stroke="#b6ff2b" stroke-width="1.5"/> <circle cx="9" cy="7" r="3" fill="#19f3ff"/><circle cx="24" cy="5" r="2" fill="#ff2bd6"/><circle cx="28" cy="9" r="2" fill="#b6ff2b"/></g> <rect x="300" y="214" width="44" height="78" rx="4" fill="#0b0a24" stroke="#7a3cff" stroke-width="2"/> <g fill="none" stroke="#19f3ff" stroke-width="2"><g><circle cx="322" cy="238" r="11"/><path d="M322 227v22M311 238h22"/></g><g><circle cx="322" cy="268" r="11"/><path d="M322 257v22M311 268h22"/></g></g> <g> <path d="M168 214 q8-26 42-26 q34 0 42 26z" fill="#7a3cff"/> <path d="M176 210 l-6 -8 M244 210 l6 -8" stroke="#7a3cff" stroke-width="9" stroke-linecap="round"/> <rect x="203" y="176" width="14" height="14" fill="#e2a77a"/> <circle cx="210" cy="160" r="20" fill="#2a1a12"/> <path d="M192 152 q4-16 18-17 q16 0 19 16 q-6-7-10-4 q-6-6-11-1 q-7-4-16 6z" fill="#3b2418"/> <path d="M188 162 q0-28 22-28 q22 0 22 28" fill="none" stroke="#111" stroke-width="5"/> <path d="M188 162 q0-28 22-28 q22 0 22 28" fill="none" stroke="#ff2bd6" stroke-width="2"/> <rect x="183" y="154" width="9" height="16" rx="4" fill="#ff2bd6"/><rect x="228" y="154" width="9" height="16" rx="4" fill="#ff2bd6"/> </g> <path d="M180 222 q0-12 30-12 q30 0 30 12 v42 h-60z" fill="#0b0a24" stroke="#ff2bd6" stroke-width="2"/> <rect x="204" y="211" width="12" height="53" fill="#ff2bd6" opacity=".8"/> <rect x="206" y="264" width="8" height="20" fill="#2a1f55"/><rect x="182" y="284" width="56" height="5" rx="2" fill="#2a1f55"/> </svg>`;
function ready(){const f=[`11px ${PX}`,`15px Rubik`,`600 15px Rubik`].map(s=>document.fonts.load(s).catch(()=>0));
  if(!ROOM){ROOM=new Image();ROOM.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(ROOM_SVG)}
  return Promise.all(f.concat([ROOM.decode?ROOM.decode().catch(()=>0):0]))}
/* ---------- datos ---------- */
function datos(d){const f=(window.parseDate&&parseDate(d.fecha))||null;const cap=s=>s?s[0].toUpperCase()+s.slice(1):s;
  const edad=(String(d.numero||'').match(/\d+/)||[''])[0];
  return {nom:sinAc((d.nombre||'Nombre').toUpperCase()),edad,
   fecha:f?cap(DIAS[f.getDay()])+' '+f.getDate()+' de '+MESES[f.getMonth()]:'',fin:f?DIAS[f.getDay()]+' '+f.getDate()+' de '+MESES[f.getMonth()]:'',
   hora:d.hora?d.hora+' hs':'',lugar:d.lugar||'',dir:d.direccion||'',
   dn:f?sinAc(DIAS[f.getDay()]).toUpperCase():'',dd:f?String(f.getDate()):'',mes:f?sinAc(MESES[f.getMonth()]).toUpperCase()+' '+f.getFullYear():'',
   limite:(window.fmtCorta&&d.limite)?fmtCorta(d.limite):'',alias:d.alias||'',
   prog:String(d.programa||'').split('\n').map(l=>l.trim()).filter(Boolean).slice(0,5).map(l=>{const m=l.match(/^(\d{1,2}[:.]\d{2})\s*(?:hs)?\s*[-–·]?\s*(.*)$/i);return m?[m[1],m[2]]:['',l]}),
 }}
/* ---------- dibujo base ---------- */
function fondo(x,t){x.fillStyle=P.bg;x.fillRect(0,0,VW,VH);
  let g=x.createRadialGradient(VW*.15,0,0,VW*.15,0,VW*1.1);g.addColorStop(0,P.g1);g.addColorStop(.55,rgba(P.g1,0));x.fillStyle=g;x.fillRect(0,0,VW,VH);
  g=x.createRadialGradient(VW*.9,VH,0,VW*.9,VH,VW*1.05);g.addColorStop(0,P.g2);g.addColorStop(.5,rgba(P.g2,0));x.fillStyle=g;x.fillRect(0,0,VW,VH);
  const o=((t||0)%6)/6*48;x.strokeStyle=rgba(P.violet,.2);x.lineWidth=1;x.beginPath();
  for(let y=o%48;y<VH;y+=48){x.moveTo(0,y+.5);x.lineTo(VW,y+.5)}for(let X=o%48;X<VW;X+=48){x.moveTo(X+.5,0);x.lineTo(X+.5,VH)}x.stroke()}
function rr(x,a,b,w,h,r){x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath()}
function glow(x,c,b,f){x.save();x.shadowColor=c;x.shadowBlur=b*K;f();x.restore()}
function px(x,s,cx,y,size,col,gl=8,al='center'){x.font=`${size}px ${PX}`;x.textAlign=al;x.textBaseline='middle';x.fillStyle=col;s=sinAc(s);
  if(gl)glow(x,col,gl,()=>x.fillText(s,cx,y));x.fillText(s,cx,y)}
function rb(x,s,cx,y,size,col=P.text,w=400,al='center'){x.font=`${w} ${size}px ${RB}`;x.textAlign=al;x.textBaseline='middle';x.fillStyle=col;x.fillText(s,cx,y)}
function lineas(x,s,max,size){x.font=`${size}px ${PX}`;const ws=s.split(/\s+/);const L=[];let l='';for(const w of ws){const t=l?l+' '+w:w;if(x.measureText(t).width>max&&l){L.push(l);l=w}else l=t}if(l)L.push(l);return L}
function nombreFit(x,s,max,size,maxL=3){let z=size;let L=lineas(x,s,max,z);while(z>10&&(L.length>maxL||L.some(l=>{x.font=`${z}px ${PX}`;return x.measureText(l).width>max}))){z-=1;L=lineas(x,s,max,z)}return {L,z}}
function boton(x,s,cx,cy,col,size=11,padX=20,padY=15,al=1,fill=.08){x.save();x.globalAlpha*=al;x.font=`${size}px ${PX}`;s=sinAc(s);const w=x.measureText(s).width+padX*2,h=size*1.6+padY*2;
  rr(x,cx-w/2,cy-h/2,w,h,h/2);x.fillStyle=rgba(col,fill);x.fill();glow(x,rgba(col,.55),14,()=>{x.lineWidth=2;x.strokeStyle=col;x.stroke()});x.lineWidth=2;x.strokeStyle=col;x.stroke();
  px(x,s,cx,cy+1,size,col,6);x.restore();return [cx-w/2,cy-h/2,w,h]}
function vidrio(x,a,b,w,h){rr(x,a,b,w,h,18);x.fillStyle='rgba(255,255,255,.06)';x.fill();x.strokeStyle='rgba(255,255,255,.18)';x.lineWidth=1;x.stroke()}
const IC={cal:['M3 5h18v16H3z','M3 10h18M8 3v4M16 3v4'],clk:['M12 3a9 9 0 1 0 .01 0z','M12 7v5l3.5 2'],pin:['M12 22s7-6.6 7-12a7 7 0 1 0-14 0c0 5.4 7 12 7 12z']};
function icono(x,k,cx,cy,s,col){x.save();x.translate(cx-s/2,cy-s/2);x.scale(s/24,s/24);x.strokeStyle=col;x.lineWidth=1.6;x.lineCap='round';x.lineJoin='round';
  const f=()=>{IC[k].forEach(p=>x.stroke(new Path2D(p)));if(k==='pin'){x.fillStyle=col;x.beginPath();x.arc(12,10,2.6,0,7);x.fill()}};glow(x,col,5,f);f();x.restore()}
/* tarjeta de jugador (cara de adelante o de atrás); giro = escala horizontal */
function tarjeta(x,D,cx,cy,w,h,o={}){const big=o.big||74,ang=o.ang||0,co=Math.cos(ang),atras=co<0;
  x.save();x.translate(cx,cy);x.scale(Math.max(.02,Math.abs(co)),1);x.translate(-cx,-cy);
  const a=cx-w/2,b=cy-h/2,col=atras?P.pink:P.cyan;
  rr(x,a,b,w,h,18);const g=x.createLinearGradient(a,b,a+w*.6,b+h);g.addColorStop(0,'#1f0d47');g.addColorStop(1,'#0b0a24');x.fillStyle=g;x.fill();
  glow(x,col,18,()=>{x.lineWidth=3;x.strokeStyle=col;x.stroke()});x.save();rr(x,a,b,w,h,18);x.clip();x.lineWidth=10;x.strokeStyle=rgba(col,.18);x.filter&&0;rr(x,a,b,w,h,18);x.stroke();x.restore();
  x.lineWidth=3;x.strokeStyle=col;rr(x,a,b,w,h,18);x.stroke();
  if(!atras){const N=nombreFit(x,D.nom,w-28,26);const nh=N.L.length*N.z*1.45;const tot=11*1.6+14+big+14+nh+14+22;let y=cy-tot/2;
    px(x,'NIVEL DESBLOQUEADO',cx,y+9,11,P.pink,10);y+=11*1.6+14;px(x,D.edad,cx,y+big/2,big,P.lime,20);y+=big+14;
    N.L.forEach((l,i)=>px(x,l,cx,y+N.z*1.45*(i+.5),N.z,P.cyan,14));y+=nh+14;rb(x,'Te invita a su cumpleaños',cx,y+11,15);
    if(o.brillo!=null){x.save();rr(x,a,b,w,h,18);x.clip();x.globalCompositeOperation='screen';x.globalAlpha=.45;const p=-.6+o.brillo*1.2,X=a+w*p;const sg=x.createLinearGradient(X,b,X+w*1.1,b+h*.6);
      sg.addColorStop(.35,'rgba(0,0,0,0)');sg.addColorStop(.45,rgba(P.pink,.6));sg.addColorStop(.5,rgba(P.cyan,.6));sg.addColorStop(.55,rgba(P.lime,.5));sg.addColorStop(.65,'rgba(0,0,0,0)');x.fillStyle=sg;x.fillRect(a,b,w,h);x.restore()}}
  else{let y=cy-120;px(x,'MISION',cx,y,11,P.pink,10);y+=40;
    [['FECHA',D.fecha],['HORA',D.hora],['LUGAR',D.lugar]].forEach(([k,v])=>{if(!v)return;px(x,k,cx,y,10,P.lime,4);rb(x,v,cx,y+24,16);y+=64})}
  x.restore()}
/* bloquecitos de colores que caen (siempre por detrás del texto) */
function bloques(x,t,n,seed,evita=[]){let r=seed;const R=()=>((r=r*16807%2147483647)/2147483647);const C=[P.pink,P.cyan,P.lime,P.violet];
  for(let i=0;i<n;i++){const X=R()*VW,s=8+R()*10,du=1.8+R()*1.6,de=R()*2.2,ph=((t-de)/du);if(t<de)continue;const p=ph-Math.floor(ph),y=-30+p*780,rot=p*3.8;
    if(evita.some(([a,b,c,e])=>X+s>a&&X<c&&y+s>b&&y<e))continue;x.save();x.translate(X,y);x.rotate(rot);x.fillStyle=C[i%4];glow(x,C[i%4],8,()=>x.fillRect(-s/2,-s/2,s,s));x.restore()}}
/* aparición: a = opacidad, devuelve transformación aplicada */
function entra(x,t,de,tipo,cx,cy,f){if(t==null){f();return}const p=(t-de);if(p<=0)return;x.save();
  if(tipo==='pop'){const k=.2+.8*back(p/.5);x.globalAlpha*=cl(p/.25);x.translate(cx,cy);x.scale(k,k);x.translate(-cx,-cy)}
  else if(tipo==='zin'){x.globalAlpha*=cl(p/.4);x.translate(-60*(1-back(p/.6)),0)}
  else if(tipo==='slam'){const k=1+1.6*(1-eo(p/.55));x.globalAlpha*=cl(p/.3);x.translate(cx,cy);x.scale(k,k);x.translate(-cx,-cy)}
  else if(tipo==='drop'){x.translate(0,-420*(1-back(p/1)))}
  else if(tipo==='tin'){x.globalAlpha*=cl(p/.3);x.translate(0,80*(1-back(p/.5)))}
  else{x.globalAlpha*=cl(p/.6);x.translate(0,18*(1-eo(p/.9)))}
  f();x.restore()}
/* ---------- hojas ---------- */
function jpg(x,d,t){const D=datos(d);fondo(x,t);const cx=VW/2;let y=78;
  entra(x,t,.25,'up',cx,y,()=>px(x,'NUEVO JUGADOR',cx,y,11,P.lime));y+=26;
  entra(x,t,.53,'up',cx,y+159,()=>tarjeta(x,D,cx,y+159,232,318,{big:74,brillo:t==null?null:((t-1.2)%3.4)/3.4*1.6}));y+=318+28;
  const rows=[['cal',D.fecha],['clk',D.hora],['pin',D.lugar,D.dir]].filter(r=>r[1]);x.font=`600 17px ${RB}`;
  const wmax=Math.max(...rows.map(r=>x.measureText(r[1]).width));const left=cx-(wmax+39)/2;
  rows.forEach((r,i)=>{const yy=y;entra(x,t,.81+i*.28,'up',cx,yy,()=>{icono(x,r[0],left+13,yy+(r[2]?8:0),26,P.lime);rb(x,r[1],left+39,yy,17,P.text,600,'left');if(r[2])rb(x,r[2],left+39,yy+20,13,rgba('#f4eeff',.8),400,'left')});y+=r[2]?52:38});
  y+=14;entra(x,t,.81+rows.length*.28,'up',cx,y,()=>px(x,'¡TE ESPERO PARA JUGAR!',cx,y,11,P.pink,10))}
function portada(x,D,L){fondo(x,0);const cx=VW/2;px(x,'PLAYER 1: '+D.nom.slice(0,24),cx,108,11,P.cyan);px(x,'NIVEL '+D.edad,cx,150,30,P.pink,16);
  tarjeta(x,D,cx,360,240,332,{big:76,brillo:.15});boton(x,'ENTRAR AL JUEGO',cx,592,P.lime,14,26,20);return []}
function mision(x,D,L,t){const cx=VW/2,lk=[];fondo(x,t);
  const y0=t==null?40:270;
  if(t==null&&ROOM&&ROOM.complete){const w=300,h=w*320/360,a=cx-w/2;x.save();rr(x,a,y0,w,h,14);x.clip();x.drawImage(ROOM,a,y0,w,h);x.restore();glow(x,rgba(P.violet,.6),18,()=>{rr(x,a,y0,w,h,14);x.lineWidth=2;x.strokeStyle=P.violet;x.stroke()});
    x.save();x.font=`14px ${PX}`;px(x,D.nom.length>14?D.nom.slice(0,14):D.nom,a+w*.62,y0+h*.09,14,'#ffffff',0);glow(x,P.pink,12,()=>px(x,D.nom.length>14?D.nom.slice(0,14):D.nom,a+w*.62,y0+h*.09,14,'#ffffff',0));x.restore()}
  let y=t==null?y0+300:y0;entra(x,t,.1,'slam',cx,y,()=>px(x,'La misión',cx,y,16,P.lime,10));y+=36;
  const gw=270,gh=104;entra(x,t,.6,'zin',cx,y,()=>{if(t==null)vidrio(x,cx-gw/2,y,gw,gh);[['cal','FECHA',D.fecha],['clk','HORA',D.hora]].forEach((r,i)=>{const yy=y+30+i*46;icono(x,r[0],cx-gw/2+34,yy+4,28,P.lime);px(x,r[1],cx-gw/2+60,yy-6,9,P.lime,3,'left');rb(x,r[2],cx-gw/2+60,yy+14,19,P.text,600,'left')})});y+=gh+46;
  if(t==null)entra(x,t,1.8,'pop',cx,y,()=>{const r=boton(x,'Agendar en mi calendario',cx,y,P.violet,11);if(L.cal)lk.push([...r,L.cal])});
  return lk}
function donde(x,D,L,t){const cx=VW/2,lk=[];fondo(x,t);let y=t==null?170:250;entra(x,t,.1,'slam',cx,y,()=>px(x,'El escenario',cx,y,16,P.lime,10));y+=84;
  entra(x,t,.4,'drop',cx,y,()=>icono(x,'pin',cx,y,84,P.pink));y+=74;
  entra(x,t,1,'zin',cx,y,()=>{rb(x,D.lugar,cx,y,22,P.text,600);if(D.dir)rb(x,D.dir,cx,y+28,14,rgba('#f4eeff',.8))});y+=86;
  if(t==null)entra(x,t,1.6,'pop',cx,y,()=>{x.font=`11px ${PX}`;const w1=x.measureText('Google Maps').width+40,w2=x.measureText('Waze').width+40,tot=w1+w2+12;
    const r1=boton(x,'Google Maps',cx-tot/2+w1/2,y,P.cyan),r2=boton(x,'Waze',cx+tot/2-w2/2,y,P.cyan);if(L.maps)lk.push([...r1,L.maps]);if(L.waze)lk.push([...r2,L.waze])});return lk}
function equipo(x,D,L,t){const cx=VW/2,lk=[];fondo(x,t);let y=t==null?200:250;entra(x,t,.1,'slam',cx,y,()=>px(x,'¿Venís al equipo?',cx,y,16,P.lime,10));y+=70;
  x.font=`11px ${PX}`;const w1=x.measureText('SI, VOY').width+40,w2=x.measureText('NO PUEDO').width+40,tot=w1+w2+12;
  if(t==null){entra(x,t,.8,'pop',cx-tot/2+w1/2,y,()=>boton(x,'SÍ, VOY',cx-tot/2+w1/2,y,P.lime));entra(x,t,1.1,'pop',cx+tot/2-w2/2,y,()=>boton(x,'NO PUEDO',cx+tot/2-w2/2,y,P.violet,11,20,15,.6));y+=80;
  entra(x,t,1.7,'pop',cx,y,()=>{const r=boton(x,'Confirmar asistencia',cx,y,P.lime);if(L.wa)lk.push([...r,L.wa])});y+=74}
  else{entra(x,t,.8,'pop',cx,y+40,()=>rb(x,'Respondé por WhatsApp',cx,y+40,20,P.text,600));y+=154}
  entra(x,t,2.6,'tin',cx,y,()=>{const w=190,h=50;rr(x,cx-w/2,y-h/2,w,h,14);x.fillStyle='rgba(10,6,24,.85)';x.fill();glow(x,P.lime,16,()=>{x.lineWidth=2;x.strokeStyle=P.lime;x.stroke()});
    rb(x,'🏆',cx-w/2+24,y,18);px(x,'LOGRO DESBLOQUEADO',cx-w/2+44,y-8,7,P.lime,3,'left');rb(x,'EN EL EQUIPO',cx-w/2+44,y+10,12,P.text,400,'left')});return lk}
function cierre(x,D,L,t){const cx=VW/2;fondo(x,t);const lt=t==null?99:t,cy=VH/2;
  if(t!=null&&lt<2.4){px(x,'CONTINUE?',cx,cy-60,18,P.lime,10);[3,2,1].forEach((n,i)=>{const p=(lt-(.3+i*.7))/.7;if(p<0||p>1)return;const k=p<.2?2.2-6*p:1-(p>.85?(p-.85)*2.6:0);x.save();x.globalAlpha=p<.2?p/.2:p>.85?1-(p-.85)/.15:1;x.translate(cx,cy+10);x.scale(k,k);px(x,String(n),0,0,52,P.pink,14);x.restore()});return []}
  const zona=[[0,cy-80,VW,cy+110]];bloques(x,t==null?61.3:lt,34,7,zona);
  const bt=t==null?9:lt-2.5;if(bt<=0)return [];x.save();const k=t==null?1:.1+.9*back(bt/.7);x.globalAlpha=cl(bt/.3);x.translate(cx,cy-40);x.rotate(t==null?0:-.21*(1-eo(bt/.7)));x.scale(k,k);px(x,'LEVEL UP!',0,0,30,P.lime,26);x.restore();
  entra(x,t==null?null:lt,3.2,'zin',cx,cy,()=>{x.font=`12px ${PX}`;const nm=D.nom.length>18?D.nom.slice(0,18):D.nom;const w0=x.measureText('Hoy '+nm).width;
    px(x,'Hoy',cx-w0/2,cy+10,12,P.text,0,'left');px(x,nm,cx-w0/2+x.measureText('Hoy ').width,cy+10,12,P.cyan,8,'left');px(x,'pasa al nivel '+D.edad,cx,cy+34,12,P.text,0)});
  if(D.fin)entra(x,t==null?null:lt,3.8,'zin',cx,cy+70,()=>rb(x,'Nos vemos el '+D.fin,cx,cy+70,15));
  if(t!=null&&bt<.3){x.fillStyle=`rgba(255,255,255,${.85*(1-bt/.3)})`;x.fillRect(0,0,VW,VH)}return []}
function intro(x,D,t){x.fillStyle='#000';x.fillRect(0,0,VW,VH);x.fillStyle='rgba(255,255,255,.06)';for(let y=0;y<VH;y+=3)x.fillRect(0,y,VW,1);const cx=VW/2;
  entra(x,t,.2,'pop',cx,250,()=>px(x,'PLAYER 1: '+D.nom.slice(0,22),cx,250,11,P.cyan));entra(x,t,.6,'pop',cx,300,()=>px(x,'NIVEL '+D.edad,cx,300,30,P.pink,16));
  if(Math.floor(t)%2===0||t>2)px(x,'INSERT COIN',cx,350,13,P.lime,6);
  if(t>2){px(x,'LOADING...',cx,394,10,P.text,0);const w=260,p=Math.floor(cl((t-2.2)/1.6)*12)/12;x.strokeStyle=P.cyan;x.lineWidth=2;x.strokeRect(cx-w/2,410,w,18);
    for(let X=0;X<(w-8)*p;X+=13){x.fillStyle=P.lime;x.fillRect(cx-w/2+4+X,414,10,10)}}}
function escenaPortada(x,D,t){fondo(x,t);const cx=VW/2;entra(x,t,.2,'pop',cx,150,()=>px(x,'NUEVO JUGADOR',cx,150,11,P.lime));
  const p=cl((t-.4)/2.6),e=1-Math.pow(1-p,2.2);let ang,dy,k;if(p<.55){const q=p/.55;ang=-4*Math.PI*(1-q)-Math.PI*q;dy=500*(1-eo(q));k=.4+.6*eo(q)}else if(p<.75){ang=-Math.PI;dy=0;k=1}else{const q=(p-.75)/.25;ang=-Math.PI*(1-eo(q));dy=0;k=1}
  if(t>.4){x.save();x.translate(cx,360+dy);x.scale(k,k);x.translate(-cx,-360);tarjeta(x,D,cx,360,268,372,{big:86,ang,brillo:t>3.2?((t-3.2)%2.4)/2.4*1.6:null});x.restore()}
  bloques(x,Math.max(0,t-3.6),14,11,[[cx-140,170,cx+140,550]])}
function stage(x,n,tit,t){fondo(x,t);const cx=VW/2;entra(x,t,0,'slam',cx,320,()=>px(x,'STAGE '+n,cx,320,34,P.pink,20));entra(x,t,.35,'zin',cx,370,()=>px(x,tit,cx,370,14,P.lime,10))}

/* ---------- escenas del video: mismo criterio que los demás videos (marco de vidrio a toda altura,
   nombre arriba, dato grande al centro, sin botones ni contador: el video no se puede tocar) ---------- */
function rbFit(x,s,cx,y,size,max,col=P.text,w=400){let z=size;x.font=`${w} ${z}px ${RB}`;while(z>10&&x.measureText(s).width>max){z--;x.font=`${w} ${z}px ${RB}`}rb(x,s,cx,y,z,col,w)}
function marco(x,D,t){const a=20,b=34,w=VW-40,h=VH-68;entra(x,t,0,'fade',VW/2,VH/2,()=>{vidrio(x,a,b,w,h);glow(x,P.violet,16,()=>{rr(x,a,b,w,h,18);x.lineWidth=1.5;x.strokeStyle=rgba(P.violet,.9);x.stroke()});
  px(x,'NIVEL '+D.edad,VW/2,76,9,P.cyan,6);const L=nombreFit(x,D.nom,300,16,2);L.L.forEach((l,i)=>px(x,l,VW/2,106+i*(L.z+8),L.z,P.pink,12));
  const yl=118+(L.L.length-1)*(L.z+8)+10;x.fillStyle=rgba(P.lime,.7);for(let i=-3;i<=3;i++)x.fillRect(VW/2+i*12-3,yl,6,6)})}
function vMision(x,D,t){fondo(x,t);marco(x,D,t);const cx=VW/2;
  entra(x,t,.3,'slam',cx,196,()=>px(x,'¿CUANDO?',cx,196,12,P.lime,10));
  entra(x,t,.7,'pop',cx,244,()=>icono(x,'cal',cx,244,34,P.cyan));
  if(D.dd){entra(x,t,1,'up',cx,290,()=>px(x,D.dn,cx,290,12,P.text,0));
    entra(x,t,1.3,'slam',cx,352,()=>px(x,D.dd,cx,352,58,P.pink,22));
    entra(x,t,1.7,'up',cx,414,()=>px(x,D.mes,cx,414,13,P.text,0))}
  if(D.hora)entra(x,t,2.1,'zin',cx,466,()=>{x.font=`600 22px ${RB}`;const w=x.measureText(D.hora).width+36;icono(x,'clk',cx-w/2+12,466,24,P.lime);rb(x,D.hora,cx-w/2+36,466,22,P.text,600,'left')});
  entra(x,t,2.6,'up',cx,560,()=>px(x,'¡TE ESPERO PARA JUGAR!',cx,560,10,P.lime,8))}
function vPrograma(x,D,t){fondo(x,t);marco(x,D,t);const cx=VW/2,n=D.prog.length;
  entra(x,t,.3,'slam',cx,196,()=>px(x,'PROGRAMA',cx,196,12,P.lime,10));
  const st=Math.min(78,330/Math.max(1,n-1||1)),y0=n>1?270:340,lx=150;
  if(n>1)entra(x,t,.6,'fade',lx,y0,()=>{x.strokeStyle=rgba(P.cyan,.45);x.lineWidth=1.5;x.beginPath();x.moveTo(lx,y0);x.lineTo(lx,y0+st*(n-1));x.stroke()});
  D.prog.forEach(([h,txt],i)=>{const y=y0+i*st;entra(x,t,.8+i*.45,'zin',cx,y,()=>{if(h)px(x,h,lx-16,y,12,P.lime,8,'right');
    glow(x,P.pink,10,()=>{x.beginPath();x.arc(lx,y,5,0,7);x.fillStyle=P.pink;x.fill()});x.font=`500 16px ${RB}`;let z=16;while(z>11&&x.measureText(txt).width>VW-lx-50){z--;x.font=`500 ${z}px ${RB}`}rb(x,txt,lx+16,y,z,P.text,500,'left')})})}
function vDonde(x,D,t){fondo(x,t);marco(x,D,t);const cx=VW/2;
  entra(x,t,.3,'slam',cx,196,()=>px(x,'¿DONDE?',cx,196,12,P.lime,10));
  entra(x,t,.7,'pop',cx,300,()=>{glow(x,P.pink,18,()=>{x.beginPath();x.arc(cx,300,56,0,7);x.lineWidth=2;x.strokeStyle=P.pink;x.stroke()});x.beginPath();x.arc(cx,300,48,0,7);x.lineWidth=1;x.strokeStyle=rgba(P.pink,.4);x.stroke();icono(x,'pin',cx,300,50,P.pink)});
  entra(x,t,1.3,'zin',cx,400,()=>rbFit(x,D.lugar,cx,400,24,310,P.text,600));
  if(D.dir)entra(x,t,1.7,'up',cx,434,()=>rbFit(x,D.dir,cx,434,15,310,rgba('#f4eeff',.8)));
  entra(x,t,2.3,'up',cx,540,()=>px(x,'¡NO TE PIERDAS!',cx,540,10,P.cyan,8))}
function vEquipo(x,D,t){fondo(x,t);marco(x,D,t);const cx=VW/2;let y=196;
  entra(x,t,.3,'slam',cx,y,()=>px(x,'CONFIRMA TU',cx,y,12,P.lime,10));entra(x,t,.45,'slam',cx,y+24,()=>px(x,'ASISTENCIA',cx,y+24,12,P.lime,10));y+=66;
  if(D.limite){const yy=y;entra(x,t,.9,'up',cx,yy,()=>rb(x,'antes del '+D.limite,cx,yy,17,rgba('#f4eeff',.85)));y+=36}
  {const yy=y;entra(x,t,1.2,'zin',cx,yy,()=>rb(x,'Respondé por WhatsApp',cx,yy,21,P.text,600))};y+=62;
  {const yy=y;entra(x,t,1.8,'tin',cx,yy,()=>{const w=190,h=50;rr(x,cx-w/2,yy-h/2,w,h,14);x.fillStyle='rgba(10,6,24,.85)';x.fill();glow(x,P.lime,16,()=>{x.lineWidth=2;x.strokeStyle=P.lime;x.stroke()});
    rb(x,'🏆',cx-w/2+24,yy,18);px(x,'LOGRO DESBLOQUEADO',cx-w/2+44,yy-8,7,P.lime,3,'left');rb(x,'EN EL EQUIPO',cx-w/2+44,yy+10,12,P.text,400,'left')})};y+=74;
  if(D.alias){const yy=y;entra(x,t,2.5,'up',cx,yy,()=>{x.fillStyle=rgba(P.lime,.7);for(let i=-3;i<=3;i++)x.fillRect(cx+i*12-3,yy-3,6,6);
    px(x,'REGALOS',cx,yy+34,10,P.cyan,6);rb(x,'Tu presencia es mi mejor regalo.',cx,yy+64,15);rb(x,'Si querés hacer un obsequio:',cx,yy+86,15);
    const s='Alias: '+D.alias;x.font=`600 16px ${RB}`;const w=Math.min(300,x.measureText(s).width+44);rr(x,cx-w/2,yy+104,w,38,19);x.fillStyle='rgba(255,255,255,.06)';x.fill();x.lineWidth=1.5;x.strokeStyle=P.pink;x.stroke();rbFit(x,s,cx,yy+123,16,w-24,P.text,600)})}}
/* ---------- API para el panel ---------- */
function lienzo(){const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');return [c,x]}
function escala(x,f){x.save();x.scale(K,K);try{return f()}finally{x.restore()}}
const AR={
 ready,
 render(ctx,d,t){escala(ctx,()=>jpg(ctx,d,t))},
 hojas(d){const D=datos(d),L=links(d);return [portada,mision,donde,equipo,cierre].map(f=>{const [c,x]=lienzo();const lk=escala(x,()=>f(x,D,L))||[];return {c,x,links:lk.map(([a,b,w,h,u])=>[a*K,b*K,w*K,h*K,u])}})},
 escenas(d){const D=datos(d);const S=[['intro',4],['portada',6.4],['s1',1.2],['mision',5.4]].concat(D.prog.length?[['sp',1.2],['programa',5.6]]:[],[['s2',1.2],['donde',5.2],['s3',1.2],['equipo',6],['cierre',8]]);let t=0;S.forEach(s=>{s[2]=t;t+=s[1]});return {arcade:true,S,D,total:t}},
 frame(x,E,t){const S=E.S;let i=0;while(i<S.length-1&&t>=S[i+1][2])i++;const [id,,t0]=S[i],lt=t-t0,D=E.D,L={};
  x.save();x.scale(K,K);
  const g=i>0&&lt<.3;if(g){x.translate(Math.round(Math.sin(lt*90)*8),0);x.transform(1,0,Math.cos(lt*70)*.07,1,0,0)}
  ({intro:()=>intro(x,D,lt),portada:()=>escenaPortada(x,D,lt),s1:()=>stage(x,1,'LA MISION',lt),sp:()=>stage(x,2,'EL RECORRIDO',lt),s2:()=>stage(x,D.prog.length?3:2,'EL ESCENARIO',lt),s3:()=>stage(x,D.prog.length?4:3,'EL EQUIPO',lt),
    mision:()=>vMision(x,D,lt),programa:()=>vPrograma(x,D,lt),donde:()=>vDonde(x,D,lt),equipo:()=>vEquipo(x,D,lt),cierre:()=>cierre(x,D,L,lt)})[id]();
  x.restore();x.save();x.scale(K,K);x.fillStyle='rgba(0,0,0,.16)';for(let y=0;y<VH;y+=3)x.fillRect(0,y,VW,1);
  if(i>0&&lt<.18){x.fillStyle=`rgba(255,255,255,${(1-lt/.18)*.75})`;x.fillRect(0,0,VW,VH)}x.restore()}};
return AR})();
