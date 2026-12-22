from fractions import Fraction as F
import re
from sk_rangka import uji
rv = lambda t: t.replace('.', '')[::-1]
# urutan butang tolak dikira di sini, berasingan daripada enjin JS. T = Tukar
def tolak(a, b, jwp=None):
    d = max(len(x.split('.')[1]) if '.' in x else 0 for x in (a, b)); n = lambda x: round(float(x) * 10 ** d)
    J0 = str(n(jwp) if jwp else n(a) - n(b)).zfill(d + 1); k = [int(x) for x in str(n(a)).zfill(d + 1)]; B = [int(x) for x in str(n(b)).zfill(len(k))]; J = J0.rjust(len(k)); s = ''
    for c in range(len(k) - 1, -1, -1):
        if J[c] == ' ': break
        while k[c] < B[c]:
            i = c - 1
            while not k[i]: i -= 1
            k[i] -= 1; k[i + 1] += 10; s += 'T'
        s += J[c]
    return s
def nilai(t):
    'nilai ayat pecahan seperti "3 12/15 − 2 10/15"'
    J = F(0); tanda = 1
    for x in re.split(r' ([+−]) ', t):
        if x in '+−': tanda = 1 if x == '+' else -1
        else: J += tanda * sum(F(y) for y in x.split())
    return J
def jawab(g, s, ok):
    k = lambda q: g.locator('#pentas ' + q); lagi = lambda: g.evaluate("document.querySelector('#trs').classList.contains('lagi')"); T = g.wait_for_timeout
    salah = lambda m='': ok('alamak' in g.get_attribute('#tapir', 'class') and not lagi(), f'{s}: {m} mesti ditolak')
    rapat = lambda t: ''.join(t.split()); ada = lambda a: ok(rapat(a) in rapat(g.inner_text('#pentas')), f'{s}: {a} tiada'); v = lambda x: k(f'.kad[data-v="{x}"]').click()
    def soal(x0, *J):
        v(x0); salah(x0)
        for x in J: v(x); T(1600)
    def kira(*S):
        for i, (d, a) in enumerate(S):
            if i == 0: k(f'.pdk [data-v="{next(x for x in "0123456789" if x != d[0])}"]').click(); salah('digit')
            for x in d: k(f'.pdk [data-v="{"tukar" if x == "T" else x}"]').click()
            ok(g.inner_text('.jw') == a, f'{s}: {a}, dapat {g.inner_text(".jw")}'); T(1800 if i < len(S) - 1 else 0)
    def pecahan(nama):
        S = g.evaluate(f'KP.{nama}')
        for i, q in enumerate(S):
            if q.get('D'):
                if i < 2: v(next(x for x in q['pD'] if int(x) != q['D'])); salah('penyebut')
                v(q['D'])
            v(next(x for x in q['p'] if x != q['j'])); salah('jawapan'); v(q['j']); T(2100 if i < len(S) - 1 else 0)
    if s == 'aGaris': [k('#lp').click() for _ in range(11)]; ada('1 3 8 = 11 8')
    elif s == 'bPetak': [k('#lp').click() for _ in range(9)]; ok(k('.sq i[style*="background"]').count() == 9, '9 petak'); ada('9 4 = 2 1 4')
    elif s == 'cTukar': soal('2 1/5', '2 2/5', '4 1/7', '43/8', '31/3', 'tidak')
    elif s == 'tBakar': [k('[role=button]').nth(j).click(force=True) for j in (0, 1, 3, 4, 6)]; ada('= 5 8')
    elif s in ('cTambah', 'cTolak', 'cGabung'): pecahan(s[1:].lower())
    elif s == 'kBulan': [k('[role=button]').nth(j).click(force=True) for j in (0, 1, 2, 3, 4)]; ada('= 1 1 4')
    elif s == 'kSatu': [k('#lp').click() for _ in range(2)]; ada('= 5 7')
    elif s == 'gCoklat': ok(k('.ck').count() == 16, '16 petak'); [k('.ck').nth(j).click() for j in range(8)]; ada('= 4 5')
    elif s == 'qKaripap': ok(k('.lj svg').count() == 15, '15 karipap'); k('.lj').nth(2).click(); ada('= 3')
    elif s == 'cKuantiti': soal('5 m', '35 m', '72 kg', '35 biji', '168 ℓ')
    elif s == 'dCerek': [k('#lp').click() for _ in range(5)]
    elif s == 'dMana': k('.cr2').nth(1).click(); salah(); k('.cr2').nth(0).click(); ada('= 293.886')
    elif s == 'cTambahT': kira((rv('8.59'), '8.59'), (rv('192.983'), '192.983'), (rv('28.8'), '28.8'))
    elif s == 'cTolakT': kira((tolak('10.83', '4.2'), '6.63'), (tolak('19.8', '14.07', '14.07'), '14.07'), (tolak('10.83', '6.278') + tolak('4.552', '4.2'), '0.352'))
    elif s in ('eGerak', 'fGerak'):
        J = {'eGerak': ((1, '12.5'), (2, '734.2'), (3, '956')), 'fGerak': ((1, '0.432'), (2, '6.578'), (3, '2.749'))}[s]; k('#sk').click(); salah('belum gerak')
        for i, (n, a) in enumerate(J): [v('g') for _ in range(n)]; k('#sk').click(); ok(g.inner_text('#pentas .hasil').endswith('= ' + a), f'{s} {a}: {g.inner_text("#pentas .hasil")}'); T(2200 if i < 2 else 0)
    elif s == 'cDarabBahagi': kira((rv('8.56'), '8.56'), (rv('129.258'), '129.258'), ('52', '5.2'), ('708', '7.08'))
    elif s == 'pWarna':
        k('#sk').click(); salah('kosong')
        for i, n in enumerate((63, 70, 75)): [v(10) for _ in range(n // 10)]; [v(1) for _ in range(n % 10)]; k('#sk').click(); ok(k('.p100 i[style]').count() == n, f'{n} petak'); T(2100 if i < 2 else 0)
    elif s == 'pTopi': k('.tpi').nth(1).click(); salah(); [k('.tpi').nth(j).click() for j in (0, 4, 7)]; ada('= 30%')
    elif s == 'cPeratus': soal('19%', '95%', '72%', '17/25', '30%', '30%')
    elif s == 'cMasalah': soal('10 + 2.85 + 3.12', '10 − 2.85 − 3.12', '4.03 m', 'RM4', 'ya', '81 daripada 90')
    else: return False
    return True
def awal(E, ok):
    ok(E("""(()=>{const bina=L=>{let d={};L.ev.filter(e=>e.j==='isi').forEach(e=>d[e.c]=e.v);return +Object.keys(d).sort((a,b)=>a-b).map(k=>d[k]).join('')};
      for(let i=0;i<1500;i++){const r=n=>Math.floor(Math.random()*n),a=r(99000)+1000,b=r(a),c=r(99999),m=2+r(8),t=x=>(x/1000).toFixed(3),h=2+r(8),q=r(9999)*h;
        if(bina(Lazim('−',[t(a),t(b)]))!==a-b||bina(Lazim('+',[t(a),t(c)]))!==a+c||bina(Lazim('×',[t(a),m]))!==a*m)return 'lazim '+a+' '+b;
        const B=Bahagi((q/100).toFixed(2),h);if(bina(B)!==q/h||Math.abs(+B.teks-q/h/100)>1e-9)return 'bahagi '+q+'/'+h}return true})()""") is True, 'enjin perpuluhan')
    for op, N, a in (('+', ['4.207', '1.3', '0.96'], '6.467'), ('+', ['234', '0.876', '59.01'], '293.886'), ('−', ['5', '0.58'], '4.42'), ('−', ['4.42', '4.079'], '0.341'), ('×', ['2.54', '4'], '10.16')): ok(E(f"Lazim('{op}',{N}).teks") == a, a)
    for a, b, c in (('1.5', 5, '0.3'), ('2.00', 8, '0.25'), ('63.72', 9, '7.08'), ('14.96', 8, '1.87')): ok(E(f"Bahagi('{a}',{b}).teks") == c, c)
    # soalan pecahan: baris samaan dan jawapan disemak dengan pecahan tepat
    for q in sum(E('Object.values(KP)'), []):
        ok(nilai(q['a']) == nilai(q['j']) and (not q.get('b') or nilai(q['b']) == nilai(q['a'])), q['a']); ok(all(nilai(x) != nilai(q['j']) for x in q['p'] if x != q['j']), 'pilihan salah ' + q['a'])
    for t in ('2 7/9 = 25/9', '9/10 + 2 5/6 = 3 11/15', '27/30 + 2 25/30 = 2 52/30', '2 1/4 + 3 + 3/4 = 6', '2/3 + 1/2 = 1 1/6', '2/9 + 4/9 + 5/9 = 1 2/9', '5 2/5 − 1 1/6 = 4 7/30', '6 4/9 − 2/9 − 2 7/9 = 3 4/9', '4 − 2 3/4 = 1 1/4', '9 − 2 2/3 + 1/4 = 6 7/12', '9/10 + 7/10 − 8/10 = 4/5', '2 1/2 + 4 + 3 1/5 = 9 7/10'):
        a, b = t.split(' = '); ok(nilai(a) == nilai(b), t)
uji('t4-pecahan', jawab, awal)
