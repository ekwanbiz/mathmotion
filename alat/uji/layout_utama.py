"""Bina dahulu: python3 layout_pratonton.py; pelayan: python3 -m http.server 8801 -d <keluar>"""
from playwright.sync_api import sync_playwright
U='http://localhost:8801/index.html'
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
    for n,w,h in [('hp',390,780),('pc',1366,768),('tab',768,1024),('md',844,390)]:
        c=b.new_context(viewport={'width':w,'height':h},color_scheme='light');g=c.new_page();e=[];g.on('pageerror',lambda x:e.append(str(x)));g.on('response',lambda r:r.status>=400 and e.append(r.url))
        g.goto(U);g.click('[data-role=murid]');g.click('.gs');g.wait_for_selector('.lt a');L=[]
        for i in range(g.locator('.lt a').count()):
            g.locator('.lt a').nth(i).click();g.wait_for_timeout(1500);L.append(g.url.split('/')[3]);g.go_back();g.wait_for_selector('.lt a')
            if '/game/' not in g.url:e.append('back '+g.url)
        g.wait_for_timeout(500);lebar=g.evaluate('document.documentElement.scrollWidth<=innerWidth');g.screenshot(path=f'/home/claude/g5/z{n}.png',full_page=True)
        g.click('[data-tb=bebas]');k=g.locator('.g:visible').count();g.locator('.g').first.click();g.locator('dialog .bab a').first.click();g.wait_for_selector('#kMula',timeout=30000);g.go_back();g.wait_for_selector('.g:visible');g.click('#bl');g.wait_for_selector('.pt2')
        print(n,len(set(L)),'game;',k,'game bebas; muat',lebar,'ralat',e,flush=True);c.close()
