# ALGEBRA HACKER

Game algebra bertema cyberpunk untuk Matematik Tingkatan 1 dan 2 KSSM. Pemain menjadi hacker, menyelesaikan 30 misi (125 cabaran) dalam 5 zon dengan 8 jenis mekanik, dan menewaskan 5 boss. Dibina untuk telefon. Tiada backend, login atau library luar. Kemajuan disimpan dalam localStorage, kunci `algebraHacker.v1`.

## Bina semula

Perlu Node.js 18 atau lebih baharu. Tiada `npm install`.

    node build.js

Hasilnya `dist/algebra-hacker.html`, satu fail lengkap. Untuk nama atau lokasi lain: `node build.js --out nama.html`.

Ubah fail dalam `src/`, bukan HTML yang sudah dibina.

| Fail dalam `src/` | Isi |
|---|---|
| `content.js` | Semua misi, soalan, hint dan penerangan |
| `mechanics.js`, `explain.js` | 8 mekanik dan penerangan beranimasi |
| `app.js`, `logic.js` | Skrin, misi, XP, coins, item, simpanan |
| `boss.js` | Pertempuran boss |
| `fx.js`, `art.js`, `audio.js` | Kesan visual, lukisan SVG, bunyi |
| `core.js` | Pengiraan dan paparan matematik |

`CONTRACT.md` menerangkan format soalan dan cara modul berhubung. Laluan `/home/user/ah` di dalamnya ialah folder asal semasa binaan.

## Uji

Jawapan Matematik dan logik ganjaran (beberapa saat, tiada pemasangan):

    node --test tests/content.test.js tests/logic.test.js

Ujian main dalam browser perlu Playwright: `npm install playwright`, kemudian `npx playwright install chromium`.

    node tests/app.e2e.js                 # semua skrin, kira-kira 3 minit
    node tests/mech.e2e.js                # 8 mekanik, beberapa minit
    node tests/boss.e2e.js                # boss, kira-kira 9 minit
    node tests/kempen.e2e.js 390 844      # main 30 misi berturut-turut
    node tests/kempen.e2e.js 360 640 3    # Zone 03 sahaja, telefon kecil

- `kempen.e2e.js` baris 4 menunjuk ke `/opt/node-tools/node_modules/playwright`. Di komputer lain, tukar kepada `'playwright'`.
- Ujian browser menulis fail sementara ke `/tmp`, jadi guna Mac atau Linux.
- `webkit.e2e.js` (enjin keluarga Safari) hanya untuk Linux: pasang `webkit2gtk-driver` dan `xvfb`, kemudian `xvfb-run -a node tests/webkit.e2e.js 1 4501` (nombor zon, port).

## Belum siap

- Belum diuji pada iPhone atau telefon Android sebenar. Setakat ini Chromium dan WebKitGTK sahaja.
- Belum ada orang mendengar bunyi dan muziknya.
- Belum diletakkan di alamat web untuk murid, dan belum ada repo GitHub. Fail yang dibuka terus dari telefon mungkin tidak berjalan atau tidak menyimpan kemajuan.
- Kemajuan disimpan pada satu browser sahaja, tidak berpindah antara peranti.
- Fail LICENSE belum dibuat.
