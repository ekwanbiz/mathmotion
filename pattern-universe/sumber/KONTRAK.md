# PATTERN UNIVERSE: kontrak antara modul
Satu fail HTML (esbuild bundle, three.js di dalam). UI Bahasa Melayu. Pemain: murid sekolah menengah, telefon portrait 390x844 dahulu, juga 1366x768.
Kawasan pertama: **Pattern Garden**. 3 cabaran, setiap satu mekanik lain, setiap satu 3 tahap (1,2,3). Satu permainan = 3 pusingan teka-teki.

Modul ES, folder src/. logic.js TIADA DOM/three. world.js TIADA teks UI/HUD (kecuali nombor kecil pada batu dalam 3D). main.js + style.css = HUD, skor, aliran.

## A. logic.js
rng: `makeRng(seed)` -> fungsi () => [0,1). Tiada Math.random dalam generator.
COLORS = [{id:0,nama:'ungu',hex:'#a855f7'},{1,'hijau','#10b981'},{2,'biru muda','#67e8f9'},{3,'emas','#fbbf24'}]
SHAPES = [{id:0,nama:'sfera'},{1,'kubus'},{2,'piramid'},{3,'prisma heksagon'},{4,'bintang'}]
Crystal = {shape:0..4, color:0..3, size:0|1}   (1 = besar, 0 = kecil; tahap 1-2 sentiasa 1)

`generate(type, level, rng)` -> Puzzle. Semua Puzzle ada: {type, level, hints:[h1,h2], explain:{tajuk, teks, rumus}} (BM, ayat pendek, butiran sebenar teka-teki itu; rumus boleh '' )

1) type 'kristal' (Laluan Kristal, pola berulang)
 {seq:Crystal[8..12] (penuh, termasuk jawapan), blanks:number[], tray:Crystal[4..6], period:number (tempoh gabungan terkecil), periods:{shape,color,size}}
 T1: satu unit AB/ABC/AAB/ABB, 1-2 kosong. T2: warna dan bentuk berulang dengan tempoh BERBEZA (cth warna 2, bentuk 3), 2 kosong. T3: tiga atribut (warna, bentuk, saiz), 3 kosong.
 tray mengandungi semua jawapan (jumlah salinan cukup) + pengganggu munasabah. n >= 2*period untuk setiap atribut.
 `checkKristal(p, idx, crystal)` -> boolean
2) type 'bunga' (Bunga Berkembang, pola membesar; murid menanam benih pada petak untuk membina peringkat 4)
 {stages:[cells,cells,cells], target:{n:4,cells}, grid:{w,h}, given:cells, counts:[c1,c2,c3,c4], nth:(n)=>number, predict:null|{n,answer}}
 cells = [[x,y],...] integer 0..w-1, 0..h-1; y ke atas; semua peringkat dalam sistem koordinat grid yang sama. given = cells sel peringkat 3 yang sudah terisi dalam grid jawapan (murid menambah sel baharu). grid maksimum 7x7.
 T1: beza tetap mudah (L, garis, tangga). T2: beza tetap lebih besar (salib 4n-3, dsb.) T3: beza TIDAK tetap (n^2, segi tiga n(n+1)/2, n(n+1)) DAN predict (n antara 6..12).
 `checkBunga(p, cells)` -> {ok, missing:cells, extra:cells}  ; cells = SEMUA sel terisi termasuk given. `checkPredict(p, number)` -> boolean
3) type 'arca' (Arca Berputar, pola putaran; murid memusing arca)
 {items:[{outer:deg, inner:deg|null}] (5..7, penuh), blanks:number[], snap:deg, start:{outer,inner}(orientasi awal arca kosong, mesti salah), rule:{outer:string, inner:string|null}}
 Sudut 0 = penunjuk ke atas, positif = IKUT ARAH JAM, 0..359. T1: +90 atau +45 tetap, satu gelang, 1 kosong. T2: +/- 60, 120, 135, 45 dsb. 2 kosong, satu gelang. T3: dua gelang bebas (luar dan dalam) ATAU pertambahan berubah (+30,+60,+90...), 2 kosong.
 `checkArca(p, idx, {outer,inner})` -> boolean (modulo 360)

Skor: `xpFor(level, mistakes, hintsUsed)`, `starsFor(mistakes, hintsUsed)` 1..3 (3 = tiada salah dan tiada petunjuk), `rankFor(xp)` -> {lv, nama, min, next} (6+ pangkat, nama bertema hutan).
Simpanan: `newSave()`, `migrate(any)` -> save sah (tahan data rosak), `record(save, type, level, {stars,xp})` -> save baharu (tidak mutasi; stars simpan terbaik; ganjaran). save = {v:1, xp, best:{kristal:[0,0,0],bunga:[0,0,0],arca:[0,0,0]}, plays, lencana:[ids], sound:true}
LENCANA = [{id,nama,syarat(teks), uji:(save)=>bool}] kira-kira 6, contoh: habiskan setiap cabaran, 3 bintang T3, semua 9.

KETEPATAN MATEMATIK: jawapan mesti UNIK dalam keluarga peraturan yang dinyatakan. Kristal: bagi setiap atribut, SEMUA tempoh q<=n/2 yang serasi dengan item kelihatan mesti memberi jawapan sama di kosong (dan semua sel ditentukan). Arca: kelihatan mesti menentukan peraturan secara unik. Bunga: hints/explain nyatakan cara struktur bertambah; nth(1..4)=bilangan sel; peringkat bersarang (stage k subset stage k+1).

## B. world.js
`createWorld(canvas, {onStation(type), onSound(name)})` -> world  (world memanggil onSound('pick'|'drop'|'tap'|'turn'|'good'|'bad'|'grow'|'whoosh'))
- world.setInsets({top,bottom})  px yang ditutup HUD; susun kandungan 3D supaya semua objek boleh main berada di kawasan selamat.
- world.home({immediate})  taman dari atas, kamera hanyut perlahan; tiga stesen bercahaya boleh diketik -> onStation('kristal'|'bunga'|'arca')
- world.stationPoints() -> {kristal:{x,y},bunga:..,arca:..} px skrin (HUD letak label DOM di situ setiap frame)
- world.setGrowth({kristal:0..3,bunga:0..3,arca:0..3}) bilangan tahap siap; tumbuhan geometri sekitar stesen itu tumbuh dan menyala (ganjaran visual). 0 = malap tetapi masih cantik.
- world.startPuzzle(puzzle, {onPlace(idx, crystal)=>bool, onCells(cells), onAngles({idx:{outer,inner}})})
   kristal: laluan batu berturut dengan talian cahaya dan nombor kedudukan, kristal di atas batu, soket kosong berdenyut; dulang 3D di bawah. Seret ke soket ATAU ketik kristal kemudian ketik soket. World panggil onPlace: true -> melekat (hilang dari dulang) dengan percikan; false -> melantun balik dengan animasi retak/malap.
   bunga: tiga petak bunga peringkat 1-3 (kecil, di atas, bernombor) dan satu petak tanam besar (grid) di bawah; given sudah menyala dan terkunci; ketik/sapu petak untuk tanam/cabut benih. onCells(semua sel terisi) setiap perubahan.
   arca: arca cakera batu berukir dengan penunjuk jelas TIADA simetri putaran (anak panah/daun panjang bercahaya); arca kosong berwarna lain, dipusing dengan seret melingkar dan snap; T3 dua gelang boleh dipusing berasingan (luar dan dalam). onAngles setiap perubahan. Arca kosong bermula pada puzzle.start.
- world.feedback(result): 'good' -> letupan zarah, tumbuhan sekeliling menyala berturut, gelombang tenaga; 'bad' -> goyang lembut + malap; untuk bunga terima {missing,extra} -> kelip petak berlebihan sahaja (jangan dedah missing)
   arca: feedback('bad',{wrong:[idx]}) menandakan arca salah.
- world.hint(n)  n=1: denyut unit pertama/peralihan; n=2: petunjuk lebih kuat (kristal: kurungan setiap unit; bunga: warnakan sel tambahan setiap peringkat; arca: lengkung sudut antara arca)
- world.reveal()  semasa penerangan: paparkan struktur peraturan penuh (sama seperti hint 2 tetapi lengkap dengan jawapan)
- world.solve()  letak jawapan betul dengan animasi (selepas banyak salah)
- world.lock(bool)  sekat input
- world.endPuzzle()
- world.debug() -> koordinat px untuk ujian: kristal {tray:[{x,y,crystal,used}], sockets:[{idx,x,y}]}, bunga {cells:[{x,y,cell,on,given}]}, arca {dials:[{idx,x,y,rOuter,rInner}]}
- world.pause()/resume(), hormati prefers-reduced-motion, visibilitychange.
