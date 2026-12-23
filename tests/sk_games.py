"""Ujian tab Games SK: python3 tests/sk_games.py [t3-masa ...] (tanpa nama: semua bab)
Tukar setiap templat Latihan kepada soalan pilihan, papar di pelayar dan semak muat, kemudian main keempat-empat game."""
import os, sys, glob
from sk_latihan import srv, MUAT, AKAR
from playwright.sync_api import sync_playwright
def uji(bab, b, gambar=None):
    n = 0
    def ok(x, m):
        nonlocal n
        assert x, f'{bab} {m}'
        n += 1
    for nama, w, h in (('telefon', 375, 667), ('sempit', 320, 640)) if os.environ.get('HP') else (('komputer', 1280, 720),) if os.environ.get('CEPAT') else (('komputer', 1280, 720), ('melintang', 844, 390), ('telefon', 375, 812)):
        c = b.new_context(viewport={'width': w, 'height': h}, service_workers='block', reduced_motion='reduce'); g = c.new_page(); E = g.evaluate; ralat = []
        g.on('pageerror', lambda e: ralat.append(str(e))); g.goto(f'http://127.0.0.1:{srv.server_port}/sk/{bab}/#games')
        D = E('gamesSemak(120)'); er = [x for x in D['er'] if 'tiada soalan' not in x]; ok(not er, er)
        ok(all(B['m'] + B['s'] + B['k'] >= 4 and B['m'] for B in D['bil']), f"soalan kurang {D['bil']}"); ok(g.locator('.mk-kad').count() == 4, 'empat game')
        ok(E("document.querySelector('#muka').scrollWidth<=innerWidth"), nama + ' tab melimpah'); lemah = []
        for i, B in enumerate(E('latihanBil()')):
            for a in 'msk':
                for k in range(B[a]):
                    if not E(f"gamesPapar({i},'{a}',{k})"): continue
                    m = f'{nama} {i+1}{a}{k+1}'; r = E(MUAT); ok(not r, f'{m} terkeluar {r}'); E('gamesTunjuk()'); r = E(MUAT); ok(not r, f'{m} jawapan terkeluar {r}'); z = float(E("document.querySelector('.lt').dataset.z"))
                    if z < .65: lemah.append(f'{m} {z}')
        ok(not lemah, 'terlalu padat ' + '; '.join(lemah))
        def buka(i): E("menu('games')"); g.locator('.mk-kad').nth(i).click(); ok(E("document.querySelector('#muka').scrollWidth<=innerWidth"), f'{nama} tetapan {i} melimpah')
        buka(0); g.click('#gm-mula')
        for q in range(3): g.click('.lt-pl [data-ok]'); g.wait_for_timeout(780)
        ok('Skor 60' in g.inner_text('.lt-kpl') and 'Combo ×3' in g.inner_text('.lt-kpl'), 'combo'); g.click('#blk'); ok('Combo' not in g.inner_text('.lt-kpl'), 'langkau')
        for q in range(3): g.locator('.lt-pl .kad:not([data-ok])').first.click(); g.wait_for_timeout(1900)
        ok('Nyawa habis' in g.inner_text('#pentas') and 'Rekod baharu' in g.inner_text('#pentas'), 'tamat 60'); g.click('#gm-lagi'); ok('Skor 0' in g.inner_text('.lt-kpl'), 'main lagi')
        g.click('#rumah'); g.click('#gm-set'); ok('Rekod bab ini: 60' in g.inner_text('#muka'), 'rekod disimpan')
        buka(1); g.click('[data-k="n"][data-v="6"]'); ok(g.locator('[data-n]').count() == 6, 'enam kumpulan'); g.fill('[data-n="0"]', 'Harimau <b>'); g.click('[data-k="soalan"][data-v="5"]'); g.click('#gm-mula')
        for q in range(5):
            ok(g.locator('#gm-pp button').count() == 6 and 'Harimau <b>' in g.inner_text('#gm-pp'), 'papan markah'); ok(g.locator('#gm-pp button').first.is_disabled(), 'markah dikunci sebelum jawapan'); r = E(MUAT); ok(not r, f'{nama} kumpulan {q} {r}')
            g.click('#trs'); g.locator('#gm-pp button').nth(q % 3).click(); ok(g.locator('#gm-pp [aria-pressed=true]').count() == 1, 'markah'); g.click('#trs')
        ok(g.locator('.gm-pod>div').count() >= 3 and g.locator('#gm-pp').count() == 0, 'podium'); ok(E("document.querySelector('.gm-pod').getBoundingClientRect().width<=document.querySelector('.app').getBoundingClientRect().width"), 'podium muat')
        g.click('#gm-lagi'); g.click('#rumah'); g.click('#gm-smb'); ok('Soalan 1/5' in g.inner_text('#sp'), 'sambung'); g.click('#rumah'); g.click('#gm-lain'); ok(g.locator('.mk-kad').count() == 4, 'game lain')
        buka(2); g.click('[data-k="siapa"][data-v="5"]'); g.click('#gm-mula')
        for q in range(5): g.click('#trs'); ok(g.inner_text('#trs') == 'Betul', 'tanda'); g.click('#trs' if q else '#blk')
        ok('4 / 5' in g.inner_text('.gm-mk'), 'rumusan siapa'); g.click('#gm-lain')
        buka(3); g.fill('#gm-tx', 'Aisyah\nDaniel\nMei Ling'); dipilih = set()
        for q in range(3): g.click('#gm-pt'); g.wait_for_timeout(500); dipilih.add(g.inner_text('#gm-nt'))
        ok(dipilih == {'Aisyah', 'Daniel', 'Mei Ling'}, f'roda {dipilih}'); g.click('#gm-qs'); g.click('#trs'); ok(g.inner_text('#trs') == 'Kembali ke roda', 'soalan roda'); g.click('#trs'); ok(g.input_value('#gm-tx').startswith('Aisyah'), 'nama disimpan')
        # tab lain masih berfungsi selepas main
        g.locator('.mk-tab button').first.click(); g.locator('.mk-kad').first.click(); ok(g.inner_text('#blk') == 'Balik' and g.inner_text('#trs') == 'Seterusnya' and g.locator('#ulang').is_visible() and g.locator('#tapir').is_visible(), 'nota selepas game')
        E("menu('latihan')"); g.locator('.mk-kad').first.click(); ok(g.inner_text('#blk') == 'Jawapan', 'latihan selepas game'); ok(not ralat, ralat); c.close()
    print(f'{bab} games: {n} lulus, 0 gagal', flush=True)
if __name__ == '__main__':
    with sync_playwright() as p:
        b = p.chromium.launch(); gagal = 0
        for x in sys.argv[1:] or sorted(os.path.basename(d) for d in glob.glob(AKAR + '/sk/t*-*')):
            try: uji(x.strip('/').split('/')[-1], b)
            except Exception as e: gagal = 1; print('GAGAL', x, str(e)[:900], flush=True)
        b.close(); sys.exit(gagal)
