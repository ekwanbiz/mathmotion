"""Jana <bab>/soalan_en.js (English DLP) daripada <bab>/soalan.js: python3 alat/en/soalan_en.py <folder-bab>
Pasangan literal BM<TAB>English dalam alat/en/soalan_<bab>_en.tsv (templat panjang dahulu; urutan penting).
Penggantian mentah (kod yang bergantung pada teks, atribut HTML) dalam soalan_<bab>_en_raw.tsv jika ada.
Jangan terjemah literal yang menjadi kunci (cth. 'tambah', 'songsang' dalam WG/CQT/GEN_LQ)."""
import sys, os
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
from jana_en import terjemah
B = sys.argv[1]
rd = lambda f: [l.rstrip('\n').split('\t') for l in open(f, encoding='utf-8') if l.strip()] if os.path.exists(f) else []
P = rd(os.path.join(HERE, f'soalan_{B}_en.tsv')); RAW = rd(os.path.join(HERE, f'soalan_{B}_en_raw.tsv'))
terjemah(f'{B}/soalan.js', f'{B}/soalan_en.js', P, RAW, f'alat/en/soalan_en.py {B}')
# Penggantian regex selepas terjemahan (cth. kunci fungsi 'kos' -> 'cos') dalam soalan_<bab>_en_post.tsv jika ada.
import re
POST = rd(os.path.join(HERE, f'soalan_{B}_en_post.tsv'))
if POST:
    p = f'{B}/soalan_en.js'; s = open(p, encoding='utf-8').read()
    for a, b in POST: s = re.sub(a, b, s)
    open(p, 'w', encoding='utf-8').write(s); print('post', len(POST))
