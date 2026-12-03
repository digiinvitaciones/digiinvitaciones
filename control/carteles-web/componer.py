# Arma el fondo de la invitación a pantalla completa (1080x1920) estirando una franja lisa
# del propio diseño para que fecha, hora y lugar queden DENTRO de la invitación (sin recuadros).
import json,sys
from PIL import Image
C=json.load(open(sys.argv[1]))
for k in sys.argv[2:]:
  c=C[k]['in'];t=Image.open(f'{k}-top.jpg').convert('RGB')
  x0,x1,yb=c['x'][0],c['x'][1],c.get('bottom',t.height);a,b=c['stretch']
  t=t.crop((x0,c.get('top',0),x1,yb));a-=c.get('top',0);b-=c.get('top',0);yb-=c.get('top',0);w=t.width;m=c.get('inset',0);CW,CH=1080-2*m,1920-2*m;s=CW/w
  top=t.crop((0,0,w,a));mid=t.crop((0,a,w,b));bot=t.crop((0,b,w,yb))
  th,bh=round(a*s),round((yb-b)*s);mh=CH-th-bh
  o=Image.new('RGB',(CW,CH))
  o.paste(top.resize((CW,th),Image.LANCZOS),(0,0))
  mm=mid.resize((CW,mh),Image.BICUBIC)
  if c.get('darken'):
    d0,d1=c['darken'];ov=Image.new('RGB',(CW,mh),c.get('dcol','#000'));import math;mk=Image.linear_gradient('L').resize((CW,mh)).point(lambda v:int(255*d0*math.sin(math.pi*v/255)**.45));mm=Image.composite(ov,mm,mk)
  o.paste(mm,(0,th))
  o.paste(bot.resize((CW,bh),Image.LANCZOS),(0,th+mh))
  if m:
    from PIL import ImageDraw
    f=Image.new('RGB',(1080,1920),c.get('bg','#000'));mk=Image.new('L',(CW,CH),0);ImageDraw.Draw(mk).rounded_rectangle((0,0,CW-1,CH-1),radius=c.get('r',40),fill=255);f.paste(o,(m,m),mk);o=f
  o.save(f'{k}-fondo.jpg',quality=92);print("zona datos",th+m,th+mh+m)
