"""Jana ubahan/soalan_en.js (English DLP) daripada ubahan/soalan.js. Istilah ikut buku teks Mathematics Form 5 DLP Bab 1 (Variation).
Pasangan BM<TAB>English dalam soalan_ubahan_en.tsv (templat panjang dahulu, ' dan ' terakhir). Jalankan dari akar repo."""
import sys, os
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
from jana_en import terjemah
P = [l.rstrip('\n').split('\t') for l in open(os.path.join(HERE, 'soalan_ubahan_en.tsv'), encoding='utf-8') if l.strip()]
RAW = [("jenis: inv ? 'songsang' : 'langsung'", "jenis: inv ? 'inversely' : 'directly'"),
       ("d.q.replace('Hitung', 'Cari')", "d.q.replace('Calculate', 'Find')"),
       ("d.q.replace('Hitung', 'Tentukan')", "d.q.replace('Calculate', 'Determine')"),
       ('aria-label="Jadual nilai ${X} dan ${Y}"', 'aria-label="Table of values of ${X} and ${Y}"')]
terjemah('ubahan/soalan.js', 'ubahan/soalan_en.js', P, RAW, 'alat/en/soalan_ubahan_en.py')
