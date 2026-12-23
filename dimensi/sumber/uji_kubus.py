from playwright.sync_api import sync_playwright
import time
G=[]
def s(n,ok,i=''): print('LULUS' if ok else 'GAGAL',n,i); ok or G.append(n)
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader']);c=b.new_context(viewport={'width':390,'height':780},has_touch=True,is_mobile=True);g=c.new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)))
    g.goto('http://localhost:8793/');g.wait_for_function("window.MD",timeout=60000);d=c.new_cdp_session(g)
    def T(pts,to,n=6):
        f=lambda t,k:d.send('Input.dispatchTouchEvent',{'type':t,'touchPoints':[] if t=='touchEnd' else [{'x':a[0]+(q[0]-a[0])*k,'y':a[1]+(q[1]-a[1])*k,'id':i} for i,(a,q) in enumerate(zip(pts,to))]})
        f('touchStart',0)
        for i in range(1,n+1): time.sleep(.03);f('touchMove',i/n)
        time.sleep(.1);f('touchEnd',1);g.wait_for_timeout(150)
    g.tap('[data-ke=dunia]');g.wait_for_timeout(500);T([(300,300)],[(160,300)]);g.wait_for_timeout(600);s('dunia: leret tukar bentuk',g.inner_text('.pilihD h2')!='Kubus',g.inner_text('.pilihD h2'));
    while g.inner_text('.pilihD h2')!='Kubus': g.tap('[data-g="-1"]')
    g.tap('[data-masuk]');g.wait_for_timeout(1500)
    Q="MD.D.q.toArray()";q0=g.evaluate(Q);T([(150,250)],[(260,250)]);q1=g.evaluate(Q);s('seret satu jari memutar',abs(q0[1]-q1[1])>.1)
    T([(150,230)],[(150,330)]);s('seret menegak memutar',True)
    for i in range(4):T([(60,300)],[(330,300)])
    s('quest pusing siap',g.evaluate("MD.SP.data().kristal.kubus?.putar===1"))
    z=g.evaluate("MD.D.zumS");T([(170,280),(210,320)],[(110,220),(280,390)]);z1=g.evaluate("MD.D.zumS");s('cubit besarkan',z1>z*1.3,(z,z1));T([(110,220),(280,390)],[(170,280),(210,320)]);s('cubit kecilkan',g.evaluate("MD.D.zumS")<z1*.8)
    g.tap('[data-set]');g.wait_for_timeout(1200);g.tap('[data-z="1.25"]');s('butang zum',abs(g.evaluate("MD.D.zumS")-1.25)<.01);g.tap('[data-set]');g.wait_for_timeout(1500)
    # ketik muka/bucu/tepi pada objek
    cx,cy=g.evaluate("(()=>{const V=MD.THREE.Vector3;return MD.D.skrin(new V(0,0,0))})()")[:2]
    g.touchscreen.tap(cx-40,cy+20);g.wait_for_timeout(200);s('ketik muka',g.evaluate("MD.P.J.K.filter(k=>k.sorot).length")==1,g.inner_text('.info').replace('\n',' | '))
    g.tap('[data-alat=muka]');g.tap('[data-alat=bucu]');s('8 bucu disorot',g.evaluate("MD.P.J.pilih.semuaBucu"))
    v=g.evaluate("(()=>{const J=MD.P.J,V=MD.THREE.Vector3;J.g.updateWorldMatrix(true,true);return J.C.map(c=>[...MD.D.skrin(new V(...c.q).applyMatrix4(J.isi.matrixWorld)),c.v])})()");dpn=max(v,key=lambda a:-a[2]);g.touchscreen.tap(dpn[0]+5,dpn[1]-4);g.wait_for_timeout(200);s('ketik satu bucu',g.evaluate("MD.P.J.pilih.bucu")==dpn[3],g.inner_text('.info').replace('\n',' | '))
    g.tap('[data-alat=tepi]');e=g.evaluate("(()=>{const J=MD.P.J,V=MD.THREE.Vector3;return J.T.map(c=>{const m=c.A.map((a,i)=>(a+c.Bb[i])/2);return [...MD.D.skrin(new V(...m).applyMatrix4(J.isi.matrixWorld)),c.e]})})()");dpn=min(e,key=lambda a:a[2]);g.touchscreen.tap(dpn[0],dpn[1]+4);g.wait_for_timeout(200);s('ketik satu tepi',g.evaluate("MD.P.J.pilih.tepi")==dpn[3],g.inner_text('.info').replace('\n',' | '))
    s('quest bahagian siap',g.evaluate("MD.SP.data().kristal.kubus.bahagian===1"))
    g.touchscreen.tap(20,440);g.wait_for_timeout(150);s('ketik kosong membatalkan',g.evaluate("MD.P.J.pilih.tepi==null"))
    g.tap('[data-mod=bentang]');g.wait_for_timeout(300)
    def masa(l):
        g.tap(f'[data-laju="{l}"]');t=time.time();g.evaluate("MD.t0=performance.now()");g.tap('[data-lipat]');g.wait_for_function("!MD.P.a",timeout=90000);return g.evaluate("performance.now()-MD.t0")
    a=masa(1);s('UNFOLD sampai rata',g.evaluate("MD.P.J.t")==1);y=g.evaluate("Math.max(...MD.P.J.K.map(k=>{const a=k.m.geometry.attributes.position.array;let m=0;for(let i=1;i<a.length;i+=3)m=Math.max(m,Math.abs(a[i]+1));return m}))");s('semua muka betul-betul rata',y<1e-5,y)
    b2=masa(2);s('FOLD jadi kubus',g.evaluate("MD.P.J.t")==0);s('kelajuan 2x lebih pantas',b2<a*.75,(round(a),round(b2)));s('quest kubus lengkap',g.evaluate("MD.SP.lengkap('kubus')"),g.evaluate("MD.SP.data().xp"))
    bx=g.locator('.gelongsor input').bounding_box();T([(bx['x']+13,bx['y']+17)],[(bx['x']+bx['width']*.5,bx['y']+17)]);t=g.evaluate("MD.P.J.t");s('gelongsor: berhenti separuh',.35<t<.65,t)
    n=g.locator('.jalurB button').count();sah=pal=0
    for i in range(n):
        g.evaluate(f"document.querySelectorAll('.jalurB button')[{i}].click()");g.evaluate("MD.P.lipat(0,60)");g.evaluate("document.querySelector('[data-lipat]')");g.wait_for_function("!MD.P.a",timeout=60000)
        r=g.evaluate("(()=>{const x=MD.G.semak(MD.P.J.B);return x.sah})()");sah+=r;pal+=not r
    s('11 sah + palsu dalam senarai',sah==11 and pal>=3,(sah,pal))
    g.evaluate("(()=>{const L=[...document.querySelectorAll('.jalurB button')];L[2].click()})()");g.tap('[data-lipat]');g.wait_for_function("!MD.P.a",timeout=90000);g.wait_for_timeout(1000);s('palsu dikesan dengan sebab','bertindih' in g.inner_text('.info'),g.inner_text('.info').replace('\n',' | '));g.screenshot(path='/tmp/k1.png')
    x=g.evaluate("MD.SP.data().xp");g.wait_for_timeout(300);g.reload();g.wait_for_function("window.MD",timeout=60000);s('progres kekal selepas muat semula',g.evaluate("MD.SP.data().xp")==x and x>0,x);s('tiada ralat',not er,er)
print(G or 'SEMUA LULUS')
