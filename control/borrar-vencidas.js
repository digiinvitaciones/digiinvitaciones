// Borra las invitaciones web de clientes (i/<carpeta>/index.html) cuya fecha
// <meta name="digi-vence" content="AAAA-MM-DD"> ya pasó (o "AAAA-MM-DDTHH:MMZ" para las demos, que duran 2 horas).
// Lo corre GitHub Actions cada hora.
// Uso: node control/borrar-vencidas.js [carpeta] [hoy AAAA-MM-DD]
const fs=require('fs'),path=require('path');
function borrarVencidas(root,hoy){
  const ahora=hoy||new Date().toISOString();hoy=ahora.slice(0,10);const borradas=[];
  if(!fs.existsSync(root))return borradas;
  for(const d of fs.readdirSync(root)){
    const f=path.join(root,d,'index.html');if(!fs.existsSync(f))continue;
    const m=fs.readFileSync(f,'utf8').slice(0,4000).match(/<meta name="digi-vence" content="(\d{4}-\d{2}-\d{2})(T[\d:.]+Z)?">/);
    if(m&&(m[2]?m[1]+m[2]<ahora:m[1]<hoy)){fs.rmSync(path.join(root,d),{recursive:true,force:true});borradas.push(d)}
  }
  return borradas}
module.exports={borrarVencidas};
if(require.main===module){const b=borrarVencidas(process.argv[2]||path.join(__dirname,'..','i'),process.argv[3]);console.log(b.length?'Borradas: '+b.join(', '):'Ninguna vencida')}
