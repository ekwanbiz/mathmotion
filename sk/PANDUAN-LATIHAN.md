# Panduan Latihan SK

Tab **Latihan** setiap bab: guru pilih subtopik, 10 soalan dipapar satu per satu di hadapan kelas (5 mudah, 3 sederhana, 2 sukar), kelas jawab, jalan kerja keluar. Nombor rawak, jadi setiap set berbeza.
Contoh lengkap: `sk/t3-nombor/latihan.js`. Enjin: `sk/teras/latihan.js`. Gaya: bahagian "Latihan" dalam `sk/teras/nota.css`.

## Fail
`sk/<bab>/latihan.js` sahaja. `latihan(({ R, ambil, pc, px, f, kocok }) => { ...pembantu...; return [ {m:[], s:[], k:[]}, ... ]; });`
- Satu objek bagi setiap entri `SUB` dalam bab.js, ikut turutan yang sama.
- Minimum setiap subtopik: 3 mudah, 3 sederhana, 2 sukar. Setiap isi ialah fungsi yang memulangkan soalan (nombor rawak) atau objek tetap. Utamakan fungsi.
- Semua pembantu ditulis di dalam fungsi `latihan(...)`, supaya nama tidak bertembung. Pembantu lukisan global dalam bab.js (jam, wang, pecahan, graf, bentuk) **boleh terus dipanggil** dan patut diguna. Jangan panggil pembantu yang melukis terus ke pentas (`papar`, `soal`, `belajar`, `siap`, `maju`, `$('#...')`); hanya yang memulangkan teks HTML atau SVG.
- `const` dalam bab.js yang bukan pembantu lukisan jangan diubah. Jangan ubah bab.js.

## Pembantu
- `R(a, b, langkah)` nombor rawak; `ambil(senarai)` satu; `ambil(senarai, n)` n berbeza; `kocok`.
- `f(n)` ruang ribuan; untuk nombor tanpa ruang guna terus. Jawapan `a` untuk isi ditulis sebagai nombor biasa (enjin beri ruang).
- `pc(atas, bawah, bulat)` pecahan bertingkat (boleh guna `pc('{0}', '{1}')` dalam `f`).
- `px(jawapan, [calon], n)` pilih pengganggu yang tidak sama dengan jawapan atau antara satu sama lain. Beri 5 calon atau lebih supaya sentiasa cukup.

## Lima jenis soalan
| Jenis | Medan |
|---|---|
| Pilih satu | `q`, `a`, `p: [2–4 pengganggu]` (dikocok), atau `tetap: [pilihan ikut turutan], a` |
| Isi nombor | `q`, `a` nombor atau senarai, `f` templat dengan `{0} {1}` (lalai satu petak). Unit dan RM ditulis dalam `f`: `'RM {0}'`, `'{0} jam {1} minit'`. Wang dua tempat perpuluhan: `a: '4.50'` |
| Padan | `q`, `pasang: [[kiri, kanan], ...]` 3 hingga 5 |
| Susun | `q`, `susun: [ikut turutan betul]` 3 hingga 6 |
| Pilih semua | `q`, `betul: [...]`, `silap: [...]` |

Medan lain: `g` rajah (SVG/HTML, di kiri; lebar 490, tinggi hingga 330), `lebar: true` rajah lebar di atas (garis nombor, jadual; tinggi hingga 230), `w` jalan kerja (teks atau senarai 1 hingga 3 baris; **wajib** untuk isi/pilih aras sederhana dan sukar), `t` petunjuk pendek jika silap.

## Isi soalan
- Ikut DSKP dan buku teks bab itu: kemahiran, had nombor, istilah, kaedah. Setiap SP subtopik disentuh. Rujukan: folder `/home/claude/rujukan/`, slaid dalam bab.js (medan `sp` dan `hlm`).
- **Jangan salin soalan buku.** Tukar konteks dan nombor. Situasi Malaysia, nama pelbagai kaum.
- Aras: mudah = satu langkah, lazim; sederhana = 2 langkah atau maklumat perlu ditafsir; sukar = beberapa langkah, situasi baharu, cari kesilapan, songsang (KBAT). Nombor besar sahaja bukan aras sukar.
- Sedikit tulisan: soalan tidak lebih 170 aksara, satu atau dua ayat pendek. Tahun 1: lebih pendek lagi, banyak gambar, elak "sebab" dan perkataan sukar.
- Bergambar: sekurang-kurangnya 3 daripada 8 soalan setiap subtopik ada `g` (lebih untuk Tahun 1 dan 2, wang, masa, ukuran, ruang, koordinat, data). Rajah mesti tepat dan cukup besar (teks 22px ke atas), dan menunjukkan semua maklumat yang perlu.
- Guna sekurang-kurangnya 3 jenis soalan setiap subtopik.
- Tiada kata "satu jawapan" jika ada dua jawapan betul. Pastikan jawapan setara diterima atau soalan menyatakan bentuknya ("bentuk termudah").
- Soalan `tetap` dua pilihan: pastikan jawapan berubah-ubah, bukan sentiasa sama.
- Unit dan ejaan: `ℓ`, `mℓ`, `cm`, `RM4.50`; tolak `−`, darab `×`, bahagi `÷`. Wang tanpa ruang selepas RM dalam ayat. Tiada emoji, jenama, bintang, masa had, khinzir, anjing, arak atau judi.
- Pengganggu mesti daripada kesilapan biasa murid, bukan nombor sembarangan.

## Ujian
`CEPAT=1 GAMBAR=<folder> TEKS=<fail> python3 tests/sk_latihan.py <bab>` — semak data 200 kali setiap templat, kira semula ayat matematik dalam `w`, papar dan jawab setiap templat, semak muat. Akhir sekali tanpa CEPAT (3 saiz).
**Ujian tidak tahu jika jawapan `a` salah.** Baca fail TEKS sepenuhnya: selesaikan setiap contoh sendiri dan banding dengan jawapan. Lihat gambar untuk soalan yang ada rajah.

## Games
Tab **Games** (`sk/teras/games.js`) guna bank soalan ini, tiada fail tambahan bagi setiap bab. Empat game sama dengan SMK: Cabaran 60 Saat, Pertandingan Kumpulan, Siapa Nak Jawab?, Roda Nama.
Soalan `pilih` dipakai terus; soalan `isi` ditukar kepada empat pilihan (pengganggu dijana). `padan`, `susun`, `banyak` tidak dipakai. Setiap subtopik perlu sekurang-kurangnya satu soalan mudah jenis `pilih` atau `isi`.
Ujian: `python3 tests/sk_games.py [bab ...]`.
