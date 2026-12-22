from fractions import Fraction as F
from sk_rangka import uji
# kunci jawapan dikira semula dengan pecahan tepat, bukan disalin
KIRA = {
    'cResipi': [(F(20, 2) * 5, '50 g'), (F(250, 2) * 5, '625 g'), (4 * F('271.74'), 'Ya, 1 086.96 mℓ'), (F(80), '80 g')],
    'cUji': [(F(500, 2), '250 g'), (F('10.2') / 80 * 20, '2.55 kg'), (F(1200, 20) * 8, '480 mℓ'), (F(3000, 100) * 60, '1 800 mℓ'), (F(4 * 150), '600 g')],
}
def nilai(t): return F(''.join(c for c in t.removeprefix('Ya, ') if c.isdigit() or c == '.'))
for L in KIRA.values():
    for a, t in L: assert a == nilai(t), (a, t)
# jadual perkaitan: (operasi, nilai kanan) disemak berkadar dengan baris pertama
KADAR = {
    'aRodC': [[(3, '2.664 kg'), ('÷ 3', 1, '0.888 kg'), ('× 4', 4, '3.552 kg')]],
    'cJisim': [[(20, '5 000 g'), ('÷ 5', 4, '1 000 g')], [(80, '10.2 kg'), ('÷ 4', 20, '2.55 kg'), ('× 3', 60, '7.65 kg')]],
    'cIsipadu': [[(100, '9.4 ℓ'), ('÷ 10', 10, '0.94 ℓ'), ('× 54', 540, '50.76 ℓ')], [(1000, '150 cm'), ('÷ 20', 50, '7.5 cm'), ('× 7', 350, '52.5 cm')]],
    'eCucur': [[(250, '180 mℓ'), ('÷ 5', 50, '36 mℓ'), ('× 16', 800, '576 mℓ')], [(50, '250 g, 180 mℓ'), ('× 2', 100, '500 g, 360 mℓ')]],
}
for Q in KADAR.values():
    for (a0, b0), *L in Q:
        x, y = F(a0), F(b0.split(' g,')[0]) if ',' in b0 else nilai(b0)
        for o, a, b in L:
            k = F(o[2:]); x, y = (x / k, y / k) if o[0] == '÷' else (x * k, y * k); assert x == a and y == (F(b.split(' g,')[0]) if ',' in b else nilai(b)), (o, a, b)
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
    langkah = lambda n: [k('.bt.u').first.click() for _ in range(n)]
    if s == 'aBuku': langkah(2); ada('6 cm'); ada('1 500 g = 1.5 kg')
    elif s in KADAR:
        for i, (m, *L) in enumerate(KADAR[s]):
            for j, (o, a, b) in enumerate(L):
                if j == 0:
                    P = pil(); ok(P.count(o) == 1, f'{s}: {o} dalam {P}'); k('#pp .kad').nth(next(n for n, p in enumerate(P) if p != o)).click(); salah('operasi')
                v(o); P = pil(); ok(P.count(b) == 1, f'{s}: {b} dalam {P}')
                if j == 0: k('#pp .kad').nth(next(n for n, p in enumerate(P) if p != b)).click(); salah('nilai')
                v(b)
            T(2500 if i < len(KADAR[s]) - 1 else 0)
    elif s in KIRA: soal(*[t for _, t in KIRA[s]])
    elif s == 'aSpring':
        k('[data-d="250"]').click(); ada('4.5 cm'); k('[data-d="250"]').click(); ada('6 cm'); k('[data-d="250"]').click(); salah('melebihi 6 cm')
        for _ in range(3): k('[data-d="-250"]').click()
        ada('1.5 cm')
    elif s == 'bJalan':
        for i in (0, 1, 2, 3): k(f'[data-j="{i}"]').press('Enter')
        ada('60 + 60 = 120 km')
    elif s == 'bGelas':
        for i in range(11): k('[data-t]').click()
        ada('412.5 mℓ')
    elif s == 'bBotol': langkah(3); v('480 mℓ'); salah(); v('720 mℓ')
    elif s == 'eResipi': langkah(7); ada('440 g')
    elif s == 'uAras': langkah(3); ada('12 cm')
    elif s == 'uGuli': langkah(3); ada('230 mℓ')
    elif s == 'uMana': soal('Cari jisim 20 cm', 'Cari regangan 250 g', 'Tukar 1.5 m kepada 150 cm', 'Cari bahan untuk 50 g')
    elif s == 'uSalah': k('.mk2').nth(0).click(); salah(); k('.mk2').nth(1).click()
    else: return False
    return True
def awal(E, ok):
    for x, a in (("Bahagi('2.664',3)", '0.888'), ("Lazim('×',['0.888',5])", '4.44'), ("Bahagi('150.0',4)", '37.5'), ("DarabP('37.5',11)", '412.5'), ("Lazim('×',['271.74',5])", '1 358.7'), ("Lazim('+',['1358.7','2000'])", '3 358.7')): ok(E(f'jwp({x})') == a, x)
    ok(E("[...new Set(Object.values(A).map(s=>s.sp))].sort().join()") == '5.1.1 (i),5.1.1 (ii),5.1.1 (iii)', 'semua SP')
if __name__ == '__main__': uji('t6-ukuran', jawab, awal)
