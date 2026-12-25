"""Lukis kulit game bebas. Perlu: npm i three@0.184.0 dalam folder kerja. Guna: python3 alat/kulit/kulit.py <folder kerja> <folder hasil> [id ...]"""
import base64,io,os,shutil,subprocess,sys,time
from PIL import Image
from playwright.sync_api import sync_playwright
K,O=sys.argv[1:3];D=os.path.dirname(os.path.abspath(__file__));shutil.copy(D+'/kulit.js',K)
open(K+'/k.html','w').write('<script type="importmap">{"imports":{"three":"./node_modules/three/build/three.module.js","three/examples/":"./node_modules/three/examples/"}}</script><body><script type="module" src="kulit.js"></script>')
s=subprocess.Popen([sys.executable,'-m','http.server','8803','-d',K],stderr=subprocess.DEVNULL);time.sleep(1)
try:
    with sync_playwright() as p:
        b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);g=b.new_page();g.on('pageerror',lambda e:print('RALAT',e));g.goto('http://localhost:8803/k.html');g.wait_for_function('window.sedia',timeout=30000)
        for k in sys.argv[3:] or g.evaluate('SEMUA'):
            i=Image.open(io.BytesIO(base64.b64decode(g.evaluate('k=>lukis(k)',k).split(',')[1]))).convert('RGB').resize((480,600),Image.LANCZOS);f=f'{O}/kulit-{k}.webp';i.save(f,quality=82,method=6);print(k,os.path.getsize(f)//1024,'KB')
finally:s.terminate()
