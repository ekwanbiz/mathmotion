# Kontrak bina: FRACTION FACTORY – Kilang Pecahan
Game web satu fail (HTML/CSS/JS vanila, luar talian) untuk murid Malaysia. **Bukan kuiz**: pemain mengendalikan mesin sebenar; matematik ialah cara mesin digerakkan. Tiada soalan aneka pilihan, tiada "pilih jawapan A/B/C". Semua teks Bahasa Melayu baku, ringkas, mesra (gaya penyelia kilang), sentence case.

BACA DAHULU: `src/00-pecahan.js`, `src/10-teras.js`, `src/10-teras.css`, `tests/bantu.mjs`, `tools/bina.mjs`. Fail teras ini MILIK penyelaras: jangan ubah; jika ada pepijat/keperluan, laporkan dalam jawapan akhir. Hanya cipta/ubah fail anda sendiri. Jangan guna git, jangan pasang pakej, jangan tulis ke `dist/`.

Semua `src/*.js` dicantum ikut nama fail ke dalam SATU IIFE `'use strict'`. Jadi: bungkus kod anda dalam `Misi.daftar((() => {...})())` atau IIFE sendiri supaya tiada nama bertembung. CSS: awali setiap pemilih dengan `.m1` … `.m5` (kelas pada #lantai) atau `#kilang`; awali @keyframes dan id SVG dengan `m1-` dsb. Elemen "hantu" seretan diklon ke `.skrin`, iaitu di LUAR #lantai, jadi gaya sumber seretan mesti guna kelas unik tanpa awalan `.mN` (cth `.m1-sukat{}`), bukan `.m1 .sukat`.

## Kontrak misi
```js
Misi.daftar({ id, nama, zon, warna, ringkas, // ringkas: 1 ayat tentang kerja mesin (dipapar di peta)
  tahap: [{ masa: saatSasaran, info: 'teks pendek' }, x3],   // Mudah, Sederhana, Sukar. masa = munasabah untuk murid 10-13 tahun
  janaPesanan(tahap, rng) {},  // TULEN (tanpa DOM): array pesanan. Mudah 3, lain 4. Setiap pesanan DIJAMIN boleh diselesaikan. Pelbagai, tiada dua pesanan sama dalam satu syif.
  panduan(tahap) {},           // HTML pendek (≤3 langkah, dengan visual) dipapar kali pertama
  mula(ctx) { return { pesanan(p, i) {/* sediakan mesin untuk pesanan ini */}, musnah() {/* hentikan timer/raf */} }; } });
```
`ctx`: el, tahap(1-3), aras (0-3 naik taraf mesin; tunjukkan perbezaan visual kecil pada mesin), rng, hidup(), tiket({teks,sasaran}), await salah({tajuk,html}), await info(...), betul(teks), siap(svgProduk). Selepas setiap await/timer, semak ctx.hidup(). `ctx.siap` dipanggil SEKALI setiap pesanan selepas animasi mesin anda; teras menghantar produk di tali sawat bawah (produk 46x50px, viewBox bebas), memberi syiling dan memanggil pesanan() seterusnya. Kunci kawalan anda sejak pemain tekan butang jalankan mesin sehingga pesanan berikutnya.

- `F`: pecahan integer `{n,d}`. SEMUA semakan mesti guna F.sama/F.banding. F.nombor hanya untuk lebar/tinggi lukisan. `F.html(p)` untuk SEMUA paparan pecahan (jangan sekali-kali tulis "1/2" dalam teks). Saiz ikut font-size induk.
- `Seret.sumber/sasaran`: sentuhan, tetikus, tekan-untuk-pilih dan papan kekunci. Sasaran menang jika paling kecil. Kelas `boleh-letak`/`atas-letak` ditambah pada sasaran semasa seretan: gayakan.
- `Vis.bar`, `Vis.banding`: untuk penerangan. Juga ikon(), Acak, WARNA, Bunyi, UI, el(), $, $$, tunggu(), kurangGerak().

Apabila salah: `ctx.salah` dengan sebab KHUSUS berdasarkan apa yang pemain buat (cth "Bekas ada 3/4 liter, lebih 1/4 daripada pesanan"), satu visual (Vis.banding biasanya), dan petunjuk cara betulkan; bukan terus memberi jawapan. Biarkan keadaan mesin supaya pemain boleh membetulkannya. Cuba yang tidak merosakkan (cth. letak lalu ambil balik) TIDAK dikira salah; hanya kira apabila mesin dijalankan. Sediakan cara buat asal.

## Rupa
Kilang ceria di siang hari, ilustrasi vektor rata: garis luar `#17293B` 3px (bucu bulat), isian rata, satu lapis bayang/kilauan. Warna: oren #FF7A1A, kuning #FFC21A, biru #1F7AE0, langit #7CC4F5, kelabu besi #8697A5/#5F7181/#C3CFD8, dinding #DCE6ED, kertas putih; hijau/merah hanya untuk betul/salah atau bahan. Teks gelap di atas oren/kuning/langit. DILARANG: emoji, gradient hiasan, glow/neon, glassmorphism, bayang lembut kelabu, em dash dalam ayat, label HURUF BESAR SEMUA, kad dalam kad. Lukis mesin SVG yang benar-benar nampak seperti mesin (tolok, paip, omboh, corong) dan bergerak apabila dikendalikan: gerakan mesti menunjukkan apa yang berlaku pada kuantiti. Fon: var(--tajuk), var(--badan). Butang utama: `.btn utama`. Satu detail berjalur kuning-hitam bahaya sahaja jika perlu.

## Ruang
Mobile-first. #lantai ialah `container-type:size`: lebih kurang 360x413px pada telefon 360x640, 375x440 pada 375x667, 390x610 pada 390x844, dan ~980x650 pada komputer. Semuanya mesti muat TANPA skrol di 360x640; guna @container untuk membesar dengan elok (di komputer jangan biarkan kandungan kecil di tengah ruang kosong). Sasaran sentuh ≥44px. Teks ≥13px. Hormati prefers-reduced-motion.

## Ujian (wajib)
Cipta `tests/misiN.e2e.mjs` yang mengeksport `export async function main(page, { tahap, sentuh })`: memainkan satu syif penuh yang SUDAH dimulakan melalui UI sebenar (seret() / klik), membaca data daripada DOM (boleh letak data-attribute seperti data-n/data-d) dan menyelesaikan setiap pesanan sehingga `.dlg-tamat` muncul. Apabila dijalankan terus (`node tests/misiN.e2e.mjs`), ia mesti: (a) dengan page.evaluate jana ≥300 syif setiap tahap dan sahkan setiap pesanan sah/boleh selesai; (b) main ketiga-tiga tahap di TELEFON (sentuhan) dan tahap 3 di KOMPUTER (tetikus) sehingga tamat dengan 0 kesilapan; (c) buat satu kesilapan sengaja dan sahkan `.dlg-salah` muncul serta boleh diteruskan; (d) `limpah(page)` kosong pada 360x640; (e) `ralat` kosong. Guna `buka({nama:'mN', simpanan:PENUH})` supaya fail binaan anda unik. Ambil gambar skrin 360x640, 390x844 dan 1280x800 ke /tmp/mN-*.png, LIHAT sendiri dengan Read, dan baiki rupa sehingga kemas. Hentikan apabila semua lulus; jawapan akhir ringkas: apa yang dibina, keputusan ujian, isu teras jika ada.
