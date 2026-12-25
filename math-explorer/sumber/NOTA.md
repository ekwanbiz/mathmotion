# Math Explorer: Lost World

Versi 24 Disember 2026. Kod game sama dengan versi terakhir dalam projek asal (Game 10).

## Apa game ini
Permainan pengembaraan 3D untuk pelajar, dimainkan di telefon dan komputer. Pemain meneroka hutan, dan matematik menjadi cara dunia itu berfungsi: papan jambatan ikut pola nombor, batu jurang ikut gandaan, dail pintu kuil ikut jawapan operasi, dan gear peti harta ikut sifir.

Dibina dengan Three.js r184, HTML, CSS dan JavaScript. Tiada pelayan, akaun, kata laluan atau kunci rahsia. Kemajuan pemain disimpan dalam localStorage pelayar, kunci `math-explorer-v1`.

## Cara buka
Perlu Node.js 22 ke atas. Kod sumber tidak boleh dibuka dengan klik dua kali, kerana modul JavaScript perlukan pelayan.

    npm start        # kemudian buka http://localhost:8080

## Cara bina semula
Game berjalan terus daripada fail sumber, tiada langkah binaan. Untuk hos, muat naik `index.html`, `css/`, `js/` dan `vendor/`.

Untuk hasilkan semula versi satu fail HTML:

    npm i --no-save esbuild
    node tools/satu-fail.mjs game-10-math-explorer-lost-world.html

`tools/satu-fail.mjs` dan `NOTA.md` ditambah untuk pemindahan ini. Fail lain tidak diubah.

## Cara uji

    npm test                              # peraturan, soalan, simpanan dan fizik
    npm i --no-save playwright && npx playwright install chromium
    node tests/e2e.mjs                    # robot main dari kem hingga siap semua misi
    node tests/telefon.mjs 390x844        # kawalan sentuh
    node tests/teka-teki.mjs              # dail pintu dan gear peti

## Susunan kod
- `js/world/jungle/layout.js`: kedudukan semua objek
- `js/world/jungle/game.js`: peraturan Mystery Jungle
- `js/math/questions.js`: soalan matematik
- `js/ui/`, `css/`: menu, paparan dan teka-teki
- `js/core/progress.js`: misi, XP, badge dan simpanan
- `CONTRACT.md`: penerangan setiap modul

## Apa yang belum siap
- Hanya Dunia 1 (Mystery Jungle) siap. Crystal Cave, Ancient Temple, Floating Islands dan Lost Kingdom masih bertanda "Sedang dibina".
- Belum diuji pada telefon sebenar, hanya pada saiz skrin telefon dalam pelayar komputer.
- Papan jambatan yang belum dipasang kembali ke tempat asal apabila game dibuka semula.
- Pada skrin 320 px, sari kata panjang boleh menutup sedikit notis.
- Mod grafik tinggi agak berat di kem, jambatan dan puncak tebing.

Hak cipta terpelihara, lihat `LICENSE`. Three.js berlesen MIT (`vendor/three-LICENSE.txt`).
