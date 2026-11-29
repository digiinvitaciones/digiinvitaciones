# Arma el fondo de la invitación a pantalla completa (1080x1920) estirando una franja lisa
# del propio diseño para que fecha, hora y lugar queden DENTRO de la invitación (sin recuadros).
import json,sys
from PIL import Image
C=json.load(open(sys.argv[1]))
for k in sys.argv[2:]:
  c=C[k]['in'];t=Image.open(f'{k}-top.jpg').convert('RGB')
  x0,x1,yb=c['x'][0],c['x'][1],c.get('bottom',t.height);a,b=c['stretch']
  t=t.crop((x0,c.get('top',0),x1,yb));a-=c.get('top',0);b-=c.get('top',0);yb-=c.get('top',0);w=t.width;s=1080/w
  top=t.crop((0,0,w,a));mid=t.crop((0,a,w,b));bot=t.crop((0,b,w,yb))
  th,bh=round(a*s),round((yb-b)*s);mh=1920-th-bh
  o=Image.new('RGB',(1080,1920))
  o.paste(top.resize((1080,th),Image.LANCZOS),(0,0))
  o.paste(mid.resize((1080,mh),Image.BICUBIC),(0,th))
  o.paste(bot.resize((1080,bh),Image.LANCZOS),(0,th+mh))
  o.save(f'{k}-fondo.jpg',quality=92);print("zona datos",th,th+mh)
