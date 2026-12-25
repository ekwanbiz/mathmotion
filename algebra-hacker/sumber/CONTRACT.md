# ALGEBRA HACKER: kontrak binaan (baca SEMUA sebelum mula)

Game telefon satu fail HTML untuk murid Matematik Tingkatan 1-2 KSSM. BUKAN app kuiz berwarna neon: ia mesti rasa seperti game.
Kod dibina oleh 4 ejen serentak dalam `/home/user/ah`. Setiap ejen HANYA menulis fail miliknya. `src/core.js`, `src/base.css`, `src/template.html`, `build.js` milik ketua: baca, jangan ubah (jika ada pepijat, laporkan).

| Ejen | Fail milik |
|---|---|
| 1 Kandungan | src/content.js, tests/content.test.js |
| 2 Mekanik | src/mechanics.js, src/mechanics.css, src/explain.js, tests/solvers.js, tests/mech.e2e.js |
| 3 App | src/logic.js, src/app.js, src/app.css, tests/logic.test.js, tests/app.e2e.js |
| 4 Visual+Boss | src/fx.js, src/audio.js, src/art.js, src/fx.css, src/boss.js, src/boss.css, tests/boss.e2e.js |

`node build.js --out /tmp/<ejen>.html` menggabungkan semuanya (fail yang belum wujud dilangkau). Uji dengan modul yang ada; jika modul ejen lain belum siap, guna stub dalam ujian/halaman ujian SENDIRI (bukan dalam src). Semak semula menjelang akhir jika fail sebenar sudah ada.

## Peraturan umum
- JS biasa (IIFE, `var`/`const`/arrow ok, Safari iOS 15+), semua dalam `window.AH`. Tiada library, tiada permintaan rangkaian, tiada alert/confirm/prompt. Tiada `structuredClone`, `:has()` kritikal, atau ciri selepas 2022.
- Semua teks UI dan penerangan dalam Bahasa Melayu yang jelas untuk umur 13-14; istilah sistem dalam Inggeris dikekalkan (ACCESS GRANTED, ACCESS DENIED, START MISSION, HOME, MISSIONS, MAP, INVENTORY, PROFILE, nama zon/item/achievement/rank). Istilah KSSM: pemboleh ubah, pekali, sebutan algebra, sebutan serupa, pemalar, ungkapan algebra, persamaan linear, kembangkan, faktorkan, FSTB. Tiada em dash, tiada emoji (guna AH.icon). Tiada ayat iklan "bukan sekadar X".
- Mobile-first 360-430px lebar, tinggi serendah 640px. Sasaran sentuh >=44px. Tiada skrol mendatar pada 360px. Teks isi >=14px, label paling kecil 12px. `touch-action:none` hanya pada elemen yang diseret. Drag guna Pointer Events, sentiasa ada alternatif tap.
- Warna daripada pemboleh ubah base.css SAHAJA. Hierarki: hijau `--ac` = tindakan utama/betul; biru `--bl` = maklumat dan pemboleh ubah; ungu `--pu` = SENTINEL/boss sahaja; merah = salah; ambar = coins/bintang. Jangan semua benda bercahaya. Glow hanya pada satu elemen fokus setiap skrin. Bentuk: sudut terpotong (clip-path) dan garis nipis, bukan kad bulat bertindih.
- Font: `--f` Chakra Petch, `--fm` JetBrains Mono untuk matematik/terminal.
- Prefix kelas CSS: mechanics `mk-`, explain `ex-`, app `ap-`, fx `fx-`, art `ar-`, boss `bs-`. Prefix @keyframes sama.
- Hormati prefers-reduced-motion (AH.reduced()). Animasi guna transform/opacity. Semua timer/raf/listener dibersihkan dalam destroy().
- Semua teks kandungan dipapar melalui AH.rich(str) (backtick = matematik) atau AH.mathHTML(expr). Nama pemain sentiasa AH.esc / textContent.

## core.js (sedia ada, baca fail)
AH.el, AH.esc, AH.shuffle, AH.wait, AH.reduced, AH.frac, AH.evalExpr, AH.equivExpr, AH.equivEq, AH.termStr, AH.termsStr, AH.combine, AH.mathHTML, AH.rich.
Sintaks matematik dalam string: ASCII `-`, `*` darab, `/` bahagi (pecahan bertindan), `^2`, contoh `2(x + 3) = 14`, `6ab/(2a)`.

## AH.content (ejen 1)
```js
AH.content = {
  skills: { pekali:'Pekali', ... },            // kunci -> nama kemahiran BM
  zones: [ { id:1, code:'ZONE 01', name:'BASIC ACCESS', sub:'Pemboleh ubah dan sebutan', story:'...', boss:{name:'WATCHDOG', taunts:['..x4'], hitLines:['..x3'], defeat:'...'} , missions:[Mission x5, Mission boss] } x5 ]
}
Mission = { id:'z1m1', zone:1, n:1, title:'...', diff:'ROOKIE'|'ADVANCED'|'ELITE', boss:false,
  brief:'mesej cerita daripada NEXUS, 1-2 ayat', learn:{title:'...', points:['.. 2-3 butir ringkas dengan contoh `3x + 5`']}, challenges:[Challenge x4] }
// misi ke-6 setiap zon: id 'z1b', boss:true, challenges x5 (setiap satu = lapisan firewall, jenis dan kemahiran berbeza-beza, medan tambahan layer:'NAMA FIREWALL')
Challenge = { id:'z1m1c1', type, skill:'pekali', ask:'arahan ringkas', hints:[h1,h2,h3], explain:[{m:'5x + 3x - 7', t:'ayat'},...2-4 langkah], answerText:'`x = 5`', ...medan jenis }
```
Hint berperingkat: h1 soalan pemandu, h2 langkah, h3 hampir jawapan. Hint TIDAK mendedahkan jawapan akhir penuh.

### 8 jenis cabaran dan medannya
1. `password`: `{eq:'3x + 5 = 20', answer:5, given?:{x:4}, story?, unit?}` Pad kekunci angka memasukkan kod akses (integer, boleh negatif). Tanpa given: eq ialah persamaan satu pemboleh ubah. Dengan given: eq ialah ungkapan yang dinilai.
2. `matcher`: `{terms:[{c:3,v:'x'},{c:5,v:'x'},{c:-2,v:''}]}` Seret/tap blok ke atas blok serupa untuk bergabung; pemain pilih hasil gabungan. Jawapan = AH.combine(terms). v boleh 'x','y','xy','x^2',''. 3-6 blok; sekurang-kurangnya satu gabungan.
3. `balance`: `{left:{x:3,k:5}, right:{x:0,k:20}, v:'x', ops:[{op:'-',n:5},{op:'/',n:3},{op:'+',n:5},{op:'-',n:2,v:true}], answer:5}` pekali boleh '1/3'. ops 4-6 butang (termasuk laluan betul dan pengelirú munasabah); v:true bermaksud n×pemboleh ubah. Neraca digital; operasi dikenakan pada kedua-dua belah.
4. `sequence`: `{start:'2(x + 3) = 14', steps:[{t:'Kembangkan kurungan', m:'2x + 6 = 14'},...3-5], decoy?:{t:'...'}}` steps ditulis dalam urutan betul; urutan mesti unik. Decoy = langkah yang tidak diperlukan. Teks t tidak mendedahkan m.
5. `scanner`: `{expr:'7x + 4y - 9', tokens:[{t:'7'},{t:'x'},{t:'+',op:true},...], rounds:[{ask:'Kesan semua pemboleh ubah', hit:[1,4]},...2-3]}` Paket data mengalir; pemain mengunci token yang tepat, kemudian imbas. Token boleh juga sebutan penuh (`7x`, `-9`). Token op tidak boleh dipilih.
6. `grid`: model luas. `{mode:'expand', row:['3'], col:['2x','5'], cells:[['6x','15']], result:'6x + 15', tray:[...]}` expand: petak cells kosong, diisi daripada tray. `mode:'factor'`: cells diberi, row dan col kosong diisi daripada tray, result '3(2x + 5)'. row 1-2, col 2. row[i]*col[j] = cells[i][j]. Untuk factor satu baris, row[0] = FSTB. tray 5-7 cip termasuk pengelirú (boleh ada pendua jika diperlukan).
7. `builder`: `{story:'...', tray:['3','x','+','5','=','20','-','2'], answer:'3x + 5 = 20', solve?:{ask:'...', answer:5, unit?:'RM'}}` Pemain membina ungkapan/persamaan daripada cerita. Setiap cip sekali guna. Diterima jika setara (AH.equivEq/AH.equivExpr). story menyatakan apa yang diwakili pemboleh ubah.
8. `link`: `{pairs:[{l:'3 * 4x', r:'12x'},...3-4], decoys:['7x', ...1-2]}` Sambung kabel antara port kiri dan kanan yang setara. Setara dengan satu port kanan sahaja.

## AH.mechanics (ejen 2)
```js
AH.mechanics[type] = { name:'PASSWORD CRACKER', icon:'lock', how:'cara main, 1 ayat', mount(root, ch, ctx) -> { destroy() } }
ctx = { onSuccess(), onWrong(msgRich) , boss:bool }
```
- Mekanik memaparkan papan interaktif sahaja (termasuk story/eq). `ask`, hint, nyawa, penerangan dipapar oleh playChallenge. Papan mesti muat dalam ~390x430px.
- onSuccess dipanggil tepat sekali apabila cabaran selesai sepenuhnya; onWrong setiap kesilapan sebenar dengan mesej diagnosis BM yang spesifik (contoh "`3x` dan `5` bukan sebutan serupa"), tidak mendedahkan jawapan. Selepas salah, papan boleh dicuba semula.
- Bunyi melalui AH.audio.sfx(name) (selamat jika tiada: `AH.audio&&`).
- `AH.explain.mount(root, ch, {onDone}) -> {destroy, skip}`: penerangan animasi langkah demi langkah daripada ch.explain (baris matematik berubah satu demi satu; untuk matcher, animasi blok serupa bergerak dan bercantum; warnai sebutan serupa). Tap untuk langkau. onDone apabila semua langkah terpapar.
- `tests/solvers.js` (CommonJS) `module.exports.solve(page, ch, {rootSel})` menyelesaikan sebarang cabaran melalui UI sebenar (klik), dan `.wrong(page, ch,{rootSel})` membuat satu kesilapan sebenar. Digunakan oleh semua e2e.

## AH.playChallenge (ejen 3)
```js
AH.playChallenge(root, ch, opts) -> { destroy(), pause(), resume() }
opts = { index, total, boss:bool, onCorrect(stats), onWrong(stats), onSolved(stats) }   // stats = {wrongs, hintsUsed, bypassed, ms}
```
Memaparkan ask, mekanik, bar hint (3 peringkat; hint 1 percuma, hint 2 dan 3 guna coins atau Hint Booster), butang item, umpan balik. Aliran: mekanik.onSuccess -> opts.onCorrect segera -> AH.fx.granted() (dalam boss: ringkas) -> penerangan AH.explain + butang TERUSKAN (`data-t="next"`) -> opts.onSolved. onWrong -> AH.fx.denied(msg) + opts.onWrong. Firewall Bypass: selesai dengan bypassed:true (penerangan tetap dipapar).
playChallenge tidak mengurus nyawa. Pelari misi dan boss mengurusnya melalui onWrong. Extra Attempt: AH.reviveOffer(root) -> Promise<bool> (ejen 3; panel "INTEGRITI 0%": guna Extra Attempt / beli / tamat).

## AH.boss (ejen 4)
`AH.boss.mount(root, mission, ctx) -> {destroy}`; `ctx = { zone, onFinish({win, wrongs, hints, bypassed, ms, maxCombo}) , onQuit() }`
Boss bukan kuiz: pemain memilih nod firewall yang hendak diserang (5 nod, setiap satu menunjukkan nama lapisan dan jenis senjata/kemahiran), menyelesaikannya (AH.playChallenge boss:true), kemudian EXPLOIT: bar masa bergerak, tap pada zon sasaran untuk kerosakan kritikal. SENTINEL ada meter TRACE yang terisi mengikut masa semasa cabaran dan melompat apabila salah; penuh = serangan, integriti pemain -1 (3 petak), papan bergegar. Meter berhenti semasa penerangan. Tempo mesti adil untuk murid 13 tahun (sekurang-kurangnya 75s untuk penuh; perlahan jika prefers-reduced-motion). Combo tanpa salah menambah kerosakan. Semua 5 nod pecah = boss tumbang (HP mesti sampai 0 tepat). Integriti 0 = AH.reviveOffer, jika tidak -> onFinish({win:false}). Boss setiap zon berbeza rupa dan satu keistimewaan mekanik mudah.

## AH.fx, AH.audio, AH.art, AH.icon (ejen 4)
```js
AH.fx.init()                      // latar kanvas #bg: hujan kod algebra, jeda bila tab tersembunyi, ~30fps, ringan
AH.fx.mood('normal'|'boss'|'win'|'fail')
AH.fx.granted({sub, quick}) -> Promise      // overlay ACCESS GRANTED + pintu keselamatan terbuka (~1.4s, quick ~0.7s; tap langkau)
AH.fx.denied(msgRich) -> Promise            // overlay ACCESS DENIED glitch merah ringkas (~0.9s), tidak menutup mesej msgRich
AH.fx.levelUp(rankName, level) -> Promise; AH.fx.achievement(name) ; AH.fx.zoneOpen(zone) -> Promise
AH.fx.shake(el); AH.fx.glitch(el); AH.fx.burst(x,y,color); AH.fx.flyCoins(fromEl,toEl,n); AH.fx.type(el,text,cps) -> Promise (kelas teks, tap langkau)
AH.fx.boot(lines) -> Promise                // terminal permulaan, boleh langkau
AH.fx.setSkin(id)                 // tukar --ac, --ac-ink, --ac-dim, --bl pada :root dan warna hujan kod. id: 'default','ghost','inferno','royal'
AH.audio.unlock(); AH.audio.set({sfx:bool, music:bool}); AH.audio.sfx(name); AH.audio.music('home'|'mission'|'boss'|null)   // WebAudio sintesis, tiada fail
  sfx: tap, key, select, drop, merge, ok, granted, denied, door, coin, hint, levelup, unlock, alarm, hit, crit, bossdown, star, scan, link, op, type
AH.icon(name) -> string SVG 24x24 currentColor: home, missions, map, inventory, profile, lock, unlock, play, back, close, check, star, coin, xp, hint, bypass, attempt, booster, skin, shield, boss, sound, mute, music, reset, edit, arrow, undo, delete, plus, minus, swap, blocks, balance, list, scan, grid, build, cable, trophy, info, target, skull, clock, fire
AH.art.logo() ; AH.art.avatar(skinId) ; AH.art.sentinel(zoneId, {hurt:bool}) ; AH.art.zone(zoneId) (ilustrasi kecil lokasi peta) ; AH.art.item(itemId) -> semuanya string SVG
AH.skins = [{id,name,price,desc}]
```

## AH.logic dan AH.store (ejen 3)
logic.js tiada DOM (boleh `require` dalam Node selepas core.js): xpForLevel, levelOf, RANKS (7), stars, rewards, migrate, unlock, achievements, items/harga. Kunci localStorage `algebraHacker.v1`; semua akses try/catch dengan sandaran memori.
Item id: hint_booster, firewall_bypass, extra_attempt, xp_booster, skin_*.
`data-t` atribut wajib untuk ujian: nav-home/nav-missions/nav-map/nav-inventory/nav-profile, start-mission, mission-<id>, begin (dari brief), next, hint, quit, node-<zone>, result-next, boss-node-<i>, exploit.
Router dalaman (tiada pushState; guna fungsi AH.go(name, params)). `AH.debug = {state, save, go}` didedahkan.
Penerbitan mungkin dalam iframe sandbox: localStorage boleh melontar ralat; tiada window.open, muat turun atau clipboard.
