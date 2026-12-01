"""Daftar fail English satu bab: python3 alat/en/daftar_en.py <folder>
- index.html: bab.js / slides.js / soalan.js dimuat melalui tmJs (pemuat TM_EN)
- sw.js: tambah <folder>/bab_en.js, slides_en.js, soalan_en.js dan simulasi/*_en.html ke APPS; naikkan CACHE."""
import sys, os, re, glob
B = sys.argv[1]
p = f'{B}/index.html'; s = open(p).read()
if 'TM_EN' not in s:
    s = s.replace('<script src="bab.js"></script>\n<script src="slides.js"></script>',
                  '<script>/* bahasa EN: muat fail _en.js bab ini jika ada (BAB.en) */var TM_EN=(function(){try{return localStorage.getItem(\'terokamath-lang\')===\'en\'}catch(e){return false}})();function tmJs(f){document.write(\'<script src="\'+(TM_EN?f.replace(/\\.js$/,\'_en.js\'):f)+\'"><\\/script>\')}</script>\n<script>tmJs(\'bab.js\')</script>\n<script>tmJs(\'slides.js\')</script>', 1)
    s = s.replace('<script src="soalan.js"></script>', "<script>tmJs('soalan.js')</script>", 1)
    assert s.count('tmJs(') == 4, 'index.html: corak skrip tidak sepadan'
    open(p, 'w').write(s)
p = 'sw.js'; s = open(p).read()
add = [f'/{B}/bab_en.js', f'/{B}/slides_en.js', f'/{B}/soalan_en.js'] + sorted(f'/{h}' for h in glob.glob(f'{B}/simulasi/*_en.html'))
add = [a for a in add if f"'{a}'" not in s]
if add:
    anchor = f"'/{B}/soalan.js'"
    assert anchor in s
    s = s.replace(anchor, anchor + ''.join(f", '{a}'" for a in add), 1)
v = int(re.search(r"mathmotion-v(\d+)", s).group(1))
s = s.replace(f'mathmotion-v{v}', f'mathmotion-v{v + 1}', 1)
open(p, 'w').write(s)
print(B, 'ditambah', len(add), 'fail; CACHE v%d' % (v + 1))
