// Gelung utama: dunia, pergerakan, kamera orang ketiga, pertempuran matematik, boss, misi dan simpanan.
import * as THREE from '../vendor/three.module.min.js';
import { WORLDS, ENEMIES, BOSSES, PLAYER as P } from './config.js';
import { WorldKit } from './kit.js';
import { Ninja } from './ninja.js';
import { createEnemy, createBoss } from './enemies.js';
import { FX } from './fx.js';
import { audio } from './audio.js';
import { makeQuestion } from './math.js';
import * as Save from './save.js';
import { UI } from './ui.js';
import { Input } from './input.js';
import * as W1 from './world1.js'; import * as W2 from './world2.js'; import * as W3 from './world3.js'; import * as W4 from './world4.js';

const BUILD = [W1, W2, W3, W4];
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const angDiff = (a, b) => { let d = (a - b) % (Math.PI * 2); if (d > Math.PI) d -= Math.PI * 2; if (d < -Math.PI) d += Math.PI * 2; return d; };
const damp = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt));
const ENGAGE = 6.5, LEAVE = 12, BOSS_ENGAGE = 15;

const canvas = document.getElementById('game'), uiRoot = document.getElementById('ui');
const ui = new UI(uiRoot), input = new Input(canvas, uiRoot);
let state = Save.load();

// ---------- pelukis, cahaya, langit ----------
let renderer; const NO3D = 'Browser ini tidak dapat memaparkan 3D. Cuba Safari atau Chrome terkini.';
try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' }); } catch (e) { ui.loading(.5, NO3D); throw e; }
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.shadowMap.type = THREE.PCFShadowMap;
const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(62, 1, 0.1, 700);
const hemi = new THREE.HemisphereLight(), sun = new THREE.DirectionalLight();
sun.shadow.mapSize.set(1024, 1024); Object.assign(sun.shadow.camera, { left: -19, right: 19, top: 19, bottom: -19, near: 1, far: 130 }); sun.shadow.normalBias = .05; sun.shadow.bias = -.0006;
const sunDir = V(0, 1, 0);
const sky = new THREE.Mesh(new THREE.SphereGeometry(420, 32, 20), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false,
  uniforms: { a: { value: new THREE.Color() }, b: { value: new THREE.Color() }, d: { value: new THREE.Color() }, s: { value: new THREE.Color() }, v: { value: sunDir }, z: { value: 0 }, st: { value: 0 } },
  vertexShader: 'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader: `varying vec3 p;uniform vec3 a,b,d,s,v;uniform float z,st;float h3(vec3 q){return fract(sin(dot(q,vec3(127.1,311.7,74.7)))*43758.5453);}
  void main(){vec3 n=normalize(p);float h=n.y;vec3 c=mix(d,b,smoothstep(0.,.18,h));c=mix(c,a,smoothstep(.12,.75,h));float k=max(0.,dot(n,v));
  if(z>0.)c+=s*(smoothstep(1.-z*z,1.-z*z*.6,k)+.35*pow(k,24.)+.18*pow(k,5.));
  if(st>0.){vec3 g=n*90.;vec3 i=floor(g);float r=h3(i);c+=step(.985,r)*smoothstep(.45,.1,length(fract(g)-.5))*smoothstep(.05,.3,h)*(r-.98)*45.;}
  gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  }` }));
sky.renderOrder = -10; sky.frustumCulled = false;
scene.add(hemi, sun, sun.target, sky);

const fx = new FX(scene), ninja = new Ninja(); scene.add(ninja.group);
fx.trail((a, b) => ninja.blade(a, b));
fx.ground = (x, z) => W ? W.kit.ground(x, z) : 0;

let ratio = 1;
function quality() {
  const cap = state.low ? 1.1 : 1.75; ratio = Math.min(devicePixelRatio || 1, cap); renderer.shadowMap.enabled = !state.low; sun.castShadow = !state.low;
  scene.traverse(o => { if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach(m => m.needsUpdate = true); }); resize();
}
let vw = 0, vh = 0;
function resize() {
  vw = innerWidth; vh = innerHeight; renderer.setPixelRatio(ratio); renderer.setSize(vw, vh, false);
  camera.aspect = vw / vh; camera.fov = vw < vh ? 70 : 60; camera.updateProjectionMatrix();
  if (W?.kit.glowMat) W.kit.glowMat.uniforms.uH.value = vh * ratio;
  if (mode === 'pause' && W) { camera.clearViewOffset(); render(); } // setSize mengosongkan kanvas
}
addEventListener('resize', resize); addEventListener('orientationchange', () => setTimeout(resize, 250));

// ---------- keadaan permainan ----------
let W = null;            // {id, layout, kit, view, barriers, foes, area, boss}
let mode = 'load';       // load | title | play | pause | over
let T = 0, slow = 0, shake = 0;
const p = { pos: V(), vel: V(), vy: 0, yaw: Math.PI, grounded: true, coyote: 0, hp: 100, inv: 0, dashT: 0, dashCd: 0, dashDir: V(), safe: V(), step: 0, combo: 0, chain: 0, chainT: 0, lunge: null, knock: V() };
const cam = { yaw: 0, pitch: .24, dist: 5.6, pos: V(), look: V(), free: 0, shift: 0 };
const run = { right: 0, wrong: 0, coins: 0, score: 0 };
const B = { foe: null, q: null, wait: 0, lock: false, atkT: 9, rings: [], timer: null, limit: 0, told: false }; // pertempuran semasa
const timers = []; const after = (t, f) => timers.push({ t, f });
const _a = V(), _b = V(), _c = V();

// syiling untuk dikutip di sepanjang laluan
const coinGeo = new THREE.CylinderGeometry(.26, .26, .07, 14).rotateX(Math.PI / 2), coinMat = new THREE.MeshLambertMaterial({ color: 0xffc233, emissive: 0x8a5200 });
let coinMesh = null, coinList = []; const _m = new THREE.Object3D();

const tick = () => new Promise(r => requestAnimationFrame(() => setTimeout(r, 0)));

async function loadWorld(id, area = 0) {
  mode = 'load'; input.enabled = false; endBattle(true); timers.length = 0;
  const L = WORLDS[id - 1]; ui.loading(.15, 'Menuju ' + L.nama); await tick(); await tick();
  unloadWorld();
  const mod = BUILD[id - 1], kit = new WorldKit(L, { ...mod.OPTS, low: state.low }); ui.loading(.35, 'Menanam ' + L.nama); await tick();
  const view = mod.build(kit, L); ui.loading(.7, 'Menyusun dunia'); await tick(); kit.finish(); scene.add(kit.root);
  const e = view.env, u = sky.material.uniforms; u.a.value.set(e.sky.top); u.b.value.set(e.sky.mid); u.d.value.set(e.sky.bottom); u.s.value.set(e.sky.sun ?? 0xffffff); u.z.value = e.sky.sunSize || 0; u.st.value = e.sky.stars ? 1 : 0;
  scene.fog = new THREE.Fog(e.fog.color, e.fog.near, e.fog.far); scene.background = new THREE.Color(e.fog.color); sunDir.set(...e.sunDir).normalize();
  hemi.color.set(e.hemiSky); hemi.groundColor.set(e.hemiGround); hemi.intensity = e.hemiIntensity; sun.color.set(e.sunColor); sun.intensity = e.sunIntensity; renderer.toneMappingExposure = e.exposure ?? 1.1;
  fx.setAmbient(e.particles, state.low);
  W = { id, layout: L, kit, view, barriers: [], foes: [], area, boss: null }; spawnCoins(); resetArea(area, true); resize();
  ui.loading(.9, 'Menghunus pedang'); await tick();
  renderer.compile(scene, camera); if (!window.__manual) render(); ui.loading(1);
}
function unloadWorld() { fx.clear(); if (!W) return; for (const f of W.foes) { f.m.group.removeFromParent(); f.m.dispose(); } W.kit.dispose(); if (coinMesh) { coinMesh.removeFromParent(); coinMesh.dispose(); coinMesh = null; } W = null; }

function spawnCoins() {
  const k = W.kit, L = W.layout; coinList = []; const put = (x, z) => { if (k.sd(x, z) > -.8) return; _a.set(x, k.ground(x, z), z); if (L.river && Math.abs(z - L.river.z) < 9 && Math.abs(x - L.bridge.x) > L.bridge.w / 2 - .5) return; const g = _a.y; if (k.resolve(_a, .5)) return; coinList.push({ x, y: g + .75, z, on: true }); };
  for (let i = 1; i < L.path.length; i++) { const [ax, az] = L.path[i - 1], [bx, bz] = L.path[i], l = Math.hypot(bx - ax, bz - az), side = i % 2 ? 1 : -1; for (let j = 0; j < 4; j++) { const t = .3 + j * 2 / l, o = side * (1 + Math.sin(j) * .8); put(ax + (bx - ax) * t - (bz - az) / l * o, az + (bz - az) * t + (bx - ax) / l * o); } }
  for (const a of L.areas) if (!a.boss) for (let j = 0; j < 6; j++) { const g = j / 6 * 6.283 + a.x; put(a.x + Math.cos(g) * a.r * .72, a.z + Math.sin(g) * a.r * .72); }
  coinMesh = new THREE.InstancedMesh(coinGeo, coinMat, coinList.length); coinMesh.frustumCulled = false; scene.add(coinMesh);
}

const spawnPoint = i => { const L = W.layout; if (!i) return { x: L.start.x, z: L.start.z + 3, yaw: 0 }; const g = L.gates[i - 1], a = L.areas[i], dx = a.x - g.x, dz = a.z - g.z, l = Math.hypot(dx, dz); return { x: g.x + dx / l * 5, z: g.z + dz / l * 5, yaw: Math.atan2(-dx, -dz) }; };

// Letak semula pemain & musuh mulai kawasan `area` (kawasan terdahulu dianggap selesai)
function resetArea(area, full) {
  const k = W.kit, L = W.layout; endBattle(true); timers.length = 0; fx.clear(); W.barriers = []; W.area = area; W.done = false;
  for (const f of W.foes) { f.m.group.removeFromParent(); f.m.dispose(); } W.foes = []; W.boss = null;
  L.gates.forEach((g, i) => { const shut = i >= area; k.gates[i].on = shut; W.barriers[i] = shut ? fx.barrier(g.x, g.z, g.rot, 6.4, W.id === 3 ? 0x6cc3e8 : 0xe5482d) : null; if (shut) W.barriers[i].mesh.position.y += Math.max(0, k.ground(g.x, g.z)); });
  L.areas.forEach((a, i) => { if (i < area) return; if (a.boss) addFoe(a.boss, a.x, a.z - 2, i, true); else a.enemies.forEach(([t, x, z]) => addFoe(t, x, z, i, false)); });
  const s = spawnPoint(area); p.pos.set(s.x, 0, s.z); k.resolve(p.pos, P.radius); p.pos.y = k.ground(p.pos.x, p.pos.z); p.safe.copy(p.pos); p.vel.set(0, 0, 0); p.knock.set(0, 0, 0); p.vy = 0; p.yaw = s.yaw + Math.PI; p.lunge = null; p.inv = 0; p.dashT = p.dashCd = 0;
  cam.yaw = s.yaw; cam.pitch = .24; ninja.reset(); p.combo = 0; p.hp = Save.maxHP(state); ninja.group.position.copy(p.pos); ninja.group.rotation.y = p.yaw; cam.pos.set(0, -999, 0);
  if (full) Object.assign(run, { right: 0, wrong: 0, coins: 0, score: 0 }); syncHUD(); mission();
}
function addFoe(type, x, z, area, boss) {
  const m = boss ? createBoss(type) : createEnemy(type), d = boss ? BOSSES[type] : ENEMIES[type], y = W.kit.ground(x, z);
  m.group.position.set(x, y, z); m.group.rotation.y = 0; scene.add(m.group); if (state.low) m.group.traverse(o => o.castShadow = false);
  const f = { m, d, type, area, boss, hp: d.hp, max: d.hp, home: V(x, y, z), yaw: 0, speed: 0, dead: false, phase: 1, chip: 0, idle: Math.random() * 5, wind: false, met: false }; W.foes.push(f); if (boss) W.boss = f; return f;
}

// ---------- paparan ----------
function syncHUD() { ui.hp(p.hp, Save.maxHP(state)); ui.xp(state.xp, Save.xpNeed(state.level), state.level); ui.coins(state.coins); ui.score(state.score); ui.combo(p.combo); ninja.setTint?.(state.level); }
const alive = i => W.foes.filter(f => f.area === i && !f.dead);
function mission() {
  const a = W.layout.areas[W.area], n = alive(W.area).length;
  if (a.boss) ui.mission('Tewaskan ' + BOSSES[a.boss].nama, a.name); else ui.mission(`Kalahkan ${n} musuh di ${a.name}`, `${W.layout.nama}, kawasan ${W.area + 1} daripada 4`);
}
function addScore(n) { state.score += n; run.score += n; }
function addCoins(n) { state.coins += n; run.coins += n; }
const persist = () => Save.save(state);

// ---------- pertempuran ----------
function clearRings() { B.rings.length = 0; fx.clearRings(); }
const facing = (f) => Math.atan2(p.pos.x - f.m.group.position.x, p.pos.z - f.m.group.position.z);
const foeDist = f => Math.hypot(p.pos.x - f.m.group.position.x, p.pos.z - f.m.group.position.z);
function tier() { const base = 1 + W.area + (B.foe?.boss ? B.foe.phase - 1 : 0); return clamp(base + (state.level >= 4 + W.id * 5 ? 1 : 0), 1, 5); }

function engage(f) {
  B.foe = f; B.wait = f.boss ? 2.2 : .45; B.lock = true; B.q = null; B.atkT = f.boss ? 10 : 11; f.chip = f.max * .1; cam.free = 0;
  showFoe(); f.m.play('taunt');
  if (f.boss) audio.music('boss');
  if (f.boss && !f.met) { audio.sfx('bossRoar'); shake = .5; ui.banner(f.d.nama, 'Jawab dengan betul untuk menyerang', 2.4); }
  else if (!B.told && !state.stats.right) { B.told = true; ui.toast('Pilih jawapan yang betul untuk menebas', 'info'); }
  f.met = true;
}
function showFoe() { const f = B.foe; ui.enemy(f && { nama: f.d.nama, hp: Math.max(0, f.hp), max: f.max, boss: f.boss, phase: f.phase }); }
function endBattle(force) {
  const f = B.foe; B.foe = null; B.q = null; B.lock = false; B.timer = null; clearRings(); ui.question(null); ui.timer(null); ui.enemy(null);
  if (f && !f.dead) { f.wind = false; f.m.stop?.(); } if (f?.boss && !force && W) audio.music('w' + W.id);
}
function ask() {
  const f = B.foe, q = makeQuestion(W.id, tier()); B.q = q; B.lock = false; f.chip = f.max * .1;
  ui.question({ text: q.text, choices: q.choices, label: f.boss && f.phase > 1 ? `Cabaran fasa ${f.phase}` : WORLDS[W.id - 1].topic });
  B.limit = f.boss && f.phase > 1 ? (f.phase === 2 ? 30 : 24) : 0; B.timer = B.limit || null; ui.timer(B.limit ? 1 : null); input.take('answer');
}
function answer(i) {
  if (mode !== 'play' || !B.q || B.lock || !B.foe) return;
  const q = B.q, ok = i === q.correct, s = state.stats, w = s.byWorld[W.id]; B.lock = true; B.timer = null; ui.timer(null); ui.answerResult(i, q.correct, q.explain);
  s[ok ? 'right' : 'wrong']++; w[ok ? 'right' : 'wrong']++; run[ok ? 'right' : 'wrong']++;
  if (ok) correct(); else wrong(i < 0);
}
function correct() {
  const f = B.foe; p.combo++; state.bestCombo = Math.max(state.bestCombo, p.combo); addScore(100 + 20 * Math.min(p.combo - 1, 10)); ui.combo(p.combo); ui.score(state.score); audio.sfx('correct'); if (p.combo > 1) audio.sfx('combo', p.combo);
  if (f.wind) { f.wind = false; f.m.stop?.(); clearRings(); } B.atkT = Math.max(B.atkT, 5);
  const big = p.combo % 5 === 0, dmg = Math.round(Save.attackPower(state) * (1 + Math.min(p.combo - 1, 10) * .06) * (big ? 1.8 : 1));
  if (big) ui.toast(`Kombo ${p.combo}! Serangan Naga`, 'good');
  // meluru ke jarak tebasan kemudian menetak
  const g = f.m.group.position, d = foeDist(f), want = f.m.radius + 1.25; _a.set(p.pos.x - g.x, 0, p.pos.z - g.z).normalize();
  p.yaw = Math.atan2(-_a.x, -_a.z); p.inv = 1.4; p.dashT = 0; p.vel.set(0, 0, 0); p.knock.set(0, 0, 0);
  p.lunge = d > want ? { from: p.pos.clone(), to: V(g.x + _a.x * want, 0, g.z + _a.z * want), t: 0, dur: clamp(d * .035, .1, .3) } : null; if (p.lunge) { audio.sfx('dash'); fx.dust(p.pos, 6); }
  after(p.lunge ? p.lunge.dur * .7 : 0, () => { p.chain = p.chain % 3 + 1; ninja.play(big ? 'super' : 'attack' + p.chain, { onHit: () => strike(f, dmg, big) }); audio.sfx('slash'); });
}
function strike(f, dmg, big) {
  if (!W || f.dead) return; const g = f.m.group.position; f.hp -= dmg; slow = big ? .12 : .07; shake = Math.max(shake, big ? .55 : .3);
  _b.set(p.pos.x, p.pos.y + 1.1, p.pos.z); fx.slash(_b, p.yaw, big ? 0xffc23c : 0xff4630, (big ? 1.7 : 1.25) * (p.chain % 2 ? 1 : -1), p.chain === 3 ? 1.1 : p.chain === 2 ? -.3 : .35);
  _c.set(g.x + (p.pos.x - g.x) * .3, g.y + Math.min(f.m.height * .55, 2.2), g.z + (p.pos.z - g.z) * .3); fx.hit(_c, big ? 0xffc23c : 0xffb060); fx.text(_c.clone().setY(g.y + Math.min(f.m.height, 3.6)), '-' + dmg, big ? 0xffc23c : 0xffffff, big ? 1.6 : 1.2);
  if (big) fx.shockwave(g, 4, 0xffa030); audio.sfx('hit'); f.m.flash(0xffffff, .14); showFoe();
  if (f.hp <= 0) return kill(f);
  const ph = f.boss ? (f.hp < f.max / 3 ? 3 : f.hp < f.max * 2 / 3 ? 2 : 1) : 1;
  if (ph > f.phase) { f.phase = ph; const mh = Save.maxHP(state); p.hp = Math.min(mh, p.hp + Math.round(mh * .3)); fx.heal(p.pos); ui.hp(p.hp, mh); f.m.setPhase(ph); f.m.play('phase'); audio.sfx('bossRoar'); shake = .8; fx.shockwave(g, 9, f.d.color); ui.banner(ph === 2 ? 'Fasa 2' : 'Fasa terakhir', ph === 2 ? 'Soalan kini bermasa' : `${f.d.nama} mengamuk`, 2); showFoe(); knock(5); B.wait = 2.1; B.atkT = 4; }
  else { f.m.play('hit'); B.wait = .75; } B.q = null; B.next = true;
}
function wrong(timeout) {
  const f = B.foe; p.combo = 0; ui.combo(0); audio.sfx('wrong'); if (timeout) ui.toast('Masa tamat', 'bad'); f.wind = false; clearRings(); B.atkT = Math.max(B.atkT, 5);
  let done = false; const land = () => { if (done || B.foe !== f) return; done = true; const g = f.m.group.position; if (foeDist(f) > f.m.radius + 2.6) { f.m.origin ? f.m.origin(_a) : _a.copy(g).setY(g.y + 1.4); _b.copy(p.pos).setY(p.pos.y + 1); fx.projectile(_a.clone(), _b.clone(), .28, f.d.color, () => hurt(f.d.atk, g, true)); } else hurt(f.d.atk, g, true); };
  f.lunge = !f.boss; if (!f.m.play('attack', { onHit: land, onEnd: () => { land(); f.lunge = false; } })) land();
  B.q = null; B.wait = 1.5; B.next = true;
}
function hurt(raw, from, sure) {
  if (mode !== 'play' || W.done || (!sure && (p.inv > 0 || p.dashT > 0))) return false;
  const d = Save.damageTaken(state, raw); p.hp -= d; p.inv = .9; ui.hp(p.hp, Save.maxHP(state)); ui.hurt(); audio.sfx('hurt'); shake = Math.max(shake, .45); ninja.flash(0xff3020, .16); fx.text(_c.copy(p.pos).setY(p.pos.y + 2), '-' + d, 0xff5a40, 1.1); fx.hit(_c.setY(p.pos.y + 1.1), 0xff5030);
  if (from) { p.knock.set(p.pos.x - from.x, 0, p.pos.z - from.z).normalize().multiplyScalar(7); }
  try { navigator.vibrate?.(60); } catch {}
  if (p.hp <= 0) die(); else ninja.play('hit'); return true;
}
function knock(v) { const g = B.foe.m.group.position; p.knock.set(p.pos.x - g.x, 0, p.pos.z - g.z).normalize().multiplyScalar(v * 2); }
function die() {
  p.hp = 0; ui.hp(0, Save.maxHP(state)); W.done = true; ninja.play('die'); audio.sfx('lose'); audio.music(null); endBattle(true); input.enabled = false; persist();
  after(1.7, () => { mode = 'over'; ui.gameover({ state, text: Save.save(state) ? undefined : 'Browser ini menyekat simpanan, jadi kemajuan hilang jika halaman ditutup.', score: state.score, right: run.right, wrong: run.wrong, coins: run.coins, level: state.level, bestCombo: state.bestCombo }); });
}
function kill(f) {
  f.dead = true; f.hp = 0; const g = f.m.group.position, d = f.d, last = f.boss; endBattle(!last ? true : true); audio.sfx('die'); fx.coins(g, last ? 28 : 10); fx.shockwave(g, last ? 10 : 3, d.color); if (last) { slow = .5; shake = 1; }
  f.m.play('die', { onEnd: () => { fx.dust(g, 14); f.m.group.visible = false; } }); addCoins(d.coin); addScore(last ? 1000 : 250); fx.text(V(g.x, g.y + 1.6, g.z), `+${d.coin} syiling`, 0xffd050, 1); audio.sfx('coin'); gainXP(d.xp); syncHUD();
  if (last) return clearWorld();
  if (!alive(W.area).length) { const i = W.area; W.area++; if (state.world === W.id) state.area = Math.max(state.area, W.area); state.areas[W.id] = Math.max(state.areas[W.id], W.area); const h = Math.round(Save.maxHP(state) * .35);
    after(1, () => { if (!W.done) { p.hp = Math.min(Save.maxHP(state), p.hp + h); fx.heal(p.pos); } W.kit.gates[i].on = false; W.barriers[i]?.open(); W.barriers[i] = null; audio.sfx('gate'); ui.banner(W.layout.areas[i].name + ' selamat', 'Pintu gerbang terbuka', 2.2); syncHUD(); mission(); }); }
  else mission(); persist();
}
function gainXP(n) { const up = Save.addXP(state, n); if (up) { p.hp = Save.maxHP(state); after(.6, () => { audio.sfx('levelup'); fx.heal(p.pos); fx.shockwave(p.pos, 3, 0xffd050); ui.toast(`Naik ke Tahap ${state.level}! HP penuh, pedang makin tajam`, 'good'); }); } }
function clearWorld() {
  W.done = true; const id = W.id; if (!state.cleared.includes(id)) state.cleared.push(id); state.unlocked = Math.max(state.unlocked, Math.min(4, id + 1)); state.areas[id] = 0; state.world = [1, 2, 3, 4].find(i => !state.cleared.includes(i)) ?? Math.min(4, id + 1); state.area = state.areas[state.world]; persist(); audio.music(null);
  after(1.6, () => { audio.sfx('win'); ninja.play('victory'); });
  after(4, () => { mode = 'over'; input.enabled = false; const i = { world: id, nama: W.layout.nama, score: run.score, right: run.right, wrong: run.wrong, coins: run.coins, hasNext: id < 4, level: state.level, bestCombo: state.bestCombo }; id < 4 ? ui.cleared(i) : ui.ending({ ...i, score: state.score, right: state.stats.right, wrong: state.stats.wrong }); });
}

// Serangan musuh yang boleh dielak: bulatan merah di tanah, kemudian letupan
function telegraph(f) {
  const g = f.m.group.position; f.wind = true;
  if (!f.boss) { const r = 1.9, x = p.pos.x, z = p.pos.z; f.m.play('windup'); ring(x, z, r, 1.35, f.d.atk * .7, f.d.color); after(1.0, () => { if (f.wind && B.foe === f) f.m.play('attack'); }); after(1.5, () => f.wind = false); return; }
  ui.toast(f.d.special, 'bad'); audio.sfx('special'); const spots = [], n = 2 + f.phase, dx = p.pos.x - g.x, dz = p.pos.z - g.z, l = Math.hypot(dx, dz) || 1, a0 = Math.atan2(dx, dz);
  if (f.type === 'oniKing') { spots.push([p.pos.x, p.pos.z, 2.6, 0]); for (let i = 1; i < n; i++) { const a = a0 + i * 2.1; spots.push([p.pos.x + Math.sin(a) * 4.4, p.pos.z + Math.cos(a) * 4.4, 2.3, i * .22]); } }
  else if (f.type === 'shadowLord') { for (let i = 0; i < n + 2; i++) { const a = a0 + i * 2.4, r = i ? 2.4 + i * .5 : 0; spots.push([p.pos.x + Math.sin(a) * r, p.pos.z + Math.cos(a) * r, 1.7, i * .28]); } }
  else if (f.type === 'shogun') { for (const o of f.phase > 1 ? [0, -.55, .55] : [0]) for (let i = 1; i < 6; i++) { const a = a0 + o; spots.push([g.x + Math.sin(a) * i * 3, g.z + Math.cos(a) * i * 3, 1.8, i * .1]); } }
  else { const w = f.phase > 1 ? 2 : 1; for (let j = -w; j <= w; j++) for (let i = 1; i < 5; i++) { const a = a0 + j * .3; spots.push([g.x + Math.sin(a) * (2 + i * 3), g.z + Math.cos(a) * (2 + i * 3), 1.9, .12 * i + (j + w) * .14]); } }
  after(.35, () => { if (B.foe === f && f.wind) f.m.play('special'); }); after(2.4, () => f.wind = false);
  for (const [x, z, r, dl] of spots) if (W.kit.sd(x, z) < 1) after(dl, () => { if (B.foe === f && f.wind) ring(x, z, r, 1.45, f.d.atk * .75, f.d.color); });
}
function ring(x, z, r, dur, dmg, color) { const pos = V(x, W.kit.ground(x, z), z); fx.ring(pos, r, dur, 0xf0381c); B.rings.push({ pos, r, t: dur, dmg, color }); }

// ---------- pemain ----------
function movePlayer(dt) {
  const k = W.kit, L = W.layout, lx = input.x, ly = input.y, mag = Math.min(1, Math.hypot(lx, ly)), sn = Math.sin(cam.yaw), cs = Math.cos(cam.yaw);
  let dx = lx * cs - ly * sn, dz = -lx * sn - ly * cs; const inRiver = L.river && p.pos.y < -.75, dead = ninja.current === 'die', busy = p.lunge || (B.lock && ninja.busy) || dead;
  p.inv -= dt; p.dashCd -= dt; p.coyote = p.grounded ? .12 : p.coyote - dt; input.setCooldown('dash', clamp(p.dashCd / P.dashCd, 0, 1));
  if (p.lunge) { const q = p.lunge; q.t += dt / q.dur; const e = 1 - (1 - Math.min(1, q.t)) ** 2; p.pos.x = q.from.x + (q.to.x - q.from.x) * e; p.pos.z = q.from.z + (q.to.z - q.from.z) * e; if (q.t >= 1) p.lunge = null; }
  else {
    if (!busy && p.dashCd <= 0 && input.take('dash')) { p.dashT = P.dashTime; p.dashCd = P.dashCd; mag > .1 ? p.dashDir.set(dx, 0, dz).normalize() : p.dashDir.set(Math.sin(p.yaw), 0, Math.cos(p.yaw)); audio.sfx('dash'); fx.dust(p.pos, 7); }
    if (!busy && p.coyote > 0 && input.take('jump')) { p.vy = P.jump; p.grounded = false; p.coyote = 0; audio.sfx('jump'); fx.dust(p.pos, 4); }
    const fast = input.run && mag > .1, sp = busy ? 0 : (fast ? P.run : P.walk * Math.max(mag, .45)) * (inRiver ? .55 : 1) * (ninja.busy ? .55 : 1), on = mag > .1;
    const acc = p.grounded ? 13 : 5; p.vel.x = damp(p.vel.x, on ? dx / mag * sp : 0, acc, dt); p.vel.z = damp(p.vel.z, on ? dz / mag * sp : 0, acc, dt);
    let vx = p.vel.x + p.knock.x, vz = p.vel.z + p.knock.z; p.knock.multiplyScalar(Math.exp(-7 * dt)); if (p.dashT > 0) { p.dashT -= dt; vx = p.dashDir.x * P.dash; vz = p.dashDir.z * P.dash; p.vel.set(vx * .4, 0, vz * .4); if (p.vy < 0) p.vy = 0; }
    p.pos.x += vx * dt; p.pos.z += vz * dt;
    if (on && !busy) { const want = B.foe && !fast && p.dashT <= 0 ? null : Math.atan2(p.dashT > 0 ? p.dashDir.x : dx, p.dashT > 0 ? p.dashDir.z : dz); if (want !== null) p.yaw += angDiff(want, p.yaw) * (1 - Math.exp(-14 * dt)); }
    if (B.foe && !(on && fast) && p.dashT <= 0 && !dead) { const g = B.foe.m.group.position; p.yaw += angDiff(Math.atan2(g.x - p.pos.x, g.z - p.pos.z), p.yaw) * (1 - Math.exp(-10 * dt)); }
  }
  for (const f of W.foes) if (!f.dead) { const g = f.m.group.position, ex = p.pos.x - g.x, ez = p.pos.z - g.z, d = Math.hypot(ex, ez), m = f.m.radius + P.radius; if (d < m && d > .001 && p.pos.y < g.y + f.m.height) { p.pos.x = g.x + ex / d * m; p.pos.z = g.z + ez / d * m; } }
  k.resolve(p.pos, P.radius, P.height);
  // menegak
  const g = k.ground(p.pos.x, p.pos.z, p.pos.y); p.vy -= P.gravity * dt; let ny = p.pos.y + p.vy * dt; const was = p.grounded;
  if (ny <= g || (was && p.vy <= 0 && p.pos.y - g < .45)) { if (!was && p.vy < -5) { audio.sfx('land'); fx.dust(p.pos, 6); } ny = was ? damp(p.pos.y, g, 25, dt) : g; if (ny < g) ny = g; p.vy = 0; p.grounded = true; } else p.grounded = false;
  p.pos.y = ny;
  const sp = Math.hypot(p.vel.x, p.vel.z);
  if (p.grounded && p.pos.y > -.6 && Math.abs(p.pos.z - L.river.z) > 8) p.safe.copy(p.pos);
  if (L.river.hazard && p.pos.y < -.8 && Math.abs(p.pos.z - L.river.z) < 9 && !W.done) { p.inv = 0; p.dashT = 0; hurt(12, null, true); if (p.hp > 0) { p.pos.copy(p.safe); p.vel.set(0, 0, 0); p.vy = 0; ui.toast('Lava! Guna jambatan', 'bad'); } }
  if (p.grounded && sp > 5) { p.step += dt * sp; if (p.step > 3.4) { p.step = 0; fx.dust(p.pos, 1); } }
  ninja.group.position.copy(p.pos); ninja.group.rotation.y = p.yaw;
  ninja.update(dt, { speed: p.lunge ? 8 : sp, grounded: p.grounded, vy: p.vy, dashing: p.dashT > 0 || !!p.lunge, battle: !!B.foe }); fx.trailOn = ninja.swinging || p.dashT > 0;
}
function freeAttack() {
  if (ninja.busy || B.lock && B.foe && !B.next || !input.take('attack')) return; p.chain = p.chain % 3 + 1; audio.sfx('slash');
  ninja.play('attack' + p.chain, { onHit: () => {
    if (!W) return; const sx = Math.sin(p.yaw), sz = Math.cos(p.yaw); _b.set(p.pos.x, p.pos.y + 1.1, p.pos.z); fx.slash(_b, p.yaw, 0xffffff, .85 * (p.chain % 2 ? 1 : -1), p.chain === 3 ? 1.1 : .2);
    const inArc = (x, z, r) => { const ex = x - p.pos.x, ez = z - p.pos.z, d = Math.hypot(ex, ez); return d < 2.1 + r && (d < r + .8 || (ex * sx + ez * sz) / d > .25); };
    for (const b of W.kit.breakables) if (b.alive && inArc(b.x, b.z, b.r)) { b.alive = false; b.mesh.visible = false; b.col.on = false; audio.sfx('break'); _c.set(b.x, b.y + .5, b.z); fx.hit(_c, 0xc98f55); fx.dust(_c, 10); if (Math.random() < .3 && p.hp < Save.maxHP(state)) { p.hp = Math.min(Save.maxHP(state), p.hp + 12); fx.heal(p.pos); fx.text(_c, '+12 HP', 0x7be08a, .9); } else { const n = 2 + Math.floor(Math.random() * 3); addCoins(n); addScore(10); fx.coins(_c, n); fx.text(_c, '+' + n, 0xffd050, .9); audio.sfx('coin'); } syncHUD(); }
    for (const f of W.foes) { if (f.dead) continue; const g = f.m.group.position; if (!inArc(g.x, g.z, f.m.radius)) continue; _c.set(g.x + (p.pos.x - g.x) * .35, g.y + 1.2, g.z + (p.pos.z - g.z) * .35); fx.hit(_c, 0xffe0a0); audio.sfx('hit'); f.m.flash(0xffffff, .1); shake = Math.max(shake, .15);
      if (f.wind && !f.boss) { f.wind = false; clearRings(); f.m.play('hit'); ui.toast('Tangkis!', 'good'); slow = .1; addScore(50); ui.score(state.score); B.atkT = 9; }
      const d = Math.min(3, f.chip, f.hp - 1); if (d >= 1) { f.chip -= d; f.hp -= Math.floor(d); fx.text(_c, '-' + Math.floor(d), 0xd8d8d8, .7); showFoe(); } else if (B.foe === f && !B.lock) fx.text(_c, 'Jawab dahulu', 0xffd9a0, .7); }
  } });
}

// ---------- musuh ----------
function updateFoes(dt) {
  for (const f of W.foes) {
    if (f.dead) { f.m.update(dt, { speed: 0, battle: false }); continue; }
    const g = f.m.group.position, d = foeDist(f), here = f === B.foe; if (d > 75) { f.m.group.visible = false; continue; } f.m.group.visible = true;
    let tx = null, tz, sp = 0;
    if (here) { const want = f.m.radius + (f.boss ? 3.6 : 1.9); if (f.lunge) { if (d > f.m.radius + 1) { tx = p.pos.x; tz = p.pos.z; sp = 11; } } else if (!f.wind && !B.lock && !f.m.busy && d > want + .7) { tx = p.pos.x; tz = p.pos.z; sp = f.boss ? 2 : 2.4; } }
    else if (!B.foe && f.area === W.area && !f.boss && d < 13 && d > 3) { tx = p.pos.x; tz = p.pos.z; sp = 2.6; }
    else { f.idle -= dt; const h = Math.hypot(g.x - f.home.x, g.z - f.home.z); if (h > 3) { tx = f.home.x; tz = f.home.z; sp = 2; } else if (f.idle < 0 && !f.boss) { f.idle = 3 + Math.random() * 4; f.wx = f.home.x + Math.random() * 4 - 2; f.wz = f.home.z + Math.random() * 4 - 2; } if (tx === null && f.wx !== undefined && Math.hypot(f.wx - g.x, f.wz - g.z) > .4) { tx = f.wx; tz = f.wz; sp = 1; } }
    let want = here || d < 13 ? facing(f) : f.yaw; if (tx !== null) { const ex = tx - g.x, ez = tz - g.z, l = Math.hypot(ex, ez) || 1; g.x += ex / l * Math.min(l, sp * dt); g.z += ez / l * Math.min(l, sp * dt); W.kit.resolve(g, Math.min(f.m.radius, 1.5), 2); if (!here && d >= 13) want = Math.atan2(ex, ez); }
    f.speed = damp(f.speed, tx !== null ? sp : 0, 8, dt); if (!(f.wind && f.boss)) f.yaw += angDiff(want, f.yaw) * (1 - Math.exp(-6 * dt)); g.y = damp(g.y, W.kit.ground(g.x, g.z, g.y + .3), 15, dt); f.m.group.rotation.y = f.yaw; f.m.update(dt, { speed: f.speed, battle: here });
  }
}
function updateBattle(dt) {
  const f = B.foe;
  if (!f) { if (W.done) return; let best = null, bd = 1e9; for (const e of W.foes) { if (e.dead || e.area !== W.area) continue; const d = foeDist(e); if (d < (e.boss ? BOSS_ENGAGE : ENGAGE) + (e.boss ? 0 : 0) && d < bd && Math.abs(p.pos.y - e.m.group.position.y) < 4) { bd = d; best = e; } } if (best) engage(best); return; }
  if (foeDist(f) > (f.boss ? 60 : LEAVE)) { ui.toast('Kamu berundur', 'info'); endBattle(); return; }
  if (!B.q && (B.lock || B.next)) { B.wait -= dt; if (B.wait <= 0 && ninja.current !== 'super') { B.next = false; ask(); } }
  else if (B.q && !B.lock) {
    if (B.limit) { B.timer -= dt; ui.timer(clamp(B.timer / B.limit, 0, 1)); if (B.timer <= 0) { answer(-1); return; } }
    B.atkT -= dt; if (B.atkT <= 0 && !f.wind && !f.m.busy) { telegraph(f); B.atkT = f.boss ? 15 - f.phase * 2 : 11; }
  }
  for (let i = B.rings.length - 1; i >= 0; i--) { const r = B.rings[i]; r.t -= dt; if (r.t > 0) continue; B.rings.splice(i, 1); fx.shockwave(r.pos, r.r * 1.1, r.color); fx.dust(r.pos, 8); shake = Math.max(shake, .3); audio.sfx('land'); const dd = Math.hypot(p.pos.x - r.pos.x, p.pos.z - r.pos.z);
    if (dd < r.r + .2 && p.pos.y - r.pos.y < .9 && !B.lock) { if (!hurt(r.dmg, r.pos) && p.dashT > 0) { fx.text(_c.copy(p.pos).setY(p.pos.y + 2), 'Elak!', 0x9be8ff, 1); addScore(30); ui.score(state.score); } if (mode !== 'play' || W.done) return; } else if (dd < r.r + 1.6) fx.text(_c.copy(p.pos).setY(p.pos.y + 2), 'Elak!', 0x9be8ff, .9); }
}
function updateCoins(dt) {
  coinList.forEach((c, i) => { let s = 1; if (c.on) { const dx = p.pos.x - c.x, dz = p.pos.z - c.z, d = Math.hypot(dx, dz); if (d < 2.4 && mode === 'play') { const k = Math.min(1, dt * 9); c.x += dx * k; c.z += dz * k; c.y += (p.pos.y + 1 - c.y) * k; if (d < .7) { c.on = false; addCoins(1); ui.coins(state.coins); audio.sfx('coin'); } } if (d > 60) s = 0; } else s = 0; _m.position.set(c.x, c.y + Math.sin(T * 2.4 + i) * .1, c.z); _m.rotation.y = T * 2.6 + i * .4; _m.scale.setScalar(s); _m.updateMatrix(); coinMesh.setMatrixAt(i, _m.matrix); }); coinMesh.instanceMatrix.needsUpdate = true;
}

// ---------- kamera ----------
function updateCamera(dt) {
  const k = W.kit, port = vw < vh, f = B.foe;
  if (mode === 'title' || (mode === 'load')) { const a = Math.sin(T * .12) * .3 + .25; port ? camera.setViewOffset(vw, vh, 0, vh * .19, vw, vh) : camera.clearViewOffset(); _a.set(p.pos.x + Math.sin(a) * (port ? 6.4 : 4.6), p.pos.y + 1.05, p.pos.z + Math.cos(a) * (port ? 6.4 : 4.6)); camera.position.copy(_a); camera.lookAt(p.pos.x, p.pos.y + (port ? 1.5 : 1.25), p.pos.z); return; }
  const l = input.look(), sx = l.dx, sy = l.dy; if (Math.abs(sx) + Math.abs(sy) > .5) cam.free = 2; cam.free -= dt; cam.yaw -= sx * .0052; cam.pitch = clamp(cam.pitch + sy * .0036, -.12, .95);
  const sp = Math.hypot(p.vel.x, p.vel.z);
  if (cam.free <= 0) {
    if (f) { const g = f.m.group.position, d = foeDist(f), a = Math.atan2(-(g.x - p.pos.x), -(g.z - p.pos.z)); if (d > 1) cam.yaw += angDiff(a + (port ? .3 : .42), cam.yaw) * (1 - Math.exp(-3 * dt)); cam.pitch = damp(cam.pitch, f.boss ? .16 : .24, 2, dt); }
    else if (sp > 1) { const d = angDiff(Math.atan2(-p.vel.x, -p.vel.z), cam.yaw); if (Math.abs(d) < 2.3) cam.yaw += d * (1 - Math.exp(-(input.isTouch ? 1.5 : .9) * dt)); cam.pitch = damp(cam.pitch, .24, .8, dt); }
  }
  const want = (f?.boss ? 8.4 : f ? 6 : 5.6) + (port ? 1.1 : 0) + (sp > 6 ? .5 : 0), cp = Math.cos(cam.pitch), dx = Math.sin(cam.yaw) * cp, dy = Math.sin(cam.pitch), dz = Math.cos(cam.yaw) * cp;
  const snap = cam.pos.y < -900; _a.copy(p.pos); _a.y += 1.5; if (snap) cam.look.copy(_a); else { const q = 1 - Math.exp(-14 * dt); cam.look.x += (_a.x - cam.look.x) * q; cam.look.z += (_a.z - cam.look.z) * q; cam.look.y = damp(cam.look.y, _a.y, 8, dt); }
  let free = want; for (let s = .5; s <= want; s += .35) { const x = cam.look.x + dx * s, y = cam.look.y + dy * s, z = cam.look.z + dz * s; if (k.blocked(x, y, z, .2)) { free = Math.max(.7, s - .4); break; } }
  cam.dist = snap ? free : damp(cam.dist, free, free < cam.dist ? 16 : 3.5, dt); cam.pos.set(cam.look.x + dx * cam.dist, cam.look.y + dy * cam.dist, cam.look.z + dz * cam.dist); cam.pos.y = Math.max(cam.pos.y, k.ground(cam.pos.x, cam.pos.z, cam.pos.y) + .45);
  camera.position.copy(cam.pos); if (shake > .001) { const s = shake * shake * .35; camera.position.x += Math.sin(T * 91) * s; camera.position.y += Math.sin(T * 77 + 2) * s; } shake = Math.max(0, shake - dt * 1.6);
  _b.copy(cam.look); _b.x -= dx * 1.5; _b.z -= dz * 1.5; if (f?.boss) _b.y += .9; camera.lookAt(_b);
  // semasa soalan dipapar, turunkan babak supaya panel tidak menutup ninja
  cam.shift = damp(cam.shift, f ? (port ? .13 : .1) : 0, 4, dt); if (cam.shift > .002) camera.setViewOffset(vw, vh, 0, -vh * cam.shift, vw, vh); else camera.clearViewOffset();
}
function objective() {
  if (B.foe || W.done) return ui.objective(null); let t = null, bd = 1e9; for (const f of alive(W.area)) { const d = foeDist(f); if (d < bd) { bd = d; t = f.m.group.position; } } if (!t) return ui.objective(null);
  // ikut laluan: tuju titik laluan seterusnya jika sasaran jauh
  let x = t.x, z = t.z; if (bd > 25) { const q = W.layout.path; for (let i = 0; i < q.length; i++) if (q[i][1] < p.pos.z - 6 && q[i][1] > t.z) { x = q[i][0]; z = q[i][1]; break; } }
  const a = Math.atan2(-(x - p.pos.x), -(z - p.pos.z)); ui.objective(-angDiff(a, cam.yaw), bd);
}

// ---------- gelung ----------
function step(dt) {
  T += dt; if (!W) return;
  if (mode === 'play') {
    if (input.take('pause')) return pause(); const a = input.take('answer'); if (a >= 0) answer(a);
    let d = dt; if (slow > 0) { slow -= dt; d = dt * .12; }
    for (let i = timers.length - 1; i >= 0; i--) { const t = timers[i]; if (t && (t.t -= d) <= 0) { timers.splice(i, 1); t.f(); if (!W || mode !== 'play') break; } }
    if (!W) return; freeAttack(); movePlayer(d); updateFoes(d); updateBattle(d); updateCoins(d); fx.update(d, camera, p.pos); updateCamera(dt); objective();
  } else if (mode === 'title' || mode === 'over' || mode === 'load') { ninja.update(dt, { speed: 0, grounded: true, vy: 0, dashing: false, battle: false }); if (mode !== 'load') updateFoes(dt); updateCoins(dt); fx.trailOn = false; fx.update(dt, camera, p.pos); updateCamera(dt); }
  W?.view.update(dt, T, p.pos); if (W) W.kit.time.value = T;
}
function render() { sky.position.copy(camera.position); sun.target.position.copy(p.pos); sun.position.copy(p.pos).addScaledVector(sunDir, 70); renderer.render(scene, camera); }
let last = 0, slowT = 0, avg = 16;
function loop(now) {
  requestAnimationFrame(loop); if (window.__manual) return; const raw = now - last; last = now; const dt = Math.min(raw / 1000, .05); if (document.hidden || mode === 'pause') return; step(dt); if (W) render();
  // resolusi menyesuaikan diri jika telefon perlahan
  if (mode === 'play' && raw < 200) { avg += (raw - avg) * .05; slowT = avg > 38 ? slowT + raw : 0; if (slowT > 2500) { slowT = 0; if (ratio > 1) { ratio = Math.max(1, ratio - .25); resize(); } else if (sun.castShadow) sun.castShadow = false; } }
}

// ---------- menu ----------
function play() { mode = 'play'; ui.hud(true); input.enabled = true; syncHUD(); mission(); audio.unlock(); audio.music('w' + W.id); const a = W.layout.areas[W.area]; ui.banner(W.layout.name, a.name, 2.2); cam.pos.y = -999; }
function toTitle() { mode = 'title'; p.yaw = -.12; ninja.group.rotation.y = p.yaw; input.enabled = false; endBattle(true); timers.length = 0; ui.hud(false); ui.title(state); audio.music('title'); }
let pausedAt = 0;
function pause() { if (mode !== 'play' || W.done) return; mode = 'pause'; pausedAt = performance.now(); input.enabled = false; ui.pause(state); persist(); }
async function go(id, area) { audio.unlock(); if (mode === 'load') return; await loadWorld(id, area); state.world = id; state.area = state.areas[id] = area; persist(); play(); }
ui.on('start', () => { audio.unlock(); audio.sfx('click'); if (W?.id === state.world && W.area === state.area && !W.done) { play(); } else go(state.world, state.area); })
  .on('newgame', () => { const { muted, low } = state; state = Object.assign(Save.defaults(), { muted, low }); persist(); go(1, 0); })
  .on('world', id => { if (id <= state.unlocked) go(id, state.areas[id]); })
  .on('pause', pause).on('resume', () => { audio.unlock(); audio.sfx('click'); ui.pause(null); mode = 'play'; input.enabled = true; syncHUD(); showFoe(); })
  .on('restart', () => { ui.pause(null); resetArea(W.area); play(); }).on('retry', () => { ui.gameover(null); resetArea(W.area); play(); })
  .on('menu', async () => { ui.pause(null); ui.gameover(null); ui.cleared(null); ui.ending(null); persist(); await loadWorld(state.world, state.area); toTitle(); })
  .on('next', () => { ui.cleared(null); const n = Math.min(4, W.id + 1); go(n, state.areas[n]); }).on('answer', answer)
  .on('buy', id => { const h = Save.maxHP(state); if (Save.buy(state, id)) { p.hp += Save.maxHP(state) - h; audio.sfx('levelup'); persist(); syncHUD(); } else audio.sfx('wrong'); })
  .on('mute', () => { state.muted = !state.muted; audio.setMuted(state.muted); persist(); }).on('quality', () => { state.low = !state.low; quality(); fx.setAmbient(W.view.env.particles, state.low); render(); persist(); });
addEventListener('visibilitychange', () => { if (document.hidden) { pause(); persist(); } }); addEventListener('pagehide', persist);
// iOS menggantung bunyi selepas panggilan/Siri; hidupkan semula pada sentuhan seterusnya
for (const e of ['pointerup', 'keydown']) addEventListener(e, () => { if (mode === 'play') audio.unlock(); });
addEventListener('keydown', e => { if (mode === 'pause' && !e.repeat && (e.code === 'Escape' || e.code === 'KeyP') && performance.now() - pausedAt > 150) { ui._emit('resume'); input.take('pause'); } });
canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); persist(); let n = 9; try { n = +(sessionStorage.getItem('mn.gl') || 0); sessionStorage.setItem('mn.gl', n + 1); } catch {}
  if (n < 3) setTimeout(() => location.reload(), 400); else { mode = 'load'; ui.loading(.5, 'Telefon kehabisan memori grafik. Tutup tab lain, kemudian buka semula game ini.'); } });

audio.setMuted(state.muted); quality(); requestAnimationFrame(loop);
loadWorld(state.world, state.area).then(() => { toTitle(); window.READY = true; }).catch(e => { console.error(e); ui.loading(.5, NO3D); });
window.__game = { get W() { return W; }, get mode() { return mode; }, get state() { return state; }, p, B, cam, input, ui, step, render, renderer, camera, answer, go };
