/* DIGI-NOMBRES-FIT v1: el nombre de la portada SIEMPRE entra completo (sin cortarse), en celular y compu.
   Corre despues de los ajustes propios de cada diseno y solo achica si todavia no entra. Sin piso de tamano fijo. */
(function(){if(window.__digiFit)return;window.__digiFit=1;
var SEL='h1,#nm,.nm,.nm2,.cname,.h-name,.nameh,.name,.nombre,.names,.nombres,.bn,.std-top,.js-first,[data-fit]';
function clipBox(e){var vw=document.documentElement.clientWidth||innerWidth,L=6,R=vw-6,a=e.parentElement;
 while(a&&a!==document.documentElement){var c=getComputedStyle(a);if(/hidden|clip|auto|scroll/.test(c.overflowX)){var r=a.getBoundingClientRect();if(r.width>0){L=Math.max(L,r.left+2);R=Math.min(R,r.right-2)}}a=a.parentElement}
 return [L,R]}
function fitOne(e){if(!e.offsetParent&&getComputedStyle(e).position!=='fixed')return;var t=(e.textContent||'').trim();if(t.length<2)return;
 var cs=getComputedStyle(e);if(cs.display==='inline'){}
 var n=0,box=clipBox(e);
 function bad(){var r=e.getBoundingClientRect();if(!r.width)return false;var ow=e.scrollWidth>e.clientWidth+1&&cs.display!=='inline';
  /* el texto real (puede ser mas ancho que la caja si es nowrap) */
  var rg=document.createRange();rg.selectNodeContents(e);var tr=rg.getBoundingClientRect();
  return ow||tr.left<box[0]-1||tr.right>box[1]+1}
 while(bad()&&n<60){var fs=parseFloat(getComputedStyle(e).fontSize);if(fs<=9)break;e.style.fontSize=(fs*.94)+'px';n++}}
function go(){try{var L=document.querySelectorAll(SEL);for(var i=0;i<L.length;i++)fitOne(L[i])}catch(x){}}
function later(){go();setTimeout(go,400);setTimeout(go,1200);setTimeout(go,2600)}
if(document.readyState==='complete')later();else addEventListener('load',later);
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){setTimeout(go,60)});
var t;addEventListener('resize',function(){clearTimeout(t);t=setTimeout(go,350)});
addEventListener('orientationchange',function(){setTimeout(go,400)});
window.digiFit=go})();
