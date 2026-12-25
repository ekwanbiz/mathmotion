# Math Explorer: Lost World

Permainan pengembaraan 3D untuk pelajar, dibina dengan Three.js, HTML, CSS dan JavaScript tanpa langkah binaan.

- Main: buka `index.html` melalui pelayan web (contoh `npm start`, kemudian http://localhost:8080). Fail tidak boleh dibuka terus dengan klik dua kali kerana modul JavaScript perlukan pelayan.
- Ujian: `npm test` untuk peraturan dan fizik. `node tests/e2e.mjs` dan `node tests/telefon.mjs 390x844` untuk pelayar sebenar (perlu Playwright).
- Dunia: `js/world/jungle/`. Susun atur semua objek ada di `layout.js`, peraturan di `game.js`.
- Kemajuan pemain disimpan dalam `localStorage`, kunci `math-explorer-v1`.
