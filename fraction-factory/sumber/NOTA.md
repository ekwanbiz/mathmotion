# Fraction Factory – Kilang Pecahan

## Apa game ini
Simulasi kilang dalam Bahasa Melayu untuk belajar pecahan. Pemain mengendalikan lima mesin: Sukatan Tepat, Gabungkan Bahan, Mesin Pemisah, Kawalan Kualiti dan Formula Pengeluaran. Setiap mesin ada tahap Mudah, Sederhana dan Sukar (15 syif). Syif yang siap memberi syiling dan stok. Syiling membuka kawasan baharu dan menaik taraf mesin.

Dibina dengan HTML, CSS dan JavaScript biasa. Tiada login, pelayan, kunci rahsia atau pakej luar semasa bermain. Kemajuan disimpan dalam localStorage pelayar, kunci `kilang-pecahan-v1`, jadi ia tidak berpindah ke peranti atau alamat laman lain.

## Isi folder
- `src/`: kod game. `00-pecahan.js` kiraan pecahan, `10-teras` rangka syif dan seretan, `20-peta` paparan utama, `31` hingga `35` misi 1 hingga 5, `99-mula.js` permulaan.
- `fonts/`: fon yang dibenamkan ke dalam HTML (Barlow, Barlow Condensed, Saira Stencil One).
- `tools/bina.mjs`: menggabungkan semuanya menjadi satu fail HTML.
- `tests/`: ujian automatik.
- `KONTRAK.md`: peraturan kod dan rupa untuk menambah atau mengubah misi.

## Cara bina semula
Perlu Node.js 22 atau lebih baharu. Tiada pakej perlu dipasang.

    node tools/bina.mjs

Hasilnya `dist/fraction-factory.html`. Ubah fail dalam `src/`, bukan HTML yang sudah siap, kemudian bina semula.

## Cara uji
Kiraan pecahan, tanpa pakej tambahan:

    npm test

Main game secara automatik (peta, setiap misi, kemudian 15 tahap penuh). Bina dahulu, kemudian:

    npm install
    npx playwright install chromium
    npm run test:e2e

Enjin WebKit, pilihan, di Linux sahaja. Perlu pakej `webkit2gtk-driver` dan `xvfb`. Nombor ialah misi 1 hingga 5:

    node tests/webkit.e2e.mjs 1

Ujian menyimpan fail dan gambar skrin ke `/tmp`, jadi di Windows jalankan melalui WSL.

## Apa yang belum siap
- Semua ciri yang diminta sudah dibina. Tiada pepijat yang diketahui.
- Belum diuji dengan sentuhan jari pada iPhone sebenar. Ujian WebKit menggunakan tetikus.
- Belum diuji dengan murid. Masa sasaran bintang kecekapan ialah anggaran: ubah `masa` dalam `tahap` pada setiap fail misi.
- Dalam telefon mendatar, plat nama menutup sebahagian atas mesin di peta. Semuanya masih boleh ditekan.
- Belum ada fail LICENSE.
