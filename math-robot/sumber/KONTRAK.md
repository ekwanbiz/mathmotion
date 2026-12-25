# Kontrak modul MATH ROBOT

Game Three.js (r187) tanpa langkah bina. ES module biasa. Semua import Three:
`import * as THREE from '../lib/three.js'` (turut eksport RoundedBoxGeometry, mergeGeometries, RoomEnvironment,
EffectComposer, RenderPass, UnrealBloomPass, OutputPass). Tiada pustaka lain, tiada fail/URL luar, tiada aset muat turun:
semua geometri, tekstur (CanvasTexture) dan bunyi dijana oleh kod. Nombor imbangan: `js/config.js` (jangan ubah; cadangkan sahaja).

Unit = meter. Y ke atas, lantai y=0. Model menghadap **+Z** bila rotation.y=0; yaw = atan2(dx, dz). Asal model di antara tapak kaki.
Pemain ~2.3 m. Arena lebih kurang bulat/segi, separuh saiz 26-32 m. dt dalam saat (dihadkan 0.05).
`kualiti` = 'tinggi' | 'rendah' (telefon = rendah). Renderer: ACESFilmic, sRGB, scene.environment = RoomEnvironment (diset oleh main).
Guna MeshStandardMaterial. Cahaya: hanya arena.js menambah lampu. JANGAN tambah PointLight dalam modul lain (guna emissive + sprite additive).
Bloom hanya pada 'tinggi'; rupa mesti cantik tanpa bloom juga. Bajet telefon: < 150 draw call, < 150k segi tiga semua sekali.
Jangan cipta objek baharu setiap bingkai (guna semula vektor, pool untuk kesan).
Gaya: kartun futuristik bermutu tinggi: bentuk bulat tebal, siluet jelas, panel berlapis, garis emissive. Bukan kotak-kotak asas.
Teks pengguna Bahasa Melayu mudah; istilah HUD/menu kekal Inggeris: PLAY, ROBOT UPGRADE, ARENA SELECT, HOW TO PLAY, HP, Energy, Score, Coins, Combo.
Tiada emoji, tiada em dash dalam teks UI. Komen kod ringkas dalam BM.

## js/robot.js  (ejen 1)
`ciptaRobotPemain({kualiti}) -> R`
- `R.group` Object3D, `R.muzzle` Object3D di hujung meriam laser (getWorldPosition), `R.tinggi`, `R.jejari`
- `R.update(dt, {laju, maks, diTanah, vy, dash})` laju m/s mendatar. Idle/jalan/lari/lompat/jatuh/dash dicampur lancar, prosedural.
- `R.main(aksi)` sekali: 'serang' (0.25s), 'serangKuat' (0.7s; muzzle sedia menembak pada 0.18s), 'kena' (0.4s), 'salah' (0.6s)
- `R.pose(nama)` tahan: 'menang' | 'kalah' | null
- `R.setTaraf({laser,armor,tenaga,laju})` 0..5: perubahan rupa kecil (meriam besar, plat bahu, teras, pendorong)
- `R.kelip(on)` kelipan kebal; `R.dispose()`

## js/musuh-model.js  (ejen 2)
`ciptaModelMusuh(jenis, {kualiti}) -> M`, jenis 'mini'|'warrior'|'heavy'|'titan', merah + hitam, siluet sangat berbeza, tinggi ikut config.
- `M.group, M.muzzle, M.tinggi, M.jejari`; `M.update(dt,{laju,maks})`
- `M.main(aksi)`: 'muncul'(0.8) 'serang'(0.5) 'tembak'(0.4) 'kena'(0.35) 'hentak'(0.8, hentaman pada 0.45) 'mati'(1.1; akhirnya hilang/runtuh) 'menang'(berulang)
- `M.amaran(0..1)` mata/teras menyala semakin terang sebelum menyerang; `M.marah(bool)` fasa 2 titan; `M.dispose()`

## js/arena.js  (ejen 3)
`binaArena(id, {scene, kualiti}) -> A` untuk 5 id dalam config. Setiap arena berbeza dari segi langit, warna, bangunan, lantai metalik, props bergerak.
- `A.colliders`: `{jenis:'kotak', x,z, sx,sz, y0,y1, yaw?:0}` (sx/sz saiz penuh, tanpa putaran) atau `{jenis:'silinder', x,z, r, y0,y1}`
- `A.batas`: `{jenis:'bulat', r}` atau `{jenis:'kotak', x, z}` (separuh saiz)
- `A.mula {x,z,yaw}`, `A.titikMusuh [{x,z}] (>=6)`, `A.titikKristal [{x,z,y?}] (>=8)`; semua titik mesti bebas collider
- `A.update(dt, t, posPemain)` (lampu bayang ikut pemain), `A.dispose()`; arena menetapkan scene.background & scene.fog
- ruang tengah (r<10) lapang; ada pelantar rendah (y1 <= 1.6) yang boleh dilompat naik.

## js/kesan.js + js/kutipan.js + js/bunyi.js  (ejen 4)
`class Kesan{constructor(scene,{kualiti})`: `laser(dari,ke,jenis 'biasa'|'kuat'|'musuh')`, `letupan(pos,{saiz=1,warna})`, `percikan(pos,warna,n)`,
`gelombang(pos,r,warna,masa)` cincin kejutan mengembang, `amaran(pos,r,masa)` cakera merah di lantai yang mengisi, `teks(pos,'-26',warna,saiz)` nombor terapung,
`jejak(pos,yaw)` bayang dash, `cas(obj3d,masa,warna)` zarah menyedut masuk, `update(dt)`, `bersih()`}
`class Kutipan{constructor(scene,{kualiti})`: `kristal(pos)`, `syiling(pos,n)` (melantun keluar), `update(dt,posPemain) -> [{jenis:'kristal'|'syiling', pos}]` yang dikutip bingkai ini (magnet 3.5 m, kutip 1.1 m), `kutipSemua()` (semua syiling terbang ke pemain), `bilKristal`, `bersih()`}
`class Bunyi{mula()` (dalam gesture), `main(nama)`: klik laser laserKuat betul salah letupan kena lompat dash kristal syiling naikTaraf gelombang amaran menang kalah hentak; `muzik(id|null)` gelung sintesis 'menu'|'arena'|'bos'; `senyap(bool)`}. WebAudio sahaja; selamat jika tiada AudioContext.

## js/ui.js + index.html + css/style.css  (ejen 5)
`class UI{constructor(h)` h = `{main(), pilihArena(i), beli(kunci), jawab(i), jeda(), sambung(), ulang(), seterusnya(), menu(), bunyi(on), kualiti(nilai), klik()}`
- `skrin(nama, data)`: 'menu' 'arena' 'taraf' 'cara' 'main' 'jeda' 'menang' 'kalah' (hanya satu aktif). Navigasi menu->arena/taraf/cara oleh UI sendiri; ia memanggil `h.dataSimpan()` untuk data terkini.
- `hud({hp,hpMaks,energy,energyMaks,score,coins,combo})` dipanggil tiap bingkai: ubah DOM hanya bila nilai berubah
- `soalan(q|null)` q={teks,pilihan:[a,b,c]}; `keputusan(iPilih,iBetul,betul)` animasi 0.6s; `sasaran({nama,hp,hpMaks,bos}|null)`; `gelombang(n,jum)`; `pesan(teks,masa)`; `kena()` vignette merah; `petunjuk(teks|null)`
- menang data `{arena,score,coins,betul,salah,comboMaks,bintang,terakhir}`; kalah data `{arena,score,coins,betul,salah}`
- index.html: `<canvas id="kanvas">`, `<div id="kawalan">` (diisi oleh kawalan.js), `<div id="ui">`, memuat `css/style.css`, `css/kawalan.css`, `js/main.js` (module).

## js/kawalan.js + css/kawalan.css + js/kamera.js + js/fizik.js  (ejen 6)
`class Kawalan{constructor(kanvas, elKawalan, {jawab(i), jeda()})`: `baca() -> {x,y,lari,lompat,dash,serang,kamX,kamY}` (x kanan+, y depan+; lompat/dash = tepi sekali; kamX/kamY radian terkumpul sejak bacaan lepas), `aktif(bool)`, `sentuh` bool, `setSoalan(bool)`, `setSejuk(0..1)`}
`class Kamera{constructor(camera)`: `reset(pos,yaw)`, `update(dt,{pos,yaw,laju,kamX,kamY,sasaran:Vector3|null}, colliders)`, `goncang(k)`, `yaw` (arah pandang mendatar)}`
`gerakBadan(b,dt,A)` b={pos,vel,jejari,tinggi,diTanah}; perlanggaran, berdiri atas kotak, batas arena. `pisah(badan[])`, `terhalang(a,b,colliders)`.

## js/ai.js  (ejen 7)
`class Musuhan{constructor({scene,kesan,bunyi,kualiti,padaKena(rosak,musuh), padaMati(musuh), goncang(k)})`:
`keluarkan(jenis,{x,z},{hp,rosak}) -> m`, `senarai` (hidup), `update(dt,{pos,vel,kebal,hidup,tenang}, A)` (tenang = soalan sedang dipaparkan: serang lebih jarang),
`cederakan(m,n) -> matiBool`, `balas(m)` serangan balas pasti kena, `bersih()`, `raya()` semua main 'menang'}
m = `{id,jenis,nama,bos,hp,hpMaks,pos,vel,jejari,tinggi,model,mati}`

## js/soalan.js + js/peraturan.js + js/simpan.js + tests/  (ejen 8)
`janaSoalan(rng=Math.random, lepas=null) -> {teks:'12 + 8 = ?', pilihan:[n,n,n], betul:i, jawapan, jenis}`
`peraturan.js`: `statistik(taraf) -> {hpMaks,energyMaks,laser,armor(0..1 kurang),laju(pengganda)}`, `rosakKuat(stat,combo,energyCukup)`, `rosakBiasa(stat)`, `rosakDiterima(n,stat)`, `mataJawapan(combo)`, `pengganda(combo)` skor, `bintang({hp,hpMaks,betul,salah})`
`simpan.js`: `muat()`, `simpan(d)`, `migrasi(d)`, `kosSeterusnya(d,kunci)`, `beli(d,kunci)->bool`; data `{v:1, coins, taraf:{laser,armor,tenaga,laju}, buka:1.., bintang:[0,0,0,0,0], rekod, bunyi:true, kualiti:'auto', sudahTutorial:false}`; localStorage kunci 'mathrobot-v1', try/catch.

## js/main.js (penyelaras, jangan ubah)
`window.__game` = {langkah(dt,n), keadaan, G} untuk ujian tanpa GPU: `?ujian=1` menghentikan rAF dan ujian memanggil `langkah`.
`node alat/gambar.mjs uji/x.html keluar.png [lebar tinggi]` ambil gambar halaman bila `window.sedia===true`.
Mesin hanya 4 teras tanpa GPU dan dikongsi 8 ejen: gambar bingkai tunggal sahaja, jangan gelung rAF, maksimum beberapa tangkapan.
