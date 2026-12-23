"""Ujian ketahanan: butang Back telefon, tanpa WebGL, 3D terputus, rekod rosak, main rambang. Guna: python3 uji_tahan.py [port]"""
import sys,random,time
from playwright.sync_api import sync_playwright
U='http://localhost:%s/'%(sys.argv[1] if len(sys.argv)>1 else '8793');G=[]
def s(n,ok,i=''): print('LULUS' if ok else 'GAGAL',n,i,flush=True); ok or G.append(n)
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
    def baru(js='',**k):
        c=b.new_context(**{**dict(viewport={'width':390,'height':780},has_touch=True,is_mobile=True,reduced_motion='reduce'),**k});g=c.new_page();g.er=[];g.on('pageerror',lambda e:g.er.append(str(e)))
        if js: g.add_init_script(js)
        return g
    g=baru();g.goto('about:blank');g.goto(U);g.wait_for_function('window.MD');N=lambda:g.evaluate("document.querySelector('#skrin').className");back=lambda:(g.evaluate('void setTimeout(()=>history.back(),30)'),g.wait_for_timeout(400))
    g.tap('[data-ke=dunia]');g.wait_for_timeout(300);g.tap('[data-masuk]');g.wait_for_timeout(500);s('masuk makmal',N()=='s-makmal')
    back();s('Back: makmal ke dunia',N()=='s-dunia',N());back();s('Back: dunia ke utama',N()=='s-utama',N())
    g.tap('[data-ke=misi]');g.wait_for_timeout(300);g.tap('[data-ke="cabaran:A.1"]');g.wait_for_timeout(500);back();s('Back: cabaran ke misi',N()=='s-misi',N());g.tap('[data-balik]');g.wait_for_timeout(400);s('butang skrin ke utama',N()=='s-utama')
    g.tap('[data-ke="makmal:kubus"]');g.wait_for_timeout(400);g.tap('.xp');g.wait_for_timeout(400);s('XP ke misi',N()=='s-misi');g.reload();g.wait_for_function('window.MD');g.wait_for_timeout(500);s('muat semula: utama',N()=='s-utama')
    back();s('Back di utama keluar seperti biasa',g.url=='about:blank',g.url);s('tiada ralat',g.er==[],g.er)
    g=baru("const o=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(t,...a){return /webgl/.test(t)?null:o.call(this,t,...a)}");g.goto(U);g.wait_for_timeout(1500);s('tanpa WebGL: ada mesej',g.locator('.tiada').is_visible());g.screenshot(path='/tmp/tiada.png')
    g=baru();g.goto(U);g.wait_for_function('window.MD');g.evaluate("MD.papar('makmal','kubus')");g.wait_for_timeout(900)
    w="(()=>{MD.D.R.render(MD.D.S,MD.D.C);const c=document.createElement('canvas');c.width=c.height=40;const x=c.getContext('2d');x.drawImage(MD.D.k,0,0,40,40);const d=x.getImageData(0,0,40,40).data;const s=new Set();for(let i=0;i<d.length;i+=4)s.add(d[i]+','+d[i+1]+','+d[i+2]);return s.size})()"
    a=g.evaluate(w);g.evaluate("window.LX=MD.D.R.getContext().getExtension('WEBGL_lose_context');LX.loseContext()");g.wait_for_timeout(3200);m=g.locator('.tiada').is_visible();g.evaluate('LX.restoreContext()');g.wait_for_timeout(1200);z=g.evaluate(w);s('3D terputus: ada mesej',m);s('3D pulih sendiri',not g.locator('.tiada').count() and z>a*.7,(a,z))
    for r in ['null','{"kristal":null,"xp":"abc","pencapaian":{}}','[1,2','{"xp":null,"cabaran":5}']:
        g=baru("if(!sessionStorage.s){sessionStorage.s=1;localStorage.setItem('terokamath-dimensi',%r)}"%r);g.goto(U);g.wait_for_function('window.MD');g.tap('[data-ke=misi]');g.wait_for_timeout(300);s('rekod rosak '+r[:18],N0:=g.locator('.misi').is_visible() and 'NaN' not in g.inner_text('.misi') and not g.er,g.er)
    # murid tekan merata: 3 saiz, 160 tindakan rambang setiap satu
    for (w0,h0) in [(360,640),(844,390),(1366,768)]:
        random.seed(w0);g=baru(viewport={'width':w0,'height':h0});g.goto(U);g.wait_for_function('window.MD');g.evaluate('MD.SP.data().senyap=true');luar=[]
        for i in range(160):
            if random.random()<.12: g.touchscreen.tap(random.randint(5,w0-5),random.randint(60,h0-5)) if g.evaluate("!0") else 0
            else: g.evaluate("r=>{const B=[...document.querySelectorAll('#skrin button:not(:disabled):not(.pd)')].filter(b=>b.offsetParent&&!('balik' in b.dataset&&r<.8));const b=B[Math.floor(r*9973)%B.length];if(b)b.click()}",random.random())
            g.wait_for_timeout(random.choice([20,90,250]))
            if g.url.rstrip('/')!=U.rstrip('/'): g.goto(U);g.wait_for_function('window.MD')
            x=g.evaluate("[document.documentElement.scrollWidth>innerWidth+1, !!document.querySelector('#skrin').children.length]")
            if x[0] or not x[1]: luar.append(i)
        g.wait_for_timeout(1500);s(f'tekan merata {w0}x{h0}',not g.er and not luar,(g.er[:3],luar[:5]))
        g.evaluate("MD.papar('makmal','kubus')");g.wait_for_timeout(500);g.tap('[data-mod=bentang]');g.wait_for_timeout(300);g.tap('[data-lipat]');g.wait_for_function('!MD.P.a');s(f'masih boleh dimain {w0}x{h0}',g.evaluate('MD.P.J.t')>.99)
print(G or 'SEMUA LULUS')
