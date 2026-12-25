// Pemain mesti boleh berjalan dari mula ke bos dalam Dunia 2–4 tanpa tersangkut. node --test tests/world234.test.mjs
import test from 'node:test'; import assert from 'node:assert/strict'; import * as THREE from '../vendor/three.module.min.js';
import { WorldKit } from '../js/kit.js'; import { WORLDS } from '../js/config.js';
for (const id of [2, 3, 4]) for (const low of [false, true]) test(`dunia ${id}${low ? ' (rendah)' : ''}`, async () => {
  const L = WORLDS[id - 1], W = await import(`../js/world${id}.js`), kit = new WorldKit(L, { ...W.OPTS, low }), w = W.build(kit, L); kit.finish();
  // pintu tertutup mesti menghalang
  const g = L.gates[0], p = new THREE.Vector3(g.x, kit.ground(g.x, g.z + 4), g.z + 4); for (let i = 0; i < 90; i++) { p.z -= 8 / 60; p.y = kit.ground(p.x, p.z, p.y); kit.resolve(p); } assert.ok(p.z > g.z, 'pintu tertutup boleh ditembusi');
  kit.gates.forEach(c => c.on = false); const B = L.bridge, H = B.len / 2;
  const walk = off => { // off = anjakan sisi; di jambatan & gerbang ditumpu
    p.set(off, kit.ground(off, 0), 0); let hits = 0, steps = 0, minB = 1e9, jump = 0, vy = 0, falls = 0;
    const way = [...L.path.slice(1), [L.areas[3].x, L.areas[3].z]].map(q => [...q]);
    for (const [tx, tz] of way) { let stuck = 0; for (;;) { const nearB = Math.abs(p.z - B.z) < H + 5, nearG = L.gates.some(q => Math.hypot(q.x - p.x, q.z - p.z) < 7), o = nearB ? Math.sign(off) * Math.min(Math.abs(off), B.w / 2 - .7) : nearG ? Math.sign(off) * Math.min(Math.abs(off), 1.6) : off, gx = tx + o, dx = gx - p.x, dz = tz - p.z, d = Math.hypot(dx, dz); if (d < .5 || (o && p.z < tz + .3)) break;
      const x0 = p.x, z0 = p.z, y0 = p.y, st = 8 / 60; p.x += dx / d * st; p.z += dz / d * st; if (kit.resolve(p)) hits++; const y = kit.ground(p.x, p.z, p.y); if (y < p.y - .35) { vy -= 22 / 60; p.y = Math.max(y, p.y + vy / 60); falls++; } else { p.y = y; vy = 0; } jump = Math.max(jump, p.y - y0);
      if (Math.abs(p.z - B.z) < H) minB = Math.min(minB, p.y); stuck = Math.hypot(p.x - x0, p.z - z0) < st * .4 ? stuck + 1 : 0; assert.ok(stuck < 20, `tersangkut off=${off} di ${p.x.toFixed(1)},${p.z.toFixed(1)}`); assert.ok(++steps < 9000, 'terlalu lama'); } }
    assert.ok(minB > -.6, `jatuh dari jambatan off=${off} y=${minB}`); assert.ok(jump < .45, `langkah ${jump}`); return { off, hits, falls, minB: +minB.toFixed(2), jump: +jump.toFixed(2) }; };
  const res = [0, 1.5, -1.5, 2.6, -2.6].map(walk); assert.equal(res[0].hits, 0, 'garis tengah mesti bebas halangan'); console.log(id, low, JSON.stringify(res));
  // musuh: jejari 3 m bebas halangan pejal
  for (const a of L.areas) for (const [t, x, z] of a.enemies || []) for (let r = 0; r <= 3; r += .5) for (let k = 0; k < 12; k++) { const X = x + Math.sin(k / 2) * r, Z = z + Math.cos(k / 2) * r; if (kit.sd(X, Z) > -.5) continue; p.set(X, kit.ground(X, Z), Z); assert.ok(!kit.resolve(p) || Math.hypot(p.x - X, p.z - Z) < .02, `${t} terhalang di ${X.toFixed(1)},${Z.toFixed(1)}`); }
  // gelanggang bos kosong; tiada collider pejal menceroboh sempadan selain jambatan/gerbang/barang pecah
  const D = L.areas[3]; for (let r = 0; r < D.r - 3; r += 1) for (let k = 0; k < 40; k++) { const X = D.x + Math.sin(k * .157) * r, Z = D.z + Math.cos(k * .157) * r; p.set(X, kit.ground(X, Z), Z); assert.ok(!kit.resolve(p), `bos terhalang ${X.toFixed(1)},${Z.toFixed(1)}`); }
  // jatuh ke sungai: boleh memanjat keluar ke kedua-dua tebing
  if (kit.sd(B.x + 5, B.z) < 0) for (const s of [-1, 1]) { p.set(B.x + 5, -2.2, B.z); for (let i = 0; i < 120; i++) { p.z += s * 4 / 60; kit.resolve(p); p.y = kit.ground(p.x, p.z, p.y); } assert.ok(Math.abs(p.z - B.z) > 6.5, 'terperangkap di sungai'); }
  assert.ok(kit.breakables.length >= (low ? 9 : 12), 'barang pecah ' + kit.breakables.length); w.update(.016, 1, p); kit.dispose();
});
