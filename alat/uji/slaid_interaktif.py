"""Ujian slaid interaktif (TM_LIVE). Guna: python3 alat/uji/slaid_interaktif.py [folder-bab=poligon]
Perlu pelayan dari akar repo: python3 -m http.server 8765
Semak: setiap slaid yang ada TM_LIVE memaparkan .lv, tiada ralat JS, dan slaid tidak melimpah lebih
daripada versi statik (semua langkah dipapar) pada 1280x720, 1366x768 dan 1920x1080."""
import sys
from playwright.sync_api import sync_playwright

bab = sys.argv[1] if len(sys.argv) > 1 else 'poligon'
import os
B = f"http://localhost:{os.environ.get('TM_PORT', '8765')}/{bab}/"
gagal = []
with sync_playwright() as p:
    b = p.chromium.launch()
    for W, H in [(1280, 720), (1366, 768), (1920, 1080)]:
        hasil = {}
        for live in (0, 1):
            c = b.new_context(viewport={'width': W, 'height': H}, service_workers='block'); pg = c.new_page(); err = []
            pg.on('pageerror', lambda x: err.append(str(x)))
            if not live: pg.route(f'**/{bab}/interaktif.js', lambda r: r.fulfill(body='', content_type='text/javascript'))
            pg.goto(B); pg.evaluate("localStorage.setItem('terokamath-peranan','guru')"); pg.reload(); pg.wait_for_timeout(400)
            keys = pg.evaluate("Object.keys(window.TM_LIVE||{})") if live else None
            for sub, n in pg.evaluate("SLIDES.filter(s=>!s.cover).map(s=>[s.sub,s.n])"):
                pg.goto(f'{B}#/nota/{sub}/{n}'); pg.wait_for_timeout(350)
                pg.evaluate("NOTA.r=999;applyReveal()"); pg.wait_for_timeout(120)
                o = pg.evaluate("(()=>{const st=document.getElementById('stage');return st.scrollHeight-st.clientHeight})()")
                lv = pg.evaluate("document.querySelectorAll('.lv').length")
                hasil.setdefault((sub, n), []).append(o)
                if live and f'{sub}/{n}' in keys and not lv: gagal.append(f'{W}x{H} {sub}/{n}: tiada .lv')
            if err: gagal.append(f'{W}x{H} live={live}: {err[:3]}')
            c.close()
        for k, (a, i) in hasil.items():
            if i > max(a, 0): gagal.append(f'{W}x{H} {k[0]}/{k[1]}: melimpah {i}px (statik {a}px)')
    b.close()
print('LULUS' if not gagal else 'GAGAL:\n' + '\n'.join(gagal))
sys.exit(1 if gagal else 0)
