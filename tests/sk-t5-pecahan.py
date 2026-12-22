from fractions import Fraction as F
from decimal import Decimal, ROUND_HALF_UP
import re
from sk_rangka import uji
rv = lambda n: str(n).replace('.', '')[::-1]
fm = lambda t: f'{int(t.split(".")[0]):,}'.replace(',', ' ') + ('.' + t.split('.')[1] if '.' in t else '')
# urutan butang tolak dikira di sini, berasingan daripada enjin JS. T = Tukar
def tolak(a, b):
    d = max(len(x.split('.')[1]) if '.' in x else 0 for x in (a, b)); n = lambda x: round(float(x) * 10 ** d)
    k = [int(x) for x in str(n(a)).zfill(d + 1)]; B = [int(x) for x in str(n(b)).zfill(len(k))]; J = str(n(a) - n(b)).zfill(d + 1).rjust(len(k)); s = ''
    for c in range(len(k) - 1, -1, -1):
        if J[c] == ' ': break
        while k[c] < B[c]:
            i = c - 1
            while not k[i]: i -= 1
            k[i] -= 1; k[i + 1] += 10; s += 'T'
        s += J[c]
    return s
def darab2(S, b): a = int(S.replace('.', '')); return rv(a * (b % 10)).ljust(len(str(a)), '0') + '0' + rv(a * (b // 10)) + rv(a * b)
def campur(t): return sum(F(y) for y in t.split())
def nilai(t):
    'nilai hasil darab seperti "1 1/3 × 4 4/5"'
    J = F(1)
    for x in t.split(' × '): J *= campur(x)
    return J
bundar = lambda s, t: str(Decimal(s).quantize(Decimal(1).scaleb(-t), ROUND_HALF_UP))
def jawab(g, s, ok):
    k = lambda q: g.locator('#pentas ' + q); lagi = lambda: g.evaluate("document.querySelector('#trs').classList.contains('lagi')"); T = g.wait_for_timeout
    salah = lambda m='': ok('alamak' in g.get_attribute('#tapir', 'class') and not lagi(), f'{s}: {m} mesti ditolak')
    rapat = lambda t: ''.join(t.split()); ada = lambda a: ok(rapat(a) in rapat(g.inner_text('#pentas')), f'{s}: {a} tiada'); v = lambda x: k(f'.kad[data-v="{x}"]').click()
    def soal(x0, *J):
        v(x0); salah(x0)
        for x in J: v(x); T(1500)
    def kira(*S):
        for i, (d, a) in enumerate(S):
            if i == 0: k(f'.pdk [data-v="{next(x for x in "0123456789" if x != d[0])}"]').click(); salah('digit')
            for x in d: k(f'.pdk [data-v="{"tukar" if x == "T" else x}"]').click()
            ok(g.inner_text('.jw') == a, f'{s}: {a}, dapat {g.inner_text(".jw")}'); T(1800 if i < len(S) - 1 else 0)
    if s in ('cBulat', 'cDua'):
        S = g.evaluate('KS.' + {'cBulat': 'bulat', 'cDua': 'dua'}[s]); soal(next(x for x in S[0][2] if x != S[0][1]), *[q[1] for q in S])
    elif s == 'bKuih': k('.pt3').nth(0).click(); k('.pt3').nth(1).click(); [k(f'.pt3[data-r="{r}"]').first.click() for r in (0, 1)]; ok(k('.pt3[style*="repeating"]').count() == 4 and k('.pt3').count() == 15, '4 daripada 15'); ada('= 4 15')
    elif s == 'bMana': k('.kd2').nth(0).click(); salah(); k('.kd2').nth(1).click()
    elif s == 'cGaris': v('10.1'); salah(); v('10.2'); ada('10.17 m menjadi 10.2 m'); T(2400); v('9.8'); salah(); v('9.9'); ada('9.85 m menjadi 9.9 m')
    elif s == 'cDigit':
        k('.dgt').nth(1).click(); salah('digit')
        for i, (a, b, j, m, r) in enumerate(((2, 3, 'tambah', 'kekal', '2.47'), (5, 6, 'kekal', 'tambah', '740.569'), (3, 4, 'tambah', 'kekal', '740.6'))): k('.dgt').nth(a).click(); k('.dgt').nth(b).click(); v(m); salah(m); v(j); ada('menjadi ' + r); T(2400 if i < 2 else 0)
    elif s == 'cBina':
        tekan = lambda i, n: [k('.pm button').nth(i * 2 + 1).click() for _ in range(n)]
        tekan(0, 4); k('#sk').click(); salah('8.400'); tekan(1, 5); k('#sk').click(); k('#sk').click(); salah('sama'); tekan(2, 9); k('#sk').click(); tekan(0, 1); tekan(1, 5); k('#sk').click(); [ada(x) for x in ('8.450', '8.459', '8.509')]
    elif s == 'cBundar': soal('0.6', *[bundar(a, t) for a, t in (('0.53', 1), ('29.615', 1), ('54.639', 2), ('6.2471', 3), ('21.3895', 3))])
    elif s == 'dMana': k('.cr2').nth(1).click(); salah(); k('.cr2').nth(0).click(); ada('= 1.265')
    elif s == 'cTT': kira((rv('91.476') + tolak('91.476', '88.19'), '3.286'), (tolak('27', '0.008') + rv('33.042'), '33.042'), (tolak('29.746', '18.635') + rv('18.119'), '18.119'))
    elif s == 'eOren': [k('#lp').click() for _ in range(10)]; ada('= 3.30 ℓ = 3.3 ℓ')
    elif s in ('eGerak', 'fGerak'):
        J = {'eGerak': ((1, '3.3'), (2, '16'), (3, '6 045')), 'fGerak': ((1, '0.925'), (2, '0.549'), (3, '8.973'))}[s]; k('#sk').click(); salah('belum gerak')
        for i, (n, a) in enumerate(J): [v('g') for _ in range(n)]; k('#sk').click(); ok(g.inner_text('#pentas .hasil').endswith('= ' + a), f'{s} {a}: {g.inner_text("#pentas .hasil")}'); T(2200 if i < 2 else 0)
    elif s == 'cDarab': kira((rv('12.388'), '12.388'), (darab2('58.9', 23), '1 354.7'), (darab2('74.45', 61), '4 541.45'))
    elif s == 'cNilai': soal('m = 10', 'm = 100', 'q = 10', 'p = 1 000', '9 285.1')
    elif s == 'cNilai2': soal('69.8', '0.698', '0.046', 'p = 100', 'h = 1 000')
    elif s == 'cBahagi': kira(('145', '1.45'), ('625', '62.5'), ('1735', '1.735'))
    elif s == 'gWarna':
        k('#sk').click(); salah('100')
        for i, n in enumerate((168, 125, 190)): [v(10) for _ in range((n - 100) // 10)]; [v(1) for _ in range(n % 10)]; k('#sk').click(); ok(k('.p100 i[style]').count() == n, f'{n} petak'); T(2300 if i < 2 else 0)
    elif s == 'cPeratus': soal('47%', '470%', '2 2/25', '39 biji', '120%', '225%')
    elif s == 'cMasalah': soal('140 ekor', '160 ekor', '0.645 kg', 'RM345', '1.265 ℓ', '20 buah')
    else: return False
    return True
def awal(E, ok):
    ok(E("""(()=>{const bina=(L,r)=>{let d={};L.ev.filter(e=>e.j==='isi'&&(r===undefined||e.r===r)).forEach(e=>d[e.c]=e.v);return +Object.keys(d).sort((a,b)=>a-b).map(k=>d[k]).join('')};
      for(let i=0;i<1500;i++){const r=n=>Math.floor(Math.random()*n),a=r(99000)+1000,b=r(a),c=r(99999),m=2+r(8),t=x=>(x/1000).toFixed(3),h=2+r(80),q=r(999)*h,p=11+r(80);
        if(bina(Lazim('−',[t(a),t(b)]))!==a-b||bina(Lazim('+',[t(a),t(c)]))!==a+c||bina(Lazim('×',[t(a),m]))!==a*m)return 'lazim '+a+' '+b;
        const D=DarabP(t(a%9000+1000),p);if(bina(D,4)!==(a%9000+1000)*p||Math.abs(+D.teks-(a%9000+1000)*p/1000)>1e-9)return 'darab';
        const B=Bahagi((q/100).toFixed(2),h);if(bina(B)!==q/h||Math.abs(+B.teks-q/h/100)>1e-9)return 'bahagi '+q+'/'+h}return true})()""") is True, 'enjin perpuluhan')
    for op, N, a in (('+', ['28.9', '22.302'], '51.202'), ('−', ['51.202', '17.45'], '33.752'), ('−', ['80', '63.819'], '16.181'), ('+', ['16.181', '4.57'], '20.751'), ('+', ['90.09', '76.185'], '166.275'), ('−', ['166.275', '63.575'], '102.7'), ('×', ['682.03', '2'], '1364.06')): ok(float(E(f"Lazim('{op}',{N}).teks")) == float(a), a)
    for a, b, c in (('0.60', 12, '0.05'), ('22.500', 60, '0.375'), ('15.480', 24, '0.645')): ok(E(f"Bahagi('{a}',{b}).teks") == c, c)
    ok(E("[DarabP('1.046',24).teks,DarabP('1.26',12).teks]") == ['25.104', '15.12'], 'darab buku')
    for a, t in (('1364.06', 1), ('740.5692', 2), ('79.0546', 2), ('1.265', 2), ('8.449', 1), ('8.549', 1)): ok(E(f"bundarT('{a}',{t})") == bundar(a, t), a)
    for t, j, p, _ in sum(E('Object.values(KS)'), []):
        a = nilai(t.replace(' = ?', '')); ok(a == campur(j) and all(campur(x) != a or x == j for x in p), t)
    for t in ('2 × 3/4 = 1 1/2', '3 1/2 × 26 = 91', '16 × 5 9/10 = 94 2/5', '2/5 × 2/3 = 4/15', '1/2 × 3/4 = 3/8', '1/3 × 1 1/4 = 5/12', '1 5/6 × 3 6/7 = 7 1/14', '2 1/3 × 4 3/7 = 10 1/3', '1/3 × 4/5 = 4/15', '1 1/3 × 120 = 160'): a, b = t.split(' = '); ok(nilai(a) == campur(b), t)
uji('t5-pecahan', jawab, awal)
