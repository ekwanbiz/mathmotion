from sk_rangka import uji
def jawab(g, s, ok):
    k = lambda q: g.locator('#pentas ' + q); lagi = lambda: g.evaluate("document.querySelector('#trs').classList.contains('lagi')"); v = lambda x: k(f'.kad[data-v="{x}"]').click()
    salah = lambda m='': ok('alamak' in g.get_attribute('#tapir', 'class') and not lagi(), f'{s}: {m} mesti ditolak'); ada = lambda a: ok(a in g.inner_text('#pentas'), f'{s}: {a} tiada')
    palang = lambda: [int(e.get_attribute('data-v')) for e in k('.plg').all()]
    def soal(x0, *J):
        v(x0); salah(x0)
        for x in J: v(x); g.wait_for_timeout(1500)
    if s == 'aBina':
        for i, n in enumerate((10, 16, 12, 10)): [k(f'.pm2 [data-i="{i}"][data-a="1"]').click() for _ in range(n // 2)]
        ok([len(k(f'tr[data-r="{i}"] td').first.locator('svg').all()) for i in range(4)] == [5, 8, 6, 5], 'bilangan simbol')
    elif s == 'aPetunjuk': soal('1 simbol, 1 mata', '1 simbol, 20 mata', '9', '12')
    elif s == 'bBina':
        [v(10) for _ in range(5)]; v(10); salah('terlebih'); v(5)
        for n in (65, 50, 45): [v(10) for _ in range(n // 10)]; n % 10 and v(5)
        ok(palang() == [55, 65, 50, 45], 'palang kuih')
    elif s == 'bUfuk': k('.bt.u').click()
    elif s == 'bBahagian': soal('tajuk', 'paksi mengufuk', 'senggatan', '2 biji', '14')
    elif s == 'cBasikal': [k('.bs').nth(j).click() for j in range(4)]; ada('360'); ada('6 × 20 = 120')
    elif s == 'cBasikal2': soal('80 orang', '20 orang', '280 orang', '1 simbol dan separuh')
    elif s == 'cPensel': soal('3 batang', '30 batang', 'Isnin', 'Khamis dan Jumaat', '160 batang', '20 batang')
    elif s == 'dSanthi': [k(f'.tgi g[data-i="{j}"] .plg').click() for j in range(5)]; ada('Jumlah: RM21')
    elif s == 'dSanthi2': soal('Ahad', 'Rabu', 'Isnin dan Khamis', 'RM2')
    elif s == 'dTernak': soal('40 ekor', '60 ekor', 'Itik', '330 ekor', 'Angsa dan rusa')
    elif s == 'dNilam': soal('60 orang', '50 orang', '260 orang', '10 orang', '78 orang')
    elif s == 'dPemain': soal('16 orang', '20 orang', '28 orang', '14 orang', 'Bola sepak'); ok(palang() == [18, 20, 14, 14], 'pemain')
    elif s == 'eSetem': soal('15 keping', '45 keping', '35 keping', '40 keping', '150 keping', '20%'); ok(palang() == [30, 45, 35, 40], 'setem')
    elif s == 'eBuku': soal('9 simbol', '3 simbol', '25%', '42', 'tidak')
    elif s == 'eKuiz': soal('80', '90', '105', 'Seraya', '450'); ok(palang() == [115, 135, 95, 105], 'markah terkini')
    else: return False
    return True
def awal(E, ok):
    J = lambda n: E(f'jum({n})')
    ok((J('BS') * 20, J('PN') * 10, J('WS'), J('TK'), J('NL'), J('PM'), J('BG') * 5, J('WR'), J('ST'), J('BK') * 3, J('ZR'), J('KZ') + 60) == (360, 160, 21, 330, 260, 66, 80, 250, 150, 48, 42, 450), 'jumlah data buku')
    # palang berkadar dengan nilai, mencancang dan mengufuk
    for a, sisi in (('', 'height'), ('ufuk:1,', 'width')):
        t = E("([a,s])=>{const d=document.createElement('div');d.innerHTML=eval('carta(KH,{'+a+'maks:70,lk:10})');return [...d.querySelectorAll('.plg')].map(p=>+p.getAttribute(s)/+p.dataset.v)}", [a, sisi]); ok(len(t) == 4 and max(t) - min(t) < 1e-6, 'skala palang ' + sisi)
uji('t4-data', jawab, awal)
