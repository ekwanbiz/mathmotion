import math
from sk_rangka import uji
def luas(P): return abs(sum(P[i-1][0]*P[i][1]-P[i][0]*P[i-1][1] for i in range(len(P)))) / 2
def keliling(P): return sum(math.dist(P[i-1], P[i]) for i in range(len(P)))
def jawab(g, s, ok):
    k = lambda q: g.locator('#pentas ' + q); teks = lambda: g.inner_text('#pentas').replace('\xa0', ' ')
    selesai = lambda: g.evaluate("document.querySelector('#trs').classList.contains('lagi')")
    def soal(*v):
        k(f'.kad:not([data-v="{v[0]}"])').first.click(); ok(not k('.kad.ok').count() and not selesai(), s + ': salah ditolak')
        for x in v: k(f'.kad[data-v="{x}"]').click(); g.wait_for_timeout(1400)
    def semua(q):
        for j in range(k(q).count()): k(q).nth(j).click()
    def tekan(d, n):
        for _ in range(n): k(f'.btg[data-d="{d}"]').click()
    if s == 'kBina':
        for n, nm in ((4, 'segi empat sama'), (5, 'pentagon sekata'), (6, 'heksagon sekata'), (7, 'heptagon sekata'), (8, 'oktagon sekata')): k('.ns').nth(1).click(); ok(f'{n} sisi: {nm}' in teks(), nm)
    elif s == 'kPaksi': semua('.pks6'); ok(all(f'{n} paksi' in teks() for n in range(3, 9)), 'paksi')
    elif s == 'kPepen':
        for i, n in enumerate((3, 6, 8, 9, 9, 9)): k('.pjr').nth(i).click(force=True); ok(f'{n} pepenjuru' in teks(), f'{n} pepenjuru')
    elif s == 'kJadual': semua('.bk'); ok(k('.bk').all_inner_texts() == ['3', '0', '4', '2', '5', '7', '8'], 'jadual')
    elif s == 'kTeka': soal('heksagon', 'segi tiga sama sisi', 'heptagon', 'segi empat sama', 'oktagon')
    elif s == 'uKenal': semua('.pbh')
    elif s == 'uBaca': tekan(10, 6); g.wait_for_timeout(1600); tekan(10, 5); tekan(-1, 2); g.wait_for_timeout(1600); ok(not selesai(), 'belum siap'); tekan(10, 3); tekan(-1, 3)
    elif s == 'uSemua': semua('.pks6'); ok(all(x in teks() for x in ('60°', '90°', '108°', '120°', '129°', '135°')), 'sudut')
    elif s == 'uCuba': soal('60°', '90°', '120°', '135°')
    elif s == 'rPenanda':
        k('.ss2').dispatch_event('click'); ok('9 cm = ' not in teks(), 'sisi dalam ditolak')
        for i in range(7): k('.ss1').nth(i).dispatch_event('click')
        ok('7 × 9 cm = 63 cm' in teks(), '63 cm')
    elif s == 'rSilap': soal('4 m', '3 m', '12 m')
    elif s == 'rCuba': soal('27 cm', '42 m', '28 m', '36 cm', '49 m')
    elif s == 'lCuba': soal('61 m²', '66 cm²', '8 000 m²', '17 m²')
    elif s == 'iBina':
        for i in (0, 2): k('.bng').nth(i).click()
        ok(not selesai(), '40 bukan 59')
        for i in (1, 2): k('.bng').nth(i).click()
    elif s == 'iCuba': soal('168 m³', '3 224 cm³', '17 496 mm³')
    elif s == 'mCuba': soal('180 cm', '1 800 cm²', '675 m²')
    elif s == 'mCuba2': soal('150 m²', '50 m', '216 cm³', '1 080 cm³')
    else: return False
    return True
def awal(E, ok):
    for n, d in ((3, 60), (4, 90), (5, 108), (6, 120), (8, 135)): ok(E(f'sdt({n})') == d and all(abs(x - d) < .11 for x in E(f'sekata({n},0,0,100).map((_,i,A)=>darjah(A,i))')), f'sudut {n} sisi')
    ok([E(f'ppj({n})') for n in range(3, 9)] == [0, 2, 5, 9, 14, 20] == [E(f'pasangP({n}).length') for n in range(3, 9)], 'pepenjuru')
    # skala protraktor: nombor dilukis pada arah yang betul
    ok(E("(()=>{const s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.innerHTML=PROT;const T=[...s.querySelectorAll('text')];return T.length===38&&T.every(t=>{const x=+t.getAttribute('x'),y=0-t.getAttribute('y'),d=Math.atan2(y,x)*180/Math.PI,r=Math.hypot(x,y),v=+t.textContent;return Math.abs((r>250?180-v:v)-d)<.1})})()"), 'skala protraktor')
    # perimeter dan luas dikira daripada koordinat
    ok(abs(keliling([(0,0),(4,0),(0,3)]) - 12) < 1e-9 and 3+5+2+1+1 == 12, 'segi tiga 3-4-5'); K = [(0,0),(10,0),(10,7.5),(16.7,7.5),(16.7,12.3),(6.5,12.3),(6.5,10),(0,10)]; ok(abs(keliling(K) - 58) < 1e-9, 'parit 58 m')
    ok(keliling([(0,0),(60,0),(60,40),(30,40)]) == 180 and luas([(0,0),(60,0),(60,40),(30,40)]) == 1800, 'kad'); ok(luas([(0,0),(25,0),(25,15),(40,15),(40,30),(0,15)]) == 675, 'halaman')
    ok(luas([(0,0),(15,0),(10,12),(0,12)]) == 150 and keliling([(0,0),(15,0),(10,12),(0,12)]) == 50, 'sawah'); ok(luas([(0,0),(80,0),(80,40),(110,80),(0,80)]) == 7000, 'bertindih')
    ok(7*4+30+6 == 64 and 4*6+3*5+1 == 40 and 5*3+2+6+2+3 == 28 and 20+14+2 == 36 and 35+14 == 49 and 2*(4+12)+4*5-2*5 == 42, 'perimeter')
    ok((10*8*17+8**3, 6*4*5-3*2*4, 3*2*10+12*3*3, 14**3+10*6*8, 36*18*35-16*18*18, 23*16*18-14*16*14, 18*6*12-6**3) == (1872, 96, 168, 3224, 17496, 3488, 1080), 'isi padu')
uji('t5-ruang', jawab, awal)
