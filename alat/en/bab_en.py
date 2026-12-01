"""Jana <folder>/bab_en.js daripada bab.js: python3 alat/en/bab_en.py <folder> <terj>
Fail terj: baris 'BM<TAB>English' (teks dalam petikan '...' dalam bab.js). Komen dibuang, 'en: true' ditambah."""
import sys, re
B, T = sys.argv[1], sys.argv[2]
s = open(f'{B}/bab.js', encoding='utf-8').read()
P = [l.rstrip('\n').split('\t', 1) for l in open(T, encoding='utf-8') if l.strip() and not l.startswith('#')]
miss = []
for a, b in sorted(P, key=lambda r: -len(r[0])):
    k, k2 = "'" + a + "'", '"' + a + '"'
    if k not in s and k2 not in s: miss.append(a); continue
    s = s.replace(k, "'" + b.replace("'", "\\'") + "'").replace(k2, '"' + b.replace('"', '\\"') + '"')
if miss: sys.exit('tak jumpa: ' + repr(miss))
s = re.sub(r'/\*.*?\*/\n?', '', s, flags=re.S)
s = re.sub(r'[ \t]*//[^\n\'"]*$', '', s, flags=re.M)
s = re.sub(r'\n{3,}', '\n', s)
s = re.sub(r"(  ajarKey: '[^']+',\n)", r"\1  en: true,\n", s, count=1)
assert 'en: true' in s
s = s.replace("'use strict';\n", "'use strict';\n/* =================== %s · KONFIGURASI BAB (ENGLISH / DLP) ===================\n   Versi English bagi bab.js. Kunci storan (key, ajarKey) MESTI sama dengan bab.js. */\n" % B.upper(), 1)
open(f'{B}/bab_en.js', 'w', encoding='utf-8').write(s)
print(s)
