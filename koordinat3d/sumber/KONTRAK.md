# COORDINATE WORLD: Grid Island. Shared contract (binding for all 4 agents)

Game for Malaysian secondary pupils (Form 1 maths, KSSM). Tagline: "Navigate the Mathematical Universe."
UI text: Bahasa Melayu, short, natural, no emoji, no em dash. Product/module names stay English (COORDINATE WORLD, Grid Island, Coordinate Hunter, Grid Navigator).
Main device: iPhone Safari, portrait 390x844. Must also work in landscape and on desktop. One offline HTML file; three.js is bundled. No network requests.

## Mathematics (non-negotiable)
- Plane: integers -6..6 on both axes (HAD = 6). Explorer, targets, beacons and obstacles sit on LATTICE POINTS (line intersections), never in cell centres.
- +x is always to the right on screen, +y always up/away. The camera may tilt but never yaws.
- The ONLY mapping is world = (x*SEL, height, -y*SEL). Every mesh, label and pick goes through it.
- Text form comes only from `fmt(p)` => "(−3, 4)" using U+2212 minus. `fmtNombor(n)` for a single number. -0 must print 0.
- Quadrants: I (+,+), II (−,+), III (−,−), IV (+,−). Points on an axis belong to no quadrant.

## Colour meaning
X axis and every x value: cyan #35E6FF. Y axis and every y value: violet #B58CFF. Goal/success/reward: amber #FFC857. Error: coral #FF6B7A.
Background deep indigo #070A1F to #140F3A. Text #EAF0FF, muted #9AA6D6. Amber stays rare so it means "goal".
Fonts: "Chakra Petch" 600/700 (titles, numbers), "Barlow" 500/600 (body), from @fontsource, latin woff2, @font-face in gaya.css.

## Game: 3 mission types (`jenis`)
- `cari` (Coordinate Hunter): target coordinate(s) given in text, object is HIDDEN in the world. Player walks there, presses Imbas (scan). Right: object rises. Wrong: `silap`+1 and a diagnosis (see diagnosis()). Several targets may be found in any order.
- `letak` (Coordinate Hunter, drag and drop): beacon chips in a tray, each labelled with its coordinate. Drag onto the plane; snaps to nearest lattice point with live X/Y. Right: locks. Wrong: returns to tray, `silap`+1, diagnosis. Non-drag alternative: tap chip, tap point, press "Letak di sini".
- `navigasi` (Grid Navigator): visible obstacles on lattice points, visible goal gate whose coordinate is given. Reach it. At least two genuinely different routes. Optional step limit `hadLangkah`. A mission may also have `sasaran` to collect (visible in this type) before the gate opens.
Movement: one lattice step at a time along grid lines, 4 directions, cannot leave the plane or enter obstacles.
Tapping a point highlights it (guide lines to both axes, live coordinate). In `cari`, "Pergi" then walks there by a shortest path (it costs steps). In `navigasi`, "Pergi" is only allowed when the point is on the same row or column with a clear line. 
Stars: 3 = no errors and steps <= langkahMin (navigasi/cari); 2 = at most 1 error and steps <= ceil(1.5*langkahMin); 1 = finished. `letak`: 3/2/1 for 0/1-2/more errors.

## Files and owners. Touch only your own files.
### Agent 1: src/logik.js, src/misi.js, src/simpanan.js, tests/logik.test.js (pure, no DOM, no three)
logik.js exports: HAD, fmtNombor, fmt, sama(a,b), dalamHad(p), kuadran(p)->'I'|'II'|'III'|'IV'|null, namaLokasi(p)->"Kuadran II" / "Atas paksi-x" / "Asalan", snap({x,y})->nearest lattice point clamped to plane, normalising -0,
 laluan(dari, ke, halangan)->array of points excluding start, or null (BFS; with no obstacles walk x first then y), garisLurusBersih(dari,ke,halangan)->bool,
 langkahMinimum(misi)->int (visit all sasaran in best order then destinasi),
 bilanganLaluan(misi) or equivalent helper for tests of alternative routes,
 diagnosis(jawapan, sasaran)->{kod, teks} : kod in 'betul','tertukar','tandaX','tandaY','tandaXY','xBetul','yBetul','jauh'. Test order: betul, tertukar (only if x!=y), sign errors, xBetul, yBetul, jauh. teks is one or two short BM sentences that explain without just giving steps, e.g. "Kamu di (4, −3). Nilai x dan y tertukar. Nombor pertama ialah x.",
 bintang(misi,{langkah,silap})->1..3,
 xpMisi(misi,bintang,bintangLama)->int (100 base + 25/star first time; replay: 20 + 25 per newly gained star),
 levelDaripadaXp(xp)->{level,gelaran,xpDalamLevel,xpPerluLevel} (level n→n+1 needs 150+50*(n-1) XP; gelaran: BM explorer ranks).
misi.js exports MISI (12 missions) and misiRawak(rng, jenis?)->mission. Mission = {id:'g1'.., nombor, modul:'HUNTER'|'NAVIGATOR', jenis, tajuk, arahan, mula:{x,y}, sasaran:[{x,y}], destinasi:{x,y}|null, halangan:[{x,y}], hadLangkah:int|null}. For `letak`, sasaran are the beacon targets. misiRawak ids start 'r'.
 Order: 1 QI gentle, 2 QII, 3 QIII, 4 QIV, 5 points on both axes; 6-7 letak (7 includes swapped pair such as (3,−5)/(−5,3)); 8-11 navigasi increasing, with real wall layouts, dead ends, alternative routes, 10+ has hadLangkah (>= langkahMin+4), 11 has a collectable; 12 finale: navigasi with 3 sasaran across quadrants then gate. A mission's `arahan` may not contradict its data; prefer building coordinate text with fmt.
simpanan.js: createSimpanan(storage)->{muat(), simpan(data), padam()}; key 'coordinateWorld', data {versi:1, xp, misi:{[id]:{bintang}}, bunyi:true, tutorial:false}; validates/repairs corrupt data, migrate(), survives storage throwing (private mode).

### Agent 2: src/dunia.js (may split under src/dunia/)
export createDunia({canvas, had, ringan, gerakMinimum}) -> object:
 skrinKeKoordinat(px,py)->{x,y} unrounded plane coordinate or null; koordinatKeSkrin(x,y)->{px,py} (CSS px relative to canvas);
 pasangMisi({jenis, mula, halangan, destinasi, sasaranNampak:[{x,y}]}) resets the scene; letakPenjelajah(x,y);
 async gerakPenjelajah(x,y) (one step, ~170ms, faces direction); async langgar(dx,dy) (bump);
 sorot(p|null, gaya='pilih'|'seret'|'petunjuk') : ring at the point, bright guide lines from the point perpendicular to both axes, feet marked on the axes, floating label with fmt;
 async imbas(x,y,berjaya); async dedahObjek(x,y); kutip(x,y) (collectable taken); bukaGerbang(bool);
 suarLetak(id,x,y); suarBuangSemua(); async raikan(x,y);
 geser(dx,dy) px pan that keeps the grabbed ground point under the finger; zum(faktor,px,py) anchored there; condong(delta); setPandangan('3d'|'atas'); pusatkan(); ikut(x,y) keep explorer in view when zoomed in;
 setInset({top,right,bottom,left}) CSS px covered by HUD: default framing fits the whole -6..6 plane with labels inside the free area; setMod('menu'|'main'); setSaiz(); mula(); henti(); renderSekali(dt); statistik()->{draws,tris}.
 Explorer casts light at its point and has its own small live label? No: live X/Y is in the HUD, but its guide lines to the axes stay on faintly.
 Scene: floating island (faceted rock underside, glowing edges), the coordinate plane on top, neon grid lines, thick X and Y axes with arrowheads and labels x, y, integer tick labels on both axes including negatives, 0 at origin, subtle tint and roman numeral per quadrant, distant floating islands, stars, nebula gradient. Explorer: a small suited figure with visor and hover-glow, not a capsule. Obstacles: crystal rocks. Gate: ring portal. Glow by additive sprites/emissive, NOT post-processing bloom. Target: 60fps on a mid phone, <120 draw calls (instancing/merging), DPR capped 2 (1.5 when ringan), pause when hidden. gerakMinimum trims ambient motion.

### Agent 3: src/permainan.js, src/kawalan.js, src/bunyi.js, src/main.js, tests/permainan.test.js
permainan.js: createPermainan({dunia, ui, simpanan, bunyi, rng}) — no DOM, no three, testable in Node with fakes. Owns the state, exposes `aksi` (below), `keadaan()`. Calls ui.papar(keadaan) after each change.
kawalan.js: pointer events on the canvas: tap (<10px, <350ms) = pilih; one-finger drag = pan; two-finger = pinch zoom + pan; wheel = zoom; mouse drag = pan; keyboard arrows/WASD move, Enter/Space scan or go, Esc cancel, +/- zoom. Must handle pointercancel, a second finger arriving mid-pan, and iOS (touch-action none, no page zoom).
bunyi.js: tiny WebAudio synth (langkah, langgar, betul, salah, siap, level, klik), unlocked on first gesture, respects mute.
main.js: waits for fonts (document.fonts.load of Chakra Petch 700 and Barlow 600, max 1.5s) before building labels, wires everything, resize/orientation, visibility, shows a readable BM message if WebGL is unavailable, exposes window.__cw = {dunia, permainan}.

### Agent 4: src/index.html, src/gaya.css, src/ui.js, src/ikon.js
index.html contains <!--GAYA--> in head and <!--SKRIP--> at end of body, `<canvas id="dunia">`, `<div id="ui">`; viewport-fit=cover, theme-color, apple-mobile-web-app metas, inline SVG favicon, description.
ui.js: createUI({root, aksi}) where `aksi` is an object whose methods may be filled in later (call as aksi.x() at event time). Returns { papar(keadaan), mesej({jenis:'betul'|'salah'|'info', teks}), inset()->{top,right,bottom,left}, tunjukTutorial() }. papar is idempotent, cheap (called every step), never rebuilds focused or dragged elements.
Screens: menu (title, tagline, level/XP bar, continue button, mission list with stars and locks, Misi Rawak, the three later zones Graph Builder / Distance Mission / Portal Coordinates marked "Akan datang", owner footer), HUD, result sheet, pause/settings (sound, restart, menu, reset progress with confirm inside the page, never window.confirm).
HUD: mission card with target large; live X and Y readout, always visible, coloured by axis, plus namaLokasi; steps and limit; bottom: D-pad (min 52px keys, thumb reach, hold to repeat), Imbas button (cari), Pergi/Letak di sini when a point is selected, beacon tray (letak), view toggle 3D/atas, zoom +/-, recentre. The plane needs most of the screen.

## keadaan (snapshot passed to ui.papar)
{ skrin:'menu'|'main'|'tamat',
  profil:{xp,level,gelaran,xpDalamLevel,xpPerluLevel,bintangJumlah,bintangMaks},
  senaraiMisi:[{id,nombor,modul,jenis,tajuk,terkunci,bintang,selesai}], misiSeterusnya:id|null,
  misi:{id,nombor,modul,jenis,tajuk,arahan,destinasi,hadLangkah,rawak:bool}|null,
  sasaran:[{x,y,selesai}],                 // cari, navigasi
  suar:[{id,x,y,selesai}], suarDipilih:id|null,  // letak
  posisi:{x,y}, posisiPapar:{x,y},         // posisiPapar = value for the live readout (dragged/selected point in letak, else explorer)
  langkah, silap, pilihan:{x,y,boleh:bool,tindakan:'pergi'|'letak'}|null,
  gerbangBuka:bool, sibuk:bool, pandangan:'3d'|'atas', bunyi:bool,
  keputusan:{berjaya:bool, bintang,xpDapat,levelNaik:int|null,langkah,langkahMin,silap,seterusnya:id|null}|null }  // berjaya false = step limit used up

## aksi (UI and controls call these)
mulaMisi(id), misiRawak(), seterusnya(), ulang(), keMenu(), arah(dx,dy), imbas(), pilih(px,py) canvas px, pergi(), batal(), pilihSuar(id), seret(id,'mula'|'gerak'|'tamat'|'batal',px,py) canvas px (UI already applies a 56px upward offset so the finger does not hide the point; drop outside the plane by more than 0.75 unit = cancel, no error), geser(dx,dy), zum(faktor,px?,py?), togolPandangan(), pusatkan(), togolBunyi(), resetKemajuan(), tutorialSelesai().
Missions unlock in order. Moves pressed while a step animates: keep at most one queued.

## Working rules
Dir /home/user/cw. `node build.mjs` bundles (needs all agents' files; do not wait for others, build a private harness under /tmp/<yourname> with stubs). Playwright 1.63 is global: import from /opt/node22/lib/node_modules/playwright/index.mjs (or its node-tools target), chromium is preinstalled, WebGL via args --use-angle=swiftshader --enable-unsafe-swiftshader. No GPU, few cores: stop the render loop in tests and render single frames. Put screenshots in shots/. Do not commit, do not spawn agents, do not contact the user. Write code as shipped quality, no dead code. Final message: exports made, deviations from this contract, what you tested, known problems. Keep it under 250 words.
