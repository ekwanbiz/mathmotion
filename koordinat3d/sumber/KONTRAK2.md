# Phase 2: three more zones. Extends KONTRAK.md, which stays binding (maths, colours, tone, working rules, iPhone first).
Grid Island works and is committed. Do not regress it: all existing tests must keep passing. Read the existing code of your own files first and extend it in the same style; read others' files only as needed.

## Zones
| zon | name | modul | jenis | ids |
|---|---|---|---|---|
| grid | Grid Island | HUNTER, NAVIGATOR | cari, letak, navigasi | g1..g12 |
| graf | Graph Builder | GRAPH | graf | b1..b8 |
| jarak | Distance Mission | DISTANCE | jarak | d1..d8 |
| portal | Portal Coordinates | PORTAL | portal | p1..p8 |
`nombor` restarts at 1 in each zone. Every mission gets `zon`. Unlock: the first mission of EVERY zone is always open (teachers jump straight to a topic); inside a zone, in order. `seterusnya` stays inside the zone (null at its end). Stars for graf/jarak/portal: same as `letak` (0 / 1-2 / more errors). langkahMinimum returns 0 for them. All 36 missions count to bintangMaks. Save format stays versi 1.

## Mission data (misi.js), beyond common fields (sasaran [], destinasi null, halangan [], hadLangkah null, mula (0,0) unless stated)
graf: `graf: { bentuk:'bentuk'|'garis'|'lengkung', nama:'Segi empat tepat ABCD' | 'y = 2x − 1', tutup:bool, titik:[{label:'A'|null, x, y, sembunyi:null|'y'|'xy'}], persamaan:null|{a,b,c} }` meaning y = ax²+bx+c. `titik` is in joining order. sembunyi 'y': pupil sees x and must work out y (function table). 'xy': an unknown vertex shown as "D (?, ?)", deducible uniquely from arahan (e.g. ABCD is a rectangle).
 b1 triangle, b2 rectangle (axis-aligned, spans quadrants), b3 parallelogram, b4 a 5-7 point figure (arrow or similar) in 4 quadrants, b5 missing vertex, b6 y = x + 2, b7 negative gradient e.g. y = −2x + 1, b8 y = x² − 4 for x = −3..3. All integer lattice points in the plane.
jarak: `soalan:[{a:{x,y}, b:{x,y}, nampak:bool}]`, 3 per mission. nampak false: the points are given as coordinates only and appear after a correct answer.
 d1 horizontal same side, d2 vertical, d3 horizontal/vertical crossing an axis (negatives), d4 same with nampak false, d5 right-triangle 3-4-5 visible, d6 6-8-10 and 5-12-13 mixes, hidden, d7 mixed all kinds, d8 surd answers (√n, n not a square). 
portal: `pusingan:[{portal:[{x,y}...5-7], petunjuk:[{jenis,...data}], jawapan:{x,y}}]`, 3 per mission. Exactly ONE portal satisfies all clues, every clue eliminates at least one portal, and distractors are the classic mistakes (swapped, wrong sign). 
 clue kinds: kuadran, nilaiX, nilaiY, tandaX/tandaY, padaPaksi, jarakPaksiX (n unit dari paksi-x), jarakPaksiY, beza ("y lebih 3 daripada x"), hasilTambah ("x + y = 1"), pantulanX/pantulanY (imej pantulan (3, 2) pada paksi-x/paksi-y), gerakan ("dari (1, −2): 3 ke kiri, 4 ke atas"). p1 easy → p8 hardest.
logik.js additions: petunjukBenar(c,p)->bool, petunjukTeks(c)->short BM sentence (coordinates via fmt), diagnosisPortal(p, pusingan)->{kod:'betul'|'salah', indeks, teks} (names the first clue broken and why, without giving the answer),
 jarakKuasaDua(a,b)->int, fmtJarak(n2)->"5" or "√13" (unsimplified), jawapanJarak({akar,nilai})->int squared value or null, diagnosisJarak(jawapan,{a,b})->{kod:'betul'|'tambahKaki'|'satuKaki'|'tandaDiabai'|'lebihSatu'|'belumPunca'|'salah', teks} : 'tambahKaki' added legs, 'satuKaki' only dx or dy, 'tandaDiabai' ignored negative sign (||x1|−|x2||), 'lebihSatu' off by one (counted points not units), 'belumPunca' gave the squared sum without the root. Good Malaysian-teacher explanations.
 grafY(persamaan,x), fmtPersamaan(persamaan)-> "y = −2x + 1" / "y = x² − 4". contohGraf(persamaan)-> array of {x,y} samples clipped exactly to the plane for the smooth line/curve.
 ZON (ordered list {id,nama,modul:[...],ringkas}) exported from misi.js. misiRawak(rng, jenis?) supports the new jenis; without jenis any type.

## keadaan additions
senaraiMisi items and misi get `zon`. profil unchanged. 
`graf: null | { fasa:'plot'|'sambung'|'siap', bentuk, nama, tutup, titik:[{label, x, y, sembunyi, selesai}], disambung:int (segments done), jumlahGaris:int, dari:int|null (index the next line starts from) }` (nama of a shape is revealed in UI from the start; for sembunyi, x/y present in snapshot but UI must show ? until selesai)
`jarak: null | { nombor, jumlah, a, b, nampak, bantuan:bool, akar:bool, teks:string, betul:bool }`
`portal: null | { nombor, jumlah, petunjuk:[string], portal:[{x,y,salah:bool}], diPortal:bool }` diPortal = explorer stands on an unused portal.
pilihan.tindakan may also be 'plot' (graf) and 'masuk' (portal; boleh only when a portal is there, else tindakan 'pergi' walks).

## Play
graf: phase plot: tap a point, press "Plot di sini" (or tap the same point again). Any order; a correct point is matched to its own label. Wrong → diagnosis against the nearest unplotted candidate; for sembunyi 'y' the message must talk about substituting that x (if x matches one of the table's x), without giving y. Phase sambung: draw lines by dragging from point to point ON THE PLANE (one drag may run through several points) or by tapping points one after another. Order is label order, cyclic if tutup; may start at any point and go either direction around for closed shapes; for graphs start at either end. Wrong join → silap+1, message. Finish: shape fills / smooth line or curve extends over the plane, then win.
jarak: number pad. `taip('0'..'9'|'padam'|'akar')`, max 3 digits, `hantarJawapan()`, `togolBantuan()` draws the right triangle's legs (or the straight segment) — only draws, costs nothing; when nampak is false it first shows points: count as silap? No: allowed but caps the mission at 2 stars, tell the player once. Correct: segment drawn with its length label, explorer glides A to B, next question.
portal: D-pad walking and tapping as in Grid Island (no obstacles, steps not scored). Press "Masuk portal" when a portal is selected (explorer walks there first) or stood on. Wrong portal goes dark with diagnosis; right one: celebrate, next round.
misiRawak(zon?) : aksi accepts a zone id.
New aksi: taip, hantarJawapan, togolBantuan, tarik('mula'|'gerak'|'tamat'|'batal', px, py) → 'mula' returns true if a line drag was captured (kawalan then does not pan). Keyboard: digits, Backspace, r = √, Enter in jarak; arrows move the selected point in graf.

## dunia additions (all cleared by pasangMisi; same promise rules as before)
setTema(zon) distinct island character per zone, within blue/purple/cyan (rock tint, crystals, edge, ambient structures), cheap to swap;
titikPlot(id,x,y,label), garisPlot(id,dari,ke,{warna?}), garisSementara(dari,ke|null) (ke may be unrounded; null clears), isiBentuk(points) async, lukisGraf(samples) async (animated drawing left to right),
lokasi(senarai:[{x,y,label}]) pins with label and coordinate, garisJarak(a,b,{segitiga:bool,teks:string|null}|null) (legs coloured: horizontal cyan = change in x, vertical violet = change in y, with leg lengths when segitiga), luncurPenjelajah(x,y) async straight glide,
portalSet([{x,y}]), portalTanda(x,y,'biasa'|'salah'|'betul'), async masukPortal(x,y).
Lines at least ~3 CSS px wide at default zoom, exact through lattice points, amber when completed; working lines white.

## UI additions
Menu: the four zones as a proper chooser (Grid Island first), each with its star count, tap to show that zone's missions; "Sambung" and "Misi Rawak" follow the chosen zone. Remove "Akan datang". Choosing a zone calls new aksi.pilihZon(id) → keadaan.zonDipilih (persist not needed) and dunia.setTema.
HUD per jenis. graf: point chips as a tray (A (1, 2) ... ; tick when plotted), function missions as a compact x/y value table with ? cells; status line for the joining phase. jarak: both coordinates large on the card, answer display "√ 13 unit", number pad with √ and delete, Hantar, Bantuan toggle; live X/Y readout compact but still shown. portal: clue list on the card (numbered), D-pad, "Masuk portal". Result notes suit each type. The tutorial for Grid Island stays; each new zone shows a one-card intro via mission 1's arahan (no new modal).
FONT FIX (important): Chakra Petch draws ( ) like square brackets, so (−2, −4) reads as [−2, −4], wrong notation. Give the Chakra Petch @font-face a unicode-range excluding U+0028-0029 so Barlow draws them (Agent D), and list Barlow 600/700 right after it in the canvas font stack (Agent B).

## Owners
A: logik.js, misi.js, simpanan.js (if needed), tests/logik.test.js. B: dunia.js, dunia/*. C: permainan.js, kawalan.js, bunyi.js, main.js, tests/permainan.test.js. D: index.html, gaya.css, ui.js, ikon.js.
tests/alat.mjs (mine) opens the built file with helpers; use it. Screenshots into shots/<your letter>-*.png.
