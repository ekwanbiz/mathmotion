"""Uji satu bab versi English: python3 alat/en/uji_en.py <folder>   (pelayan: python3 -m http.server 8765 di akar repo)
1. Ralat konsol semasa buka bab (EN).  2. Jana semua soalan latihan (WG ikut WSPLAN, 6 kali) + soalan game (CQGEN)
dan cari baki perkataan BM.  3. Semak limpahan setiap slaid nota (1366x768) dan simulasi EN dibuka tanpa ralat."""
import sys, os, re, json, subprocess
from playwright.sync_api import sync_playwright
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
F = sys.argv[1]; U = 'http://localhost:8765/' + F + '/'
W = open(os.path.join(HERE, 'semak_bm.py')).read()
W = set(re.search(r"W = set\('''(.*?)'''", W, re.S).group(1).split()) - {'min', 'mod', 'data', 'graf', 'jam'}
errs = []
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome'); pg = b.new_page(viewport={'width': 1366, 'height': 768})
    pg.on('pageerror', lambda e: errs.append(str(e)[:200]))
    pg.goto(U); pg.evaluate("localStorage.setItem('mathmotion-mode','gelap');localStorage.setItem('terokamath-lang','en');localStorage.setItem('terokamath-peranan','guru')")
    pg.goto(U); pg.reload(); pg.wait_for_timeout(600)
    assert pg.evaluate('BAB.en'), 'bab_en.js tidak dimuat'
    txt = pg.evaluate("""(()=>{const out=[];const add=o=>{if(o==null)return;if(typeof o==='string'){out.push(o);return}
      if(Array.isArray(o)){o.forEach(add);return} if(typeof o==='object'){['q','ans','work','opts','a','o','c','label','txt','hint'].forEach(k=>{if(k in o)add(o[k])})}};
      const fails=[];
      try{ if(typeof WSPLAN!=='undefined') for(const sub in WSPLAN) for(const [lv,k,n] of WSPLAN[sub]) for(let i=0;i<6;i++){ try{ add(WG[k](i)) }catch(e){fails.push(k+': '+e.message)} } }catch(e){fails.push('WSPLAN '+e.message)}
      try{ if(typeof CQGEN!=='undefined') for(const t in CQGEN) CQGEN[t].forEach((f,j)=>{for(let i=0;i<6;i++){try{add(f())}catch(e){fails.push('cq '+t+j+': '+e.message)}}}) }catch(e){fails.push('CQGEN '+e.message)}
      try{ for(let L=0;L<3;L++) for(let i=0;i<10;i++) add(gq(L)) }catch(e){fails.push('gq '+e.message)}
      try{ if(typeof CQT!=='undefined') out.push(Object.values(CQT).join(' | ')) }catch(e){}
      try{ out.push(SUBS.map(s=>s.name).join(' | ')) }catch(e){}
      return {out,fails}})()""")
    print('soalan dijana:', len(txt['out']), 'gagal:', txt['fails'][:10])
    hits = {}
    for t in txt['out']:
        t2 = re.sub(r'<[^>]*>', ' ', t)
        for m in re.finditer(r'(?<![\w-])([A-Za-z]+)(?![\w-])', t2):
            w = m.group(1).lower()
            if w in W: hits.setdefault(w, t2.strip()[:140])
    for w, t in list(hits.items())[:30]: print('  BM?', w, '|', t)
    subs = pg.evaluate("(()=>{const g=BAB.gabung||{};const c={};SLIDES.forEach(s=>{c[s.sub]=(c[s.sub]||0)+1});return Object.entries(c)})()")
    for sub, N in subs:
        for n in range(1, N + 1):
            pg.goto(f'{U}#/nota/{sub}/{n}'); pg.reload(); pg.wait_for_timeout(350)
            pg.add_style_tag(content='.rv.hid,g.rv.hid{visibility:visible!important}'); pg.wait_for_timeout(80)
            o = pg.evaluate("""(()=>{let m=0;document.querySelectorAll('*').forEach(e=>{const s=getComputedStyle(e);if(/(auto|scroll|hidden)/.test(s.overflowY)&&e.scrollHeight>e.clientHeight+2&&e.clientHeight>200)m=Math.max(m,e.scrollHeight-e.clientHeight)});return m})()""")
            if o: print('  slaid', sub, n, 'lebih', o, 'px')
    print('slaid disemak:', sum(N for _, N in subs))
    for h in sorted(os.listdir(F + '/simulasi')):
        if h.endswith('_en.html'):
            e0 = len(errs); pg.goto(U + 'simulasi/' + h); pg.wait_for_timeout(400)
            if len(errs) > e0: print('  sim ralat', h, errs[e0:])
    b.close()
print('ralat halaman:', errs[:8])
