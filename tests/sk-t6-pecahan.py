from fractions import Fraction as F
from sk_rangka import uji
rv = lambda n: str(n)[::-1]
# kunci jawapan dikira semula dengan pecahan tepat, bukan disalin
KIRA = {
    'cBulat': [(F(1, 4) / 2, '1/8'), (F(5, 6) / 5, '1/6'), (F(6, 7) / 9, '2/21'), (F(12, 5) / 6, '2/5'), (F(10, 3) / 50, '1/15')],
    'cPecahan': [(F(4, 9) / F(2, 3), '2/3'), (F(10, 7) / F(3, 5), '2 8/21'), (F(36, 7) / F(6, 7), '6'), (F(7, 10) / F(1, 4), '2 4/5'), (F(1, 4) / F(1, 6), '1 1/2')],
    'cKuantiti': [(F('1.25') * F('8.4'), '10.5 m'), (F('2.1') * F('10.5'), '22.05 jam'), (F('1.08') * F('7.4'), '7.992 kg'), (11 / F('2.75') * 100, '400')],
    'cPeratus': [(F('3.6') / F('1.2'), '300%'), (F('4.9') / F('3.5'), '140%'), (F('8.64') / F('3.6'), '240%'), (F('1.75') / F('1.4'), '125%')],
    'cGabung': [(3 + F('4.2') - F(7, 10), '6.5'), (F('10.25') - F('6.18'), '4.07'), (F('27.6') + 30 * F(6, 5), '63.6'), (F(77, 8) / 7 - F('1.06'), '0.315'), ((20 - F(35, 4)) / F('7.5'), '1.5')],
    'cMasalah': [(F('30.5') * F('15.25'), '465.125 cm²'), (F(15, 4) / 5, '3/4 m'), (1 - F('0.05') - F(2, 5), '0.55 ℓ'), (F('1.4') * F('1.2'), '1.68 jam'), (F('8.4') / F('0.35'), '24')],
}
def nilai(t):
    p = t.endswith('%'); t = t.rstrip('%')
    for x in (' cm²', ' m', ' kg', ' ℓ', ' jam'): t = t.removesuffix(x)
    v = sum(F(x) for x in t.split())
    return v / 100 if p else v
for L in KIRA.values():
    for a, t in L: assert a == nilai(t), (a, t)
def darab2(a, b): return rv(a * (b % 10)).ljust(len(str(a)), '0') + '0' + rv(a * (b // 10)) + rv(a * b)
def jawab(g, s, ok):
    k = lambda q: g.locator('#pentas ' + q); teks = lambda: g.inner_text('#pentas').replace('\xa0', ' '); lagi = lambda: g.evaluate("document.querySelector('#trs').classList.contains('lagi')")
    ada = lambda a: ok(a in teks(), f'{s}: {a} tiada'); T = g.wait_for_timeout
    salah = lambda m='': ok('alamak' in g.get_attribute('#tapir', 'class') and not lagi(), f'{s}: {m} mesti ditolak')
    v = lambda x: k(f'button[data-v="{x}"]').click()
    pil = lambda: g.evaluate("[...document.querySelectorAll('#pentas .baris .kad')].map(b=>{const c=b.cloneNode(true);c.querySelectorAll('.pc').forEach(p=>p.replaceWith(p.children[0].textContent+'/'+p.children[1].textContent));return c.textContent.replace(/\\s+/g,' ').trim()})")
    def soal(*W):
        """W: teks jawapan betul; pilihan salah pertama diuji dahulu"""
        for i, x in enumerate(W):
            P = pil(); ok(P.count(x) == 1, f'{s}: {x} dalam {P}')
            if i == 0: k('.baris .kad').nth(next(j for j, p in enumerate(P) if p != x)).click(); salah(); T(100)
            k('.baris .kad').nth(P.index(x)).click(); T(1400)
    def isi(*W):
        for x in W: k(f'button.kad[data-v="{x}"]:visible').first.click()
    def kira(*S):
        for i, (d, a) in enumerate(S):
            if i == 0: v(next(x for x in '0123456789' if x != d[0])); salah('digit'); ok(g.inner_text('.jw') == '?', s)
            for x in d: k(f'.pdk [data-v="{"tukar" if x == "T" else x}"]').click()
            ok(g.inner_text('.jw') == a, f'{s}: {a}, dapat {g.inner_text(".jw")}'); T(1800 if i < len(S) - 1 else 0)
    langkah = lambda n: [k('.bt.u').first.click() for _ in range(n)]
    def pasang(n):
        k('[data-b]').first.click(); salah('tiada kad kiri')
        for i in range(n):
            k(f'[data-a="{i}"]').click()
            if i == 0: k('[data-b="1"]').click(); salah('pasangan')
            k(f'[data-b="{i}"]').click()
    if s == 'aLangkah':
        k('[data-i="1"]').click(); salah()
        for i in range(4): k(f'[data-i="{i}"]').click()
        ada('3\n25')
    elif s in KIRA: soal(*[t for _, t in KIRA[s]])
    elif s == 'bDalam':
        for i, n in enumerate((4, 6)): [k('.ps1:not([data-k])').first.click() for _ in range(n)]; T(2700 if not i else 0)
        ada('= 6')
    elif s == 'bSongsang': soal('5/8 × 7/2', '7/9 × 3/2', '25/6 × 9/5', '8/9 × 1/4')
    elif s in ('bMana', 'dMana', 'fMana', 'gMana'): k('.mk2').nth(0).click(); salah(); k('.mk2').nth(1).click()
    elif s == 'cPetak': [k('[data-l="0"]').click() for _ in range(4)]; [k('[data-b="0"]').click() for _ in range(3)]; ada('0.12')
    elif s == 'cTitik':
        k('.ttk [data-p="2"]').click(); salah()
        for i, (d, a, b) in enumerate((('021', '0.7', '0.3'), ('1200', '4.8', '2.5'), ('14256', '8.91', '1.6'), ('0392', '2.8', '0.14'))):
            v0 = str(float(F(a) * F(b))); p = next(j for j in range(1, len(d)) if F(d[:j] + '.' + d[j:]) == F(a) * F(b)); k(f'.ttk [data-p="{p}"]').click(); ada(v0.removesuffix('.0')); T(2300 if i < 3 else 0)
    elif s == 'cSusun':
        for n, b in (('1236', 1), ('1362', 1), ('3126', 0)): [v(d) for d in n]; (salah(n), T(1600)) if b else ada('3.1 × 2.6 = 8.06')
    elif s == 'cDarab': kira((rv(1080), '1.08'), (darab2(14, 28), '0.392'), (darab2(958, 63), '60.354'))
    elif s == 'dJus': langkah(5); ada('2.5 ℓ ÷ 0.5 ℓ = 5')
    elif s == 'dGerak':
        k('#sk').click(); salah()
        for i, (n, a) in enumerate(((1, '25 ÷ 5 = 5'), (2, '600 ÷ 80 = 7.5'), (3, '100 ÷ 2 = 50'))): [v('g') for _ in range(n)]; k('#sk').click(); ada(a); T(2400 if i < 2 else 0)
    elif s == 'cBahagi': kira(('48', '4.8'), ('99', '9.9'), ('0225', '0.225'))
    elif s == 'eGaris': v('17%'); salah(); [v(x) for x in ('170%', '220%', '200%', '300%')]
    elif s == 'eJadual': v('180%'); salah(); [v(x) for x in ('108%', '3.45', '670%', '2.06')]
    elif s == 'eSilang':
        v(1); salah(); [v(x) for x in '78' '13' '202' '51' '65' '25' '44' '81']
        g.wait_for_timeout(100)
    elif s == 'ePai':
        for i, x in enumerate(('65%', '25%', '100%', '301%', '12%')):
            if not i: v('75%'); salah()
            v(x); T(1400)
    elif s == 'fBesar':
        k('.kbk').nth(2).click(); salah(); [k('.kbk').nth(i).click() for i in (0, 2, 1, 2, 0, 2)]
    elif s == 'gBenang': langkah(2); ada('= 22.1 m')
    elif s == 'gDulu':
        k('.op').nth(1).click(); salah()
        for i, (j, a) in enumerate(((0, F(3, 4) * 84 - F('1.295')), (0, F('14.6') * 4 * 6), (1, 16 * (F('5.5') + F(13, 4))), (1, F('60.6') - 25), (0, F(3) / F('1.5') + F(1, 10)))): k('.op').nth(j).click(); ada(str(float(a)).removesuffix('.0')); T(2400 if i < 4 else 0)
    elif s == 'sTauge': v('3.2 hari'); salah(); [v(x) for x in ('3.5 hari', '4.5 hari', '4 hari')]
    else: return False
    return True
def awal(E, ok):
    ok(E("""(()=>{const bina=(L,r)=>{let d={};L.ev.filter(e=>e.j==='isi'&&(r===undefined||e.r===r)).forEach(e=>d[e.c]=e.v);return +Object.keys(d).sort((a,b)=>a-b).map(k=>d[k]).join('')};
      const r=n=>Math.floor(Math.random()*n);for(let i=0;i<1500;i++){const da=1+r(2),db=1+r(2),a=1+r(9999),b=1+r(99),D=DarabD((a/10**da).toFixed(da),(b/10**db).toFixed(db));
        if(D.hasil!==a*b||bina(D,b>9?4:2)!==a*b||Math.abs(+D.teks-a*b/10**(da+db))>1e-9)return 'darab '+a+' '+b;
        const h=2+r(90),L=Bahagi(String(a),h);if(bina(L)!==Math.floor(a/h))return 'bahagi'}return true})()""") is True, 'enjin kiraan')
    for x, a in (("DarabD('0.3','0.4')", '0.12'), ("DarabD('81.2','4.9')", '397.88'), ("DarabD('260.13','4.5')", '1 170.585'), ("DarabD('0.39','0.6')", '0.234'), ("DarabD('23.56','1.5')", '35.34'), ("Bahagi('600.0',80)", '7.5'), ("Bahagi('26.8',4)", '6.7'), ("Lazim('−',['3','0.63'])", '2.37'), ("Lazim('−',[67,18])", '49')): ok(E(f'jwp({x})') == a, x)
    ok(E("[...new Set(Object.values(A).map(s=>s.sp))].sort().join()") == '2.1.1,2.2.1,2.2.2,2.3.1,2.3.2,2.3.3,2.4.1,2.5.1', 'semua SP')
if __name__ == '__main__': uji('t6-pecahan', jawab, awal)
