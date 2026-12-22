# Panduan bina nota SK (slaid untuk guru mengajar)

Contoh lengkap: `sk/t3-nombor/bab.js` (45 slaid, 8 subtopik) dan ujiannya `tests/sk-t3-nombor.py`. Baca dahulu; ikut gaya dan mutunya.

## Kehendak cikgu
1. **Guru mengajar di hadapan kelas**, bukan murid pakai sendiri. Skrin ditayang ke TV/projektor atau dari telefon melintang.
2. **Sangat ceria dan interaktif, sikit tulisan.** Satu idea setiap slaid. Arahan maskot <= 8 perkataan. Tiada perenggan. Lukisan dan objek, bukan teks.
3. **Jangan lari daripada DSKP dan buku teks.** Subtopik, susunan, nombor, istilah dan cara kira (bentuk lazim, garis nombor, kumpulan) ikut buku teks. Jangan ajar kaedah, istilah atau simbol yang tiada di situ.
4. Bahasa Melayu ringkas, ikut istilah buku teks. Rajah dilukis sendiri (SVG/CSS); jangan salin gambar buku. Watak buku tidak digunakan; maskot kita Tapi si tapir.
5. Tiada emoji, tiada bintang/markah, tiada pemasa yang menekan murid.

## Aliran setiap subtopik
terang (`belajar`, didedah selangkah demi selangkah dengan Seterusnya) → aktiviti yang murid buat di depan → `Cuba Ini` (soalan buku teks) → `Ingat!` (`ingat`, 3–4 baris untuk disalin).
- Paling banyak **8 subtopik** setiap bab (senarai 4x2). Gabung tajuk kecil yang serupa. Subtopik terakhir: Selesaikan Masalah.
- 3–8 slaid setiap subtopik termasuk Ingat!. Setiap SP dalam DSKP mesti disentuh sekurang-kurangnya satu slaid.
- Pelbagaikan aktiviti: tekan, bina, susun, padan, timbang, putar jarum jam, isi petak. Jangan jadikan semuanya `soal`.

## Fail
- `sk/<folder>/bab.js`: `const BAB={label,tajuk}`, `const A={kunci:{tj,sp,hlm,c,m(){...}}}`, `const SUB=[{nama,w,i,s:[kunci]}]`, akhir sekali `mulaNota();`
  - tj tajuk pendek; sp kod SP DSKP; hlm muka surat buku; c arahan maskot (HTML); m() melukis isi. SUB.i ikon pendek (teks/HTML/SVG) untuk kad menu; w warna latar pastel.
- `sk/<folder>/index.html` sudah ada. CSS khas bab: tambah `<style>` di dalamnya sahaja.
- `tests/sk-<folder>.py`: `from sk_rangka import uji`, `def jawab(g, s, ok)`, `uji('<folder>', jawab)`. Uji juga jawapan salah ditolak dan nilai penting yang dikira.
- **Jangan ubah `sk/teras/*`, `tests/sk_rangka.py`, `index.html`, `sw.js` atau folder bab lain.** Jika enjin ada pepijat, lapor kepada manager.

## Enjin (sk/teras/nota.js) – semuanya global
- `papar(html)` tambah elemen terus ke pentas `P`, pulangkan elemen itu. `klik(selektor, (b,i)=>...)`, `goyang(b)`, `kocok(arr)`, `ton(hz,...)`, `sebut(n)` (suara, nombor sahaja), `cakap(html)`.
- `betul(t?)` jawapan betul; `silap(petunjuk?)` salah; **`siap(t?)` aktiviti selesai** (konfeti, butang Seterusnya berdenyut). Setiap slaid aktiviti mesti memanggil `siap` tepat apabila selesai; ujian bergantung padanya.
- `belajar([html | fn, ...])` langkah pertama dipapar terus, selebihnya dengan Seterusnya.
- `ingat([html,...])` 3–4 baris; `<mark>` untuk istilah; bungkus kumpulan berwarna dalam satu `<span>` (baris ialah flex).
- `soal([[teks, jawapan, [pilihan], petunjuk?],...], htmlAtas?)`, `isi({barisan:[x,{k:jwp}],pilihan,antara,petak,tamat})`, `bukaKad([[depan, belakang],...])` (murid jawab dahulu, guru buka), `garis(a,b,langkah,v=>papar label?)` → `{x(n), svg(isi)}`.
- `f(1234)` → "1 234"; `warna(n)` digit berwarna; `kataHTML(n)`; `KLS` r/t/p/s = ribu merah, ratus biru, puluh hijau, sa jingga. **Kekalkan kod warna ini** untuk nilai tempat; jangan guna warna itu dengan makna lain dalam bentuk lazim.
- `kini` token slaid: `const ini = kini; setTimeout(() => { if (kini !== ini) return; ... })` untuk setiap pemasa.
- `B(html)` tulisan besar; `H(html)` kotak hasil kuning. Kelas: .baris .kad .kad.kata .kad.sebut .lb .bt .bt.u .tny .hasil .besar .tg .tiang .tangga .duo .tmb.

## Saiz
Slaid tetap 1280x720; ruang isi lebih kurang 1240 x 500 di antara bar atas dan maskot. Guna `cqw`/`cqh`, **bukan vw/vh**. Teks terkecil 22px; sasaran tekan >= 56px (telefon melintang mengecilkan slaid kepada separuh). Isi tidak boleh keluar dari ruang itu pada mana-mana keadaan, termasuk selepas semua langkah didedah. SVG dan butang boleh ditekan: `<button>` atau `role="button" tabindex="0"` dengan Enter/Space dan aria-label.

## Sebelum lapor siap
1. `CEPAT=1 GAMBAR=/tmp/<folder> python3 tests/sk-<folder>.py`, kemudian ujian penuh tanpa CEPAT.
2. **Lihat gambar setiap slaid** (gabungkan jadi helaian supaya jimat) dan baiki: kosong, sesak, teks kecil, bertindih, rajah tidak betul.
3. Semak semula setiap jawapan dengan mengira dalam kod atau tangan, dan banding dengan buku.

## Pengajaran daripada Tahun 3 (semakan manager)
- Pembantu yang sudah diuji boleh disalin ke bab.js: bentuk lazim nombor bulat dan bahagi panjang (`t3-operasi`), wang, unit bercampur (`t3-wang`, `t3-masa`, `t3-ukuran`), muka jam (`t3-masa`), pecahan dan petak seratus (`t3-pecahan`), pepejal dan simetri (`t3-ruang`), carta dan gundal (`t3-data`). Salin yang perlu sahaja; jangan reka semula.
- Elak gambar khinzir, anjing, arak, dan botol yang kelihatan seperti botol arak. Tabung = balang jernih. Jangan sebut fakta yang cepat lapuk.
- Maskot jangan ulang ayat dalam kotak kuning; beri semakan, peringatan unit atau ajak sebut bersama.
- Kad pilihan dalam satu soalan mesti sama saiz. Slaid tidak boleh tinggal kosong selepas aktiviti selesai: tunjuk hasil atau rumusan.
- Slaid jangan bermula hampir kosong.

## Tahun 1 (KP2027) – tambahan
- **Murid baru belajar membaca.** Tajuk <= 3 perkataan, arahan maskot <= 5 perkataan, `Ingat!` 2–3 baris pendek. Gambar dan nombor lebih besar daripada tahun lain. Guru yang bercerita, bukan skrin.
- Ikut CPA seperti buku: objek → gambar/blok/bingkai sepuluh (2 x 5) → simbol. Warna blok ikut kod kita: puluh hijau, sa jingga (buku guna merah untuk sa; kita kekal jingga supaya sama dengan tahun lain).
- Had kandungan: nombor hingga 100, tambah dan tolak hingga 30. Jangan guna simbol > dan <, pecahan, darab atau kaedah tahun lain.
- Buku ialah gambar sahaja: baca helaian `hlm-*.jpg`. Muka surat PDF = hlm + 8.

## Pengajaran daripada Tahun 2 (semakan manager)
- Baris `ingat`: jangan letak koma atau titik bertindih terus selepas `</mark>` (jarak flex memisahkannya). Tulis "dan" atau bungkus dalam satu `<span>`.
- Blok ratus ada 100 petak dan blok puluh ada 10 petak tepat; gambar yang boleh dibilang mesti betul bilangannya.
- Dalam ujian, jangan klik pada piksel tetap; guna pecahan `bounding_box()`.
- Sunting `bab.js` terus dalam repo, bukan melalui salinan sumber di tempat lain.
- Halaman bab (bar atas, tab NOTA, LATIHAN, GAMES, kad subtopik) dibuat oleh enjin, sama susunan dengan bab SMK; bab tidak perlu buat apa-apa. Latihan: `PANDUAN-LATIHAN.md`. Games: `teras/games.js`, guna bank Latihan. Nama bermula `mk` milik enjin.
- Mesin ada dua teras sahaja dan ada ejen lain: guna `CEPAT=1` semasa membina, ujian penuh sekali sahaja pada akhir.

## Tahun 4 – tambahan
- Murid lebih matang: contoh kerja lengkap langkah demi langkah penting, tetapi masih satu idea setiap slaid dan ceria. Jangan jejalkan; pilih contoh terbaik buku untuk setiap kemahiran.
- Nombor hingga 100 000: guna `warnaB(n)`, `kataB(n)`, `KLSB`, `TMPB` dalam enjin (kelas `pr` puluh ribu ungu, `rr` ratus ribu). Ribu merah, ratus biru, puluh hijau, sa jingga kekal.
- Satuan rujukan jawapan: `jawapan.txt` (jawapan buku untuk Akal Pintar, Maju Minda). Jika jawapan kita berbeza, semak semula dan lapor.
- Wang asing, kad bayaran: lukisan ringkas sendiri tanpa jenama atau rupa wang sebenar. Kadar tukaran ialah kadar buku (1.10.2019); tulis tarikh itu pada slaid.
- Muka surat PDF: hlm 1–121 dalam Bahagian 1 (hlm + 7), hlm 122–250 dalam Bahagian 2 (hlm - 121).
- Ujian `sk_rangka` hanya memeriksa keadaan awal dan akhir; lihat juga langkah tengah untuk isi yang terkeluar.
- Nama global `mk*` milik enjin. Semak nama pembantu anda tidak bertembung dengan nota.js.

## Tahun 5 – tambahan
- Nombor hingga 1 000 000. `warnaB`/`kataB` hanya sampai 999 999; untuk 1 000 000 tulis "satu juta" sendiri dan guna warna gelap biasa untuk digit juta.
- Semua peraturan Tahun 4 terpakai (contoh kerja lengkap, jawapan.txt, wang dan kad tanpa jenama, tarikh pada data atau kadar yang berubah).
- Muka surat PDF: hlm 1-87 Bahagian 1 (hlm + 7), hlm 88-181 Bahagian 2 (hlm - 87), hlm 182-274 Bahagian 3 (hlm - 181).

## Pengajaran daripada Tahun 4 (semakan manager)
- Tajuk slaid mesti sesuai untuk SEMUA soalan dalam slaid itu, bukan soalan pertama sahaja.
- Rajah mesti menunjukkan semua maklumat yang diperlukan untuk menjawab, termasuk pada soalan terakhir.
- Contoh terbaik: `t4-nombor` (bentuk lazim dan bahagi panjang berwarna), `t4-pecahan` (langkah pecahan), `t4-wang`, `t4-masa`, `t4-ukuran` (unit bercampur), `t4-ruang`, `t4-koordinat`, `t4-data`. Salin pembantunya.
- `belajar` maksimum 12 langkah; gabungkan langkah digit yang remeh. `IK` sudah digunakan oleh enjin.

## Tahun 6 – tambahan
- Nombor hingga 10 000 000. `warnaB`/`kataB` hanya sampai 999 999: buat pembantu sendiri dalam bab.js untuk digit juta (warna gelap biasa) dan sebutan "... juta ...".
- Pecahan juta (penyebut 2, 4, 5, 8, 10), perpuluhan juta (hingga 3 tempat perpuluhan). Pecahan dan operasi bergabung dengan kurungan dan anu.
- Muka surat PDF: satu fail, halaman PDF = hlm + 7.
- Tajuk buku teks DSKP: Tahun 6 KSSR Semakan 2017. jawapan.txt ialah helaian jawapan semua bab; cari tajuk dan soalan yang betul.
- Wang (Bab 3): istilah kewangan ikut buku. Kadar cukai, faedah dan dividen ialah contoh buku; tulis "contoh" atau tahunnya pada slaid. Tiada jenama. Insurans dan takaful: terangkan secara neutral, jangan galakkan produk.
- Zon masa (Bab 4): guna bandar dan perbezaan yang diberi dalam buku. Semak dengan fakta sebenar (waktu musim panas boleh mengubah perbezaan); laporkan jika buku tidak tepat.
- Kebolehjadian (Bab 8): mustahil, kecil kemungkinan, sama kemungkinan, besar kemungkinan, pasti. Elak situasi judi; guna guli, kad, dadu, cakera pusing, cuaca.

## Pengajaran daripada Tahun 5 (semakan manager)
- Contoh terbaik mengikut bab: `t5-nombor`, `t5-pecahan`, `t5-wang`, `t5-masa`, `t5-ukuran`, `t5-ruang` (protraktor, poligon), `t5-koordinat`, `t5-data` (carta pai). Salin pembantunya.
- Kad kiraan jangan mengecil: digit bentuk lazim dan bahagi panjang sekurang-kurangnya 22px. Jika tiada ruang, pendekkan bahagian kiri.
- Pecahan di dalam SVG mesti dilukis bertingkat dan boleh dibaca.
- Ayat maskot jangan sebut nombor atau contoh yang tiada pada slaid.
- Label data mesti berubah mengikut soalan semasa, supaya semua nombor yang diperlukan sentiasa kelihatan.
