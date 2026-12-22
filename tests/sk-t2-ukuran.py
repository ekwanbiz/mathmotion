from sk_rangka import uji
def jawab(g, s, ok):
    k = lambda q: g.locator('#pentas ' + q); teks = lambda: g.inner_text('#pentas')
    selesai = lambda: g.evaluate("document.querySelector('#trs').classList.contains('lagi')")
    def pilih(*v):
        k(f'.kad:not([data-v="{v[0]}"])').first.click(); ok(not k('.kad.ok').count() and not selesai(), s + ': salah ditolak')
        for j, x in enumerate(v):
            k(f'.kad[data-v="{x}"]').click()
            if j < len(v) - 1: g.wait_for_timeout(2100)
    def padan(*v):
        k('.a').first.click(); k(f'.b[data-n="{v[1]}"]').click(); ok(not k('.ok').count(), 'padanan salah ditolak')
        for n in v: k(f'.a[data-n="{n}"]').click(); k(f'.b[data-n="{n}"]').click()
    def tuang(*v):
        for j, n in enumerate(v):
            if n > 1: k('[data-a="1"]').click(); k('[data-a="-1"]').click()
            [k('[data-a="1"]').click() for _ in range(n)]
            if j < len(v) - 1: g.wait_for_timeout(2100)
    def garis(*v):
        sg = lambda i: k(f'.sg[data-i="{i}"]').click(force=True)
        sg(v[0]); ok('pada 0' in teks(), 'mesti mula dari 0')
        for j, n in enumerate(v):
            sg(0); sg(n); ok(f'Garis lurus {n} cm' in teks(), f'garis {n}')
            if j < len(v) - 1: g.wait_for_timeout(2200)
    if s == 'aUnit': pilih('cm', 'cm', 'm', 'm')
    elif s in ('aSimbol', 'dPadan', 'fPadan', 'hCantum'): padan('a', 'b', 'c', 'd')
    elif s == 'bNol': [k('[data-a="-1"]').click() for _ in range(2)]; ok('12 cm' in teks(), '12 cm')
    elif s == 'bUkur': pilih('3 cm', '6 cm', '9 cm', '12 cm')
    elif s == 'bBetul': pilih(0)
    elif s == 'bPita': pilih('128 cm', '1 m', '2 m')
    elif s == 'bLukis': garis(9, 5, 12)
    elif s == 'cSalin': [k('#lt').click() for _ in range(4)]; ok('12 cm' in teks(), '4 x 3'); g.wait_for_timeout(2400); [k('#lt').click() for _ in range(2)]; ok('10 cm' in teks(), '2 x 5')
    elif s == 'cTeka': pilih('10 cm', '12 cm')
    elif s == 'cKelas': k('.bkl').nth(1).click(); ok(not k('.bkl i').count(), 'kelas salah ditolak'); [k('.bkl').nth(i).click() for i in (0, 1, 0, 1, 0)]
    elif s == 'dSenggat': pilih('50 g', '100 g', '100 g', '1 kg')
    elif s == 'dSeribu': [k('#tb').click() for _ in range(5)]; ok('1 000 g = 1 kg' in teks(), '1 kg')
    elif s == 'dUnit': pilih('kg', 'g', 'g')
    elif s == 'eNol': k('[data-k="1"]').click(); ok('Jarum di 100' in teks(), 'mesti 0 dahulu'); k('[data-k="0"]').click(); k('[data-k="1"]').click()
    elif s == 'eBaca': pilih('2 kg', '400 g', '4 kg', '600 g')
    elif s == 'eGajah': pilih('200 g', '200 g')
    elif s == 'eAnggar': pilih('500 g', '5 kg')
    elif s == 'fSenggat': pilih('20 mℓ', '50 mℓ', '10 mℓ', '100 mℓ')
    elif s == 'fSeribu': tuang(5)
    elif s == 'fUnit': pilih('mℓ', 'ℓ', 'mℓ', 'ℓ')
    elif s == 'gTuang': tuang(5, 4, 5)
    elif s == 'gMata': k('.mta').nth(0).click(); ok(not selesai(), 'mata tinggi ditolak'); k('.mta').nth(1).click()
    elif s == 'gBaca': pilih('80 mℓ', '700 mℓ', '2 ℓ')
    elif s == 'gDua': [k('#al').click() for _ in range(4)]; ok('1 000 mℓ + 1 000 mℓ' in teks(), '2 liter')
    elif s == 'gAnggar': pilih('600 mℓ', '3 ℓ')
    elif s == 'hUbat': tuang(2)
    elif s == 'hKabel': k('[data-a="-10"]').click(); ok(not selesai(), '90 cm tidak percuma'); k('[data-a="-10"]').click(); ok('80 cm' in teks(), '80 cm')
    elif s == 'hNisha': k('.nk[data-v="30"]').click(); ok('Tekan 2' in teks(), '30 ditolak'); k('.nk[data-v="28"]').click(); k('.nk[data-v="29"]').click()
    elif s == 'hBaldi': pilih('8 ℓ')
    elif s == 'hCuba': pilih('700 g', 'B', 'C')
    elif s == 'hLukis': garis(5, 18, 30)
    else: return False
    return True
def awal(E, ok):
    # alat mesti ikut skala: hujung objek tepat pada senggatan, jarum dan aras berkadar
    ok(E("(()=>{const d=document.createElement('div');d.innerHTML=ukurB('pen',9);const b=d.querySelector('svg svg'),t=[...d.querySelectorAll('.sg')][9].querySelector('path').getAttribute('d');return +b.getAttribute('x')+ +b.getAttribute('width')=== +t.match(/M(\\d+)/)[1]})()"), 'objek 9 cm tamat pada senggatan 9')
    ok(E("(()=>{const h=v=>+bekas('bikar',v,{maks:250,sg:50}).match(/<rect[^>]*height=\"([\\d.]+)\" fill=\"#8FD0F5\"/)[1];return Math.abs(h(200)/h(50)-4)<.001})()"), 'aras cecair berkadar')
uji('t2-ukuran', jawab, awal)
