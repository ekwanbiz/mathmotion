# Transformation Realm (Game 3)

Permainan web transformasi geometri KSSM (Tingkatan 2, Bab 11) untuk TerokaMath. Pemain menyeret objek pada satah Cartes untuk melakukan translasi, pantulan dan putaran. Tagline: Move Beyond The Ordinary.

- 5 modul, 6 misi setiap satu: Translation Runner, Mirror Dimension, Rotation Chamber, Transformation Puzzle, Portal Shift.
- 4 kawasan: Koridor Vektor, Lembah Cermin, Menara Putaran, Nexus Portal (Puzzle dan Portal Shift berkongsi kawasan ini).
- Makmal Bebas pada semua modul kecuali Transformation Puzzle.
- XP, pangkat, kristal, relik dan warna objek. Progres disimpan dalam localStorage, kunci `transformation-realm`.
- Untuk guru: Tetapan > "Buka semua misi".
- Tiada pelayan, akaun atau kunci API. Fon sudah ada dalam fail.

## Cara bina semula

Perlu Node.js sahaja, tiada `npm install`.

    node build.js

Hasilnya `dist/transformation-realm.html`, satu fail lengkap. Ubah kod dalam `src/`, bukan dalam fail HTML siap.

- `src/geo.js`: pengiraan transformasi dan ayat penerangan
- `src/stage.js`: grid SVG, seretan dan animasi
- `src/core.js`: peta, misi, XP, simpanan dan bunyi
- `src/mod-*.js`, `src/mod-*.css`: setiap modul
- `src/style.css`, `src/index.tpl.html`: rupa dan kerangka halaman
- `MODUL.md`: peraturan untuk menulis atau mengubah modul

## Cara uji

Pengiraan dan penyelesaian semua 30 misi (44 ujian, Node sahaja):

    npm test

Permainan penuh dalam pelayar, perlu Playwright (`npm i -D playwright`, kemudian `npx playwright install chromium`):

    PW=playwright node tests/e2e.js dist/transformation-realm.html
    PW=playwright node tests/e2e-mirror.js dist/transformation-realm.html

Tukar `mirror` kepada `translation`, `rotation`, `puzzle` atau `portal`. `SAIZ=390` menguji saiz telefon sahaja. Ujian translation penuh mengambil kira-kira 2 minit.

- `tests/sentuh.js` (sentuhan jari) dan `tests/monyet.js` (ketikan rawak) memanggil Playwright di `/opt/node22/lib/node_modules/playwright`. Tukar laluan itu kepada `playwright` jika perlu.
- `tests/webkit.js` (enjin Safari) hanya untuk Linux dengan `webkit2gtk-driver`, `xvfb` dan `openbox`.
- `tools/` ialah skrip tangkapan skrin semasa pembangunan. Laluan failnya perlu dibetulkan sebelum digunakan. Game tidak memerlukannya.

## Belum siap

- Belum diuji pada iPhone atau iPad sebenar. Sudah diuji dalam Chrome dan enjin WebKit.
- Belum disambungkan ke laman atau repo TerokaMath.
- Belum ada fail LICENSE.
- Pada skrin kecil (contohnya 375x553), beberapa misi perlu ditatal sedikit untuk melihat jadual koordinat.
- Cermin pepenjuru hanya y = x dan y = -x.
- Progres kekal pada satu peranti dan pelayar sahaja.
