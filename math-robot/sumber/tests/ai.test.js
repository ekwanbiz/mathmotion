// Ujian Musuhan tanpa GPU: model, kesan dan bunyi ditiru.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { registerHooks } from 'node:module';
import * as THREE from '../lib/three.js';
import { ARENA, MUSUH, JARAK_SOALAN } from '../js/config.js';

// Modul yang belum siap diganti supaya ujian ini boleh berdiri sendiri.
const ada = f => existsSync(new URL('../js/' + f, import.meta.url));
registerHooks({
  resolve(s, c, n) {
    if (s === './musuh-model.js' && !ada('musuh-model.js')) return { url: 'data:text/javascript,export const ciptaModelMusuh=null', shortCircuit: true };
    if (s === './fizik.js' && !ada('fizik.js')) return { url: 'data:text/javascript,export const gerakBadan=null,terhalang=null', shortCircuit: true };
    return n(s, c);
  },
});
const { Musuhan } = await import('../js/ai.js');
const fizikTiruan = {
  gerakBadan(b, dt, A) {
    b.pos.addScaledVector(b.vel, dt);
    if (b.pos.y <= 0) { b.pos.y = 0; b.vel.y = 0; b.diTanah = true; }
    for (const c of A.colliders) {
      const hx = c.sx / 2 + b.jejari, hz = c.sz / 2 + b.jejari, x = b.pos.x - c.x, z = b.pos.z - c.z;
      if (Math.abs(x) < hx && Math.abs(z) < hz) { if (hx - Math.abs(x) < hz - Math.abs(z)) b.pos.x = c.x + Math.sign(x) * hx; else b.pos.z = c.z + Math.sign(z) * hz; }
    }
    const d = Math.hypot(b.pos.x, b.pos.z), m = A.batas.r - b.jejari;
    if (d > m) { b.pos.x *= m / d; b.pos.z *= m / d; }
  },
  terhalang(a, b, C) {
    for (let i = 0; i <= 20; i++) {
      const x = a.x + (b.x - a.x) * i / 20, y = a.y + (b.y - a.y) * i / 20, z = a.z + (b.z - a.z) * i / 20;
      for (const c of C) if (Math.abs(x - c.x) < c.sx / 2 && Math.abs(z - c.z) < c.sz / 2 && y < c.y1 && y > c.y0) return true;
    }
    return false;
  },
};
function rngBenih(s) { return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }

function dunia({ benih = 7, colliders = [], kena } = {}) {
  const log = { kena: [], mati: [], main: [], amaran: [], laser: 0, buang: 0 };
  const scene = new THREE.Scene();
  const ciptaModel = jenis => {
    const group = new THREE.Group(), muzzle = new THREE.Object3D(), t = MUSUH[jenis].tinggi;
    muzzle.position.set(0, t * 0.6, MUSUH[jenis].jejari); group.add(muzzle);
    return { group, muzzle, tinggi: t, update() {}, main: a => log.main.push(a), amaran() {}, marah: b => { log.marah = b; }, dispose: () => log.buang++ };
  };
  const kesan = new Proxy({}, { get: (_, k) => (...a) => { if (k === 'amaran') log.amaran.push({ x: a[0].x, z: a[0].z, r: a[1], t: w.t }); if (k === 'laser') log.laser++; } });
  const p = { pos: new THREE.Vector3(), vel: new THREE.Vector3(), kebal: false, hidup: true, tenang: false, jejari: 0.7, tinggi: 2.3 };
  const w = { t: 0, log, scene, p, kebal: 0, A: { colliders, batas: { jenis: 'bulat', r: 28 } } };
  w.m = new Musuhan({ scene, kesan, bunyi: { main() {} }, ciptaModel, rng: rngBenih(benih), fizik: ada('fizik.js') ? null : fizikTiruan,
    padaKena: (n, e) => { log.kena.push({ n, e, t: w.t }); w.kebal = 0.5; kena?.(n, e); }, padaMati: e => log.mati.push(e) });
  w.jalan = (s, tiap) => {
    for (let i = 0, n = Math.round(s * 30); i < n; i++) {
      w.t += 1 / 30; w.kebal -= 1 / 30; p.kebal = w.kebal > 0; tiap?.();
      w.m.update(1 / 30, p, w.A);
    }
  };
  return w;
}
const jarak = (w, m) => Math.hypot(m.pos.x - w.p.pos.x, m.pos.z - w.p.pos.z);
const aktif = w => [...w.m.bolt, ...w.m.jatuhan, ...w.m.cincin].filter(x => x.aktif).length;

test('statistik ikut config dan pengganda arena', () => {
  const w = dunia(), m = w.m.keluarkan('warrior', { x: 5, z: 0 }, ARENA[3]);
  assert.equal(m.hpMaks, Math.round(MUSUH.warrior.hp * ARENA[3].hp)); assert.ok(Math.abs(m.rosak - MUSUH.warrior.rosak * ARENA[3].rosak) < 1e-9);
  assert.equal(m.mata, 200); assert.equal(m.syiling, 11); assert.equal(m.nama, 'Warrior Bot'); assert.equal(m.tinggi, 2.4);
});

for (const jenis of ['mini', 'warrior', 'heavy', 'titan']) {
  test(jenis + ': mendekat, menyerang, kekal dalam jarak soalan', () => {
    const w = dunia(), m = w.m.keluarkan(jenis, { x: 0, z: 20 }, {});
    let mula = null;
    w.jalan(20);
    let jauh = 0;
    w.jalan(40, () => { jauh = Math.max(jauh, jarak(w, m)); mula ??= w.log.kena[0]?.t; });
    assert.ok(jauh < JARAK_SOALAN, 'jarak maks ' + jauh);
    assert.ok(w.log.kena.length > 0);
    assert.ok(w.log.kena.every(k => k.n === m.rosak));
  });
  test(jenis + ': tidak menyerang 1.5 s pertama; amaran >= 0.7 s', () => {
    const w = dunia(), m = w.m.keluarkan(jenis, { x: 0, z: 4 }, {});
    m.cd = 0;
    let t0 = null, lepas = m.keadaan;
    w.jalan(30, () => {
      if (m.keadaan === 'amaran' && lepas !== 'amaran') { t0 = w.t; assert.ok(m.umur >= 1.49); assert.ok(m.T >= 0.7); }
      lepas = m.keadaan;
    });
    assert.ok(t0); assert.ok(w.log.kena[0].t >= 1.5 + 0.7);
  });
  test(jenis + ': kebal tidak terkena, mati berhenti menyerang', () => {
    const w = dunia(); w.m.keluarkan(jenis, { x: 0, z: 6 }, {});
    w.jalan(25, () => { w.p.kebal = true; });
    assert.equal(w.log.kena.length, 0);
    w.p.hidup = false; w.jalan(3); w.log.amaran.length = 0; w.jalan(10);
    assert.equal(w.log.kena.length, 0); assert.equal(w.log.amaran.length, 0); assert.equal(aktif(w), 0); assert.equal(w.m.token, null);
  });
}

// Pemain yang bertindak balas 0.35 s selepas amaran: berjalan 5.2 m/s atau melompat.
function elak(w, m) {
  const p = w.p;
  let bolt = null;
  p.vel.x = p.vel.z = 0;
  for (const b of w.m.bolt) if (b.aktif) bolt = b;
  let bahaya = null;
  for (const j of w.m.jatuhan) if (j.aktif && j.t > 0.35 && Math.hypot(p.pos.x - j.ke.x, p.pos.z - j.ke.z) < j.r + 0.6) bahaya = j.ke;
  if (m.aksi === 'tetak' && m.keadaan === 'amaran' && m.t > 0.35) bahaya = m.sasar;
  let x = 0, z = 0;
  if (bahaya) { x = p.pos.x - bahaya.x; z = p.pos.z - bahaya.z; if (Math.hypot(x, z) < 0.05) { x = -(m.pos.z - p.pos.z); z = m.pos.x - p.pos.x; } }
  else if (bolt || (m.aksi === 'tembak' && m.keadaan === 'serang')) { x = -(m.pos.z - p.pos.z); z = m.pos.x - p.pos.x; }
  else if (m.aksi === 'pancar' && (m.keadaan === 'serang' || (m.keadaan === 'amaran' && m.t > m.T - 0.35))) {
    const px = p.pos.x - m.pos.x, pz = p.pos.z - m.pos.z, s = px * Math.cos(m.sudut) - pz * Math.sin(m.sudut);
    if (Math.abs(s) < 1.7) { x = Math.cos(m.sudut) * (s < 0 ? -1 : 1); z = -Math.sin(m.sudut) * (s < 0 ? -1 : 1); }
  }
  const n = Math.hypot(x, z);
  if (n > 0.01) { p.vel.x = x / n * 5.2; p.vel.z = z / n * 5.2; }
  for (const c of w.m.cincin) if (c.aktif) {
    const d = Math.hypot(p.pos.x - c.mesh.position.x, p.pos.z - c.mesh.position.z);
    if (p.pos.y === 0 && d - c.r > 0 && d - c.r < 2.6) p.vel.y = 10.5;
  }
  p.pos.addScaledVector(p.vel, 1 / 30); p.vel.y -= 27 / 30;
  if (p.pos.y <= 0) { p.pos.y = 0; p.vel.y = 0; }
}
for (const jenis of ['mini', 'warrior', 'heavy', 'titan']) test(jenis + ': serangan boleh dielak dengan jalan dan lompat', t => {
  let kena = 0, serang = 0;
  const aksi = {};
  for (let b = 1; b <= 4; b++) {
    const w = dunia({ benih: b * 31 }), m = w.m.keluarkan(jenis, { x: 0, z: 9 }, {});
    if (b > 2 && m.bos) w.m.cederakan(m, 250);
    let dulu = '';
    w.jalan(60, () => { if (m.keadaan === 'amaran' && dulu !== 'amaran') serang++; dulu = m.keadaan; elak(w, m); });
    kena += w.log.kena.length;
    for (const k of w.log.kena) aksi[k.e.aksi] = (aksi[k.e.aksi] || 0) + 1;
  }
  t.diagnostic(`${jenis}: ${serang} serangan, ${kena} terkena ${JSON.stringify(aksi)}`);
  assert.ok(serang > 20); assert.ok(kena <= serang * 0.12, `${kena}/${serang}`);
});

test('hanya satu musuh dalam amaran atau serangan', () => {
  const w = dunia();
  for (const [i, j] of ['mini', 'mini', 'warrior', 'heavy'].entries()) w.m.keluarkan(j, { x: i * 3 - 5, z: 9 }, {});
  const siapa = new Set();
  w.jalan(60, () => {
    const s = w.m.senarai.filter(m => m.keadaan === 'amaran' || m.keadaan === 'serang');
    assert.ok(s.length <= 1); if (s[0]) siapa.add(s[0].id);
  });
  assert.equal(siapa.size, 4);
});

test('balas pasti kena walaupun kebal, sekitar 0.25 s', () => {
  const w = dunia(), m = w.m.keluarkan('mini', { x: 0, z: 6 }, { rosak: 0.7 });
  w.p.kebal = true; w.m.balas(m); w.jalan(0.2, () => { w.p.kebal = true; });
  assert.equal(w.log.kena.length, 0); assert.equal(w.log.laser, 1);
  w.jalan(0.1, () => { w.p.kebal = true; });
  assert.equal(w.log.kena.length, 1); assert.equal(w.log.kena[0].n, m.rosak); assert.equal(w.log.kena[0].e, m);
});

test('mati: keluar serta-merta, padaMati sekali, model dibuang', () => {
  const w = dunia(), m = w.m.keluarkan('mini', { x: 0, z: 6 }, {});
  assert.equal(w.m.cederakan(m, 10), false); assert.ok(w.log.main.includes('kena'));
  assert.equal(w.m.cederakan(m, 99), true); w.m.cederakan(m, 99);
  assert.equal(w.m.senarai.length, 0); assert.ok(m.mati); assert.equal(m.hp, 0); assert.equal(w.log.mati.length, 1);
  w.jalan(0.5); assert.equal(w.log.buang, 0); w.jalan(1); assert.equal(w.log.buang, 1);
});

test('titan: marah di bawah 50 peratus, kena tidak mengganggu serangan', () => {
  const w = dunia(), m = w.m.keluarkan('titan', { x: 0, z: 0 }, {});
  w.p.pos.set(0, 0, 9);
  w.jalan(1.6); m.cd = 0; m.umur = 5;
  while (m.keadaan !== 'amaran') w.jalan(0.034);
  w.log.main.length = 0; w.m.cederakan(m, 100); assert.ok(!w.log.main.includes('kena')); assert.equal(m.keadaan, 'amaran');
  assert.ok(!w.log.marah); w.m.cederakan(m, MUSUH.titan.hp * 0.45); assert.equal(w.log.marah, true);
  w.jalan(60); assert.equal(m.fasa2, true);
});

test('bersih membuang semuanya', () => {
  const w = dunia(), n0 = w.scene.children.length;
  const m = w.m.keluarkan('mini', { x: 0, z: 5 }, {}); w.m.keluarkan('titan', { x: 0, z: -8 }, {}); w.m.keluarkan('heavy', { x: 6, z: 0 }, {});
  while (!aktif(w)) w.jalan(0.034);
  w.m.balas(m); w.m.bersih();
  assert.equal(aktif(w), 0); assert.equal(w.m.senarai.length, 0); assert.equal(w.scene.children.length, n0); assert.equal(w.log.buang, 3);
  const n = w.log.kena.length; w.jalan(3); assert.equal(w.log.kena.length, n);
});

test('melepasi dinding dan kekal dalam sempadan', () => {
  for (const jenis of ['mini', 'warrior', 'heavy', 'titan']) for (let b = 1; b < 6; b++) {
    const colliders = [{ jenis: 'kotak', x: 0, z: 12, sx: 10, sz: 2, y0: 0, y1: 5 }, { jenis: 'kotak', x: 7, z: 14, sx: 2, sz: 6, y0: 0, y1: 5 }];
    const w = dunia({ colliders, benih: b * 13 }), m = w.m.keluarkan(jenis, { x: 1, z: 20 }, {});
    w.jalan(25, () => assert.ok(Math.hypot(m.pos.x, m.pos.z) < 28));
    assert.ok(jarak(w, m) < JARAK_SOALAN, `${jenis} benih ${b} tersekat pada ${m.pos.x.toFixed(1)},${m.pos.z.toFixed(1)}`);
  }
});

test('pemain pasif: hidup >= 60 s di arena 1, laporan kerosakan seminit', t => {
  const ujar = (jenis, tenang, rosak, luka = 0) => {
    let n = 0, kritikal = 999;
    for (let b = 1; b <= 5; b++) {
      const w = dunia({ benih: b * 17 }); w.p.tenang = tenang;
      const m = w.m.keluarkan(jenis, { x: 0, z: 12 }, { rosak }); if (luka) w.m.cederakan(m, luka);
      w.jalan(180);
      let hp = 100; for (const k of w.log.kena) { n += k.n; hp -= k.n; if (hp <= 0) { kritikal = Math.min(kritikal, k.t); break; } }
      n += w.log.kena.slice(w.log.kena.findIndex(k => k.t >= kritikal) + 1).reduce((a, k) => a + (kritikal < 999 ? k.n : 0), 0);
    }
    return { seminit: n / 15, kritikal };
  };
  const a1 = ujar('mini', true, 0.7);
  t.diagnostic(`arena 1 mini tenang x0.7: ${a1.seminit.toFixed(1)}/min, tumbang paling awal ${a1.kritikal.toFixed(0)} s`);
  assert.ok(a1.kritikal >= 60);
  for (const j of ['mini', 'warrior', 'heavy', 'titan']) t.diagnostic(`${j} x1: tenang ${ujar(j, true, 1).seminit.toFixed(0)}/min, biasa ${ujar(j, false, 1).seminit.toFixed(0)}/min`);
  t.diagnostic(`titan fasa 2 x1: tenang ${ujar('titan', true, 1, 220).seminit.toFixed(0)}/min`);
});

test('musuh yang mati semasa serangan balas tidak lagi mencederakan pemain', () => {
  const w = dunia(), m = w.m.keluarkan('mini', { x: 5, z: 0 }, { hp: 1, rosak: 1 });
  w.jalan(0.5); w.m.balas(m); w.jalan(0.17); const n = w.log.kena.length;
  w.m.cederakan(m, 999); w.jalan(0.5); assert.equal(w.log.kena.length, n);
});
test('kesan serangan dilukis di atas hiasan lantai', () => {
  dunia().m.akar.children.forEach(x => assert.ok(x.renderOrder >= 2));
});
