"""English (DLP) simulasi Bab 5 T5 Kekongruenan (Congruency, Enlargement and Combined Transformations). Jalankan dari akar repo."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from sim_en import jalankan
T = {
 'gabungan': [('<title>Gabungan Transformasi · Bab 5</title>', '<title>Combined Transformation · Chapter 5</title>'),
   ('<span>Gabungan AB dan BA</span>', '<span>Combined AB and BA</span>'), ('>Tunjuk AB<', '>Show AB<'), ('>Tunjuk BA<', '>Show BA<'),
   ("'Translasi (3, 1)'", "'Translation (3, 1)'"), ("'Translasi (−2, −4)'", "'Translation (−2, −4)'"), ("'Pantulan paksi-x'", "'Reflection in x-axis'"),
   ("'Pantulan paksi-y'", "'Reflection in y-axis'"), ("'Pantulan y = x'", "'Reflection in y = x'"), ("'Putaran 90° ikut arah jam (O)'", "'90° clockwise rotation (O)'"),
   ("'Putaran 180° (O)'", "'180° rotation (O)'"), ("'Pembesaran k = 2 (O)'", "'Enlargement k = 2 (O)'"),
   ('fill="var(--tr)">objek</text>', 'fill="var(--tr)">object</text>'),
   ('</b>: lakukan <b>${n1}</b> dahulu (kuning, putus-putus), kemudian <b>${n2}</b> (hijau).<br>Bucu (1, 1)', '</b>: perform <b>${n1}</b> first (yellow, dashed), then <b>${n2}</b> (green).<br>Vertex (1, 1)'),
   ('<br>AB memberi ${P(ab[0])}, BA memberi ${P(ba[0])}:', '<br>AB gives ${P(ab[0])}, BA gives ${P(ba[0])}:'), ('</b> bagi pilihan ini.`', '</b> for this choice.`')],
 'pembesaran': [('<title>Pembesaran · Bab 5</title>', '<title>Enlargement · Chapter 5</title>'), ('<h1><span>Pembesaran</span>', '<h1><span>Enlargement</span>'),
   ('>Set semula<', '>Reset<'), ("'k = 0: semua titik imej jatuh pada pusat.'", "'k = 0: all image points fall on the centre.'"),
   ("'k negatif: imej di <b>sebelah bertentangan</b> pusat dan songsang.'", "'negative k: the image is on the <b>opposite side</b> of the centre and inverted.'"),
   ("'0 &lt; k &lt; 1: imej <b>lebih kecil</b>.'", "'0 &lt; k &lt; 1: the image is <b>smaller</b>.'"), ("'k = 1: imej sama dengan objek.'", "'k = 1: the image is the same as the object.'"),
   ("'k &gt; 1: imej <b>lebih besar</b>.'", "'k &gt; 1: the image is <b>larger</b>.'"),
   ('`Pusat O(', '`Centre O('), ('<br>Luas objek = ${fm(ao)} · Luas imej = k²', '<br>Area of object = ${fm(ao)} · Area of image = k²'), ('</b> unit²`', '</b> units²`')],
 'teselasi': [('<title>Teselasi · Bab 5</title>', '<title>Tessellation · Chapter 5</title>'), ('<span>Teselasi: 360° pada bucu</span>', '<span>Tessellation: 360° at a vertex</span>'),
   ('>+ Segi tiga<', '>+ Triangle<'), ('>+ Segi empat sama<', '>+ Square<'), ('>+ Heksagon<', '>+ Hexagon<'), ('>+ Oktagon<', '>+ Octagon<'), ('>+ Dodekagon<', '>+ Dodecagon<'),
   ('>↶ Buang<', '>↶ Remove<'), ('>Kosongkan<', '>Clear<'),
   ("NM={3:'segi tiga',4:'segi empat sama',5:'pentagon',6:'heksagon',8:'oktagon',12:'dodekagon'}", "NM={3:'triangle',4:'square',5:'pentagon',6:'hexagon',8:'octagon',12:'dodecagon'}"),
   ("'Tambah poligon sekata di sekeliling satu bucu.<br>'", "'Add regular polygons around one vertex.<br>'"),
   ("'<b style=\"color:var(--gr)\">Tepat 360°: boleh membentuk teselasi pada bucu ini!</b>'", "'<b style=\"color:var(--gr)\">Exactly 360°: a tessellation can be formed at this vertex!</b>'"),
   ("'<b style=\"color:var(--rd)\">Lebih daripada 360°: poligon bertindih.</b>'", "'<b style=\"color:var(--rd)\">More than 360°: the polygons overlap.</b>'"),
   ('`Baki ${fm(360-sum)}° lagi untuk mencapai 360°.`', '`${fm(360-sum)}° more to reach 360°.`')],
}
jalankan('kekongruenan', T)
