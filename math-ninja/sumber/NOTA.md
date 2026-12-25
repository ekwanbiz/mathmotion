# Math Ninja: The Number Warriors

Nota pindah projek, 25 Disember 2026. Versi ini sama dengan game yang dikemas kini pada 24 Disember 2026.

## Apa game ini
Game 3D orang ketiga dalam browser (Three.js r185.1). Pemain mengawal ninja, meneroka empat dunia dan menewaskan musuh dengan menjawab soalan matematik tiga pilihan.

| Dunia | Topik | Boss |
|---|---|---|
| Hutan Buluh | Tambah dan tolak | Raja Oni |
| Kampung Bayang | Darab dan bahagi | Tuan Bayang |
| Istana Gelap | Integer | Shogun Beku |
| Kubu Naga | Algebra | Naga Ryujin |

Semua model, kesan dan bunyi dijana oleh kod. Tiada pelayan, akaun, kunci API atau aset luaran. Kemajuan disimpan dalam `localStorage` dengan kunci `mathninja.v1`.

Peta modul dan API ada dalam `SENIBINA.md`. Titik mula ialah `js/main.js`; susun atur dunia dan nilai musuh ada dalam `js/config.js`.

## Cara jalankan dan bina semula
Perlu Node.js 22 atau lebih baharu. Folder ini boleh dihoskan terus sebagai laman statik, tanpa langkah binaan. Untuk cuba di komputer, jalankan `npx serve .` dan buka alamat yang dipaparkan. Membuka `index.html` dengan klik dua kali tidak berfungsi, kerana modul JavaScript perlu pelayan.

Satu fail HTML yang boleh dibuka terus:

    node tools/bina-satu-fail.mjs game-8-math-ninja.html

Perlu internet pada kali pertama untuk memuat turun esbuild.

## Cara uji
Ujian browser perlukan Google Chrome di `/usr/bin/google-chrome` (laluan ditulis dalam skrip ujian).

    npm install
    npm test                  # 52 ujian: matematik, simpanan, bunyi, musuh, laluan dunia
    npm run test:e2e          # 25 semakan: bot menamatkan 4 dunia, telefon, pepijat lama
    node test/kawalan.mjs     # 25 semakan: sentuhan, papan kekunci, saiz skrin

## Belum siap atau belum disahkan
- Belum diuji pada iPhone atau Safari sebenar. Semua ujian dibuat dalam Chrome. Kelancaran, dan bunyi selepas panggilan telefon, perlu dicuba pada telefon.
- Muzik dan bunyi hanya diukur isyaratnya, belum didengar dan dinilai.
- Syiling di laluan muncul semula apabila dunia dimuat semula, jadi boleh dikutip berulang kali.
- Mod Grafik Ringan mengurangkan hiasan sepenuhnya hanya selepas dunia dimuat semula.
- `LICENSE` ditulis semula dan belum dibandingkan dengan LICENSE repo `ekwanbiz/mathmotion`. Medan `license` dalam `package.json` masih `ISC` dan perlu diselaraskan.
- Belum ada repo GitHub atau domain sendiri.
