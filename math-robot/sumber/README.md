# MATH ROBOT – Battle of Intelligence

Permainan robot 3D di browser. Jawab soalan matematik mudah untuk menembak laser, kalahkan robot musuh dan tumpaskan MEGA TITAN.

## Cara jalankan

```
npm install
node alat/pelayan.mjs 8080
```

Kemudian buka http://127.0.0.1:8080/. Fail `index.html` perlu dibuka melalui pelayan kerana ia menggunakan ES module.

Untuk satu fail yang boleh dibuka terus tanpa internet:

```
npm run bina
```

Hasilnya `hasil/math-robot.html`.

## Kawalan

| | Komputer | Telefon |
|---|---|---|
| Gerak | W A S D | Joystick kiri |
| Lompat | Space | Butang lompat |
| Jawab | Klik atau 1, 2, 3 | Tekan jawapan |

Laser ringan dan dash ada butang sendiri. Lihat HOW TO PLAY dalam permainan.

## Struktur

- `js/main.js` gelung permainan yang menyambung semua modul
- `js/config.js` semua nombor imbangan
- `js/soalan.js`, `js/peraturan.js`, `js/simpan.js` soalan, formula dan simpanan kemajuan
- `js/robot.js`, `js/musuh-model.js`, `js/arena.js`, `js/kesan.js`, `js/kutipan.js` semua yang dilihat dalam 3D
- `js/ai.js`, `js/fizik.js`, `js/kamera.js`, `js/kawalan.js` tingkah laku dan kawalan
- `js/ui.js`, `css/` menu dan paparan
- `KONTRAK.md` antara muka setiap modul

## Ujian

```
npm test                          # soalan, peraturan, simpanan
npm run test:e2e                  # main dari menu sampai MEGA TITAN dalam browser
node tests/e2e.mjs --gambar       # sama, dengan gambar ke folder uji/
```

Ujian e2e memerlukan Google Chrome. Jika lokasinya lain, tetapkan pemboleh ubah `CHROME`.

## Lesen

Hak Cipta © 2026 Khairul Ikhwan Bin Idris. Semua hak terpelihara. Lihat `LICENSE`.
