from playwright.sync_api import sync_playwright
import re
U='http://localhost:8801/index.html';G=[]
def s(n,ok,i=''): print('LULUS' if ok else 'GAGAL',n,i,flush=True); ok or G.append(n)
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader']);c=b.new_context(viewport={'width':1366,'height':768},color_scheme='light');g=c.new_page();er=[]
    g.on('pageerror',lambda e:er.append(str(e)));g.on('response',lambda r:er.append(f'{r.status} {r.url}') if r.status>=400 else None)
    c.route(re.compile('terokamath.com'),lambda r:r.fulfill(body='ok'))
    g.goto(U);s('depan: Murid dan Guru',g.locator('[data-role]').count()==2)
    g.click('[data-role=murid]');s('murid: dua pintu',g.locator('.pt2 a').count()==2)
    g.click('.nt');g.wait_for_selector('#grid');s('NOTA: T2 13 bab',g.locator('#grid .card').count()==13)
    for t,n in [(1,8),(3,9),(4,10),(5,8)]: g.click(f'.tabs [data-t="{t}"]');s(f'T{t}',g.locator('#grid .card').count()==n)
    with c.expect_page() as q: g.locator('#grid .card').first.click()
    s('bab buka laman sebenar',q.value.url.startswith('https://terokamath.com/'),q.value.url);q.value.close()
    g.click('[data-l=sk]');s('sekolah rendah',g.locator('.tabs button').count()==6)
    g.evaluate("location.hash='#/utama'");g.wait_for_timeout(200);s('#/utama murid ke nota',g.url.endswith('#/murid/nota'))
    g.click('a[aria-label=Kembali]');g.click('.gs');g.wait_for_selector('.g');s('GAMES: 12 game bebas',g.locator('.g').count()==12)
    g.evaluate("document.querySelectorAll('img').forEach(i=>i.loading='eager')");g.wait_for_timeout(600);s('semua gambar keluar',g.evaluate("[...document.images].every(i=>i.naturalWidth>0)"))
    B=g.evaluate("SENARAI.map(s=>[s.id,s.t,s.n])")
    for i in range(12):
        x=[y for y in B][(i*4)%48];g.locator('.g').nth(i).click();g.click(f'dialog [data-t="{x[1]}"]');g.click(f'dialog .bab a[href*="b={x[0]}&"]');g.wait_for_selector('#kMula',timeout=30000);g.click('#kMula');g.wait_for_function('TMG.scene&&!TMG.demo',timeout=30000);g.wait_for_timeout(500);n=g.url.split('?')[1];ok=not g.locator('#lapis h1').is_visible();g.goto(U.replace('index.html','game/index.html'));g.wait_for_selector('.g');s('main '+n,ok)
    g.locator('.g').first.click();g.click('dialog [data-t="0"]');g.click('.mk');g.wait_for_selector('#kMula');s('Kira Pantas',True);g.go_back();g.wait_for_selector('.g')
    g.keyboard.press('Escape');g.click('.d');g.wait_for_function('window.MD',timeout=60000);g.click('.tm');g.wait_for_selector('.g');s('Math Dimension dan balik',True)
    g.click('#bl');g.wait_for_selector('.pt2');s('balik ke murid',True);g.click('.mod');g.click('[data-role=guru]');g.wait_for_selector('#grid .card');s('guru: GAMES dan bab',g.locator('.ck.gm').count()==1 and g.locator('#grid .card').count()==6 or g.locator('#grid .card').count()>5)
    g.click('.ck.gm');g.wait_for_selector('.g');g.click('#bl');g.wait_for_selector('#grid');s('guru: balik dari GAMES',g.url.endswith('#/guru'))
    s('tiada ralat',not er,er[:6])
    for w,h in [(320,568),(360,640),(412,915),(768,1024),(667,375),(1024,768),(1920,1080)]:
        g.set_viewport_size({'width':w,'height':h})
        for r in ['','murid','murid/nota','guru']:
            g.goto('about:blank');g.goto(U+'#/'+r);g.wait_for_timeout(150);ok=g.evaluate("document.documentElement.scrollWidth<=innerWidth")
            if r=='murid': ok=ok and g.evaluate("[...document.querySelectorAll('.pt2 a')].every(a=>{const t=a.querySelector('b').getBoundingClientRect(),s=a.querySelector('small').getBoundingClientRect(),r=a.getBoundingClientRect();return t.top>=r.top&&s.bottom<=r.bottom&&t.right<=r.right})")
            ok or s(f'muat {w}x{h} {r}',False)
        g.goto(U.replace('index.html','game/index.html'));ok=g.evaluate("document.documentElement.scrollWidth<=innerWidth");ok or s(f'muat games {w}',False)
    s('muat 7 saiz skrin',not [x for x in G if x.startswith('muat')])
print(G or 'SEMUA LULUS')
