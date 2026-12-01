"""English (DLP) simulasi Bab 7 T5 Serakan Terkumpul (Measures of Dispersion for Grouped Data). Jalankan dari akar repo."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from sim_en import jalankan
T = {
 'histogram-poligon': [('<title>Histogram &amp; Poligon · Bab 7</title>', '<title>Histogram &amp; Polygon · Chapter 7</title>'),
   ('<h1>📊 Histogram &amp; Poligon Kekerapan</h1>', '<h1>📊 Histogram &amp; Frequency Polygon</h1>'), ('aria-label="Histogram dan poligon kekerapan"', 'aria-label="Histogram and frequency polygon"'),
   ('id="bP">Poligon<', 'id="bP">Polygon<'), ('id="bM">Titik tengah<', 'id="bM">Midpoint<'), ('>Set semula<', '>Reset<'), ('>Data rawak<', '>Random data<'),
   ("'Titik tengah (markah)'", "'Midpoint (marks)'"), ("T(X0+4,Y1-12,'Kekerapan',", "T(X0+4,Y1-12,'Frequency',"), ("'Sempadan kelas (markah)'", "'Class boundary (marks)'"),
   ('<b class="t">Seret pemegang <span style="color:#FBBF24">▬</span> untuk ubah kekerapan</b>', '<b class="t">Drag the handle <span style="color:#FBBF24">▬</span> to change the frequency</b>'),
   ('<span>Kelas mod = <b class="o">', '<span>Modal class = <b class="o">'), ("'tiada satu kelas'", "'no single class'"), ('<span>Min ≈ <b class="g">', '<span>Mean ≈ <b class="g">'),
   ('<div class="eq">Kelas ${LOW[i]} – ${LOW[i]+W-1}: sempadan ', '<div class="eq">Class ${LOW[i]} – ${LOW[i]+W-1}: boundaries '), (', titik tengah ${fm(mid(i))}, kekerapan ${S.f[i]}</div>', ', midpoint ${fm(mid(i))}, frequency ${S.f[i]}</div>'),
   ('<div class="tip">Histogram: lebar bar = saiz selang kelas (${W}), dari sempadan bawah ke sempadan atas. Poligon kekerapan: sambung titik (titik tengah, kekerapan) dan tambah kelas berkekerapan sifar di kedua-dua hujung.</div>',
    '<div class="tip">Histogram: bar width = size of class interval (${W}), from the lower boundary to the upper boundary. Frequency polygon: join the points (midpoint, frequency) and add classes with zero frequency at both ends.</div>')],
 'ogif-kuartil': [('<title>Ogif &amp; Kuartil · Bab 7</title>', '<title>Ogive &amp; Quartiles · Chapter 7</title>'),
   ('<h1>📈 Ogif: Kuartil &amp; Persentil</h1>', '<h1>📈 Ogive: Quartiles &amp; Percentiles</h1>'), ('aria-label="Ogif dengan garis panduan"', 'aria-label="Ogive with guide lines"'),
   ('>Tunjuk JAK<', '>Show IQR<'), ('>Data rawak<', '>Random data<'), ("'Kekerapan longgokan'", "'Cumulative frequency'"), ("'Markah (sempadan atas)'", "'Marks (upper boundary)'"),
   ('<b class="t">Seret bulatan <span style="color:#FBBF24">●</span> pada paksi mencancang</b>', '<b class="t">Drag the circle <span style="color:#FBBF24">●</span> on the vertical axis</b>'),
   ('<span>Kekerapan longgokan = <b class="g">', '<span>Cumulative frequency = <b class="g">'), ('<span>${p}% daripada ${n} murid</span>', '<span>${p}% of ${n} pupils</span>'),
   ('</b> markah → ${p}% murid mendapat kurang daripada ${fm(x)} markah</div>', '</b> marks → ${p}% of the pupils scored less than ${fm(x)} marks</div>'),
   ('Q₁ (kedudukan ¼ × ', 'Q₁ (position ¼ × '), ('Q₃ (kedudukan ¾ × ', 'Q₃ (position ¾ × '), ('<br>Julat antara kuartil = ', '<br>Interquartile range = '),
   ('<div class="tip">Kedudukan persentil ke-k = k/100 × Σf. Lukis garis mengufuk ke ogif, kemudian garis mencancang ke paksi-x untuk membaca nilainya.</div>',
    '<div class="tip">Position of the k-th percentile = k/100 × Σf. Draw a horizontal line to the ogive, then a vertical line to the x-axis to read its value.</div>')],
}
jalankan('serakanterkumpul', T)
