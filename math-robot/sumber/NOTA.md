# Nota: Math Robot – Battle of Intelligence

Keadaan setakat 25 Disember 2026 (projek asal: Game 9).

## Apa game ini

Game web 3D (Three.js, HTML, CSS, JavaScript) dalam Bahasa Melayu. Pemain mengawal robot biru putih dalam arena. Bila musuh didekati, soalan matematik mudah keluar: jawapan betul menembak laser, jawapan salah membuat musuh menyerang balas.

- 5 arena: Training Arena, Neon City, Robot Factory, Cyber Fortress, Mega Titan Arena
- Musuh: Mini Bot, Warrior Bot, Heavy Bot, dan boss MEGA TITAN
- Syiling, 4 jenis naik taraf, combo, bintang; kemajuan disimpan dalam localStorage pelayar
- Kawalan papan kekunci dan tetikus, atau joystick dan butang sentuh
- Tiada pelayan, akaun, kunci API atau muat turun aset: model, tekstur dan bunyi dijana oleh kod

## Cara bina semula

Perlu Node.js (dibina dengan versi 22).

```
npm install
node alat/pelayan.mjs 8080     # main di http://127.0.0.1:8080/
npm run bina                   # hasilkan hasil/math-robot.html (satu fail, tanpa internet)
```

- Untuk letak di laman web: salin `index.html`, `css`, `js`, `lib` dan `fonts`. Tiada langkah bina diperlukan.
- `lib/three.js` ialah Three.js 0.187.0 yang sudah digabung. Bina semula hanya jika menukar versi:
  `npx esbuild alat/lib-masuk.js --bundle --format=esm --minify --legal-comments=inline --outfile=lib/three.js`
- Nombor imbangan (HP, kerosakan, harga, gelombang) ada dalam `js/config.js`. Hubungan antara modul diterangkan dalam `KONTRAK.md`.

## Cara uji

```
npm test                              # logik: 69 ujian
npm run test:e2e                      # main automatik dalam Chrome: 61 semakan
node tests/e2e.mjs --satu-fail        # sama, pada fail HTML tunggal (jalankan npm run bina dahulu)
```

Ujian e2e mencari Google Chrome di `/usr/bin/google-chrome`. Jika lokasinya lain, tetapkan pemboleh ubah `CHROME`. Folder `uji/` mengandungi skrip semakan tambahan dan halaman pratonton setiap modul; ia tidak diperlukan untuk bermain.

## Belum siap atau belum disahkan

1. **Skrin 3D hitam pada iPhone.** Pada 24 Dis 2026, dunia 3D hitam dalam app Claude di iPhone, sedangkan HUD elok. Puncanya belum disahkan. `js/paparan.js` sudah ditambah: mod grafik ringan untuk iPhone, pemulihan automatik, dan butang "Skrin gelap? Tukar mod grafik" dalam menu Jeda berserta baris maklumat GPU. Pembaikan ini belum disahkan pada iPhone sebenar.
2. Kelancaran (fps) pada telefon sebenar belum diukur.
3. Bunyi belum disemak dengan telinga; ujian hanya memastikan ia berjalan tanpa ralat.
4. Tahap kesukaran diuji dengan pemain simulasi sahaja. Pemain yang betul kira-kira 60% masih kerap kalah dari arena 3.
5. Belum ada repo GitHub atau alamat web sendiri.
