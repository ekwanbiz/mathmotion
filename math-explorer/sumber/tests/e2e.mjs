// Ujian hujung-ke-hujung: robot memainkan Mystery Jungle dari menu hingga artifak dengan kekunci sebenar.
// Perlu Playwright: npm i -D playwright (atau PLAYWRIGHT_DIR=/laluan yang ada node_modules/playwright).
import assert from 'node:assert/strict'; import { createRequire } from 'node:module'; import path from 'node:path'; import { serve } from '../tools/serve.mjs';
const { chromium } = createRequire(path.resolve(process.env.PLAYWRIGHT_DIR || '.') + '/')('playwright'), SHOT = process.env.SHOT_DIR;
const s = await serve(), b = await chromium.launch({ executablePath: process.env.CHROMIUM || undefined, args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const p = await b.newPage({ viewport: { width: 1280, height: 720 } }), errors = []; p.on('pageerror', (e) => errors.push(e.stack)); p.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
const G = (f, a) => p.evaluate(f, a), log = (...a) => console.log(...a), done = [];
const ok = (n, v) => { assert.ok(v, 'GAGAL: ' + n); done.push(n); log('lulus:', n); };
async function open() {
  await p.goto(`http://127.0.0.1:${s.port}/`); await p.waitForFunction('window.__me&&__me.ui.screen==="menu"', null, { timeout: 60000 });
  await G(() => {
    __me.stop(); const g = __me.game, b = g.body;
    window.go = (x, z, o = {}) => { // berjalan ke titik; kembalikan jarak akhir
      let best = 1e9, stuck = 0; for (let i = 0; i < (o.max || 900); i++) {
        const dx = x - b.x, dz = z - b.z, d = Math.hypot(dx, dz); if (d < (o.r || 0.45)) return 0; if (g.busy) return d;
        __me.rig.state.yaw = Math.atan2(dx, dz); __me.rig.state.idle = 0;
        if (d < best - 0.05) { best = d; stuck = 0; } else if (++stuck > 90) return d;
        __me.tick(1 / 30);
      } return Math.hypot(x - b.x, z - b.z);
    };
    window.wait = (n) => { for (let i = 0; i < n; i++) __me.tick(1 / 30); };
    window.J = () => __me.progress.state.worlds.jungle;
  });
}
const at = () => G(() => { const { x, y, z, state } = __me.game.body; return `(${x.toFixed(1)}, ${y.toFixed(1)}, ${z.toFixed(1)}) ${state}`; });
async function walk(pts, o = {}) { if (o.run !== false) await p.keyboard.down('Shift'); await p.keyboard.down('w'); for (const [x, z] of pts) { const d = await G(([x, z, o]) => go(x, z, o), [x, z, o]); if (d) { await p.keyboard.up('w'); await p.keyboard.up('Shift'); throw new Error(`tersekat menuju ${x},${z} di ${await at()}`); } } await p.keyboard.up('w'); await p.keyboard.up('Shift'); await G(() => wait(6)); }
async function hop(x, z, o = {}) { // hadap sasaran, lari/jalan dan lompat, lepaskan apabila sampai
  if (o.run) await p.keyboard.down('Shift'); await G(([x, z]) => { const b = __me.game.body; __me.rig.state.yaw = Math.atan2(x - b.x, z - b.z); __me.rig.state.idle = 0; }, [x, z]);
  await p.keyboard.down('w'); await p.keyboard.down(' '); await G(([x, z]) => { const b = __me.game.body; for (let i = 0; i < 60; i++) { __me.rig.state.yaw = Math.atan2(x - b.x, z - b.z); __me.tick(1 / 30); if (Math.hypot(x - b.x, z - b.z) < 0.35 || (b.grounded && i > 8)) break; } }, [x, z]);
  await p.keyboard.up('w'); await p.keyboard.up(' '); await p.keyboard.up('Shift'); await G(() => wait(20)); if (process.env.DBG) log('  lompat', x, z, await at());
}
const E = async () => { const l = await G(() => __me.game.prompt?.label); await p.keyboard.press('e'); await G(() => wait(4)); return l; };
const shot = async (n) => { if (!SHOT) return; await G(() => { wait(50); __me.render(); }); await p.waitForTimeout(250); await G(() => __me.render()); await p.screenshot({ path: `${SHOT}/${n}.png` }); };
const settle = async () => { await p.waitForTimeout(1100); await G(() => wait(8)); };

let path5, T;
const step = async (r) => { await hop(T.cols[path5[r]], T.rows[r], { run: true }); await walk([[T.cols[path5[r]], T.rows[r]]], { run: false }); };
const part = process.argv[2] || 'semua';
if (part !== '2') {
await open(); await p.click('.ui-sign:not([disabled])'); ok('Play Adventure membuka permainan', await G(() => __me.mode === 'play' && __me.ui.screen === 'hud'));
await shot('01-kem');
await walk([[2.8, 49.9]]); ok('jurnal boleh diambil', /jurnal/.test(await E()) && await G(() => J().journal));

// Pertanyaan: adakah sungai menghalang sebelum jambatan dibaiki?
for (const x of [-60, -40, -18, 14, 30, 40]) {
  await G((x) => { const L = __me.game.layout; __me.game.place(x, L.riverZ(x) + 12, undefined, Math.PI); wait(12); }, x);
  await p.keyboard.down('Shift'); await p.keyboard.down('w'); await p.keyboard.down(' ');
  await G((x) => { for (let i = 0; i < 150 && !__me.game.busy; i++) { __me.rig.state.yaw = Math.PI; __me.input.jumpEdge; __me.tick(1 / 30); } }, x); await p.keyboard.up(' '); await p.keyboard.up('w'); await p.keyboard.up('Shift'); await settle();
  ok(`sungai menghanyutkan pemain di x=${x}`, await G((x) => __me.game.body.z > __me.game.layout.riverZ(x), x));
}
await G(() => { __me.game.place(0, 40, undefined, Math.PI); wait(10); });

// Panjat menara dan lompat cendawan
await walk([[0, 40], [-14, 38.5], [-30, 39], [-34, 39.5], [-34, 37.4]]); await shot('02-menara');
await p.keyboard.down('w'); await G(() => { __me.rig.state.yaw = Math.PI; wait(140); }); await p.keyboard.up('w'); ok('menara boleh dipanjat, cebisan 1', await G(() => __me.game.body.y > 5 && J().fragments.includes('f1')));
await shot('03-atas-menara'); await walk([[-34, 34.6]]).catch(() => {}); await walk([[-34, 38.5]], { max: 200 }); await walk([[-28, 39.5], [-12, 39], [0, 40.5], [18, 42], [26.5, 41.3]]);
await shot('04-cendawan'); for (const [x, z] of [[29.2, 40.2], [30.6, 43.4], [34.2, 43.9], [34, 38.6]]) { await hop(x, z, { run: true }); if (process.env.DBG) log(x, z, await at()); if (x !== 34) await walk([[x, z]], { run: false }); } ok('cendawan gergasi dilompat, cebisan 2', await G(() => __me.game.body.y > 4.8 && (go(34, 38), wait(4), J().fragments.includes('f2'))) || await (async () => { await walk([[34, 38]]); return G(() => J().fragments.includes('f2')); })());
await walk([[34, 36.4]]); ok('kristal di atas cendawan', await G(() => J().crystals.includes('k2')));

// Jambatan: papan salah ditolak, tiga papan betul dipasang
await walk([[34, 33.5], [22, 33], [4, 30], [0, 17], [0, 12.2]]); await shot('05-jambatan');
const planks = await G(() => __me.game.math.bridge.planks);
async function bring(pl) {
  const q = await G((id) => { const v = __me.game.items.planks.pos(id); return [v.x, v.z]; }, pl.id), t = await at();
  await walk([[0, 17], [q[0] * 0.5, 27], [q[0] + (q[0] > 0 ? -1.2 : 1.2), q[1] + 0.6]], { r: 0.7 }); const l = await E(); assert.match(l || '', /Angkat papan/, `tiada papan ${pl.id} dekat ${await at()} dari ${t}`);
  await walk([[q[0] * 0.5, 27], [0, 18], [0, 12.4]], { r: 0.7 }); const z = await G(() => { const L = __me.game.layout.BRIDGE; const i = L.missing.find((k) => !J().planks.includes(k)); return L.slots[i] + 2.4; }); await walk([[0, z]], { run: false }); return E();
}
await bring(planks.find((q) => q.slot === null)); ok('papan salah ditolak', await G(() => !J().planks.length && !__me.game.carrying && __me.progress.state.stats.wrongBridge === 1));
for (const sl of [2, 3, 4]) { if (sl === 3) { await p.keyboard.down('Shift'); await p.keyboard.down('w'); const over = await G(() => { let north = false; for (let z = 5; z > 0.6; z -= 0.4) { __me.game.place(0, 7.4, 0.4, Math.PI); let j = false; for (let i = 0; i < 45 && !__me.game.busy; i++) { const b = __me.game.body; __me.rig.state.yaw = Math.PI; if (!j && b.z < z) { j = true; dispatchEvent(new KeyboardEvent('keydown', { code: 'Space' })); } __me.tick(1 / 30); if (b.y < -0.5) break; north ||= b.grounded && b.z < -3.5; } dispatchEvent(new KeyboardEvent('keyup', { code: 'Space' })); } __me.game.place(0, 14, undefined, Math.PI); return north; }); await p.keyboard.up('w'); await p.keyboard.up('Shift'); await settle(); ok('jambatan separuh siap tidak boleh dilompat', !over); } const l = await bring(planks.find((q) => q.slot === sl)); assert.equal(l, 'Pasang papan'); ok(`papan slot ${sl} dipasang`, await G((k) => J().planks.includes(k), sl)); }
await shot('06-jambatan-siap'); await walk([[0, 0], [0, -9], [0, -17.5]]); ok('jambatan diseberangi', await G(() => __me.game.body.z < -17));

// Jurang nombor
await walk([[2.6, -18.2]]).catch(() => {}); await shot('07-jurang'); path5 = await G(() => __me.game.math.tiles.path); T = await G(() => { const { rows, cols } = __me.game.layout.TILES; return { rows, cols }; });
const bad = (path5[0] + 2) % 5; await walk([[T.cols[bad] * 0.9, -20.9]], { run: false });
await p.keyboard.down('Shift'); await p.keyboard.down('w'); ok('lari dan lompat laju tidak boleh melintasi batu salah', await G((c) => { const L = __me.game.layout, b = __me.game.body, key = (t) => dispatchEvent(new KeyboardEvent(t, { code: 'Space' })), row = L.TILES.rows[0]; let min = 9, landed = false; for (let i = 0; i < 75 && !__me.game.busy; i++) { __me.rig.state.yaw = Math.atan2(L.TILES.cols[c] - b.x, b.z > row ? row - b.z : -9); if (b.grounded) { key('keyup'); key('keydown'); } __me.tick(1 / 30); landed ||= b.on?.x === L.TILES.cols[c]; if (b.grounded) min = Math.min(min, b.z); } key('keyup'); return landed && __me.game.busy && min > L.TILES.rows[1]; }, bad)); await p.keyboard.up('w'); await p.keyboard.up('Shift'); await settle();
await G(() => { __me.progress.state.stats.wrongTiles = 0; wait(110); }); await p.waitForTimeout(2200); await walk([[T.cols[bad] * 0.9, -20.9]], { run: false }); await hop(T.cols[bad], T.rows[0], { run: true }); await G(() => wait(50)); await settle(); ok('batu salah tenggelam dan pemain dipulihkan', await G(() => __me.game.body.y > -0.5 && __me.game.body.z > -22.6 && __me.progress.state.stats.wrongTiles === 1));
await walk([[T.cols[path5[0]] * 0.9, -20.9]], { run: false }); for (let r = 0; r < 5; r++) await step(r); await shot('08-tengah-jurang'); await hop(T.cols[path5[4]], -39.6, { run: true }); await walk([[0, -41]]); ok('jurang diseberangi', await G(() => J().tiles));

}
if (part === '2') { // mula terus dari utara jurang dengan simpanan rekaan
  await p.addInitScript(() => { if (!localStorage.getItem('math-explorer-v1')) localStorage.setItem('math-explorer-v1', JSON.stringify({ v: 1, xp: 300, coins: 30, worlds: { jungle: { seed: 77, journal: true, planks: [2, 3, 4], tiles: true, fragments: ['f1', 'f2'], areas: ['camp', 'bridge', 'gully'], missions: ['journal', 'bridge', 'gully'], pos: { x: 0, z: -41, yaw: Math.PI } } } })); });
  await open(); await p.click('[data-a=continue]'); await G(() => wait(8)); path5 = await G(() => __me.game.math.tiles.path); T = await G(() => { const { rows, cols } = __me.game.layout.TILES; return { rows, cols }; });
}
if (part !== '1') {
// Pintu kuil: jawapan salah dahulu, kemudian betul
await walk([[0, -44]]); await shot('09-kuil'); await walk([[0, -46.4]], { run: false }); await E(); await p.waitForTimeout(900); ok('dail pintu dibuka', await G(() => __me.challenges.isOpen()));
const solve = (t) => { const m = t.match(/(\d+)\s*([×÷+\-−])\s*(\d+)/), [a, o, c] = [+m[1], m[2], +m[3]]; return o === '×' ? a * c : o === '÷' ? a / c : o === '+' ? a + c : a - c; };
const ans = solve(await p.innerText('.ch-root')); await G(() => __me.render()); if (SHOT) await p.screenshot({ path: `${SHOT}/10-dail.png` });
await p.keyboard.type(String(ans === 11 ? 12 : 11).padStart(String(ans).length, '0')); await p.keyboard.press('Enter'); await p.waitForTimeout(1600); ok('jawapan salah boleh dicuba semula', await G(() => __me.challenges.isOpen() && !J().door));
await p.keyboard.type(String(ans).padStart(2, '0')); await p.keyboard.press('Enter'); await p.waitForFunction('!__me.challenges.isOpen()', null, { timeout: 9000 }); await G(() => wait(120)); ok('pintu terbuka dengan jawapan betul', await G(() => J().door)); await shot('11-pintu');
await walk([[0, -50], [0, -57.8]]); await shot('12-kamar'); assert.match(await E() || '', /Mata Rimba/); ok('artifak diambil', await G(() => J().artifact)); await G(() => wait(200)); await p.waitForTimeout(400); ok('paparan tamat muncul', await G(() => __me.ui.panelOpen === 'ending')); await shot('13-tamat'); await p.keyboard.press('Escape'); await p.waitForTimeout(200);

// Kembali: tebing, gua rahsia, peti harta
await walk([[-3, -58.5], [-5, -62], [-3, -62.5], [3, -62.5], [5, -62], [3, -58.5]]); await walk([[0, -50], [0, -41], [T.cols[path5[4]] * 0.9, -39.2]]); for (let r = 4; r >= 0; r--) await step(r); await hop(T.cols[path5[0]], -20.6, { run: true }); ok('boleh pulang merentas jurang', await G(() => __me.game.body.z > -22));
await walk([[0, -15.5], [10, -13.3], [24, -14], [38, -17], [51, -17]]); await shot('14-tebing'); await walk([[52, -17]]).catch(() => {}); await p.keyboard.down('w'); await G(() => { __me.rig.state.yaw = Math.PI / 2; wait(190); }); await p.keyboard.up('w'); ok('tebing dipanjat', await G(() => __me.game.body.y > 8)); await walk([[58, -15], [60, -14], [62, -15], [60, -14], [58, -15], [56.5, -17.5], [56.5, -21], [57.5, -24], [60, -24]]); ok('cebisan 3', await G(() => J().fragments.length === 3)); await walk([[62, -34]]); await shot('15-puncak');
await walk([[60, -26], [56.4, -17]]); ok('boleh turun dari tebing', /Turun/.test(await E())); await p.keyboard.down('s'); await G(() => { __me.rig.state.yaw = Math.PI / 2; for (let i = 0; i < 200 && __me.game.body.climb; i++) __me.tick(1 / 30); }); await p.keyboard.up('s'); await walk([[50.5, -15], [51, 0], [52.3, 4]]); await shot('16-air-terjun'); await walk([[52.3, 7.2], [57, 7.2], [64.6, 7.2]], { run: false }); ok('gua rahsia dan kristal', await G(() => J().areas.includes('cave') && J().crystals.includes('k5'))); await shot('17-gua');
await walk([[57, 7.2], [52.3, 7], [51, 0], [50.5, -15], [24, -14], [0, -12.5], [-22, -8], [-38, -9.4], [-46, -8.5]]); await G(() => wait(60)); await shot('18-peti'); await walk([[-46, -9.6]], { run: false }).catch(() => {}); assert.match(await E() || '', /peti/); await p.waitForTimeout(900);
const targets = await G(() => [...document.querySelectorAll('.ch-lock')].map((l) => +l.innerText.match(/\d+/)[0])); if (SHOT) await p.screenshot({ path: `${SHOT}/19-kunci.png` });
for (const n of targets) { let a = 2; while (n % a || n / a > 12) a++; for (const g of [a, n / a]) { await p.locator('.ch-cog').nth(g - 2).click(); await p.waitForTimeout(500); } await p.waitForTimeout(1400); }
await p.waitForFunction('!__me.challenges.isOpen()', null, { timeout: 9000 }); await G(() => wait(60)); ok('peti harta dibuka dengan gear', await G(() => J().chest)); await shot('20-harta');
await walk([[-52, -14], [-62, -20]]).catch(async () => walk([[-55, -8], [-62, -20]])); ok('kristal hutan barat', await G(() => J().crystals.includes('k3')));

// Simpanan: muat semula dan Continue
const before = await G(() => { __me.game.savePos(); return JSON.stringify([__me.progress.state.coins, __me.progress.state.xp, J().planks, J().chest]); }); await open(); await p.click('[data-a=continue]'); await G(() => wait(10)); ok('Continue memulihkan kemajuan', before === await G(() => JSON.stringify([__me.progress.state.coins, __me.progress.state.xp, J().planks, J().chest])) && await G(() => __me.game.body.x < -40));
for (const [k, n] of [['b', 'backpack'], ['m', 'missions'], ['l', 'map'], ['Escape', 'pause']]) { await p.keyboard.press(k); await p.waitForTimeout(350); ok('panel ' + n, await G((n) => __me.ui.panelOpen === n, n)); if (SHOT) await p.screenshot({ path: `${SHOT}/panel-${n}.png` }); await p.keyboard.press('Escape'); }

// Siapkan semuanya: setiap syiling, kristal, kawasan dan kesepuluh misi, dengan berjalan dan melompat sahaja
const C = await G(() => __me.game.layout.COINS.map((c) => [c.x, c.z])), coins = (a, z) => walk(C.slice(a, z));
await walk([[-46, -7.5]]); await coins(21, 27).catch(async () => { throw new Error('denai barat ' + await at()); });
await coins(27, 33); await walk([[51, -14]]); await coins(36, 40); await walk([[52.3, 4], [52.3, 7.2]]); await coins(40, 43); await walk([[52.3, 7], [51, 0], [50, -13], [24, -14], [0, -12], [0, -9]]);
await coins(17, 21).catch(() => {}); await walk([[0, 13], [0, 17], [-1.5, 27]]); await walk(C.slice(0, 5).reverse()); await walk([[0, 40]]); await coins(5, 10); await walk([[-34, 38.8]]); await walk([[-45, 42]]); await coins(43, 46); await walk([[-58, 38]]); ok('kristal hutan selatan', await G(() => J().crystals.includes('k1')));
await walk([[-52, 45], [-40, 41], [-28, 39.5], [0, 42]]); await coins(10, 14); await walk([[26.5, 41.3]]); for (const [x, z] of [[29.2, 40.2], [30.6, 43.4], [34.2, 43.9], [34, 38.6]]) { await hop(x, z, { run: true }); if (x !== 34) await walk([[x, z]], { run: false }); } await walk([[34, 36.6]]);
const left = await G(() => { const L = __me.game.layout, j = J(); return { misi: __me.progress.missions('jungle').filter((m) => !m.done).map((m) => m.id), syiling: L.COINS.filter((c) => !j.coins.includes(c.id)).map((c) => c.id), lencana: __me.progress.badges().filter((q) => !q.done).map((q) => q.id), peratus: __me.progress.worlds()[0].percent }; }); log(JSON.stringify(left));
ok('100%: kesepuluh misi siap', !left.misi.length && left.peratus === 100); ok('setiap syiling boleh dikutip', !left.syiling.length);
}
log(await G(() => JSON.stringify({ level: __me.progress.level(), coins: __me.progress.state.coins, side: __me.progress.missions('jungle').filter((m) => !m.done).map((m) => [m.id, m.progress]) })));
assert.deepEqual(errors, []); log(`\n${done.length} semakan lulus, 0 ralat konsol`); await b.close(); s.close(); process.exit(0);
