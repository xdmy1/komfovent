import sys, numpy as np
from PIL import Image
def hx(h): return np.array([int(h[i:i+2],16) for i in (1,3,5)],float)/255
def rec(src,out,bg,ln,du,sh,gamma=0.8):
    a=np.asarray(Image.open(src).convert('RGB')).astype(float)/255
    r,g,b=a[...,0],a[...,1],a[...,2]
    line=np.clip((np.minimum(np.minimum(r,g),b)-0.145)/0.655,0,1)**gamma
    duct=np.clip(((b-np.maximum(r,g))-0.10)/0.45,0,1)*(1-line)*1.6
    duct=np.clip(duct,0,1)
    luma=0.2126*r+0.7152*g+0.0722*b
    # two-tone duct by source luminance
    dm=duct>0.5
    med=np.median(luma[dm]) if dm.any() else 0.3
    t=np.clip((luma-(med-0.10))/0.08,0,1)[...,None]
    dc=hx(sh)*(1-t)+hx(du)*t
    o=hx(bg)*(1-duct[...,None])+dc*duct[...,None]
    o=o*(1-line[...,None])+hx(ln)*line[...,None]
    Image.fromarray((np.clip(o,0,1)*255+.5).astype('uint8')).save(out)
    print(out, 'median duct luma',med)
src='/Users/bobernagadamian/komfovent-site/public/hero/house.jpg'
for name,bg,g in [('board-5C6066','#5C6066',0.6),('board-45484D','#45484D',0.7),('graphite-1F2023','#1F2023',0.8)]:
    rec(src,f'hero-{name}.png',bg,'#F4F5F6','#F2681C','#C4500F',g)
