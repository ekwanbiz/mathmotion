"""English (DLP) simulasi probalyt. Dijana oleh alat/en/idtsv.py; jalankan dari akar repo."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from sim_en import jalankan
T = {
 'beg-guli': [
  ('`<div class="f2">n(S) = jumlah guli = <b>${N}</b> · A = guli <b style="color:${C[sel][1]}">${nm.toLowerCase()}</b>, n(A) = <b>${a}</b></div><div class="f">P(${nm.toLowerCase()}) = n(A) ÷ n(S) = ${a} ÷ ${N||\'?\'} = <b>${N?frac(a,N):\'?\'}</b></div>${draws?`<div class="f2">Cabutan: ${hits} ${nm.toLowerCase()} daripada ${draws} → eksperimen ≈ <b>${(hits/draws).toFixed(2)}</b> (teori ≈ ${N?(a/N).toFixed(2):\'-\'})</div>`:\'<div class="tip">Ketik warna untuk pilih peristiwa A. Guli dicabut lalu dimasukkan semula.</div>\'}`', '`<div class="f2">n(S) = total marbles = <b>${N}</b> · A = <b style="color:${C[sel][1]}">${nm.toLowerCase()}</b> marble, n(A) = <b>${a}</b></div><div class="f">P(${nm.toLowerCase()}) = n(A) ÷ n(S) = ${a} ÷ ${N||\'?\'} = <b>${N?frac(a,N):\'?\'}</b></div>${draws?`<div class="f2">Draws: ${hits} ${nm.toLowerCase()} out of ${draws} → experimental ≈ <b>${(hits/draws).toFixed(2)}</b> (theoretical ≈ ${N?(a/N).toFixed(2):\'-\'})</div>`:\'<div class="tip">Tap a colour to choose event A. The marble is drawn and then put back.</div>\'}`'),
  ("'Beg kosong — tambah guli'", "'Empty bag — add marbles'"),
  ('>Beg Guli · Bab 13<', '>Bag of Marbles · Chapter 13<'),
  ('>🎯 Cabut 1 guli<', '>🎯 Draw 1 marble<'),
  ('="Beg guli"', '="Bag of marbles"'),
  ('="Semula"', '="Reset"'),
  ("'Kuning'", "'Yellow'"),
  ("'Merah'", "'Red'"),
  ("'Hijau'", "'Green'"),
  ("'Biru'", "'Blue'"),
 ],
 'lambung-gulung': [
  ('`<div class="f2">A = mendapat <b class="c2">${o.o[sel]}</b> · Bilangan cubaan, n = <b>${n}</b></div><div class="f">P(A) eksperimen = ${f} ÷ ${n||\'n\'} = <b>${n?frac(f,n):\'?\'}</b>${n?` <small>(≈ ${pe.toFixed(2)})</small>`:\'\'}</div><div class="f2">P(A) teori = <b class="c2">${frac(1,k)}</b> <small>(≈ ${(1/k).toFixed(2)})</small></div><div class="tip">${n<30?\'Lakukan lebih banyak cubaan…\':diff<.03?\'✓ Cubaan banyak → nilai eksperimen hampir dengan nilai teori!\':\'Teruskan — makin banyak cubaan, makin hampir dengan nilai teori.\'}</div>`', '`<div class="f2">A = getting <b class="c2">${o.o[sel]}</b> · Number of trials, n = <b>${n}</b></div><div class="f">Experimental P(A) = ${f} ÷ ${n||\'n\'} = <b>${n?frac(f,n):\'?\'}</b>${n?` <small>(≈ ${pe.toFixed(2)})</small>`:\'\'}</div><div class="f2">Theoretical P(A) = <b class="c2">${frac(1,k)}</b> <small>(≈ ${(1/k).toFixed(2)})</small></div><div class="tip">${n<30?\'Do more trials…\':diff<.03?\'✓ Many trials → the experimental value is close to the theoretical value!\':\'Keep going — the more trials, the closer to the theoretical value.\'}</div>`'),
  ('>Ketik palang untuk pilih peristiwa A.<', '>Tap a bar to choose event A.<'),
  ('>Lambung & Gulung · Bab 13<', '>Toss & Roll · Chapter 13<'),
  ('="Eksperimen"', '="Experiment"'),
  ("'Keputusan: '", "'Result: '"),
  ("'🪙 Syiling'", "'🪙 Coin'"),
  ('="Semula"', '="Reset"'),
  ("'Kepala'", "'Heads'"),
  ("'🎲 Dadu'", "'🎲 Dice'"),
  ("'🎡 Roda'", "'🎡 Wheel'"),
  ("'Kuning'", "'Yellow'"),
  ("'teori '", "'theoretical '"),
  ("'Merah'", "'Red'"),
  ("'Hijau'", "'Green'"),
  ("'Ekor'", "'Tails'"),
  ("'Biru'", "'Blue'"),
 ],
 'pelengkap': [
  ('`<div class="f2"><span class="c1">A = ${lst(A)}</span> · n(A) = ${a}</div><div class="f2"><span class="c2">A′ = ${lst(Ac)}</span> · n(A′) = ${N-a}</div><div class="f">P(A′) = 1 − P(A) = 1 − ${frac(a,N)} = <b>${frac(N-a,N)}</b></div><div class="tip">P(A) + P(A′) = 1 · A ${lvl(a/N)} berlaku.</div>`', '`<div class="f2"><span class="c1">A = ${lst(A)}</span> · n(A) = ${a}</div><div class="f2"><span class="c2">A′ = ${lst(Ac)}</span> · n(A′) = ${N-a}</div><div class="f">P(A′) = 1 − P(A) = 1 − ${frac(a,N)} = <b>${frac(N-a,N)}</b></div><div class="tip">P(A) + P(A′) = 1 · A is ${lvl(a/N)} to happen.</div>`'),
  ('>Ketik nombor untuk tambah/buang daripada A.<', '>Tap a number to add it to or remove it from A.<'),
  ("p===0?'mustahil':p===1?'pasti'", "p===0?'impossible':p===1?'certain'"),
  ('>Pelengkap · Bab 13<', '>Complement · Chapter 13<'),
  ("'besar kemungkinan'", "'more likely'"),
  ("'kurang mungkin'", "'less likely'"),
  ("'sama mungkin'", "'equally likely'"),
  ('="Set nombor"', '="Number set"'),
  ("'Gandaan 3'", "'Multiple of 3'"),
  ("'Perdana'", "'Prime'"),
  ("'Lebih 7'", "'More than 7'"),
  ("'Genap'", "'Even'"),
 ],
}
jalankan('probalyt', T, awal=True)
