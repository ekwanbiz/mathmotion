"""English (DLP) simulasi Bab 1 T5 Ubahan (Variation). Jalankan dari akar repo."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from sim_en import jalankan
T = {
 'bergabung-gelangsar': [('<h1>Ubahan Bergabung</h1>', '<h1>Combined Variation</h1>'), ('<title>Ubahan Bergabung · Bab 1</title>', '<title>Combined Variation · Chapter 1</title>'),
   ('aria-label="Bar nilai x, z dan y"', 'aria-label="Bars of the values of x, z and y"'), ('<b class="t">Jenis ubahan</b>', '<b class="t">Type of variation</b>'),
   ("'Bersama'", "'Joint'"), ("'x naik → y naik; z naik → y naik'", "'x increases → y increases; z increases → y increases'"),
   ("'Separa (z²)'", "'Combined (z²)'"), ("'Separa'", "'Combined'"), ("'x naik → y naik; z naik → y turun'", "'x increases → y increases; z increases → y decreases'"),
   ("'z digandakan → y menjadi ¼'", "'z is doubled → y becomes ¼'"), ("'(melebihi skala)'", "'(exceeds the scale)'"),
   ("'Seret bar x atau z ke atas / ke bawah'", "'Drag bar x or z up / down'")],
 'langsung-graf': [('<h1>Ubahan Langsung</h1>', '<h1>Direct Variation</h1>'), ('<title>Ubahan Langsung · Bab 1</title>', '<title>Direct Variation · Chapter 1</title>'),
   ('aria-label="Graf ubahan langsung"', 'aria-label="Graph of direct variation"'), ('<b class="t">Pilih kuasa n</b>', '<b class="t">Choose the power n</b>'),
   ('Pemalar k = <span', 'Constant k = <span'), ('Paksi-x: x', 'x-axis: x'), ("'Paksi-x: '", "'x-axis: '"),
   ("'Seret titik atau klik pada graf untuk ubah x'", "'Drag the point or click on the graph to change x'"), ('= k (tetap)', '= k (constant)'),
   ("'Graf y melawan '+ns+' ialah garis lurus melalui asalan. Kecerunan = k.'", "'The graph of y against '+ns+' is a straight line that passes through the origin. Gradient = k.'"),
   ("'Tekan “Paksi-x” untuk lukis y melawan '+ns+'.'", "'Press “x-axis” to draw y against '+ns+'.'")],
 'songsang-segiempat': [('<h1>Segi Empat Luas Tetap</h1>', '<h1>Rectangle with Fixed Area</h1>'), ('<title>Segi Empat Luas Tetap · Bab 1</title>', '<title>Rectangle with Fixed Area · Chapter 1</title>'),
   ('aria-label="Segi empat tepat dengan luas tetap"', 'aria-label="Rectangle with a fixed area"'), ('<b class="t">Luas tetap, k</b>', '<b class="t">Fixed area, k</b>'),
   ('Panjang, x = <span', 'Length, x = <span'), ('Apabila x bertambah, y berkurang. Hasil darab xy sentiasa sama: y ∝ 1/x.', 'When x increases, y decreases. The product xy is always the same: y ∝ 1/x.'),
   ("'Seret bucu kuning: luas tetap '", "'Drag the yellow vertex: fixed area '")],
}
jalankan('ubahan', T)
