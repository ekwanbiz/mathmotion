"""Terjemahan ikut nombor (jimat token): senarai bernombor -> fail terjemahan 'id<TAB>English' -> TSV/py.
  python3 alat/en/idtsv.py senarai nota <N> <T>      (cth. nota 1 t2)   -> cetak 'id<TAB>literal'
  python3 alat/en/idtsv.py senarai soalan <folder>                    -> cetak 'id<TAB>teks' (tanpa petikan)
  python3 alat/en/idtsv.py senarai sim <folder>                       -> cetak 'sid:id<TAB>teks mentah'
  python3 alat/en/idtsv.py gabung nota <N> <T> <terj>     -> alat/en/nota_bab<N>_<T>_en.tsv
  python3 alat/en/idtsv.py gabung soalan <folder> <terj>  -> alat/en/soalan_<folder>_en.tsv
  python3 alat/en/idtsv.py gabung sim <folder> <terj>     -> alat/en/sim_<folder>_en.py
Fail terj: 'id<TAB>terjemahan' (nota: literal Python penuh; soalan: teks tanpa petikan; sim: teks mentah penuh).
Baris kosong / bermula '#' diabaikan. '\\n' dalam terjemahan sim = baris baharu."""
import sys, os, re, glob, subprocess
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))
sys.path.insert(0, HERE)

def run(args): return subprocess.run([sys.executable] + args, capture_output=True, text=True, cwd=ROOT).stdout

def senarai(kind, a):
    if kind == 'nota':
        return [l.split('\t', 1) for l in run([os.path.join(HERE, 'py_en.py'), 'list', f'alat/nota/bina_bab{a[0]}_{a[1]}.py']).splitlines()]
    if kind == 'soalan':
        L = run([os.path.join(HERE, 'senarai_js.py'), f'{a[0]}/soalan.js']).splitlines()
        return [(str(k), t[1:-1]) for k, t in enumerate(L)]
    out = []
    for h in sorted(glob.glob(f'{ROOT}/{a[0]}/simulasi/*.html')):
        if h.endswith('_en.html'): continue
        sid = os.path.basename(h)[:-5]
        for k, t in enumerate(run([os.path.join(HERE, 'senarai_js.py'), h]).splitlines()):
            if t.startswith('HTML\t') or t.startswith('ATTR\t'): t = t[5:]
            out.append((f'{sid}:{k}', t))
    return out

def baca(p):
    D = {}
    for l in open(p, encoding='utf-8'):
        l = l.rstrip('\n')
        if not l.strip() or l.startswith('#'): continue
        k, v = l.split('\t', 1); D[k.strip()] = v
    return D

if __name__ == '__main__':
    cmd, kind = sys.argv[1], sys.argv[2]
    a = sys.argv[3:5] if kind == 'nota' else sys.argv[3:4]
    L = senarai(kind, a)
    if cmd == 'senarai':
        for k, t in L: print(f'{k}\t{t}')
        sys.exit()
    T = baca(sys.argv[-1]); src = dict(L)
    for k in [k for k in T if ':+' in k or k.startswith('+')]:  # pasangan tambahan: 'sid:+n' (sim) atau '+n' (nota/soalan) <TAB>BM<TAB>EN
        x, y = T.pop(k).split('\t', 1); src[k] = x; T[k] = y
    bad = [k for k in T if k not in src]
    if bad: sys.exit('id tiada: ' + repr(bad[:20]))
    print('diterjemah', len(T), 'daripada', len(L))
    if kind == 'nota':
        p = f'{HERE}/nota_bab{a[0]}_{a[1]}_en.tsv'
        open(p, 'w', encoding='utf-8').write(''.join(f'{src[k]}\t{v}\n' for k, v in T.items() if v != src[k]))
    elif kind == 'soalan':
        rows = sorted(((src[k], v) for k, v in T.items() if v != src[k]), key=lambda r: -len(r[0]))
        p = f'{HERE}/soalan_{a[0]}_en.tsv'
        open(p, 'w', encoding='utf-8').write(''.join(f'{x}\t{y}\n' for x, y in rows))
    else:
        by = {}
        for k, v in T.items():
            if v == src[k]: continue
            by.setdefault(k.split(':')[0], []).append((src[k].replace('\\n', '\n'), v.replace('\\n', '\n')))
        p = f'{HERE}/sim_{a[0]}_en.py'
        with open(p, 'w', encoding='utf-8') as f:
            f.write(f'"""English (DLP) simulasi {a[0]}. Dijana oleh alat/en/idtsv.py; jalankan dari akar repo."""\nimport sys, os\nsys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))\nfrom sim_en import jalankan\nT = {{\n')
            for sid in sorted(by):
                f.write(f' {sid!r}: [\n')
                for x, y in sorted(by[sid], key=lambda r: -len(r[0])): f.write(f'  ({x!r}, {y!r}),\n')
                f.write(' ],\n')
            f.write('}\njalankan(%r, T, awal=True)\n' % a[0])
    print('tulis', p)
