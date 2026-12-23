"""Semak bank soalan satu bab:  python3 alat/uji/soalan.py <folder> [--gambar]
(pelayan: python3 -m http.server 8765 di akar repo)
1. Jana setiap penjana GEN 150 kali, bank WSPLAN penuh dan CQGEN 150 kali setiap aras; cari nilai rosak, pilihan berulang, soalan berulang.
2. Papar setiap soalan bank dalam skrin Latihan sebenar (jawapan dibuka), cari limpahan mendatar pada 1366x768 dan 390x844.
3. Tulis bank ke /tmp/soalan/<folder>.txt; --gambar: helaian /tmp/soalan/<folder>-<sub>-N.jpg untuk disemak dengan mata.
Kod keluar 1 jika ada masalah."""
import sys, os, re, json, glob
from collections import Counter
from playwright.sync_api import sync_playwright
F = sys.argv[1]; GAMBAR = '--gambar' in sys.argv; U = f'http://localhost:8765/{F}/'; D = '/tmp/soalan'; os.makedirs(D, exist_ok=True)
import urllib.request, subprocess, time
try: urllib.request.urlopen('http://localhost:8765/', timeout=5)
except Exception:
    subprocess.Popen([sys.executable, '-m', 'http.server', '8765', '-d', os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, start_new_session=True); time.sleep(1.5)
ralat = []
def lapor(*a):
    s = ' '.join(str(x) for x in a)
    if s not in ralat: ralat.append(s)
def bersih(h):
    h = re.sub(r'<style.*?</style>', '', h or '', flags=re.S)
    h = re.sub(r'<span class="fr"><span>(.*?)</span><span>(.*?)</span></span>', r'(\1)/(\2)', h)
    h = re.sub(r'<sup>(.*?)</sup>', r'^\1', h); h = re.sub(r'<(br|/p|/tr|/li|/div)[^>]*>', ' ; ', h); h = re.sub(r'</t[dh]>', ' | ', h)
    return re.sub(r'\s+', ' ', re.sub(r'<[^>]*>', '', h)).strip()
ROSAK = [(r'undefined|NaN|Infinity|\[object|\bnull\b', 'nilai rosak'), (r'\d\.\d{5,}', 'perpuluhan panjang'), (r'(?<![\d\w])-\d', 'tanda tolak guna sempang'),
         (r'[+−] [+−]\s?\d', 'dua tanda berturut'), (r'\+ −', 'tambah negatif tanpa kurungan'), (r'(?<![\d.,/^])\b1[a-z](?![a-z])\b', 'pekali 1 ditulis'), (r'(?<![\d.])0[a-z]\b', 'pekali 0 ditulis'), (r'\?\.|\.\.(?!\.)|,,|  \.', 'tanda baca')]
def imbas(tempat, q):
    for k in ('q', 'ans', 'work'):
        v = q.get(k); v = ' · '.join(map(str, v)) if isinstance(v, list) else str(v if v is not None else 'undefined')
        t = bersih(v)
        if not t and k != 'work': lapor(tempat, k, 'kosong')
        for r, n in ROSAK:
            m = re.search(r, t)
            if m: lapor(tempat, k + ':', n, '→', t[max(0, m.start() - 30):m.end() + 30])
    if not q.get('work'): lapor(tempat, 'tiada jalan kerja')
    for k in ('fig', 'figAns'):
        if re.search(r'undefined|NaN|Infinity', q.get(k) or ''): lapor(tempat, k, 'rajah rosak')
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={'width': 1366, 'height': 768})
    pg.on('pageerror', lambda e: lapor('konsol', str(e)[:200]))
    pg.goto(U); pg.evaluate("localStorage.setItem('mathmotion-mode','gelap');localStorage.setItem('terokamath-peranan','guru')"); pg.reload(); pg.wait_for_timeout(600)
    r = pg.evaluate("""()=>{const gen=[],cq=[],gagal=[];
      SUBS.forEach(s=>['m','s','k'].forEach(l=>{const f=(GEN[s.no]||{})[l]||[];if(!f.length)gagal.push('GEN '+s.no+' '+l+' tiada');
        f.forEach((g,i)=>{const seen=new Set();for(let n=0;n<150;n++){vreset();try{const q=g();if(n<150)gen.push(['GEN '+s.no+' '+l+i,{q:q.q,ans:q.ans,work:q.work,fig:n<20?q.fig:'',figAns:n<20?q.figAns:''}]);seen.add(q.q+(q.fig||''))}catch(e){gagal.push('GEN '+s.no+' '+l+i+': '+e.message)}}
          if(seen.size<4)gagal.push('GEN '+s.no+' '+l+i+': hanya '+seen.size+' soalan berbeza')})}));
      Object.keys(CQT).forEach(t=>{for(let L=0;L<3;L++)for(let n=0;n<150;n++){try{cq.push([t+' L'+L,CQGEN[t](L)])}catch(e){gagal.push('CQ '+t+L+': '+e.message)}}});
      let bank=[];try{bank=wsBank()}catch(e){gagal.push('bank: '+e.message)}
      return {gen,cq,gagal,bank,subs:SUBS.map(s=>[s.no,s.name])}}""")
    for g in r['gagal']: lapor(g)
    for t, q in r['gen']: imbas(t, q)
    for q in r['bank']: imbas('bank ' + q['id'], q)
    for t, q in r['cq']:
        o = q.get('opts')
        if not o: lapor('game', t, 'bukan pilih jawapan'); continue
        teks = [str(x) for x in o]
        if len(teks) != 4 or len(set(teks)) != 4: lapor('game', t, 'pilihan tidak 4 berbeza', teks)
        if not (isinstance(q.get('c'), int) and 0 <= q['c'] < len(teks)): lapor('game', t, 'indeks jawapan salah')
        for x in [q['q']] + teks:
            for rr, n in ROSAK:
                m = re.search(rr, bersih(x))
                if m: lapor('game', t, n, '→', bersih(x)[:90])
    dup = [k for k, v in Counter(q['q'] + (q.get('fig') or '') for q in r['bank']).items() if v > 1]
    for d in dup: lapor('bank: soalan berulang →', bersih(d)[:90])
    kira = Counter((q['sub'], q['lvl']) for q in r['bank'])
    for no, nm in r['subs']: print(no, nm, '| mudah', kira[no, 'm'], 'sederhana', kira[no, 's'], 'sukar', kira[no, 'k'], '| berajah', sum(1 for q in r['bank'] if q['sub'] == no and q.get('fig')))
    with open(f'{D}/{F}.txt', 'w') as f:
        for q in r['bank']:
            f.write(f"[{q['id']} {q['lvl']}{' rajah' if q.get('fig') else ''}] {bersih(q['q'])}\n   J: {bersih(q['ans'])}\n   K: {' · '.join(bersih(w) for w in q['work'])}\n")
    for lebar, tinggi in ((1366, 768), (390, 844)):
        pg.set_viewport_size({'width': lebar, 'height': tinggi}); pg.goto(U + '#/latihan'); pg.reload(); pg.wait_for_timeout(500)
        x = pg.evaluate("""()=>{const out=[];const B=wsBank();LAT.qs=B.map(q=>Object.assign({},q));LAT.i=0;LAT.show=true;location.hash='#/latihan/main';
          return new Promise(ok=>setTimeout(()=>{for(let i=0;i<B.length;i++){LAT.i=i;LAT.show=true;render(true);const W=innerWidth;
            document.querySelectorAll('.qwrap *').forEach(e=>{if(e.closest('svg')&&e.tagName!=='svg')return;const r=e.getBoundingClientRect();if(r.width&&(r.right>W+1||r.left<-1))out.push(B[i].id+' '+e.tagName+'.'+(e.className.baseVal??e.className)+' lebih '+Math.round(r.right-W)+'px')})
            document.querySelectorAll('.qfig svg').forEach(s=>{const v=s.viewBox.baseVal;if(!v||!v.width)return;s.querySelectorAll('text').forEach(t=>{const b=t.getBBox();const m=t.getCTM(),n=s.getCTM&&s.getCTM();if(t.closest('[transform]'))return;if(b.x<v.x-1||b.y<v.y-1||b.x+b.width>v.x+v.width+1||b.y+b.height>v.y+v.height+1)out.push(B[i].id+' label rajah terpotong: '+t.textContent)})})
          }ok([...new Set(out)])},400))}""")
        for y in x[:40]: lapor(f'{lebar}px', y)
    if GAMBAR:
        for g in glob.glob(f'{D}/{F}-*.jpg'): os.remove(g)
        pg.set_viewport_size({'width': 1800, 'height': 1000}); pg.goto(U + '#/latihan'); pg.reload(); pg.wait_for_timeout(400)
        for no, _ in r['subs']:
            qs = [q for q in r['bank'] if q['sub'] == no]
            for k in range(0, len(qs), 12):
                h = ''.join(f"""<div style="border:1px solid #34415f;border-radius:10px;padding:12px;break-inside:avoid;background:#111a2e"><b style="color:#fbbf24">{q['id']} · {q['lvl']}</b>
                  <div class="qtext" style="font-size:19px;margin:6px 0;line-height:1.4">{q['q']}</div>{'<div class="qfig" style="max-width:420px">'+q['fig']+'</div>' if q.get('fig') else ''}
                  <div style="color:#34d399;font-weight:700;margin-top:6px">J: {q['ans']}</div><div style="font-size:15px;color:#b6c2dd;line-height:1.5">{'<br>'.join(q['work'])}</div>{'<div class="qfig" style="max-width:320px">'+q['figAns']+'</div>' if q.get('figAns') else ''}</div>""" for q in qs[k:k + 12])
                pg.evaluate("h=>{let d=document.getElementById('hl');if(!d){d=document.createElement('div');d.id='hl';document.body.prepend(d)}d.style.cssText='position:absolute;inset:0 auto auto 0;z-index:99999;width:1800px;padding:16px;background:#0b1220;columns:3;column-gap:14px;color:#eaf0ff';d.innerHTML=h;document.documentElement.style.overflow='visible';document.body.style.overflow='visible'}", h)
                pg.wait_for_timeout(150); pg.locator('#hl').screenshot(path=f'{D}/{F}-{no}-{k // 12 + 1}.jpg', type='jpeg', quality=82)
        print('helaian:', *sorted(glob.glob(f'{D}/{F}-*.jpg')))
    b.close()
print(f'{len(r["bank"])} soalan bank, {len(r["gen"])} soalan latihan dan {len(r["cq"])} soalan game dijana; {len(ralat)} masalah')
for e in ralat[:60]: print(' ✗', e)
sys.exit(1 if ralat else 0)
