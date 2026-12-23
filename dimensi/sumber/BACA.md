# MATH DIMENSION: 3D WORLD
`dimensi/index.html` ialah satu fail HTML siap bina (termasuk Three.js). Jangan sunting terus; ubah `sumber/src`, kemudian bina:

    npm i three@0.170 esbuild && node bina.mjs ../index.html

- `geometri.js` pepejal, pokok bentangan, semakan sah/palsu (tiada Three.js; boleh diuji dalam Node)
- `bentuk3d.js` objek 3D dan gerakan lipatan · `dunia.js` kamera, sentuhan, langit · `pentas.js` UNFOLD/FOLD
- `app.js` skrin utama, dunia, makmal · `cabaran.js` lima cabaran · `data.js` ciri dan petunjuk · `simpan.js` XP, level, pencapaian, bunyi
- Bentuk baharu: tambah dalam `PEPEJAL` (geometri.js) dan `MAKLUMAT` (data.js); bentangannya dijana sendiri.

Ujian: `node uji_geometri.mjs`, `node uji_data.mjs`, `python3 uji_kubus.py`, `python3 uji_cabaran.py 8793 10` (hidangkan folder keluaran di port 8793).

## Ujian tambahan
- `python3 uji_tahan.py [port]`: butang Back, tanpa WebGL, 3D terputus, rekod rosak, tekan merata.
- `xvfb-run -a -s "-screen 0 1400x1000x24" python3 uji_safari.py [port] [lebar] [tinggi]`: main penuh dalam enjin Safari (WebKitGTK).
