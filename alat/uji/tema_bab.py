"""Ujian Tema Bab. Guna: python3 alat/uji/tema_bab.py <folder-bab> [<folder-bab-tanpa-pek>]
Perlu pelayan: python3 -m http.server 8765 (dari akar repo).
Semak: pilihan Tema Bab, diingati selepas muat semula, tiada hiasan bertindih dengan isi slaid
(laptop 1280x720 dan telefon 390x844), tiada hiasan semasa cetak, bab tanpa pek tidak rosak."""
import asyncio, sys
from playwright.async_api import async_playwright

URL = 'http://localhost:8765/'
OVER = """(()=>{const m=document.getElementById('ajpMain');if(!m)return {deco:false};
const d=m.querySelector(':scope>.tbdeco'),st=m.querySelector(':scope>.stage');if(!d||!st)return {deco:!!d};
const rs=[];const tw=document.createTreeWalker(st,NodeFilter.SHOW_TEXT,{acceptNode:n=>/\\S/.test(n.nodeValue)?1:2});const rg=document.createRange();let n;
while((n=tw.nextNode())){if(n.parentElement.closest('svg'))continue;rg.selectNodeContents(n);for(const r of rg.getClientRects())if(r.width&&r.height)rs.push(r)}
st.querySelectorAll('img,table,canvas').forEach(e=>{if(e.closest('svg'))return;const r=e.getBoundingClientRect();if(r.width>2&&r.height>2)rs.push(r)});st.querySelectorAll('svg').forEach(s=>{if(s.parentElement.closest('svg'))return;const R=s.getBoundingClientRect();s.querySelectorAll('path,line,polyline,polygon,rect,circle,ellipse,text,image,foreignObject').forEach(k=>{if(k.closest('defs,clipPath,mask,pattern,marker'))return;const r=k.getBoundingClientRect();if(!r.width&&!r.height)return;if(r.width>R.width*.95&&r.height>R.height*.95)return;rs.push(r)})});
let bad=[];d.querySelectorAll('.tbart').forEach(a=>{const cs=getComputedStyle(a);if(cs.display==='none'||cs.visibility==='hidden'||+cs.opacity===0)return;
 const o=d.getBoundingClientRect(),L=o.left+a.offsetLeft,T=o.top+a.offsetTop,W=a.offsetWidth,Hh=a.offsetHeight,ix=W*.12,iy=Hh*.12,dx=parseFloat(a.style.getPropertyValue('--dx'))||0,dy=parseFloat(a.style.getPropertyValue('--dy'))||0,c={l:L+ix+Math.min(0,dx),r:L+W-ix+Math.max(0,dx),t:T+iy+Math.min(0,dy),b:T+Hh-iy+Math.max(0,dy)};
 if(rs.some(q=>c.l<q.right&&c.r>q.left&&c.t<q.bottom&&c.b>q.top))bad.push(a.className)});
const H=m.getBoundingClientRect().height;[...d.children].forEach(e=>{if(e.classList.contains('tbart'))return;const cs=getComputedStyle(e);if(cs.visibility==='hidden'||+cs.opacity===0)return;const r=e.getBoundingClientRect();if(r.height&&r.height<H*.4&&rs.some(q=>r.left<q.right&&r.right>q.left&&r.top<q.bottom&&r.bottom>q.top))bad.push('jalur:'+e.className)});
return {deco:true,shown:[...d.querySelectorAll('.tbart')].filter(a=>getComputedStyle(a).visibility!=='hidden'&&getComputedStyle(a).display!=='none').length,bad}})()"""

async def main(bab, tanpa=None):
    fails = []
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome')
        for vp in [{'width': 1280, 'height': 720}, {'width': 390, 'height': 844}]:
            ctx = await b.new_context(viewport=vp)
            pg = await ctx.new_page(); errs = []
            pg.on('pageerror', lambda e: errs.append(str(e)[:120]))
            await pg.goto(URL + bab + '/#/nota/senarai'); await pg.wait_for_timeout(600)
            await pg.evaluate("localStorage.removeItem('terokamath-tema')")
            await pg.goto(URL + bab + '/#/nota'); await pg.wait_for_timeout(700)
            r = await pg.evaluate(OVER)
            if r.get('deco'): fails.append(f'{vp["width"]}: hiasan muncul tanpa dipilih')
            # pilih Tema Bab melalui panel
            await pg.evaluate("goSlide(0,0)"); await pg.wait_for_timeout(500)
            await pg.evaluate("document.getElementById('ajTema').click()"); await pg.wait_for_timeout(200)
            if not await pg.locator('#temaPop [data-tema="bab"]').count(): fails.append('tiada butang Tema Bab')
            else: await pg.evaluate("document.querySelector('#temaPop [data-tema=bab]').click()")
            await pg.reload(); await pg.wait_for_timeout(800)
            if not await pg.evaluate("document.documentElement.dataset.tbab"): fails.append('tidak diingati selepas muat semula')
            # jalan semua slaid
            n = await pg.evaluate("SLIDES.length"); seen = 0
            for i in range(n):
                await pg.evaluate(f"goSlide({i},99)"); await pg.wait_for_timeout(1200)
                r = await pg.evaluate(OVER)
                if not r.get('deco'): fails.append(f'{vp["width"]} slaid {i}: tiada hiasan'); continue
                seen += r['shown']
                if r['bad']: fails.append(f'{vp["width"]} slaid {i}: bertindih {r["bad"]}')
            await pg.emulate_media(media='print')
            if await pg.evaluate("(()=>{const d=document.querySelector('.tbdeco');return d&&getComputedStyle(d).display!=='none'})()"): fails.append('hiasan dicetak')
            await pg.emulate_media(media='screen')
            if tanpa:
                await pg.goto(URL + tanpa + '/#/nota'); await pg.wait_for_timeout(700)
                if await pg.evaluate("!!document.documentElement.dataset.tbab || !!document.querySelector('.tbdeco')"): fails.append('bab tanpa pek ada hiasan')
            if errs: fails.append(f'ralat: {errs[:3]}')
            print(f'{vp["width"]}px: {n} slaid, purata hiasan nampak {seen/max(n,1):.1f}')
            await ctx.close()
        await b.close()
    print('GAGAL:\n' + '\n'.join(fails[:20]) if fails else 'LULUS')
    sys.exit(1 if fails else 0)

asyncio.run(main(*sys.argv[1:]))
