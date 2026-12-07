// Mensajes al cliente según el pedido (7/12, Sandra): en cada etapa el mensaje nombra al cliente, al festejado
// y SOLO los formatos que pidió (ni uno de más ni uno de menos). Nada genérico.
const {chromium}=require('playwright');
const COMBOS=[['tarjeta'],['web'],['tarjeta','pdf'],['video'],['videol','web'],['tarjeta','pdf','video','videol','web'],['pdf','webp']];
module.exports=async(URL)=>{const b=await chromium.launch();const p=await b.newPage();const f=[];
 await p.goto(URL+'panel/');await p.waitForTimeout(2500);
 const r=await p.evaluate(COMBOS=>{const o=[];const tok=localStorage.getItem('digi_gh_token');localStorage.setItem('digi_gh_token','x');
  for(const it of COMBOS){selectTpl(it.includes('webp')?'com-celeste':'bau-paloma-celeste');
   state.client={nombre:'lucas pérez',tel:'2645551234',items:it.slice(),estado:'pagado'};state.data.nombre='Francesco';
   const S=SET.products,nom=id=>{const x=S.find(y=>y.id===id);return x?x.n:id};const ped=it.map(nom),otros=S.filter(x=>!it.includes(x.id)).map(x=>x.n);
   const hayA=it.some(i=>!/^web/.test(i)),hayW=it.some(i=>/^web/.test(i));
   state.client.muestraLink='https://x/i/demo/';if(hayA){state.client.entregaLink='https://x/i/final/';state.client.entregaVence='2026-12-10T20:00Z'}if(hayW){state.client.link='https://x/i/web/';state.client.webVence='2027-04-09'}
   const M={presupuesto:buildMsg('presupuesto'),demo:buildMsg('muestra'),cobro:buildMsg('pago'),pago_recibido:buildMsg('recibido'),entrega:buildMsg('entrega')};state.client.estado='senado';M.recordatorio_demo=msgRecordar(state.client,state.data);state.client.pagoPedidoEl='2026-12-07';M.recordatorio_pago=msgRecordar(state.client,state.data);
   for(const [k,m] of Object.entries(M)){const tag=it.join('+')+' · '+k;
    if(!/Lucas/.test(m)&&k!=='cobro_x')o.push(tag+': no nombra al cliente');if(!/Francesco/.test(m))o.push(tag+': no nombra al festejado');
    otros.forEach(n=>{if(m.toLowerCase().includes(n.toLowerCase()))o.push(tag+': menciona "'+n+'", que no pidió')});
    if(k!=='entrega'&&k!=='pago_recibido_x')ped.forEach(n=>{if(!m.toLowerCase().includes(n.toLowerCase()))o.push(tag+': no menciona "'+n+'"')});
    else{it.filter(i=>!/^web/.test(i)).forEach(i=>{if(!m.includes(nom(i))&&!m.toLowerCase().includes(nom(i).toLowerCase()))o.push(tag+': no menciona "'+nom(i)+'"')});if(hayW&&!m.includes('https://x/i/web/'))o.push(tag+': falta el link de la web');if(hayA&&!/3 días/.test(m))o.push(tag+': falta el plazo de descarga')}
    if(!hayW&&/\bweb\b/i.test(m))o.push(tag+': habla de la web y no la pidió');
    if(!hayA&&/descarg/i.test(m))o.push(tag+': habla de descargar y solo pidió la web');
    if(/⚠️|undefined|NaN|\[cargá/.test(m))o.push(tag+': mensaje incompleto')}}
  if(tok==null)localStorage.removeItem('digi_gh_token');else localStorage.setItem('digi_gh_token',tok);return o},COMBOS);
 r.forEach(x=>f.push('✗ Mensaje '+x));await b.close();return f};
if(require.main===module)module.exports(process.argv[2]||'http://localhost:8765/').then(f=>{console.log(f.length?f.join('\n'):'Mensajes OK ('+COMBOS.length+' combinaciones)');process.exit(f.length?1:0)});
