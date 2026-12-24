import base64,io,sys
from PIL import Image
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--allow-file-access-from-files']);g=b.new_page();g.on('pageerror',lambda e:print('RALAT',e));g.on('console',lambda m:m.type=='error' and print(m.text));g.goto('file:///home/claude/pulau/l.html');g.wait_for_timeout(500);g.evaluate("document.fonts.load('900 20px Nunito')")
    for k in g.evaluate('KUNCI'):
        im=Image.open(io.BytesIO(base64.b64decode(g.evaluate('k=>lukis(k)',k).split(',')[1])));bb=im.getbbox();im.crop(bb).save(k+'.png');q=im.crop(bb);q.thumbnail((640,640),Image.LANCZOS);q.save(k+'.webp',quality=82,method=6);print(k,bb,q.size)
