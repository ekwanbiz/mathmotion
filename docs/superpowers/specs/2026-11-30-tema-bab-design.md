# Tema Bab: dunia bergambar untuk slaid nota (reka bentuk)

Tarikh: 30 Nov 2026 · Diluluskan arah oleh cikgu (Cikgu Khairul) dalam perbincangan.

## Tujuan dan sebab
Menarik minat murid semasa nota ditayang di kelas, supaya slaid tidak nampak hambar. Setiap bab dalam satu tingkatan terasa seperti "dunia" baharu.

## Matlamat
- Satu pilihan baharu **"Tema Bab"** dalam senarai tema slaid (butang tema dalam bar pen, NOTA dan Pelan Mengajar).
- Bila dipilih, setiap bab memakai pek temanya sendiri secara automatik.
- **Maksimum 13 pek.** Dalam satu tingkatan, tiada dua bab berkongsi pek. Pek boleh diulang merentas tingkatan.
- Tema Angkasa (T1 Bab 1, percubaan) menjadi pek pertama dan dipindah ke sistem ini.
- Pilihan "Tema Bab" diingati (localStorage, kunci tema sedia ada). Setiap kali slaid dibuka (NOTA, Pelan Mengajar, tayangan penuh, pautan kongsi), slaid terus naik dengan pek bab itu, tanpa perlu pilih semula. (Permintaan cikgu, 30 Nov.)

## Bukan matlamat
- Tidak mengubah isi slaid (slides.js) atau saiz/letak tulisan nota.
- Tidak menjadi tema lalai: tema sedia ada kekal; Tema Bab aktif **hanya bila cikgu memilihnya**.
- Bukan untuk simulasi, latihan atau games (nota/slaid sahaja).

## Anti-matlamat (gagal walaupun "berfungsi")
- Hiasan menutup ayat, rumus, rajah atau butang (contoh: roket Angkasa menutup ayat). Ini mesti mustahil.
- Slaid terlalu sibuk sehingga murid susah membaca.
- Tema berat sehingga slaid lambat bertukar di laptop sekolah atau telefon.

## Kekangan
- Gambar dilukis sendiri sebagai SVG (tiada gambar luar, tiada watak berhak cipta). Gaya Malaysia di mana sesuai.
- Berfungsi luar talian (fail disimpan dalam cache sw.js).
- Mod cetak / PDF: hiasan tidak dicetak.
- Telefon: hiasan dikurangkan supaya ruang tulisan tidak sempit.

## Pendekatan yang dipertimbang
1. **Dunia ikut topik, hiasan di ruang selamat (DIPILIH).** 13 pek dikongsi; gambar hanya di jalur tajuk dan tepi slaid; semakan automatik menyorok hiasan yang bertindih tulisan. Meriah, setiap bab berbeza, kerja lukisan munasabah.
2. Jalur tajuk bergambar sahaja. Paling selamat dan cepat, tetapi kurang meriah.
3. Gerakan (animasi tukar slaid, maskot). Satu enjin untuk semua, tetapi boleh mengganggu; mungkin ditambah sedikit kemudian.

## Pek tema dan padanan T2
| Bab T2 | Pek | Contoh hiasan |
|---|---|---|
| 1 Pola | Taman & Alam | bunga, kelopak, rama-rama |
| 2 Pemfaktoran | Pembinaan | blok, bata, kren |
| 3 Rumus | Makmal Sains | bikar, tabung uji |
| 4 Poligon | Kampung | wau, rumah kampung, corak songket |
| 5 Bulatan | Mesin & Robot | gear, roda, robot |
| 6 Bentuk 3D | Pasar & Kedai | kotak, tin, troli |
| 7 Koordinat | Lautan | peta harta karun, pulau, bot |
| 8 Graf Fungsi | Angkasa | roket, planet |
| 9 Laju | Bandar & Jalan Raya | kereta, jalan, papan tanda |
| 10 Kecerunan | Gunung | bukit, bendera, pendaki |
| 11 Transformasi | Seni & Corak | cermin, batik |
| 12 Mod, Median, Min | Sukan | pelari, papan skor, trofi |
| 13 Kebarangkalian | Permainan | dadu, kad, guli |

T1, T3, T4, T5: dipadankan oleh Claude ikut topik, syarat tiada pek berulang dalam tingkatan yang sama (T1 Bab 1 = Angkasa).

## Cara ia berfungsi (keputusan Claude, boleh dibetulkan)
- Satu enjin dikongsi: `teras/tema-bab.js` + `teras/tema-bab.css`, dan satu fail per pek `teras/tema/<pek>.js` (gambar SVG + palet). Bab menyatakan peknya dalam bab.js (cth. `BAB.pek = 'lautan'`).
- Setiap pek = palet warna (seperti tema sedia ada) + 6–10 gambar hiasan + gaya kotak ringan.
- Hiasan diletak dalam lapisan di belakang/tepi slaid, hanya di zon selamat (jalur tajuk, empat penjuru, tepi bawah).
- **Semakan pertindihan:** selepas slaid dilukis, setiap hiasan dibanding dengan kotak tulisan/rajah slaid; yang bertindih disorok untuk slaid itu.
- Animasi kecil dan perlahan (terapung, berkelip); dimatikan jika peranti minta "kurangkan gerakan".
- angkasa.css/angkasa.js dalam nombornyata dipindah menjadi pek Angkasa; Angkasa tidak lagi aktif secara lalai dalam T1 Bab 1 (hanya bila Tema Bab dipilih).

## Urutan kerja
1. Enjin + semakan pertindihan + pek Angkasa (dipindah, roket dibaiki). Cikgu semak.
2. Satu pek baharu sebagai contoh gaya (cadangan: Permainan untuk T2 Bab 13). Cikgu semak gaya sebelum pek lain.
3. Baki pek T2, kemudian padanan T1, T3–T5.

## Diserahkan kepada pembina
- Bentuk sebenar setiap gambar, susunan dalam zon, kelajuan animasi.
- Saiz hiasan di telefon dan projektor.
