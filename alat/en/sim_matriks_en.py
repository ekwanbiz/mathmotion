"""English (DLP) simulasi Bab 2 T5 Matriks (Matrices). Jalankan dari akar repo."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from sim_en import jalankan
STP = [('aria-label="kurang"', 'aria-label="decrease"'), ('aria-label="tambah"', 'aria-label="increase"'), ("'Nilai'", "'Value'")]
T = {
 'darab-matriks': [('<title>Baris × Lajur · Bab 2</title>', '<title>Row × Column · Chapter 2</title>'), ('<h1>Baris <span>×</span> Lajur</h1>', '<h1>Row <span>×</span> Column</h1>'),
   ('Ketik satu unsur jawapan untuk melihat baris <i>A</i> × lajur <i>B</i>. Ketik unsur <i>A</i> atau <i>B</i> lalu ubah nilainya.', 'Tap an element of the answer to see row of <i>A</i> × column of <i>B</i>. Tap an element of <i>A</i> or <i>B</i> and change its value.'),
   ('▶ Animasi', '▶ Animation'), ('aria-label="Pendaraban matriks"', 'aria-label="Matrix multiplication"'),
   ('<br>Unsur <b>(${ri+1}, ${rj+1})</b> = <span style="color:#38BDF8">baris ${ri+1} <i>A</i></span> × <span style="color:#F472B6">lajur ${rj+1} <i>B</i></span>', '<br>Element <b>(${ri+1}, ${rj+1})</b> = <span style="color:#38BDF8">row ${ri+1} of <i>A</i></span> × <span style="color:#F472B6">column ${rj+1} of <i>B</i></span>'),
   ('Unsur dipilih untuk diubah:', 'Element selected to change:')],
 'pembina-matriks': [('<title>Pembina Matriks · Bab 2</title>', '<title>Matrix Builder · Chapter 2</title>'), ('<h1>Pembina <span>Matriks</span></h1>', '<h1>Matrix <span>Builder</span></h1>'),
   ('Ubah saiz jadual, ketik satu sel dan ubah nilainya. Lihat matriks, peringkat dan unsur', 'Change the size of the table, tap a cell and change its value. See the matrix, its order and the element'),
   ('>Nilai rawak<', '>Random values<'), ("const RN=['Kedai A','Kedai B','Kedai C','Kedai D'],CN=['Nasi lemak','Roti canai','Mi goreng','Kuih'];", "const RN=['Shop A','Shop B','Shop C','Shop D'],CN=['Nasi lemak','Roti canai','Fried noodles','Kuih'];"),
   ('aria-label="Jadual dan matriks"', 'aria-label="Table and matrix"'), ("'matriks baris'", "'row matrix'"), ("'matriks lajur'", "'column matrix'"), ("'matriks segi empat sama'", "'square matrix'"),
   ('Peringkat: <b>${m} × ${n}</b> (${m} baris, ${n} lajur)', 'Order: <b>${m} × ${n}</b> (${m} rows, ${n} columns)'), ('<br>Sel dipilih:', '<br>Selected cell:'),
   ('>baris ke-${si+1}</span>', '>row ${si+1}</span>'), ('>lajur ke-${sj+1}</span>', '>column ${sj+1}</span>'), ('<br>Bilangan unsur:', '<br>Number of elements:'),
   ("stp('sr','Baris',", "stp('sr','Rows',"), ("stp('sc','Lajur',", "stp('sc','Columns',")],
 'songsang-serentak': [('<title>Songsang & Serentak · Bab 2</title>', '<title>Inverse & Simultaneous · Chapter 2</title>'), ('<h1>Songsang <span>&amp;</span> Serentak</h1>', '<h1>Inverse <span>&amp;</span> Simultaneous</h1>'),
   ('Ubah pekali dua persamaan. Lihat penentu, matriks songsang dan titik persilangan dua garis.', 'Change the coefficients of the two equations. See the determinant, the inverse matrix and the point of intersection of the two lines.'),
   ('<br>Penentu = (', '<br>Determinant = ('), ('Penentu = 0: tiada matriks songsang.</b> Garis selari atau bertindih, tiada penyelesaian unik.', 'Determinant = 0: no inverse matrix.</b> The lines are parallel or coincide, there is no unique solution.'),
   ('aria-label="Graf dua garis lurus"', 'aria-label="Graph of two straight lines"')],
}
jalankan('matriks', T, STP)
