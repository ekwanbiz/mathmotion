"""English (DLP) simulasi Bab 6 T5 Graf Trigo (Trigonometric Ratios and Graphs). Jalankan dari akar repo.
Selepas terjemahan, perkataan 'kos' (kunci fungsi) ditukar kepada 'cos' dalam fail _en."""
import sys, os, re, glob
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from sim_en import jalankan
T = {
 'bulatan-unit': [('<title>Bulatan Unit · Bab 6</title>', '<title>Unit Circle · Chapter 6</title>'), ('<h1>Bulatan Unit</h1>', '<h1>Unit Circle</h1>'),
   ('aria-label="Bulatan unit: seret titik P"', 'aria-label="Unit circle: drag point P"'), ('>Lompat 15°<', '>Snap 15°<'), ('>Sudut khas<', '>Special angles<'),
   ("'Semua +'", "'All +'"), ("'tidak tertakrif'", "'undefined'"), ('`Sukuan ${ROM[q]} · sudut rujukan α = ', '`Quadrant ${ROM[q]} · reference angle α = '),
   ("'Pada paksi (bukan dalam mana-mana sukuan)'", "'On an axis (not in any quadrant)'"),
   ('<div class="tip">Seret titik kuning. sin θ = koordinat-y, kos θ = koordinat-x, tan θ = y ÷ x.</div>', '<div class="tip">Drag the yellow point. sin θ = y-coordinate, cos θ = x-coordinate, tan θ = y ÷ x.</div>')],
 'main-abc': [('<title>Main a, b, c · Bab 6</title>', '<title>Play a, b, c · Chapter 6</title>'), ('<h1>Main a, b, c</h1>', '<h1>Play a, b, c</h1>'),
   ('aria-label="Graf y = a sin bx + c"', 'aria-label="Graph y = a sin bx + c"'), ('>putus-putus: y = ${fn} x<', '>dashed: y = ${fn} x<'),
   ("'tiada (graf tan)'", "'none (tan graph)'"), ('>maks = ${fm(A+c)}<', '>max = ${fm(A+c)}<'),
   ('>amplitud = ${amp}<', '>amplitude = ${amp}<'), ('>kala = ${fm(K)}°<', '>period = ${fm(K)}°<'),
   ('<div class="tip">a: amplitud |a| (a negatif → graf terbalik) · b: kala = ', '<div class="tip">a: amplitude |a| (negative a → graph is inverted) · b: period = '),
   (' ÷ b · c: anjakan menegak.</div>', ' ÷ b · c: vertical shift.</div>')],
 'penjana-graf': [('<title>Penjana Graf · Bab 6</title>', '<title>Graph Generator · Chapter 6</title>'), ('<h1>Penjana Graf</h1>', '<h1>Graph Generator</h1>'),
   ('>📱 Pusingkan telefon (landskap) untuk graf lebih besar<', '>📱 Turn your phone (landscape) for a larger graph<'),
   ('aria-label="Putaran pada bulatan unit melukis graf"', 'aria-label="Rotation on the unit circle draws the graph"'), ('>▶ Main<', '>▶ Play<'), ('>Semula<', '>Reset<'),
   ("'❚❚ Henti':'▶ Main'", "'❚❚ Stop':'▶ Play'"),
   ('<div class="tip">Seret titik pada bulatan atau tekan Main. ', '<div class="tip">Drag the point on the circle or press Play. '),
   ("'Tinggi titik (koordinat-y)':'Jarak mengufuk (koordinat-x)'}", "'The height of the point (y-coordinate)':'The horizontal distance (x-coordinate)'}"),
   (' dipindahkan ke graf. Kala = 360°, amplitud = 1.</div>', ' is transferred to the graph. Period = 360°, amplitude = 1.</div>')],
}
jalankan('trigograf', T)
for f in glob.glob('trigograf/simulasi/*_en.html'):
    s = open(f, encoding='utf-8').read(); open(f, 'w', encoding='utf-8').write(re.sub(r'\bkos\b', 'cos', s))
