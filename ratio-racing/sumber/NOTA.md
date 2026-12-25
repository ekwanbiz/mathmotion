# Ratio Racing (projek Game 5)

Game lumba kereta 3D gaya arked untuk belajar nisbah, Matematik Tingkatan 1 dan 2 KSSM. Murid menala kereta dengan nisbah yang tepat, kemudian memandu melalui gerbang nisbah untuk mendapat pecutan. Mod: Ratio Garage, Race Challenge, Time Attack (10 peringkat) dan Ratio Master.

Semuanya berjalan dalam pelayar. Tiada pelayan, tiada login, tiada pustaka luar. Kemajuan disimpan dalam localStorage (kunci `ratioRacing.v1`).

## Isi folder

- `src/`: kod sebenar. Edit di sini sahaja.
- `dist/ratio-racing.html`: game siap, dijana daripada `src/`. Jangan edit terus.
- `tests/`: ujian automatik.
- `tools/build.js`: gabungkan `src/` menjadi satu fail HTML.
- `CONTRACT.md`: dokumen reka bentuk asal dan sempadan setiap modul (bahasa Inggeris). Jika bercanggah dengan kod, ikut kod.

Tempat yang biasa diubah:

- Kereta, trek, harga, level dan masa peringkat: `src/js/03-data.js`
- Soalan dan penerangan: `src/js/10-math.js`
- Kesukaran lumba: objek `B` dalam `src/js/20-race.js`

## Cara bina semula

Perlukan Node.js (dibina dan diuji dengan versi 22). Tiada pakej perlu dipasang.

    npm run build

Hasilnya `dist/ratio-racing.html`.

Fon dan ikon sudah ada dalam `src/`. `tools/assets.py` hanya perlu jika mahu menukarnya. Skrip itu mencari pakej npm `@fontsource/barlow`, `@fontsource/barlow-condensed` dan `lucide-static` dalam `/tmp/pk/node_modules/`.

## Cara uji

    npm test

Untuk ujian penuh dalam pelayar, pasang Playwright dahulu:

    npm install --no-save playwright
    npx playwright install chromium
    npm run test:e2e

Tanpa Playwright, `npm test` melangkau satu ujian pelayar dan menjalankan yang lain.

## Belum siap atau belum disemak

- Belum diuji pada iPhone sebenar: Safari, bunyi, kelancaran dan rasa stereng dengan ibu jari.
- Bahasa Melayu dalam soalan belum disemak oleh guru.
- Kemajuan murid kekal pada satu peranti sahaja dan tidak berpindah ke peranti lain.
- Belum ada repo GitHub, hosting sendiri atau fail LICENSE. Versi Artifact peribadi ada di https://claude.ai/artifact/U31pd3mvLmhPLJ3rtVLRJm
