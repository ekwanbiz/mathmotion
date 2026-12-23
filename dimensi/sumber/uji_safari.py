"""Main dalam enjin Safari (WebKitGTK). Guna: xvfb-run -a -s "-screen 0 1400x1000x24" python3 uji_safari.py [port] [lebar] [tinggi]
Perlu: apt install webkit2gtk-driver xvfb; pip install selenium"""
import sys,time
from selenium import webdriver
from selenium.webdriver.webkitgtk.options import Options
from selenium.webdriver.webkitgtk.service import Service
from selenium.webdriver.common.by import By
from selenium.webdriver.common.action_chains import ActionChains
PORT=sys.argv[1] if len(sys.argv)>1 else '8793';W=int(sys.argv[2]) if len(sys.argv)>2 else 430;H=int(sys.argv[3]) if len(sys.argv)>3 else 860
SIMPAN='/tmp/safari_%dx%d_'%(W,H)
G=[]
def s(n,ok,i=''):
    print('LULUS' if ok else 'GAGAL',n,i,flush=True); ok or G.append(n)
o=Options();o.binary_location='/usr/lib/x86_64-linux-gnu/webkit2gtk-4.1/MiniBrowser';o.add_argument('--automation')
d=webdriver.WebKitGTK(options=o,service=Service('/usr/bin/WebKitWebDriver'))
try:
    d.set_script_timeout(120);d.set_window_size(W,H);J=d.execute_script
    def tunggu(c,m=90):
        t=time.time()
        while time.time()-t<m:
            if J('return !!('+c+')'): return True
            time.sleep(.2)
        raise Exception('lama sangat: '+c)
    d.get('http://localhost:%s/'%PORT);tunggu('window.MD');J("window.RL=[];addEventListener('error',e=>RL.push(e.message));addEventListener('unhandledrejection',e=>RL.push(''+e.reason));MD.SP.data().senyap=true")
    print(J('return navigator.userAgent'),J('return [innerWidth,innerHeight]'))
    def gb(n): time.sleep(.6);d.save_screenshot(SIMPAN+n+'.png')
    def tik(q):
        e=d.find_element(By.CSS_SELECTOR,q);J('arguments[0].scrollIntoView({block:"nearest"})',e);ActionChains(d).click(e).perform();time.sleep(.45)
    time.sleep(3);gb('1utama');s('halaman utama',J("return !!document.querySelector('.hero')"))
    tik('[data-ke=dunia]');gb('2dunia')
    for b in ['kubus','kuboid','prisma3','piramid4','silinder','kon','sfera']:
        J("MD.papar('makmal',arguments[0])",b);time.sleep(.6)
        if b=='kubus':
            q=J('return MD.D.q.toArray()');c=d.find_element(By.ID,'kanvas');ActionChains(d,duration=60).move_to_element_with_offset(c,-60 if W<H else -W//4,-H//5 if W<H else 0).click_and_hold().move_by_offset(50,10).move_by_offset(50,10).release().perform()
            time.sleep(.3);s('seret memutar kubus',sum(abs(a-b2) for a,b2 in zip(q,J('return MD.D.q.toArray()')))>.05);tik('[data-alat=muka]');gb('3terokai')
        tik('[data-mod=bentang]');tik('[data-laju="2"]');tik('[data-lipat]');tunggu('!MD.P.a');t=J('return MD.P.J.t');gb('4buka_'+b);s(b+': buka',t>.99,t)
        if b!='sfera': tik('[data-lipat]');tunggu('!MD.P.a');t=J('return MD.P.J.t');s(b+': lipat',t<.01,t)
    for k in 'ABCDE':
        J("MD.papar('misi')");J("MD.papar('cabaran',arguments[0])",k+':1');time.sleep(.6);n=0;gb('5cabaran'+k)
        while J("return !document.querySelector('.tamat')") and n<10:
            n+=1
            if k=='B':
                sel=J(r"""const G=MD.G,S=G.PEPEJAL.kubus,tt=[...document.querySelectorAll('.grid .tt')].map(b=>b.dataset.c);for(const B of G.senaraiSah(S)){let c=G.rata(B).map(P=>[0,1].map(j=>Math.round(P.reduce((s,p)=>s+p[j],0)/8)));for(let r=0;r<4;r++){c=c.map(([x,y])=>[-y,x]);for(let x=-6;x<9;x++)for(let y=-6;y<9;y++){const s=c.map(p=>(p[0]+x)+','+(p[1]+y));if(s.every(q=>/^[0-4],[0-4]$/.test(q))&&tt.every(q=>s.includes(q)))return s.filter(q=>!tt.includes(q))}}}""")
                for c in sel: tik('[data-c="%s"]'%c)
                tik('[data-f]')
            elif k=='D': tik('[data-j="1"]')
            else: 
                tik('[data-p]:not(:disabled)')
                for i in range(6):
                    time.sleep(.6)
                    if k=='C' and J("return !document.querySelector('[data-lagi]')"):
                        L=J("return document.querySelectorAll('[data-p]').length");tik('[data-p="%d"]'%((i+1)%L))
                    else: break
            tunggu("document.querySelector('.mk [data-lagi]')");
            if n==1: gb('6jawab'+k)
            time.sleep(.4);tik('[data-lagi]')
        s('cabaran %s sampai keputusan'%k,J("return !!document.querySelector('.tamat')"),J("return (document.querySelector('.tamat p')||{}).textContent"))
    x=J('return MD.SP.data().xp');time.sleep(.4);d.refresh();tunggu('window.MD');s('progres kekal',J('return MD.SP.data().xp')==x and x>0,x)
    s('tiada ralat',J('return window.RL||[]')==[],J('return window.RL||[]'))
finally: d.quit()
print(G or 'SEMUA LULUS')
