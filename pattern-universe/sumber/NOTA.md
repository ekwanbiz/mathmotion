# Pattern Universe: nota pindahan

**Apa game ini.** Game web 3D tentang pola Matematik untuk murid sekolah menengah, sebahagian daripada TerokaMath. Tagline: Discover the Hidden Patterns. Murid menyeret, menanam dan memusing objek dalam hutan misteri; bukan kuiz. Bahasa Melayu, telefon dahulu, tiada backend. Kemajuan disimpan dalam localStorage (kunci `pattern-universe`).

**Yang sudah siap: kawasan Pattern Garden.** Tiga cabaran, setiap satu 3 tahap dan 3 pusingan. Teka-teki dijana baharu setiap kali.
- Laluan Kristal: pola berulang warna, bentuk dan saiz
- Bunga Berkembang: pola membesar; Tahap 3 ada ramalan
- Arca Berputar: pola putaran; Tahap 3 ada dua gelang atau pusingan bertambah

Turut siap: XP, pangkat, bintang, lencana, petunjuk, penerangan konsep dan bunyi.

## Bina semula
Perlu Node.js (dibina dengan versi 22) dan internet untuk `npm ci`.

    npm ci
    npm run build

Hasilnya `dist/pattern-universe.html`, satu fail yang boleh terus dibuka. Kod three.js dan fon sudah ada di dalamnya.

## Susunan kod
- `src/logic.js`: penjana teka-teki, semakan jawapan, XP dan simpanan (tiada paparan)
- `src/world.js`, `src/world/`: dunia 3D dan kawalan jari
- `src/main.js`, `src/style.css`: skrin, panel dan aliran permainan
- `src/audio.js`: bunyi
- `KONTRAK.md`: reka bentuk asal antara modul. Jika ia berbeza daripada kod, ikut kod.
- `UJI-GERAK.md`: taklimat ujian gerakan jari

## Uji
Bina dahulu. Ujian pelayar perlu Chromium: `npx playwright install chromium`.

    npm test              logik dan ketepatan Matematik, beberapa saat
    npm run test:e2e      semua 9 permainan hingga tamat, kira-kira 2 minit
    npm run test:gerak    gerakan jari, kira-kira 6 minit
    npm run test:webkit   enjin Safari; Linux sahaja, perlu apt install webkit2gtk-driver xvfb

`#uji` di hujung alamat membuka alat ujian dan mendedahkan jawapan. Jangan beri pautan itu kepada murid.

## Belum siap
- Empat kawasan belum dibina: Sequence Bridge, Fractal Explorer, Symmetry Mirror, Secret Code. Dalam buku penjelajah ia ditanda "Belum dibina".
- Belum disahkan pada telefon sebenar selepas gerakan jari dibaiki pada 24 Disember 2026. Perlu iPhone dan sekurang-kurangnya satu Android, terutama yang murah.
- Istilah dan aras belum dipadankan dengan DSKP.
- Tiada repo GitHub dan tiada fail LICENSE.
