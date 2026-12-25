import base64,io,sys
from PIL import Image
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--allow-file-access-from-files']);g=b.new_page();g.on('pageerror',lambda e:print('RALAT',e));g.on('console',lambda m:m.type=='error' and print(m.text));g.goto('file:///home/claude/pulau/l.html');g.wait_for_timeout(500);g.evaluate("document.fonts.load('900 20px Nunito')")
    from PIL import ImageFilter,ImageChops
    ambil=lambda k,n:Image.open(io.BytesIO(base64.b64decode(g.evaluate('([k,n])=>lukis(k,n)',[k,n]).split(',')[1]))).convert('RGBA')
    for k in ['dimensi','koordinat','cermin','pola','laju','timbang','pecahan']:
        a=ambil(k,0);n=ambil(k,1);bg=Image.new('RGB',n.size);bg.paste(n.convert('RGB'),mask=n.split()[3])
        c=bg.resize((350,350),Image.BILINEAR);gl=ImageChops.add(c.filter(ImageFilter.GaussianBlur(4)).point(lambda v:v*.8),c.filter(ImageFilter.GaussianBlur(13)).point(lambda v:min(255,int(v*1.3)))).resize(n.size,Image.BICUBIC)
        # cahaya sebagai lapisan lut sinar: alfa = kecerahan
        import numpy as np
        A=np.asarray(a).astype('float32')/255;L=np.asarray(gl).astype('float32')/255;al=A[...,3:];rgb=A[...,:3]*al+L*(1-.35*al);na=np.clip(np.maximum(al,L.max(-1,keepdims=True)),0,1)
        o=Image.fromarray((np.concatenate([np.clip(rgb/np.maximum(na,1e-3),0,1),na],-1)*255).astype('uint8'))
        bb=a.getbbox();d=70;bb=(max(0,bb[0]-d),max(0,bb[1]-d),min(1400,bb[2]+d),min(1400,bb[3]+d));o=o.crop(bb);o.save(k+'.png');o.thumbnail((640,640),Image.LANCZOS);o.save(k+'.webp',quality=82,method=6);print(k,o.size)
