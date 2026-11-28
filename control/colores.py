# Compara la paleta de cada web con su tarjeta: color promedio en Lab (sin el sello ni los bordes).
import json,sys
from PIL import Image
def lab(c):
    def f(u):
        u/=255;return ((u+.055)/1.055)**2.4 if u>.04045 else u/12.92
    r,g,b=[f(x) for x in c];X=(r*.4124+g*.3576+b*.1805)/.95047;Y=r*.2126+g*.7152+b*.0722;Z=(r*.0193+g*.1192+b*.9505)/1.08883
    h=lambda t:t**(1/3) if t>.008856 else 7.787*t+16/116
    return (116*h(Y)-16,500*(h(X)-h(Y)),200*(h(Y)-h(Z)))
def media(fs):
    acc=[0,0,0];n=0
    for f in fs:
        im=Image.open(f).convert('RGB');w,h=im.size;im=im.crop((int(w*.08),int(h*.06),int(w*.92),int(h*.94))).resize((40,70))
        for p in im.getdata():
            L=lab(p);acc=[a+b for a,b in zip(acc,L)];n+=1
    return [a/n for a in acc]
for c in json.load(open(sys.argv[1])):
    a=media([c['card']]);b=media(c['sh'])
    print(c['w']+'\t'+str(sum((x-y)**2 for x,y in zip(a,b))**.5))
