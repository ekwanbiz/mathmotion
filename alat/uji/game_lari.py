"""Ujian hujung-ke-hujung game Lari Pecut. Guna: python3 -m http.server 8765 (akar repo), kemudian python3 alat/uji/game_lari.py
Semak: 10 soalan dimain sampai tamat, markah dan nyawa, jawapan salah, langgar halangan, lompat, 2/3 pilihan, sentuh, main semula, jeda."""
from playwright.sync_api import sync_playwright
U = 'http://localhost:8765/game/main.html?b=%s&g=lari'; gagal = []
def semak(nama, ok, info=''):
    print(('LULUS ' if ok else 'GAGAL ') + nama, info); ok or gagal.append(nama)
with sync_playwright() as p:
    b = p.chromium.launch(args=['--use-gl=swiftshader', '--enable-unsafe-swiftshader']); ralat = []
    def buka(bab, **k):
        g = b.new_context(service_workers='block', viewport=k.pop('vp', {'width': 1280, 'height': 720}), **k).new_page(); g.on('pageerror', lambda e: ralat.append(str(e)))
        g.goto(U % bab); g.wait_for_selector('#kMula', timeout=30000); return g
    T = 60000
    g = buka('pola'); semak('dunia bergerak di belakang kad Mula', g.evaluate("TMG.demo&&!!TMG.scene"))
    g.evaluate("TMG.SELANG=2600"); g.click('#kMula')
    # bot: sentiasa pilih gerbang betul, kebal halangan
    g.evaluate("setInterval(()=>{const s=TMG.scene;s.kebal=9;if(s.gate){const L=s.gate.peta.indexOf(s.gate.q.c);if(s.lane!==L)s.tukar(Math.sign(L-s.lane));if(s.gate.d>9)s.gate.d=9}},60)")
    g.wait_for_selector('#kSem', timeout=180000); r = g.evaluate("[TMG.qn,TMG.betulN,TMG.nyawa,TMG.skor]")
    semak('10 soalan sampai tamat, semua betul', r[:3] == [10, 10, 3], r); semak('markah kombo (>=1900)', r[3] >= 1900)
    g.evaluate("TMG.SELANG=15000"); g.close()
    g = buka('percukaian'); g.click('#kMula'); g.wait_for_timeout(300)
    g.evaluate("(()=>{const s=TMG.scene;s.seterus=1e9;s.tambah('tong',2.5,1,0)})()"); g.wait_for_function("TMG.nyawa===2", timeout=T); semak('langgar tong: hilang satu nyawa', True)
    g.wait_for_function("!TMG.scene.kebal", timeout=T); g.evaluate("TMG.scene.tambah('palang',1.6,1,0);TMG.scene.lompat()"); g.wait_for_function("TMG.scene.obj.length===0", timeout=T); semak('lompat palang: selamat', g.evaluate("TMG.nyawa") == 2)
    g.evaluate("TMG.scene.tambah('syiling',2,1,.34)"); g.wait_for_function("TMG.skor===10", timeout=T); semak('kutip syiling +10', True)
    g.evaluate("(()=>{TMG.scene.soalanBaru();const s=TMG.scene,G=s.gate;s.lane=[0,1,2,3].find(i=>G.peta[i]!==G.q.c);G.d=1})()"); g.wait_for_function("!TMG.scene.gate", timeout=T)
    semak('jawapan salah: hilang nyawa dan jawapan betul ditunjuk', g.evaluate("TMG.nyawa===1&&document.querySelector('#lrKad .ya').textContent===TMG.Q.opts[TMG.Q.c]"))
    for n, peta in ((2, [0, 0, 1, 1]), (3, [0, 1, 2, -1])):
        g.evaluate(f"(()=>{{const a=TMG.nextQ;TMG.nextQ=()=>{{const q=a();q.opts=['Ya','Tidak','Mungkin'].slice(0,{n});q.c=0;return q}};TMG.scene.soalanBaru();TMG.nextQ=a}})()")
        semak(f'{n} pilihan jawapan', g.evaluate("TMG.scene.gate.peta") == peta); g.evaluate("(()=>{const s=TMG.scene;s.lane=0;s.gate.d=1})()"); g.wait_for_function("!TMG.scene.gate", timeout=T)
    g.keyboard.press('p'); g.wait_for_selector('#kSam'); d = g.evaluate("TMG.scene.jarak"); g.wait_for_timeout(300); semak('jeda berhenti', g.evaluate("TMG.scene.jarak") == d); g.click('#kSam')
    g.evaluate("TMG.cedera()"); g.wait_for_selector('#kSem', timeout=T); g.click('#kSem'); g.wait_for_timeout(500); semak('main semula', g.evaluate("!TMG.over&&TMG.nyawa===3&&TMG.skor===0&&document.getElementById('lrKad').hidden")); g.close()
    g = buka('asas', vp={'width': 844, 'height': 390}, has_touch=True, is_mobile=True); g.tap('#kMula'); g.wait_for_timeout(400)
    g.tap('#sR'); a = g.evaluate("TMG.scene.lane"); g.tap('#sL'); g.tap('#sL'); semak('butang sentuh kiri/kanan', a == 2 and g.evaluate("TMG.scene.lane") == 0); g.tap('#sJ'); semak('butang LOMPAT', g.evaluate("TMG.scene.lompatT>=0"))
    g.close(); g = buka('asas', vp={'width': 390, 'height': 700}, has_touch=True, is_mobile=True)   # app Threads: skrin terkunci tegak
    r = g.evaluate("(()=>{const f=TMG.$('frame').getBoundingClientRect();return [TMG.tegak,f.width<=390.5,f.height>600]})()"); semak('skrin tegak: game pusing sendiri dan muat', r == [True, True, True], r)
    g.tap('#kMula'); g.wait_for_timeout(400); g.tap('#sR'); semak('skrin tegak: butang sentuh', g.evaluate("TMG.scene.lane") == 2)
    f = g.evaluate("(()=>{const F=TMG.$('frame').getBoundingClientRect();return [F.right-.6*F.width,F.top+.5*F.height]})()"); g.touchscreen.tap(*f); g.wait_for_timeout(150)
    semak('skrin tegak: titik sentuh tepat', g.evaluate("(()=>{const q=TMG.game.input.pointers.find(p=>p.downTime>0),k=TMG.game.scale.width/1280;return Math.abs(q.x/k-640)<8&&Math.abs(q.y/k-432)<8})()"))
    semak('tiada ralat', not ralat, ralat); b.close()
print('\nSEMUA LULUS' if not gagal else '\nGAGAL: ' + ', '.join(gagal)); raise SystemExit(bool(gagal))
