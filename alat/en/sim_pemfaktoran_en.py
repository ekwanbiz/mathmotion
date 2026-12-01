"""English (DLP) simulasi pemfaktoran. Dijana oleh alat/en/idtsv.py; jalankan dari akar repo."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from sim_en import jalankan
T = {
 'kotak-luas': [
  ('`<b class="t">Faktorkan ${ex()}</b><div class="row"><span>Cari dua nombor: <b>hasil darab = ${c<0?M+(-c):c}</b>, <b>hasil tambah = ${m<0?M+(-m):m}</b></span></div>`', '`<b class="t">Factorise ${ex()}</b><div class="row"><span>Find two numbers: <b>product = ${c<0?M+(-c):c}</b>, <b>sum = ${m<0?M+(-m):m}</b></span></div>`'),
  ('`<button class="chip ${S.sorok===\'e\'?\'on\':\'\'}" data-t="e">Teka kembangan</button><button class="chip ${S.sorok===\'f\'?\'on\':\'\'}" data-t="f">Teka faktor</button>`', '`<button class="chip ${S.sorok===\'e\'?\'on\':\'\'}" data-t="e">Guess the expansion</button><button class="chip ${S.sorok===\'f\'?\'on\':\'\'}" data-t="f">Guess the factors</button>`'),
  ('`<b class="t">Kembangkan ${fk(a)}${fk(b)}</b><div class="eq">= ?</div><div class="tip">Minta murid kembangkan, kemudian tekan <b>Tunjuk jawapan</b>.</div>`', '`<b class="t">Expand ${fk(a)}${fk(b)}</b><div class="eq">= ?</div><div class="tip">Ask the pupils to expand, then press <b>Show answer</b>.</div>`'),
  ('`<div class="tip">Luas segi empat = jumlah luas 4 petak. Petak <b style="color:var(--bad)">merah bergaris putus</b> bernilai negatif.</div>`', '`<div class="tip">Area of rectangle = total area of the 4 parts. The parts with <b style="color:var(--bad)">red dashed lines</b> are negative.</div>`'),
  ('`<div class="tip">Minta murid cari faktor, kemudian tekan <b>Tunjuk jawapan</b>.</div>`', '`<div class="tip">Ask the pupils to find the factors, then press <b>Show answer</b>.</div>`'),
  ('`<button class="big" id="ans" style="grid-column:1/-1">Tunjuk jawapan</button>`', '`<button class="big" id="ans" style="grid-column:1/-1">Show answer</button>`'),
  ('`<button class="big" id="rw" style="grid-column:1/-1">Soalan lain ▶</button>`', '`<button class="big" id="rw" style="grid-column:1/-1">Another question ▶</button>`'),
  ('="Kotak luas untuk kembangan dan pemfaktoran"', '="Area box for expansion and factorisation"'),
  ('>Kotak Luas · Bab 2<', '>Area Box · Chapter 2<'),
 ],
}
jalankan('pemfaktoran', T, awal=True)
