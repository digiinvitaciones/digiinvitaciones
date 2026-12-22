/* ============ invitaciones web completas (de tus diseños) ============ */
const WEBS=[
 {id:'w-bautismo-i-celeste',ev:'Bautismo',name:'Bautismo I · celeste',dir:'bautismo-i',pal:'cielo',pair:'bau-i-web',cover:'bautismo-i.jpg',fill:'bautismo'},
 {id:'w-bautismo-i-rosa',ev:'Bautismo',name:'Bautismo I · rosa',dir:'bautismo-i',pal:'rosa',pair:'bau-paloma-rosa',cover:'bautismo-i-rosa.jpg',fill:'bautismo'},
 {id:'w-bautismo-i-verde',ev:'Bautismo',name:'Bautismo I · verde',dir:'bautismo-i',pal:'verde',pair:'bau-paloma-verde',cover:'bautismo-i-verde.jpg',fill:'bautismo'},
 {id:'w-bautismo-i-lila',ev:'Bautismo',name:'Bautismo I · lila',dir:'bautismo-i',pal:'lavanda',pair:'bau-paloma-lila',cover:'bautismo-i-lila.jpg',fill:'bautismo'},
 {id:'w-bodas-saten',ev:'Bodas',name:'Satén',dir:'bodas-saten',pair:'boda-saten-verde',cover:'bodas-saten.jpg',fill:'saten'},
 {id:'w-xv-holografica',ev:'15 años',name:'XV Holográfica',dir:'xv-holografica',pair:'xv-holo',cover:'t-xv-holo.jpg',fill:'holo',holo:1},
 {id:'w-xv-mariposas-360',ev:'15 años',name:'XV Mariposas de plata',dir:'xv-mariposas-360',pair:'xv-mariposas',cover:'t-xv-mariposas.jpg',fill:'mariposas'},
 {id:'w-xv-medianoche',ev:'15 años',name:'XV Medianoche',dir:'xv-medianoche',pair:'xv-medianoche',cover:'xv-medianoche.jpg',fill:'xv'},
 {id:'w-baby-ii',ev:'Baby shower',name:'Baby shower II',dir:'baby-shower-ii',pair:'baby-ciguena',cover:'baby-shower-ii.jpg',fill:'baby'},
 {id:'w-baby-iii',ev:'Baby shower',name:'Baby shower III',dir:'baby-shower-iii',pair:'baby-globo',cover:'baby-shower-iii.jpg',fill:'baby'},
 {id:'w-baby-iv',ev:'Baby shower',name:'Baby shower IV',dir:'baby-shower-iv',pair:'baby-telon',cover:'baby-shower-iv.jpg',fill:'baby'},
 {id:'w-inf-bloques',ev:'Infantiles',name:'Infantiles I · Bloques',dir:'infantiles-i-bloques',pair:'web-bloques',cover:'infantiles-i-bloques.jpg',fill:'bloques'},
 {id:'w-inf-pixeles',ev:'Infantiles',name:'Infantiles II · Pixeles',dir:'infantiles-ii-pixeles',pair:'web-pixeles',cover:'infantiles-ii-pixeles.jpg',fill:'pixeles'},
 {id:'w-inf-autos',ev:'Infantiles',name:'Infantiles III · Autos de carrera',dir:'infantiles-iii-autos',pair:'web-autos',cover:'infantiles-iii-autos.jpg',fill:'autos'},
 {id:'w-inf-sheriff',ev:'Infantiles',name:'Infantiles IV · Sheriff',dir:'infantiles-iv-sheriff',pair:'web-sheriff',cover:'infantiles-iv-sheriff.jpg',fill:'sheriff'},
 {id:'w-inf-estrellas',ev:'Infantiles',name:'Infantiles V · Estrellas',dir:'infantiles-v-estrellas',pair:'web-estrellas',cover:'infantiles-v-estrellas.jpg',fill:'estrellas'},
 {id:'w-inf-gamer',ev:'Infantiles',name:'Infantiles VI · Batalla gamer',dir:'infantiles-vi-gamer',pair:'web-gamer',cover:'infantiles-vi-gamer.jpg',fill:'gamer'},
 {id:'w-dieciocho-iv-neon-azul',ev:'18 años',name:'18 años · Neón azul',dir:'dieciocho-iv-neon-azul',pair:'web-18-azul',cover:'t-web-dieciocho-iv.jpg',fill:'dieciocho'},
 {id:'w-dieciocho-vi-finca',ev:'18 años',name:'18 años · Fiesta en la finca',dir:'dieciocho-vi-finca',pair:'web-18-finca',cover:'t-web-dieciocho-vi.jpg',fill:'dieciocho'},
 {id:'w-dieciocho-v-corona-dorada',ev:'18 años',name:'18 años · Corona dorada',dir:'dieciocho-v-corona-dorada',pair:'web-18-dorado',cover:'t-web-dieciocho-v.jpg',fill:'dieciocho'},
 {id:'w-inf-arcade',ev:'Infantiles',name:'Infantiles VII · Arcade',dir:'infantiles-vii-arcade',pair:'web-arcade',cover:'infantiles-vii-arcade.jpg',fill:'arcade'},
 {id:'w-comunion-ii-lazo-rosa',ev:'Comunión',name:'Comunión II · Lazo rosa',dir:'comunion-ii-lazo-rosa',pair:'com-ii-web',cover:'t-com-ii-web.jpg',fill:'comsandra',clasica:1},
 {id:'w-comunion-iii-medallon-dorado',ev:'Comunión',name:'Comunión III · Medallón dorado',dir:'comunion-iii-medallon-dorado',pair:'com-iii-web',cover:'t-com-iii-web.jpg',fill:'comsandra',clasica:1},
 {id:'w-comunion-iv-lirios-salvia',ev:'Comunión',name:'Comunión IV · Lirios y salvia',dir:'comunion-iv-lirios-salvia',pair:'com-iv-web',cover:'t-com-iv-web.jpg',fill:'comsandra',clasica:1},
 {id:'w-comunion-v-arco-celeste',ev:'Comunión',name:'Comunión V · Arco celeste',dir:'comunion-v-arco-celeste',pair:'com-v-web',cover:'t-com-v-web.jpg',fill:'comsandra',clasica:1},
 {id:'w-comunion-vi-palomas-y-rosas',ev:'Comunión',name:'Comunión VI · Palomas y rosas',dir:'comunion-vi-palomas-y-rosas',pair:'com-vi-web',cover:'t-web-comunion-vi.jpg',fill:'comnueva'},
 {id:'w-comunion-vii-trigo-y-uvas',ev:'Comunión',name:'Comunión VII · Trigo y uvas',dir:'comunion-vii-trigo-y-uvas',pair:'com-vii-web',cover:'t-web-comunion-vii.jpg',fill:'comnueva'},
 {id:'w-comunion-viii-paloma-y-cruz',ev:'Comunión',name:'Comunión VIII · Paloma y cruz',dir:'comunion-viii-paloma-y-cruz',pair:'com-viii-web',cover:'t-web-comunion-viii.jpg',fill:'comnueva'},
 {id:'w-comunion-ix-arco-de-luz',ev:'Comunión',name:'Comunión IX · Arco de luz',dir:'comunion-ix-arco-de-luz',pair:'com-ix-web',cover:'t-web-comunion-ix.jpg',fill:'comnueva'},
 {id:'w-comunion-x-hojas-azules',ev:'Comunión',name:'Comunión X · Hojas azules',dir:'comunion-x-hojas-azules',pair:'com-x-web',cover:'t-web-comunion-x.jpg',fill:'comnueva'},
 {id:'w-comunion-xi-corona-de-hojas',ev:'Comunión',name:'Comunión XI · Corona de hojas',dir:'comunion-xi-corona-de-hojas',pair:'com-xi-web',cover:'t-web-comunion-xi.jpg',fill:'comnueva'},
 {id:'w-comunion-xii-vitral-celeste',ev:'Comunión',name:'Comunión XII · Vitral celeste',dir:'comunion-xii-vitral-celeste',pair:'com-xii-web',cover:'t-web-comunion-xii.jpg',fill:'comnueva'},
 {id:'w-comunion-celeste',ev:'Comunión',name:'Comunión I · celeste',dir:'comunion',pal:'varon',pair:'web-comunion',cover:'comunion.jpg',fill:'comunion'},
 {id:'w-comunion-rosa',ev:'Comunión',name:'Comunión I · rosa',dir:'comunion',pal:'nena',pair:'com-rosa',cover:'comunion-nena.jpg',fill:'comunion'},
 {id:'w-comunion-marfil',ev:'Comunión',name:'Comunión I · marfil y salvia',dir:'comunion',pal:'neutro',pair:'com-marfil',cover:'comunion-neutro.jpg',fill:'comunion'},
];
/* 8/12 Sandra: datos extra que muestra cada web (el formulario del catálogo los pide; F_EXTRA en index.html tiene que coincidir) */
const WEB_EXTRA={'comunion':{padres:1,padrinos:1,fotos:3,sinDress:1},'bautismo-i':{padres:1,padrinos:1,fotos:3,sinDress:1},'bodas-saten':{fotos:7},'xv-medianoche':{fotos:7},'infantiles-i-bloques':{fotos:3},'infantiles-ii-pixeles':{fotos:3},'infantiles-iii-autos':{fotos:3},'dieciocho-iv-neon-azul':{album:1,sinFrase:1,sinProg:1},'dieciocho-v-corona-dorada':{album:1,sinFrase:1,sinProg:1},'dieciocho-vi-finca':{album:1,sinFrase:1,sinProg:1},'comunion-ii-lazo-rosa':{padres:1,padrinos:1,fotos:3,sinDress:1},'comunion-iii-medallon-dorado':{padres:1,padrinos:1,fotos:3,sinDress:1},'comunion-iv-lirios-salvia':{padres:1,padrinos:1,fotos:3,sinDress:1},'comunion-v-arco-celeste':{padres:1,padrinos:1,fotos:3,sinDress:1},'comunion-vi-palomas-y-rosas':{padres:1,padrinos:1,sinDress:1},'comunion-vii-trigo-y-uvas':{padres:1,padrinos:1,sinDress:1},'comunion-viii-paloma-y-cruz':{padres:1,padrinos:1,sinDress:1},'comunion-xii-vitral-celeste':{padres:1,padrinos:1,sinDress:1},'comunion-xi-corona-de-hojas':{padres:1,padrinos:1,sinDress:1},'comunion-x-hojas-azules':{padres:1,padrinos:1,sinDress:1},'comunion-ix-arco-de-luz':{padres:1,padrinos:1,sinDress:1}};
Object.keys(WEB_EXTRA).forEach(k=>{delete WEB_EXTRA[k].fotos});/* 18/12: sin galería de fotos por ahora */
function webFotosMax(){try{const w=state.web&&webById(state.web);return w&&WEB_EXTRA[w.dir]&&WEB_EXTRA[w.dir].fotos||3}catch(e){return 3}}
/* repite las fotos hasta completar n lugares */
function galN(G,n){const o=[];for(let i=0;i<n;i++)o.push(G[i%G.length]);return o}
function webGal(){return []}/* 18/12: sin galería de fotos por ahora (antes: fotos del cliente) */
/* pone las fotos del cliente en las 3 tarjetas .ph de la galería (si manda 1 o 2, se repiten) */
function galFill(h,G){for(let i=0;i<3;i++)h=h.replace(new RegExp('(<div class="ph" data-p="'+i+'"><div class="im">)[\\s\\S]*?(</div></div>)'),(m,a,b)=>a+'<img src="'+G[i%G.length]+'" alt="Foto '+(i+1)+'" style="width:100%;height:100%;object-fit:cover;border-radius:inherit;display:block">'+b);return h}
const WEB_BASE='../demos/',WEB_IMG='../img/';
const webById=id=>WEBS.find(w=>w.id===id);
const webCover=w=>(window.WEB_COVERS&&WEB_COVERS[w.cover])||WEB_IMG+w.cover;
const jsq=s=>JSON.stringify(String(s==null?'':s)).replace(/</g,'\\u003c');
const hesc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function wDate(d){const f=parseDate(d.fecha);return f?{f,dia:DIAS[f.getDay()],n:f.getDate(),mes:MESES[f.getMonth()],mm:String(f.getMonth()+1).padStart(2,'0'),dd:String(f.getDate()).padStart(2,'0'),y:f.getFullYear()}:null}
const cap=s=>s?s[0].toUpperCase()+s.slice(1):s;
function splitPadres(txt){const out={padres:'',padrinos:'',otros:[]};String(txt||'').split(/\n+/).map(x=>x.trim()).filter(Boolean).forEach(l=>{const v=l.replace(/^[^:]{0,30}:\s*/,'');if(/padrin/i.test(l))out.padrinos=v;else if(/pap|padres|mam/i.test(l))out.padres=v;else out.otros.push(l)});if(!out.padres&&out.otros.length)out.padres=out.otros.shift().replace(/^[^:]{0,30}:\s*/,'');return out}
/* inserta código justo después de un objeto "var X={...};" (llaves balanceadas) */
function afterObj(h,start,code){const i=h.indexOf(start);if(i<0)return h;let j=h.indexOf('{',i),dep=0,k=j,q=null;for(;k<h.length;k++){const c=h[k];if(q){if(c==='\\'){k++;continue}if(c===q)q=null;continue}if(c==='"'||c==="'")q=c;else if(c==='{')dep++;else if(c==='}'){dep--;if(!dep)break}}let e=k+1;while(h[e]===')'||h[e]===' ')e++;if(h[e]===';')e++;return h.slice(0,e)+'\n'+code+'\n'+h.slice(e)}
/* datos comunes de las webs infantiles */
function infD(d){const D=wDate(d);const ini=d.hora||'16:00';const [hh,mm]=ini.split(':').map(Number);const fin=String(Math.min(23,(hh||0)+3)).padStart(2,'0')+':'+String(mm||0).padStart(2,'0');
  const edad=(String(d.numero||'').match(/\d+/)||[''])[0];return {D,ini,fin,edad,nom:d.nombre||'',lugar:d.lugar||'',dir:d.direccion||'',mapa:[d.lugar,d.direccion].filter(Boolean).join(', '),wa:d.wa||'',alias:d.alias||'',dress:d.dress||''}}
const J=o=>JSON.stringify(o).replace(/</g,'\\u003c');
/* las demos infantiles toman sus datos de window.__C (si está) y si no de var C */
function setC(h,o){return h.includes('window.__C=')?afterObj(h,'window.__C=','Object.assign(window.__C,'+J(o)+');'):afterObj(h,'var C=','Object.assign(C,'+J(o)+');')}
function rep(h,a,b,all){if(!a)return h;return all?h.split(a).join(b):h.replace(a,()=>b)}
function hideCss(h,css){return h.replace('</head>','<style id="digi-fill">'+css+'</style></head>')}
function sectionWith(h,txt){const i=h.indexOf(txt);if(i<0)return h;const s=h.lastIndexOf('<section',i);if(s<0)return h;return h.slice(0,s+8)+' hidden style="display:none!important"'+h.slice(s+8)}

/* programa del cliente en cada web: nunca queda el de ejemplo; si no hay programa, esa parte no sale */
function progItems(d){return String(d.programa||'').split('\n').map(l=>l.trim()).filter(Boolean).slice(0,8).map(l=>{const m=l.match(/^(\d{1,2}[:.]\d{2})\s*(?:hs\.?)?\s*[-–·:]?\s*(.*)$/i);return m?{h:m[1].replace('.',':').padStart(5,'0'),t:m[2]||''}:{h:'',t:l}})}
function evList(h,tag,P){const re=new RegExp('<div class="ev"><time>[^<]*</time><'+tag+'>[^<]*</'+tag+'><p>[^<]*</p></div>\\s*','g');const i=h.search(re);if(i<0)return h;
  const nu=P.map(x=>'<div class="ev"><time>'+hesc(x.h)+'</time><'+tag+'>'+hesc(x.t)+'</'+tag+'><p></p></div>\n').join('');return h.slice(0,i)+nu+h.slice(i).replace(re,'')}
function progWeb(h,d,w){const P=progItems(d);
  if(w.fill==='saten'){if(!P.length)return sectionWith(h,'<section id="crono">');return evList(h,'h4',P)}
  if(w.fill==='xv'){if(!P.length)return sectionWith(h,'Cómo será la noche');return evList(h,'h3',P)}
  if(w.fill==='pixeles'){h=setC(h,{programa:P.map(x=>({h:x.h,t:x.t,d:''}))});if(!P.length)h=sectionWith(h,'Misiones de la fiesta');return h}
  if(w.fill==='sheriff'){h=h.replace(/program:\[[\s\S]*?\n\s*\],/,()=>'program:'+J(P.map(x=>[x.h,x.t,'']))+',');if(!P.length)h=sectionWith(h,'<section id="programa"');return h}
  if(w.fill==='comunion'){if(!P.length)return sectionWith(h,'<h2>El programa</h2>');const i=h.indexOf('<div class="tl">');if(i>=0){const e=h.indexOf('</div>\n  </div>\n',i);if(e>0)h=h.slice(0,i)+'<div class="tl">'+P.map(x=>'<div class="it"><i class="dot"></i><div class="hr gd">'+hesc(x.h)+'</div><div class="tx">'+hesc(x.t)+'</div></div>').join('')+h.slice(e)}return h}
  if(w.fill==='bautismo'&&P.length){const i=h.indexOf('<div class="tl">');if(i>=0){const e=h.indexOf('</div>\n  </div>\n',i);if(e>0)h=h.slice(0,i)+'<div class="tl">'+P.map(x=>'<div class="it"><i class="dot"></i><div class="hr gd">'+hesc(x.h)+'</div><div class="tx">'+hesc(x.t)+'</div></div>').join('')+h.slice(e)}}
  return h}

const FILLS={
 dieciocho(h,d){const D=wDate(d);const nom=d.nombre||'',hora=d.hora||'21:00';
  const hf=d.horaFin||'';const m=x=>{const p=String(x).split(':');return (+p[0]||0)*60+(+p[1]||0)};
  const dur=hf?(((m(hf)-m(hora))+1440)%1440||360)/60:6;
  const C={nombre:nom,fecha:D?(d.fecha+'T'+hora+':00-03:00'):'',fechaTxt:D?cap(D.dia)+' '+D.n+' de '+D.mes+' de '+D.y:'',horaTxt:hora+' hs',lugar:[d.lugar,d.direccion].filter(Boolean).join(', '),vest:d.dress||'',alias:d.alias||'',wa:String(d.wa||'').replace(/\D/g,''),fotos:/^https:\/\/(photos\.app\.goo\.gl|photos\.google\.com|drive\.google\.com)/i.test(String(d.fotos||'').trim())?String(d.fotos).trim():'',duracionHoras:dur};
  h=h.replace(/var C=\{[^\n]*\};/,()=>'var C='+J(C)+';');
  if(!C.alias)h=sectionWith(h,'Mesa de regalos');
  if(!C.vest)h=sectionWith(h,'Código de vestimenta');
  if(!D)h=sectionWith(h,'Falta poco');
  return h},
 bautismo(h,d,w){const D=wDate(d);const nom=d.nombre||'';const hora=d.hora||'00:00';
  if(D){h=h.replace(/var CFG=\{[^\n]*\};/,()=>'var CFG={date:new Date('+jsq(d.fecha+'T'+hora+':00-03:00')+'),endH:5,title:'+jsq('Bautismo de '+nom)+',loc:'+jsq([d.lugar,d.direccion].filter(Boolean).join(', '))+',alias:'+jsq(d.alias||'')+'};');
   h=rep(h,'id="dsmall">Sábado 16 de enero de 2027<','id="dsmall">'+hesc(D.dia+' '+D.n+' de '+D.mes+' de '+D.y)+'<');}
  h=rep(h,'id="nm">Nombre<','id="nm">'+hesc(nom)+'<');h=rep(h,'id="nm2">Nombre<','id="nm2">'+hesc(nom)+'<');
  h=h.replace('<html lang="es" data-pal="cielo">','<html lang="es" data-pal="'+w.pal+'">');
  const P=splitPadres(d.padres);
  h=rep(h,'<div class="nm">Lucía y Diego</div>','<div class="nm">'+hesc(P.padres)+'</div>');h=rep(h,'<div class="nm">Carla y Juan</div>','<div class="nm">'+hesc(P.padrinos)+'</div>');
  let css='#proto{display:none!important}';
  {const G=webGal();if(G.length)h=galFill(h,G);else h=sectionWith(h,'<div class="gal rev" id="gal">')}if(!P.padres&&!P.padrinos)h=sectionWith(h,'Sus padres y padrinos');else{if(!P.padres)css+='.pp .cardw:first-child{display:none}';if(!P.padrinos)css+='.pp .cardw:last-child{display:none}'}
  const fecha=D?cap(D.dia)+' '+D.n+' de '+D.mes:'';
  h=rep(h,'<div class="t">Sábado 16 de enero · 15:00 hs</div>','<div class="t">'+hesc(fecha+(d.hora?' · '+d.hora+' hs':''))+'</div>');
  h=rep(h,'<h3>Parroquia Nuestra Señora</h3>','<h3>'+hesc(d.lugar)+'</h3>');h=rep(h,'<p>Av. San Martín 1234</p>','<p>'+hesc(d.direccion)+'</p>');
  h=rep(h,'Parroquia Nuestra Señora, Av. San Martín 1234',hesc([d.lugar,d.direccion].filter(Boolean).join(', ')),true);
  if(d.lugar2){h=rep(h,'<div class="t">Sábado 16 de enero · 17:00 hs</div>','<div class="t">'+hesc(fecha+(d.hora2?' · '+d.hora2+' hs':''))+'</div>');h=rep(h,'<h3>Salón Los Jardines</h3>','<h3>'+hesc(d.lugar2)+'</h3>');h=rep(h,'<p>Calle Las Rosas 567</p>','<p>'+hesc(d.direccion2)+'</p>');h=rep(h,'Salón Los Jardines, Calle Las Rosas 567',hesc([d.lugar2,d.direccion2].filter(Boolean).join(', ')),true)}
  else{h=rep(h,'<div class="rev" style="margin-top:40px"><h2>La celebración</h2></div>','');css+='#cel{display:none!important}'}
  const i=h.indexOf('<div class="tl">');if(i>=0){const e=h.indexOf('</section>',i);const it=[[d.hora,'Ceremonia de Bautismo']];if(d.lugar2)it.push([d.hora2||'','Celebración en '+d.lugar2]);h=h.slice(0,i)+'<div class="tl">'+it.filter(x=>x[0]).map(x=>'<div class="it"><i class="dot"></i><div class="hr gd">'+hesc(x[0])+'</div><div class="tx">'+hesc(x[1])+'</div></div>').join('')+'</div>\n  </div>\n'+h.slice(e)}
  if(d.alias)h=rep(h,'id="alias">nombre.bautismo<','id="alias">'+hesc(d.alias)+'<');else{const a=h.indexOf('<!-- REGALOS -->'),b=h.indexOf('<!-- CONFIRMACIÓN -->');if(a>0&&b>a)h=h.slice(0,a)+h.slice(b)}
  const L=parseDate(d.limite);h=rep(h,'<p class="lead">Respondé antes del 2 de enero de 2027</p>',L?'<p class="lead">Respondé antes del '+L.getDate()+' de '+MESES[L.getMonth()]+' de '+L.getFullYear()+'</p>':'');
  h=rep(h,'#BautismoDeNombre','#BautismoDe'+hesc(nom.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^A-Za-z0-9]/g,'')));
  return hideCss(h,css)},
comnueva(h,d){/* 11/12: Comunión VI a VIII (acuarelas con velón y música) */const D=wDate(d);const P=splitPadres(d.padres);const lk=x=>/^https:\/\//i.test(String(x||'').trim())?String(x).trim():'';const L=parseDate(d.limite);
  const C={nombre:d.nombre||'',fecha:D?d.fecha:'',hora1:d.hora||'',hora2:d.hora2||'',lugar:d.lugar||'',dir:d.direccion||'',mapa:lk(d.mapa),lugar2:d.lugar2||'',dir2:d.direccion2||'',mapa2:lk(d.mapa2),padres:P.padres||'',padrinos:P.padrinos||'',alias:d.alias||'',wa:String(d.wa||'').replace(/\D/g,''),limite:L?L.getDate()+' de '+MESES[L.getMonth()]:'',frase:d.frase||'',programa:progItems(d)};
  return h.replace(/var EV=\{[^\n]*\};/,()=>'var EV='+J(C)+';')},
comsandra(h,d){/* 10/12: Comunión II a V (webs de Sandra) */const D=wDate(d);const hora=d.hora||'17:00';const lk=x=>/^https:\/\//i.test(String(x||'').trim())?String(x).trim():'';
  const C={nombre:d.nombre||'',fecha:D?d.fecha+'T'+hora:'',iglesia:d.lugar||'',dirIglesia:d.direccion||'',mapa:lk(d.mapa),lugar:d.lugar2||'',dirLugar:d.direccion2||'',mapa2:lk(d.mapa2),frase:d.frase||'',whatsapp:String(d.wa||'').replace(/\D/g,''),musica:'',programa:progItems(d),alias:d.alias||'',hora2:d.hora2||'',limite:(()=>{const L=parseDate(d.limite);return L?L.getDate()+' de '+MESES[L.getMonth()]+' de '+L.getFullYear():''})(),padres:splitPadres(d.padres).padres,padrinos:splitPadres(d.padres).padrinos};
  h=h.replace(/var C=\{[^\n]*\};/,()=>'var C='+J(C)+';');
  {const G=webGal();if(G.length)h=galFill(h,G);else h=sectionWith(h,'Mis recuerdos')}
  let css='';if(!C.frase)css+='.frase{display:none!important}';if(!D)css+='#faltan,#count{display:none!important}';if(!C.whatsapp)css+='#sRsvp{display:none!important}';
  return css?hideCss(h,css):h},
comunion(h,d,w){const D=wDate(d);const nom=d.nombre||'';const hora=d.hora||'';const fecha=D?cap(D.dia)+' '+D.n+' de '+D.mes:'';
  if(D){h=h.replace(/var CFG=\{[^\n]*\};/,()=>'var CFG={date:new Date('+jsq(d.fecha+'T'+(hora||'00:00')+':00-03:00')+'),endH:7,title:'+jsq('Primera Comunión de ')+',loc:'+jsq([d.lugar,d.direccion].filter(Boolean).join(', '))+',alias:'+jsq(d.alias||'')+'};');
   h=rep(h,'id="dsmall">Sábado 7 de noviembre de 2027 · 10:00 hs<','id="dsmall">'+hesc(D.dia[0].toUpperCase()+D.dia.slice(1)+' '+D.n+' de '+D.mes+' de '+D.y+(hora?' · '+hora+' hs':''))+'<');}
  h=h.replace(/var NAMES=\{[^\n]*\};/,()=>'var NAMES={varon:'+jsq(nom)+',nena:'+jsq(nom)+',neutro:'+jsq(nom)+'};');
  h=rep(h,'>Nombre<','>'+hesc(nom)+'<',true);
  h=h.replace('<html lang="es" data-pal="varon">','<html lang="es" data-pal="'+w.pal+'">');
  h=rep(h,'#PrimeraComuniónDeNombre','#PrimeraComuniónDe'+hesc(nom.normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^A-Za-z0-9]/g,'')));
  let css='#proto{display:none!important}';
  const P=splitPadres(d.padres);
  h=rep(h,'<div class="t">Mis padres</div><div class="nm">Nombre y Nombre</div>','<div class="t">Mis padres</div><div class="nm">'+hesc(P.padres)+'</div>');h=rep(h,'<div class="t">Mis padrinos</div><div class="nm">Nombre y Nombre</div>','<div class="t">Mis padrinos</div><div class="nm">'+hesc(P.padrinos)+'</div>');
  if(!P.padres&&!P.padrinos)h=sectionWith(h,'Mis padres y padrinos');else{if(!P.padres)css+='.pp .cardw:first-child{display:none}';if(!P.padrinos)css+='.pp .cardw:last-child{display:none}'}
  {const G=webGal();if(G.length)h=galFill(h,G);else h=sectionWith(h,'Mis recuerdos')}
  h=rep(h,'<div class="t">Sábado 7 de noviembre · 10:00 hs</div>','<div class="t">'+hesc(fecha+(hora?' · '+hora+' hs':''))+'</div>');
  h=rep(h,'<h3>Parroquia San José</h3>','<h3>'+hesc(d.lugar)+'</h3>');h=rep(h,'<p>Av. Libertador 2450</p>','<p>'+hesc(d.direccion)+'</p>');
  h=rep(h,'Parroquia San José, Av. Libertador 2450',hesc([d.lugar,d.direccion].filter(Boolean).join(', ')),true);
  if(d.lugar2){h=rep(h,'<div class="t">Sábado 7 de noviembre · 12:30 hs</div>','<div class="t">'+hesc(fecha+(d.hora2?' · '+d.hora2+' hs':''))+'</div>');h=rep(h,'<h3>Salón Jardín de Luz</h3>','<h3>'+hesc(d.lugar2)+'</h3>');h=rep(h,'<p>Calle Las Acacias 780</p>','<p>'+hesc(d.direccion2)+'</p>');h=rep(h,'Salón Jardín de Luz, Calle Las Acacias 780',hesc([d.lugar2,d.direccion2].filter(Boolean).join(', ')),true)}
  else{const a=h.indexOf('<div class="rev" style="margin-top:46px"><h2>La celebración</h2>'),b=h.indexOf('<div class="rev" style="margin-top:20px">');if(a>0&&b>a)h=h.slice(0,a)+h.slice(b)}
  if(d.frase)h=h.replace(/(<p class="q">)[^<]*(<\/p>)/,(m,a,b)=>a+'“'+hesc(d.frase)+'”'+b);
  if(d.alias)h=rep(h,'id="alias">nombre.comunion<','id="alias">'+hesc(d.alias)+'<');else{const a=h.indexOf('<!-- REGALOS -->'),b=h.indexOf('<!-- CONFIRMACIÓN -->');if(a>0&&b>a)h=h.slice(0,a)+h.slice(b)}
  const L=parseDate(d.limite);h=rep(h,'<p class="lead">Respondé antes del 25 de octubre de 2027</p>',L?'<p class="lead">Respondé antes del '+L.getDate()+' de '+MESES[L.getMonth()]+' de '+L.getFullYear()+'</p>':'');
  return hideCss(h,css)},
 saten(h,d){const ns=String(d.nombre||'').split(/\s*(?:&|\by\b)\s*/i).filter(Boolean);const n1=ns[0]||'',n2=ns[1]||'';const D=wDate(d);const t=(d.hora||'19:00').split(':').map(Number);
  if(D)h=h.replace(/var CFG=\{[^\n]*\};/,()=>'var CFG={n1:'+jsq(n1)+',n2:'+jsq(n2)+',date:new Date('+D.y+','+(+D.mm-1)+','+D.n+','+t[0]+','+(t[1]||0)+',0),place:'+jsq([d.lugar,d.direccion].filter(Boolean).join(', '))+',title:'+jsq('Boda de '+n1+' y '+n2)+'};');
  h=rep(h,'>Sofía<','>'+hesc(n1)+'<',true);h=rep(h,'>Mateo<','>'+hesc(n2)+'<',true);h=rep(h,'Sofía &amp; Mateo',hesc(n1+' & '+n2),true);
  h=rep(h,'S &amp; M',hesc((n1[0]||'')+' & '+(n2[0]||'')));
  if(D){h=rep(h,'20 · 03 · 2027',D.dd+' · '+D.mm+' · '+D.y,true);h=rep(h,'SÁBADO · 20 · MARZO · 2027',(D.dia+' · '+D.n+' · '+D.mes+' · '+D.y).toUpperCase(),true);h=rep(h,'Sábado 20 de marzo · 19:00 h',hesc(cap(D.dia)+' '+D.n+' de '+D.mes+(d.hora?' · '+d.hora+' h':'')))}
  h=rep(h,'<h3>Estancia Los Aromos</h3>','<h3>'+hesc(d.lugar)+'</h3>');h=rep(h,'<p>Camino de los Álamos 1250<br>Pilar, Buenos Aires</p>','<p>'+hesc(d.direccion)+'</p>');
  if(d.alias)h=rep(h,'id="alias">SOFIA.MATEO.BODA<','id="alias">'+hesc(d.alias.toUpperCase())+'<');
  const tag=(n1+'Y'+n2+(D?D.y:'')).normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^A-Za-z0-9]/g,'');h=rep(h,'#SofiaYMateo2027','#'+tag);
  if(d.frase)h=rep(h,'Junto a nuestras familias<br>celebramos el comienzo de nuestra historia',hesc(d.frase));
  if(d.dress)h=rep(h,'Código de vestimenta</span></h2>','Código de vestimenta</span></h2>');
  {const G=webGal();if(G.length){const F=galN(G,7);h=h.replace(/var DEF=\{[\s\S]*?\};var ring=/,()=>'var DEF='+J(Object.assign({},F))+';var ring=')}else h=sectionWith(h,'<section id="galeria">')}
  h=sectionWith(h,'Cronograma');return h},
 xv(h,d){const P=splitPadres(d.padres);const o={name:d.nombre||'',date:d.fecha||'',time:d.hora||'',place:d.lugar||'',address:d.direccion||'',parents:P.padres?'Junto a mis padres, '+P.padres:'',alias:d.alias||''};
  h=h.replace(/(var EV=\{[\s\S]*?\};)/,(m)=>m+'\nObject.assign(EV,'+JSON.stringify(o).replace(/</g,'\\u003c')+');');
  if(!d.alias)h=sectionWith(h,'Tu presencia es mi mejor regalo');
  {const G=webGal();if(G.length){h=rep(h,'<p class="mute" style="margin-top:8px;font-size:15px">Acá van tus fotos</p>','');h=h.replace(/<\/body>(?![\s\S]*<\/body>)/,'<script>(function(){var F='+J(galN(G,7))+';[].forEach.call(document.querySelectorAll("#ring3d .ph"),function(p,i){p.style.background="url("+F[i%F.length]+") center/cover no-repeat";p.innerHTML=""})})()<\/script></body>')}else h=sectionWith(h,'Mis momentos')}
  h=sectionWith(h,'Cómo será la noche');return hideCss(h,'#pbtn,#pnl{display:none!important}')},
 mariposas(h,d){const D=wDate(d);const nom=d.nombre||'',hora=d.hora||'20:00';
  const hf=d.horaFin||(String(((+hora.split(':')[0]||0)+6)%24).padStart(2,'0')+':'+(hora.split(':')[1]||'00'));
  const lug=d.lugar||'',dir=d.direccion||'';
  const i=h.indexOf('<script>\nconst WA=');let A=i<0?h:h.slice(0,i),B=i<0?'':h.slice(i);
  /* botones de calendario y mapa */
  if(D){const ini=new Date(d.fecha+'T'+hora+':00-03:00'),fin=new Date(ini.getTime()+(((+hf.split(':')[0])*60+ +hf.split(':')[1])-((+hora.split(':')[0])*60+ +hora.split(':')[1])+1440)%1440*60000||21600000);const f=x=>x.toISOString().replace(/[-:]|\.\d{3}/g,'');
   A=A.replace(/href="https:\/\/calendar\.google\.com[^"]*"/,()=>'href="https://calendar.google.com/calendar/render?action=TEMPLATE&text='+encodeURIComponent('Mis XV años - '+nom)+'&dates='+f(ini)+'/'+f(fin)+'&location='+encodeURIComponent([lug,dir].filter(Boolean).join(', '))+'"')}
  A=A.replace(/href="https:\/\/www\.google\.com\/maps[^"]*"/,()=>'href="https://www.google.com/maps/search/?api=1&query='+encodeURIComponent([lug,dir].filter(Boolean).join(', '))+'"');
  if(D){A=rep(A,'Sábado 20 de marzo',hesc(cap(D.dia)+' '+D.n+' de '+D.mes),true);A=rep(A,'20 · 03 · 2027',D.dd+' · '+D.mm+' · '+D.y,true);A=rep(A,'XV · Valentina · 2027','XV · Valentina · '+D.y);A=rep(A,'20 de marzo',hesc(D.n+' de '+D.mes),true)}
  A=rep(A,'Desde las 20:00 hs a las 02:00 hs',hesc('Desde las '+hora+' hs a las '+hf+' hs'));A=rep(A,'20:00 a 02:00 hs',hesc(hora+' a '+hf+' hs'),true);
  A=rep(A,'Salón Los Jardines',hesc(lug),true);A=rep(A,'Av. Libertador 1234',hesc(dir),true);A=rep(A,'Valentina',hesc(nom),true);
  const bt=s=>String(s).replace(/\\/g,'\\\\').replace(/`/g,'\\`').replace(/\$\{/g,'\\${');
  B=rep(B,'const WA="5492640000000";','const WA='+jsq(String(d.wa||'').replace(/\D/g,''))+';');
  if(D){B=rep(B,'new Date("2027-03-20T20:00:00-03:00")','new Date('+jsq(d.fecha+'T'+hora+':00-03:00')+')');B=rep(B,'el 20 de marzo','el '+bt(D.n+' de '+D.mes),true)}
  B=rep(B,'Valentina',bt(nom),true);
  return A+B},
 holo(h,d){const o={name:d.nombre||'',date:d.fecha||'',time:d.hora||'',place:d.lugar||'',address:d.direccion||'',alias:d.alias||'',wa:d.wa||'',frase:d.frase||'',dress:d.dress||'',prog:d.programa||''};
  return h.replace(/(var EV=\{[^\n]*\};)/,(m)=>m+'\nObject.assign(EV,'+JSON.stringify(o).replace(/</g,'\\u003c')+');')},
 bloques(h,d){const I=infD(d);const o={nombre:I.nom.toUpperCase(),fecha:d.fecha||'',lugar:I.lugar,dir:I.dir,alias:I.alias?I.alias.toUpperCase():''};if(I.dress)o.vest=I.dress;
  h=afterObj(h,'var SAMPLE=','Object.assign(SAMPLE,'+J(o)+');');
  h=afterObj(h,'var S=','Object.assign(S,'+J({nombre:I.nom,fecha:d.fecha||'',ini:I.ini,fin:I.fin,lugar:I.lugar,dir:I.dir,alias:I.alias,vest:I.dress})+');'+(I.edad?'S.edad='+(+I.edad)+';':'')+(webGal().length?'S.gal='+J(galN(webGal(),3))+';':''));
  if(!webGal().length)h=sectionWith(h,'<h2>Galería</h2>');
  /* la entregada se ve como invitación, sin el editor */
  h=h.replace(/<\/body>(?![\s\S]*<\/body>)/,'<script>document.body.classList.add("vw")<\/script></body>');
  return hideCss(h,'.tabs,.panel{display:none!important}')},
 pixeles(h,d){const I=infD(d);const o={nombre:I.nom,fecha:d.fecha||'',horaInicio:I.ini,horaFin:I.fin,lugar:I.lugar,direccion:I.dir,mapa:I.mapa,whatsappAnfitrion:I.wa,alias:I.alias,aliasTitular:''};if(I.edad)o.edad=+I.edad;if(I.dress)o.vestimenta=I.dress;
  {const G=webGal();if(G.length)o.fotos=galN(G,3);else h=sectionWith(h,'Galería de aventuras')}
  return setC(h,o)},
 autos(h,d){const I=infD(d);const o={nombre:I.nom,fecha:d.fecha||'',horaInicio:I.ini,horaFin:I.fin,lugar:I.lugar,direccion:I.dir,mapa:I.mapa};if(I.edad)o.edad=+I.edad;
  {const G=webGal();if(G.length)o.fotos=galN(G,3);else h=sectionWith(h,'Fotos del piloto')}
  return setC(h,o)},
 gamer(h,d){const I=infD(d);const t=new Date(),hoy=t.getFullYear()+'-'+String(t.getMonth()+1).padStart(2,'0')+'-'+String(t.getDate()).padStart(2,'0');const o={nombre:I.nom,fecha:d.fecha||'',inicio:(d.fecha&&d.fecha<hoy)?d.fecha:hoy,horaInicio:I.ini,horaFin:I.fin,lugar:I.lugar,direccion:I.dir,mapa:I.mapa,whatsappAnfitrion:I.wa};if(I.edad)o.edad=+I.edad;
  return setC(h,o)},
 arcade(h,d){/* web de Sandra (IN-30): CONFIG con los datos del cliente; demo:false saca paletas y 'ver sorpresa' */const I=infD(d),D=I.D;const cap=s=>s?s[0].toUpperCase()+s.slice(1):s;const nom=(I.nom||'').toUpperCase();
  const o={demo:false,nombre:nom,fecha:D?cap(D.dia)+' '+D.n+' de '+D.mes:'',hora:d.hora?I.ini+' hs':'',lugar:[I.lugar,I.dir].filter(Boolean).join(' · '),mapa:I.mapa,whatsapp:I.wa,familia:'LA FAMILIA DE '+nom};if(I.edad)o.edad=String(+I.edad);if(d.fecha)o.fechaISO=d.fecha+'T'+I.ini+':00-03:00';
  return afterObj(h,'const CONFIG=','Object.assign(CONFIG,'+J(o)+');')},
 estrellas(h,d){const I=infD(d);const o={nombre:I.nom,fecha:d.fecha||'',horaInicio:I.ini,horaFin:I.fin,lugar:I.lugar,direccion:I.dir,mapa:I.mapa,whatsappAnfitrion:I.wa};if(I.edad)o.edad=+I.edad;
  return setC(h,o)},
 sheriff(h,d){const I=infD(d),D=I.D,n=hesc(I.nom),e=I.edad||'';const hr=x=>{const [a,b]=x.split(':').map(Number);const t=a<12?'de la mañana':a<20?'de la tarde':'de la noche';return (a%12||12)+(b?':'+String(b).padStart(2,'0'):'')+' '+t};
  const desde='De '+hr(I.ini).replace(/ de la (mañana|tarde|noche)$/,'')+' a '+hr(I.fin);
  h=rep(h,'Marcos',n,true);h=rep(h,'MARCOS',n.toUpperCase(),true);
  if(e){h=rep(h,'cumpliendo 5','cumpliendo '+e,true);h=rep(h,'<b>5</b>','<b>'+e+'</b>');h=rep(h,'<span class="five">5</span>','<span class="five">'+e+'</span>')}
  if(D){const mesA=D.mes.slice(0,3).toUpperCase(),diaA=D.dia.slice(0,3).toUpperCase().replace('SÁ','SÁ');
   h=rep(h,'Sábado 12 de diciembre de 2026, de 3 a 6 de la tarde',cap(D.dia)+' '+D.n+' de '+D.mes+' de '+D.y+', '+desde.toLowerCase(),true);
   h=rep(h,'Sábado 12 de diciembre · 15:00 h',cap(D.dia)+' '+D.n+' de '+D.mes+' · '+I.ini+' h');
   h=rep(h,'<span class="side">SÁB</span>','<span class="side">'+diaA+'</span>');h=rep(h,'<span class="day">12</span>','<span class="day">'+D.n+'</span>');h=rep(h,'DIC<small>2026</small>',mesA+'<small>'+D.y+'</small>');
   h=rep(h,'sáb 12/12, de 15 a 18 h',D.dia.slice(0,3)+' '+D.n+'/'+(+D.mm)+', de '+I.ini+' a '+I.fin+' h',true);
   h=rep(h,'new Date("2026-12-12T15:00:00-03:00")','new Date("'+d.fecha+'T'+I.ini+':00-03:00")');h=rep(h,'new Date("2026-12-12T18:00:00-03:00")','new Date("'+d.fecha+'T'+I.fin+':00-03:00")')}
  h=rep(h,'De 3 a 6 de la tarde',desde);
  h=rep(h,'<address>Salón El Rancho<br>Av. Libertador 1234</address>','<address>'+hesc(I.lugar)+'<br>'+hesc(I.dir)+'</address>');
  h=rep(h,'place:"Salón El Rancho, Av. Libertador 1234"','place:'+JSON.stringify(I.mapa));
  h=rep(h,'Av.+Libertador+1234',encodeURIComponent(I.mapa).replace(/%20/g,'+'),true);h=rep(h,'Av.%20Libertador%201234',encodeURIComponent(I.mapa),true);
  if(I.wa)h=rep(h,'wa:"5490000000000"','wa:'+JSON.stringify(I.wa));
  if(I.dress)h=rep(h,'¡Sombrero de vaquero bienvenido!',hesc(I.dress));
  return h},
 baby(h,d){const P=splitPadres(d.padres);const o={bebe:d.nombre||'',mama:P.padres||'',fecha:d.fecha||'',hora:d.hora||'',lugar:d.lugar||'',dir:d.direccion||'',alias:d.alias||''};if(d.frase)o.frase=d.frase;if(d.dress)o.vest=d.dress;
  h=h.replace(/(var S=\{[\s\S]*?ok:false\};)/,(m)=>m+'\nObject.assign(S,'+JSON.stringify(o).replace(/</g,'\\u003c')+');');return h}
};

function rsvpHook(d,title){if(!d.wa)return '';return '<script>(function(){var WA='+jsq(d.wa)+',EV='+jsq(title)+';function lb(el){if(el.id){var l=document.querySelector(\'label[for="\'+el.id+\'"]\');if(l)return l.textContent.trim()}var p=el.closest("label");if(p)return p.textContent.trim();var s=el.previousElementSibling;while(s&&s.tagName!=="LABEL")s=s.previousElementSibling;return s?s.textContent.trim():(el.placeholder||el.name||"")}'
 +'document.addEventListener("click",function(e){var b=e.target.closest("button,input[type=submit]");if(!b)return;var t=(b.textContent||b.value||"").trim().toLowerCase();if(!/enviar confirmaci|confirmar asistencia/.test(t)&&b.id!=="send")return;var box=b.closest("form")||b.closest(".rs")||b.closest("section")||document.body;var L=[],txt=0;var yn=box.querySelector(".yn .on");if(yn)L.push("Asistencia: "+yn.textContent.trim());'
 +'box.querySelectorAll("input,select,textarea").forEach(function(el){if(/hidden|button|submit/.test(el.type))return;if(el.offsetParent===null&&el.type!=="radio"&&el.type!=="checkbox"&&!el.value)return;var k=lb(el);if(/^acepto/i.test(k))return;if(el.type==="radio"){if(el.checked)L.push("Asistencia: "+k);return}if(el.type==="checkbox"){if(el.checked)L.push(k);return}var v=String(el.value||"").trim();if(!v)return;if(el.tagName==="SELECT"&&!el.dataset.touched){}if(el.type==="text"||el.tagName==="TEXTAREA")txt++;L.push(k+": "+v)});'
 +'if(!txt)return;window.open("https://wa.me/"+WA+"?text="+encodeURIComponent("¡Hola! Confirmo para "+EV+":\\n"+L.join("\\n")),"_blank")},true)})();<\/script>'}

/* nombres largos (ej. Francesco) siempre en una línea: nunca se cortan palabras; si no entra, achica la letra */
function fitJs(k){k=(+k||100)/100;return FIT_JS.replace('var S=1','var S='+k)}
const FIT_JS='<script>(function(){var S=1;function fit(){var L=document.querySelectorAll("h1,h2,.name,.nombre,.names,.nombres,[class*=hero] b,[data-fit]");for(var i=0;i<L.length;i++){var e=L[i];if(!e.clientWidth)continue;if(e.dataset.fs0==null)e.dataset.fs0=e.style.fontSize||"";else e.style.fontSize=e.dataset.fs0;if(S!==1&&e.tagName==="H1")e.style.fontSize=(parseFloat(getComputedStyle(e).fontSize)*S)+"px";e.style.wordBreak="keep-all";e.style.overflowWrap="normal";e.style.hyphens="none";var n=0;while(e.scrollWidth>e.clientWidth+1&&n<40){e.style.fontSize=(parseFloat(getComputedStyle(e).fontSize)*.94)+"px";n++}}}function go(){try{fit()}catch(x){}}if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",go);else go();addEventListener("load",function(){go();setTimeout(go,500);setTimeout(go,1500)});if(document.fonts&&document.fonts.ready)document.fonts.ready.then(go);var t;addEventListener("resize",function(){clearTimeout(t);t=setTimeout(go,200)})})();<\/script>';
const NOMBRES_FIT="<script id=\"digi-nombres-fit\">/* DIGI-NOMBRES-FIT v1: el nombre de la portada SIEMPRE entra completo (sin cortarse), en celular y compu.\n   Corre despues de los ajustes propios de cada diseno y solo achica si todavia no entra. Sin piso de tamano fijo. */\n(function(){if(window.__digiFit)return;window.__digiFit=1;\nvar SEL='h1,#nm,.nm,.nm2,.cname,.h-name,.nameh,.name,.nombre,.names,.nombres,.bn,.std-top,.js-first,[data-fit]';\nfunction clipBox(e){var vw=document.documentElement.clientWidth||innerWidth,L=6,R=vw-6,a=e.parentElement;\n while(a&&a!==document.documentElement){var c=getComputedStyle(a);if(/hidden|clip|auto|scroll/.test(c.overflowX)){var r=a.getBoundingClientRect();if(r.width>0){L=Math.max(L,r.left+2);R=Math.min(R,r.right-2)}}a=a.parentElement}\n return [L,R]}\nfunction fitOne(e){if(!e.offsetParent&&getComputedStyle(e).position!=='fixed')return;var t=(e.textContent||'').trim();if(t.length<2)return;\n var cs=getComputedStyle(e);if(cs.display==='inline'){}\n var n=0,box=clipBox(e);\n function bad(){var r=e.getBoundingClientRect();if(!r.width)return false;var ow=e.scrollWidth>e.clientWidth+1&&cs.display!=='inline';\n  /* el texto real (puede ser mas ancho que la caja si es nowrap) */\n  var rg=document.createRange();rg.selectNodeContents(e);var tr=rg.getBoundingClientRect();\n  return ow||tr.left<box[0]-1||tr.right>box[1]+1}\n while(bad()&&n<60){var fs=parseFloat(getComputedStyle(e).fontSize);if(fs<=9)break;e.style.fontSize=(fs*.94)+'px';n++}}\nfunction go(){try{var L=document.querySelectorAll(SEL);for(var i=0;i<L.length;i++)fitOne(L[i])}catch(x){}}\nfunction later(){go();setTimeout(go,400);setTimeout(go,1200);setTimeout(go,2600)}\nif(document.readyState==='complete')later();else addEventListener('load',later);\nif(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){setTimeout(go,60)});\nvar t;addEventListener('resize',function(){clearTimeout(t);t=setTimeout(go,350)});\naddEventListener('orientationchange',function(){setTimeout(go,400)});\nwindow.digiFit=go})();</script>";
async function toDataUrl(url){const r=await fetch(url);if(!r.ok)throw new Error('falta '+url);const b=await r.blob();return await new Promise(ok=>{const f=new FileReader();f.onload=()=>ok(f.result);f.readAsDataURL(b)})}
const webCache={};
async function buildWebInv(w,d){
  if(!webCache[w.dir]&&window.WEB_EMBED&&WEB_EMBED[w.dir])webCache[w.dir]=WEB_EMBED[w.dir];
  if(!webCache[w.dir]){const r=await fetch(WEB_BASE+w.dir+'/index.html');if(!r.ok)throw new Error('No encuentro la invitación web. Usá el panel online.');webCache[w.dir]=await r.text()}
  let h=webCache[w.dir].replace(/<!--WM-->[\s\S]*?<!--\/WM-->/g,'');
  // imágenes de la carpeta del diseño: van adentro del archivo
  const imgs=[...new Set((h.match(/[a-z0-9-]+\.(?:jpg|png|webp|m4a)/gi)||[]).filter(f=>!/^data/.test(f)))];
  for(const f of imgs){if(!new RegExp('(["\'(])'+f.replace('.','\\.')).test(h))continue;try{const u=await toDataUrl(WEB_BASE+w.dir+'/'+f);h=h.split('"'+f+'"').join('"'+u+'"').split('('+f+')').join('('+u+')').split("'"+f+"'").join("'"+u+"'")}catch(e){}}
  h=FILLS[w.fill](h,d,w);h=progWeb(h,d,w);
  /* 8/12: si el cliente no pone alias se saca Regalos; sin esto el script se cortaba y no abría la invitación (Comunión I y Bautismo I) */
  h=rep(h,"$('#copy').addEventListener(","($('#copy')||document.createElement('b')).addEventListener(",true);
  const title=(curTpl()?evTxt():'tu evento');
  h=h.replace(/<title>[^<]*<\/title>/,'<title>'+hesc(cap(title))+'</title>');
  h=h.replace(/<\/body>(?![\s\S]*<\/body>)/,rsvpHook(d,title)+fitJs(d.tamNombre)+NOMBRES_FIT+'</body>');
  return h}
function webFileName(){return fileBase().replace('invitacion-','invitacion-web-')+'.html'}
async function exportWebPremium(){const w=webById(state.web);status('Armando la invitación web…');const h=await buildWebInv(w,state.data);status('');await download(new Blob([h],{type:'text/html'}),webFileName());toast('Invitación web lista. Mandala o pedime que la suba con un link.')}
async function previewWeb(){const w=webById(state.web);if(!w)return;status('Armando la vista previa…');try{const h=marcaWeb(await buildWebInv(w,state.data));const ov=$('webPrev');ov.querySelector('iframe').srcdoc=h;ov.classList.add('on');document.body.style.overflow='hidden'}catch(e){toast(e.message)}status('')}
function closeWebPrev(){const ov=$('webPrev');ov.classList.remove('on');ov.querySelector('iframe').srcdoc='';document.body.style.overflow=''}
function hayWebFmt(){const it=(state.client&&state.client.items)||[];return !it.length||it.some(i=>/^web/.test(i))}
function selectWeb(id){const w=webById(id);if(!w)return;state.web=id;const old=curTpl();const pt=tplById(w.pair);
  if(pt&&(!old||old.ev!==pt.ev||!state.touched)){state.data={...BASE,...pt.d,letra:pt.d.letra||'Great Vibes'};state.touched=false}
  if(pt)state.tpl=pt.id;state.blank=false;
  document.querySelectorAll('.tpl').forEach(b=>b.classList.toggle('sel',b.dataset.web===id));
  fillForm();updatePhotoUI();redraw();updateWebUI();renderItems();renderMsg();toast(hayWebFmt()?'Elegiste el diseño "'+w.name+'". Completá los datos y tocá "Ver invitación web".':'Elegiste el diseño "'+w.name+'". Completá los datos en el paso 3.')}
function updateWebUI(){const w0=state.web&&webById(state.web),w=hayWebFmt()?w0:null;try{if(typeof fotosLlegUI==='function'&&fotosComp.length)setTimeout(fotosLlegUI,0)}catch(e){}['webPrevBtn','webPrevBtn2','webPrevBtn3'].forEach(k=>{const e=$(k);if(e)e.style.display=w?'':'none'});const sub=$('exWebSub');if(sub)sub.textContent=w?'invitación web "'+w.name+'"':'archivo listo para subir';
  {const ex=w&&WEB_EXTRA[w.dir]||{};const pf=$('padresField'),gf=$('galField');if(pf)pf.style.display=ex.padres?'':'none';if(gf)gf.style.display=ex.fotos?'':'none';const gl=$('galMax');if(gl)gl.textContent=ex.fotos||3}
  const box=$('webBox');if(box){box.classList.toggle('on',!!w);if(w)box.innerHTML='Estás armando la <b>invitación web '+hesc(w.name)+'</b>. Arriba ves la tarjeta que va con ella (imagen, PDF e imagen animada salen con ese diseño). Tocá <b>Ver invitación web</b> para ver la página completa.'}}

/* 10/12 Sandra: "Agendar en el calendario" con el evento cargado (en Android se abre en Chrome). Bloque: control/cal.html */
const CAL_BLOCK="<!--CAL--><script>/* Agendar en el calendario (10/12, Sandra): el evento ya cargado, solo falta Guardar. En Android la app de Google Calendar abre el calendario sin el evento, por eso ahí se abre en Chrome. */(function(){var R=/^https:\\/\\/calendar\\.google\\.com\\/calendar\\/render\\?/;window.addEventListener('click',function(e){var a=e.target&&e.target.closest&&e.target.closest('a[href]');if(!a)return;var u=a.href;if(!R.test(u))return;if(!/[?&]details=/.test(u)){u+='&details='+encodeURIComponent('¡Te esperamos!');a.href=u}var ua=navigator.userAgent;if(/Android/i.test(ua)&&!/; wv\\)/.test(ua)){e.preventDefault();location.href='intent://'+u.slice(8)+'#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url='+encodeURIComponent(u)+';end'}},true)})();<\/script><!--/CAL-->";
function conCal(h){if(!h||/<!--CAL-->/.test(h))return h;return /<\/body>/i.test(h)?h.replace(/<\/body>(?![\s\S]*<\/body>)/i,CAL_BLOCK+'</body>'):h+CAL_BLOCK}
