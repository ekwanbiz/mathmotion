// Semua benda yang disentuh pemain di Mystery Jungle: syiling, kristal, papan, batu nombor, pintu, peti, artifak dan enggang pemandu.
import * as THREE from 'three';
import { mergeGeometries } from '../../../vendor/BufferGeometryUtils.js';
import { PAL, toon, vtoon, paint, merge, at } from '../../core/mats.js';
import { clamp, lerp, smooth, damp, dampAngle, rng } from '../../core/util.js';
import { heightAt, slopeAt, WATER_Y, JOURNAL, BRIDGE, PLANKS, TILES, FRAGMENTS, CHEST, TEMPLE, ARTIFACT, CRYSTALS, COINS } from './layout.js';

const PI = Math.PI, V = THREE.Vector3, FONT = '"Bowlby One", sans-serif';
const outBack = (k) => { const c = 1.9, q = k - 1; return 1 + (c + 1) * q * q * q + c * q * q; };
const outCubic = (k) => 1 - (1 - k) ** 3;
const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
const ball = (r, a = 12, b = 9) => new THREE.SphereGeometry(r, a, b);
// Blok batu berbucu serong, tengah di asal, muka hadapan +Z.
function slab(w, h, d, bevel = 0.06) {
  const s = new THREE.Shape(), x = w / 2 - bevel, y = h / 2 - bevel; s.moveTo(-x, -y); s.lineTo(x, -y); s.lineTo(x, y); s.lineTo(-x, y);
  const g = new THREE.ExtrudeGeometry(s, { depth: d - bevel * 2, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 1 }); g.translate(0, 0, bevel - d / 2); return g;
}
// Tanduk melengkung: titik [y,z], jejari di setiap titik, lebar x dan tinggi berasingan.
function horn(pts, radii, squash = 1, seg = 9) {
  const curve = new THREE.CatmullRomCurve3(pts.map(([y, z, x = 0]) => new V(x, y, z))), n = (pts.length - 1) * 3, pos = [], idx = [];
  for (let i = 0; i <= n; i++) {
    const u = i / n, c = curve.getPoint(u), t = curve.getTangent(u), f = u * (radii.length - 1), j = Math.min(radii.length - 2, Math.floor(f)), r = lerp(radii[j], radii[j + 1], f - j);
    const side = new V(1, 0, 0), up = new V().crossVectors(t, side).normalize(); side.crossVectors(up, t).normalize();
    for (let k = 0; k < seg; k++) { const a = k / seg * PI * 2, q = c.clone().addScaledVector(side, Math.cos(a) * r * squash).addScaledVector(up, Math.sin(a) * r); pos.push(q.x, q.y, q.z); }
  }
  for (let i = 0; i < n; i++) for (let k = 0; k < seg; k++) { const a = i * seg + k, b = i * seg + (k + 1) % seg; idx.push(a, b, a + seg, b, b + seg, a + seg); }
  for (const [o, flip] of [[0, 1], [n * seg, 0]]) for (let k = 1; k < seg - 1; k++) idx.push(o, flip ? o + k + 1 : o + k, flip ? o + k : o + k + 1);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
}
// Warna mengikut fungsi kedudukan.
function tint(geo, fn) {
  const g = paint(geo, 0xffffff), p = g.attributes.position, c = g.attributes.color, q = new THREE.Color();
  for (let i = 0; i < p.count; i++) { q.set(fn(p.getX(i), p.getY(i), p.getZ(i))); c.setXYZ(i, q.r, q.g, q.b); } return g;
}
function plate(shapePts, depth) { const s = new THREE.Shape(); shapePts.forEach(([x, y], i) => i ? s.lineTo(x, y) : s.moveTo(x, y)); return new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: false }); }

export function createInteractables(scene) {
  const root = new THREE.Group(); root.name = 'interactables'; scene.add(root);
  const rand = rng(77), ramp = toon().gradientMap, player = new V(0, 0, 1e3), M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), A = new V(), B = new V(), S = new V(), C = new THREE.Color(), UP = new V(0, 1, 0), ROT = new THREE.Quaternion();
  const mesh = (g, m, parent = root, shadow = true) => { const o = new THREE.Mesh(g, m); o.castShadow = o.receiveShadow = shadow; parent.add(o); return o; };
  const inst = (g, m, n, shadow = false) => { const o = new THREE.InstancedMesh(g, m, n); o.instanceMatrix.setUsage(THREE.DynamicDrawUsage); o.frustumCulled = false; o.castShadow = o.receiveShadow = shadow; root.add(o); return o; };
  let time = 0;

  // ---------- Atlas nombor: batu 0-24, papan 25-29, plak jambatan 30-35, petak putih 36 ----------
  const CELL = 192, AC = 7, AR = 6, cv = document.createElement('canvas'); cv.width = CELL * AC; cv.height = CELL * AR; const cx = cv.getContext('2d');
  const atlas = new THREE.CanvasTexture(cv); atlas.colorSpace = THREE.SRGBColorSpace; atlas.anisotropy = 8;
  const cells = Array.from({ length: 36 }, () => '');
  const fit = (g, text, size, max) => { g.font = `${size}px ${FONT}`; const m = g.measureText(text).width; if (m > max) g.font = `${size * max / m}px ${FONT}`; };
  function drawCell(i) {
    const x = i % AC * CELL, y = Math.floor(i / AC) * CELL, h = CELL, text = cells[i]; cx.save(); cx.beginPath(); cx.rect(x, y, h, h); cx.clip(); cx.clearRect(x, y, h, h); cx.translate(x + h / 2, y + h / 2); cx.textAlign = 'center'; cx.textBaseline = 'alphabetic'; cx.lineJoin = 'round';
    const write = (size, max, fill, stroke, lw) => { fit(cx, text, size, max); const m = cx.measureText(text), dy = (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2; if (stroke) { cx.lineWidth = lw; cx.strokeStyle = stroke; cx.strokeText(text, 0, dy); } cx.fillStyle = fill; cx.fillText(text, 0, dy); };
    if (i < 25) { // ukiran pada batu
      cx.lineWidth = 7; cx.strokeStyle = 'rgba(38,58,56,.75)'; const a = 84, b = 26; cx.beginPath();
      for (const [sx, sy] of [[1, 1], [1, -1], [-1, -1], [-1, 1]]) { cx.moveTo(sx * a, sy * (a - b)); cx.lineTo(sx * a, sy * a); cx.lineTo(sx * (a - b), sy * a); } cx.stroke();
      write(118, 160, '#fff4d6', '#22393a', 20);
    } else if (i < 36) {
      const pl = i < 30; cx.fillStyle = pl ? '#c98a4b' : '#8a5a33'; cx.fillRect(-h, -h, h * 2, h * 2);
      if (pl) { for (const [a, b, c] of [[-97, -83, '#dba05e'], [-83, 0, '#c98a4b'], [0, 83, '#dba05e'], [83, 97, '#c98a4b']]) { cx.fillStyle = c; cx.fillRect(a, -h, b - a, h * 2); } cx.fillStyle = 'rgba(70,38,18,.8)'; for (const a of [-83, 0, 83]) cx.fillRect(a - 2, -h, 4, h * 2); cx.rotate(PI / 2); }
      cx.strokeStyle = 'rgba(80,45,20,.28)'; cx.lineWidth = 3; for (let k = 0; k < 6; k++) { const yy = -80 + k * 32 + (k * 37 % 11); cx.beginPath(); cx.moveTo(-96, yy); cx.bezierCurveTo(-30, yy + 7, 30, yy - 7, 96, yy + 3); cx.stroke(); } if (pl) cx.rotate(-PI / 2);
      const miss = text === '?'; cx.fillStyle = miss ? '#f0603f' : '#fff1d0'; cx.beginPath(); // tompok cat tangan
      for (let k = 0; k <= 28; k++) { const t = k / 28 * PI * 2, r = 82 + Math.sin(t * 5 + i) * 2.5 + Math.sin(t * 3) * 2; cx.lineTo(Math.cos(t) * r, Math.sin(t) * r); } cx.fill();
      write(112, 128, miss ? '#fff1d0' : '#1d2b2a', null, 0);
    } cx.restore();
  }
  cx.fillStyle = '#fff'; cx.fillRect(36 % AC * CELL, Math.floor(36 / AC) * CELL, CELL, CELL);
  const setCell = (i, text) => { cells[i] = String(text ?? ''); drawCell(i); atlas.needsUpdate = true; };
  const cellUV = (i) => [i % AC / AC, 1 - (Math.floor(i / AC) + 1) / AR];
  // Petakan uv 0..1 ke satu petak; whole=false meletakkan semua bucu pada petak putih.
  function toCell(geo, i) {
    const g = geo.index ? geo.toNonIndexed() : geo, u = g.attributes.uv, [a, b] = cellUV(i), e = 2 / CELL;
    for (let k = 0; k < u.count; k++) u.setXY(k, a + (i === 36 ? 0.5 : lerp(e, 1 - e, u.getX(k))) / AC, b + (i === 36 ? 0.5 : lerp(e, 1 - e, u.getY(k))) / AR); return g;
  }
  function solid(geo, color, top) { // bahagian berwarna yang masih boleh digabung dengan petak atlas
    const g = geo.index ? geo.toNonIndexed() : geo, uv = g.attributes.uv; paint(g, color, top); g.setAttribute('uv', uv); return toCell(g, 36);
  }
  const face = (w, h, i) => { const g = new THREE.PlaneGeometry(w, h).toNonIndexed(), uv = g.attributes.uv; paint(g, 0xffffff); g.setAttribute('uv', uv); return toCell(g, i); };
  const atlasMat = new THREE.MeshToonMaterial({ map: atlas, vertexColors: true, gradientMap: ramp });

  // ---------- Zarah ----------
  const PN = 220, parts = Array.from({ length: PN }, () => ({ life: 0, max: 1, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, g: 0, s: 0, spin: 0, a: 0, dust: false, c: new THREE.Color() })); let pi = 0, alive = 0;
  const pMesh = inst(new THREE.IcosahedronGeometry(1, 0), toon(0xffffff, { emissive: 0x333333 }), PN); pMesh.count = 0; pMesh.setColorAt(0, C.set(0xffffff));
  const dMesh = inst(new THREE.SphereGeometry(1, 8, 6), new THREE.MeshToonMaterial({ gradientMap: ramp, transparent: true, opacity: 0.5, depthWrite: false, emissive: 0x4a4436 }), PN); dMesh.count = 0; dMesh.setColorAt(0, C);
  function emit(x, y, z, color, vx, vy, vz, size, life, g, dust) {
    const p = parts[pi = (pi + 1) % PN]; p.x = x; p.y = y; p.z = z; p.vx = vx; p.vy = vy; p.vz = vz; p.s = size; p.life = p.max = life; p.g = g; p.dust = dust; p.a = Math.random() * 6; p.spin = 4 + Math.random() * 8; p.c.set(color); alive = PN;
  }
  function burst(x, y, z, color = PAL.gold, n = 14) {
    for (let i = 0; i < n; i++) { const a = Math.random() * PI * 2, s = 1.2 + Math.random() * 2.6; emit(x, y, z, color, Math.cos(a) * s, 2 + Math.random() * 3.2, Math.sin(a) * s, 0.05 + Math.random() * 0.07, 0.55 + Math.random() * 0.45, 10, false); }
  }
  function dust(x, y, z, w, d, n, color = 0xcbb892, up = 0.7) {
    for (let i = 0; i < n; i++) { const a = Math.random() * PI * 2; emit(x + (Math.random() - 0.5) * w, y + Math.random() * 0.15, z + (Math.random() - 0.5) * d, color, Math.cos(a) * 0.9, up * (0.4 + Math.random()), Math.sin(a) * 0.9, 0.08 + Math.random() * 0.13, 0.6 + Math.random() * 0.6, -0.2, true); }
  }
  function updateParticles(dt) {
    if (!alive) { pMesh.count = dMesh.count = 0; return; } let n = 0, nd = 0;
    for (const p of parts) {
      if (p.life <= 0) continue; p.life -= dt; if (p.life <= 0) continue;
      const k = 1 - p.life / p.max, drag = Math.exp(-(p.dust ? 1.8 : 0.6) * dt); p.vx *= drag; p.vz *= drag; p.vy -= p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; p.a += p.spin * dt * (p.dust ? 0.15 : 1);
      const s = p.dust ? p.s * (0.6 + 1.3 * outCubic(k)) * (1 - k * k * k) : p.s * Math.min(1, (1 - k) * 2.2);
      M.compose(A.set(p.x, p.y, p.z), Q.setFromEuler(E.set(p.a, p.a * 0.7, 0)), S.set(s, p.dust ? s * 0.8 : s, p.dust ? s : s * 0.45)); if (p.dust) { dMesh.setMatrixAt(nd, M); dMesh.setColorAt(nd++, p.c); } else { pMesh.setMatrixAt(n, M); pMesh.setColorAt(n++, p.c); }
    }
    alive = n + nd; pMesh.count = n; dMesh.count = nd; for (const m of [pMesh, dMesh]) if (m.count) { m.instanceMatrix.needsUpdate = true; m.instanceColor.needsUpdate = true; }
  }

  // ---------- Barang kutipan ----------
  const goldMat = vtoon({ emissive: 0x6b3c00 });
  const coinGeo = (() => {
    const r = [[0, 0.028], [0.25, 0.028], [0.275, 0.055], [0.345, 0.05], [0.37, 0.025], [0.37, -0.025], [0.345, -0.05], [0.275, -0.055], [0.25, -0.028], [0, -0.028]].map(([a, b]) => new THREE.Vector2(a, -b));
    const disc = tint(new THREE.LatheGeometry(r, 18), (x, y, z) => { const d = Math.hypot(x, z); return d < 0.26 ? 0xf0a51e : 0xffd447; }); disc.rotateX(PI / 2);
    const star = []; for (let i = 0; i < 8; i++) { const a = i * PI / 4 + PI / 2, q = i % 2 ? 0.075 : 0.2; star.push([Math.cos(a) * q, Math.sin(a) * q]); }
    return merge([disc, paint(at(plate(star, 0.1), 0, 0, -0.05), 0xffe88a)]);
  })();
  const crystalGeo = (() => {
    const shard = (r, up, dn) => { const g = new THREE.CylinderGeometry(r * 0.75, r, up * 0.6, 6, 1, true), t = new THREE.ConeGeometry(r * 0.75, up * 0.45, 6, 1, true), b = new THREE.ConeGeometry(r, dn, 6, 1, true); at(g, 0, up * 0.3); at(t, 0, up * 0.825); at(b, 0, -dn / 2, 0, PI); return merge([paint(g, 0x1fb4e6, 0x6feaff), paint(t, 0x6feaff, 0xf4ffff), paint(b, 0x1478c8, 0x1fb4e6)]); };
    const p = [at(shard(0.2, 0.62, 0.38), 0, 0)]; for (let i = 0; i < 3; i++) { const a = i * 2.1; p.push(at(shard(0.085, 0.26, 0.2), Math.cos(a) * 0.26, -0.12 + i * 0.07, Math.sin(a) * 0.26, Math.sin(a) * 0.45, 0, -Math.cos(a) * 0.45)); } return merge(p, true);
  })();
  // Tiga cebisan peta yang bersambung, setiap satu bertepi koyak.
  const mapTex = (() => {
    const c = document.createElement('canvas'); c.width = 768; c.height = 256; const g = c.getContext('2d'), rr = rng(12);
    for (let i = 0; i < 3; i++) {
      g.save(); g.translate(i * 256 + 128, 128); g.beginPath(); for (let k = 0; k <= 44; k++) { const t = k / 44 * PI * 2, q = Math.max(Math.abs(Math.cos(t)), Math.abs(Math.sin(t))), r = Math.min(118 / q, 138) - rr() * 13; g.lineTo(Math.cos(t) * r * 0.96, Math.sin(t) * r * 0.86); } g.closePath();
      g.fillStyle = '#8a5a2b'; g.fill(); g.clip(); g.fillStyle = '#f6dfae'; g.save(); g.scale(0.94, 0.93); g.fill(); g.restore();
      g.fillStyle = 'rgba(190,130,60,.28)'; for (let k = 0; k < 6; k++) { g.beginPath(); g.arc(rr.range(-110, 110), rr.range(-110, 110), rr.range(12, 40), 0, 7); g.fill(); }
      g.lineCap = 'round'; g.strokeStyle = '#2b8f9a'; g.lineWidth = 15; g.beginPath(); g.moveTo(-130, 48); g.bezierCurveTo(-50, 0, 40, 95, 130, 44); g.stroke();
      g.strokeStyle = '#7a4e2d'; g.lineWidth = 7; g.beginPath(); for (const [x, y] of [[-86, 0], [-60, -46], [-34, 0]]) g.lineTo(x, y); g.moveTo(-46, -22); g.lineTo(-28, -52); g.lineTo(0, 0); g.stroke();
      g.strokeStyle = '#d8432a'; g.lineWidth = 9; g.setLineDash([16, 17]); g.beginPath(); g.moveTo(-120, 84); g.bezierCurveTo(-20, 95, 20, 0, 62, -46); g.stroke(); g.setLineDash([]);
      if (i === 1) { g.lineWidth = 17; g.beginPath(); g.moveTo(44, -70); g.lineTo(88, -26); g.moveTo(88, -70); g.lineTo(44, -26); g.stroke(); }
      else { g.fillStyle = '#3f7d3c'; for (const [x, y] of [[58, -62], [84, -44], [36, -40]]) { g.beginPath(); g.moveTo(x - 15, y + 14); g.lineTo(x, y - 20); g.lineTo(x + 15, y + 14); g.fill(); } } g.restore();
    }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
  })();
  // Anjakan petak atlas bagi setiap contoh (instance).
  const perCell = (mat) => { mat.onBeforeCompile = (s) => { s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec2 aCell;').replace('#include <uv_vertex>', '#include <uv_vertex>\nvMapUv += aCell;'); }; return mat; };
  const fragGeo = (() => { const g = new THREE.PlaneGeometry(0.95, 0.95, 8, 4), p = g.attributes.position, u = g.attributes.uv; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); p.setZ(i, x * x * 0.45 - y * 0.12 + (y > 0.4 ? 0.05 : 0)); u.setX(i, u.getX(i) / 3); } g.computeVertexNormals(); g.setAttribute('aCell', new THREE.InstancedBufferAttribute(new Float32Array([0, 0, 1 / 3, 0, 2 / 3, 0]), 2)); return g; })();
  const mk = (kind, l) => l.map((c, i) => { const s = c.y ?? heightAt(c.x, c.z); return { id: c.id, kind, x: c.x, z: c.z, y: s + 0.9, surface: s, i, taken: false, t: -1, spin: rand() * 6, tilt: c.y == null ? new THREE.Quaternion().setFromUnitVectors(UP, new V(heightAt(c.x - 0.3, c.z) - heightAt(c.x + 0.3, c.z), 0.6, heightAt(c.x, c.z - 0.3) - heightAt(c.x, c.z + 0.3)).normalize()) : new THREE.Quaternion() }; });
  const coins = mk('coin', COINS), crystals = mk('crystal', CRYSTALS), fragments = mk('fragment', FRAGMENTS);
  const sets = [
    { list: coins, mesh: inst(coinGeo, goldMat, coins.length), rate: 2.6, bob: 0.07, col: PAL.gold, far: 62, dot: 0.3 },
    { list: crystals, mesh: inst(crystalGeo, vtoon({ emissive: 0x0a4d70 }), crystals.length), rate: 0.9, bob: 0.12, col: PAL.crystal, far: 110, dot: 0.36 },
    { list: fragments, mesh: inst(fragGeo, perCell(new THREE.MeshToonMaterial({ map: mapTex, gradientMap: ramp, alphaTest: 0.5, side: THREE.DoubleSide, emissive: 0x2a1c08 })), fragments.length), rate: 1.1, bob: 0.12, col: 0xffe2a0, far: 110, dot: 0.4 },
  ];
  const blobs = inst(new THREE.CircleGeometry(1, 14).rotateX(-PI / 2), new THREE.MeshBasicMaterial({ color: 0x14302c, transparent: true, opacity: 0.26, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }), coins.length + crystals.length + fragments.length);
  const byId = new Map([...coins, ...crystals, ...fragments].map((o) => [o.kind + o.id, o]));
  function setCollected(kind, id, instant) {
    const o = byId.get(String(kind).replace(/s$/, '') + id); if (!o || o.taken) return; o.taken = true; if (instant) return;
    o.t = 0; const c = o.kind === 'coin' ? PAL.gold : o.kind === 'crystal' ? PAL.crystal : 0xffe2a0; burst(o.x, o.y, o.z, c, o.kind === 'coin' ? 8 : 22);
  }
  let sparkT = 0;
  function updateItems(dt) {
    let nb = 0; sparkT -= dt; const spark = sparkT <= 0; if (spark) sparkT = 0.3;
    for (const s of sets) {
      let n = 0; const cell = s.mesh.geometry.attributes.aCell;
      for (const o of s.list) {
        if (o.taken && o.t < 0) continue; const dx = o.x - player.x, dz = o.z - player.z, d2 = dx * dx + dz * dz; if (d2 > s.far * s.far && player.z < 900) continue;
        let x = o.x, z = o.z, y = o.y + Math.sin(time * 2.1 + o.x * 0.7 + o.z * 0.5) * s.bob, k = 1, rate = s.rate;
        if (o.t >= 0) { // lompat naik, kemudian ditarik masuk ke beg pemain
          o.t += dt; const u = o.t / 0.52; if (u >= 1) { o.t = -1; continue; } const pull = smooth(0.35, 1, u); y += outCubic(Math.min(1, u * 1.8)) * 0.75; x = lerp(x, player.x, pull); z = lerp(z, player.z, pull); y = lerp(y, player.y + 1.1, pull); k = (1 + 0.55 * Math.sin(Math.min(1, u * 1.6) * PI)) * (1 - smooth(0.6, 1, u)); rate = 17;
        } else { M.compose(A.set(o.x, o.surface + 0.035, o.z), o.tilt, S.setScalar(s.dot * (1 - (y - o.y)))); blobs.setMatrixAt(nb++, M); if (spark && s.kind !== 'coin' && s.list !== coins && d2 < 900 && Math.random() < 0.5) emit(x + (Math.random() - 0.5) * 0.7, y - 0.3 + Math.random() * 0.5, z + (Math.random() - 0.5) * 0.7, s.col, 0, 0.5, 0, 0.03, 0.9, -0.3, false); }
        o.spin += rate * dt; E.set(0, s.list === fragments && o.t < 0 ? Math.sin(o.spin) * 0.75 : o.spin, s.list === fragments ? Math.sin(time * 1.3 + o.i) * 0.08 : 0); M.compose(A.set(x, y, z), Q.setFromEuler(E), S.setScalar(k)); s.mesh.setMatrixAt(n, M); if (cell) cell.setX(n, o.i / 3); n++;
      }
      s.mesh.count = n; s.mesh.instanceMatrix.needsUpdate = true; if (cell) cell.needsUpdate = true;
    }
    blobs.count = nb; blobs.instanceMatrix.needsUpdate = true;
  }

  // ---------- Papan jambatan ----------
  const plankBody = (() => { // papan penuh 3 x .3 x 2.8, asal di tengah
    const p = [], r = rng(5); for (let i = 0; i < 4; i++) { const w = 0.745, x = -1.14 + i * 0.76; p.push(solid(at(slab(w, 2.8 - r() * 0.12, 0.2, 0.035), x, 0.05 + r() * 0.01, (r() - 0.5) * 0.06, -PI / 2, 0, 0), i % 2 ? 0xb67a42 : 0xc98a4b, i % 2 ? 0xc98a4b : 0xdba05e)); }
    for (const z of [-1.0, 1.0]) { p.push(solid(at(box(2.98, 0.12, 0.26), 0, -0.1, z), 0x7a4e2d)); for (let i = 0; i < 4; i++) p.push(solid(at(new THREE.CylinderGeometry(0.045, 0.055, 0.03, 6), -1.14 + i * 0.76, 0.165, z), 0x3d3a35)); }
    return p;
  })();
  const PH = 0.95, plankQ = new THREE.Quaternion().setFromEuler(new THREE.Euler(PH, 0, 0)), carryQ = new THREE.Quaternion().setFromEuler(new THREE.Euler(0.42, PI, 0, 'YXZ'));
  const planks = PLANKS.map((h, i) => {
    const top = at(face(1.75, 1.75, 25 + i), 0, 0.172, 0, -PI / 2), bot = face(1.62, 1.62, 25 + i); bot.rotateX(PI / 2); bot.rotateY(PI); bot.translate(0, -0.062, 0);
    const m = mesh(mergeGeometries([...plankBody.map((g) => g.clone()), top, bot]), atlasMat); m.visible = false;
    return { id: 'p' + i, i, home: h, m, label: '', mode: 'loose', yaw: 0, slot: -1, t: 1, dur: 0.5, arc: 0, p0: new V(), q0: new THREE.Quaternion(), s0: 0.5, p1: new V(), q1: new THREE.Quaternion(), s1: 0.5, world: new V(), base: new V(), stand: 1, end: null };
  });
  const pk = (id) => planks.find((p) => p.id === id);
  const stands = inst(merge([paint(at(new THREE.CylinderGeometry(0.075, 0.095, 0.95, 7), 0, 0.42, -0.42, 0.28), 0x6b4427, 0x8a5c36), paint(at(new THREE.DodecahedronGeometry(0.2, 0), 0.1, 0.05, -0.62, 0.4, 1), PAL.stoneDark, PAL.stone), paint(at(new THREE.DodecahedronGeometry(0.15, 0), -0.18, 0.03, 0.5, 1, 0.3), PAL.stoneDark, PAL.stone)], true), vtoon(), 5, true);
  function go(p, parent, dur, arc) { parent.attach(p.m); p.p0.copy(p.m.position); p.q0.copy(p.m.quaternion); p.s0 = p.m.scale.x; p.t = 0; p.dur = dur; p.arc = arc; }
  function looseGoal(p, x, y, z, yaw) { p.mode = 'loose'; p.base.set(x, y, z); p.yaw = yaw; p.p1.set(x, y + 0.63, z); p.q1.setFromAxisAngle(UP, yaw).multiply(plankQ); p.s1 = 0.5; p.stand = 0; }
  const signLabels = ['', '', '', '', '', ''];
  function freeSlot(p) { if (p.slot >= 0) { setCell(30 + p.slot, signLabels[p.slot]); p.slot = -1; } }
  const plankApi = {
    setup(list) { list.forEach(({ id, label }) => { const p = pk(id); if (!p) return; p.label = String(label); setCell(25 + p.i, label); p.m.visible = true; plankApi.reset(id); }); },
    attach(id, o) { const p = pk(id); if (!p) return; freeSlot(p); p.mode = 'carried'; o.updateWorldMatrix(true, false); go(p, o, 0.38, 0.35); p.p1.set(0, 0, 0); p.q1.copy(carryQ); p.s1 = 0.5; },
    drop(id, x, y, z, yaw = PI) { const p = pk(id); if (!p) return; freeSlot(p); go(p, root, 0.4, 0.3); looseGoal(p, x, y, z, yaw + PI); p.end = 'dust'; },
    place(id, slot, instant) {
      const p = pk(id); if (!p) return; freeSlot(p); p.mode = 'placed'; p.slot = slot; go(p, root, 0.62, 1.1); p.p1.set(BRIDGE.x, BRIDGE.deckY - 0.145, BRIDGE.slots[slot]); p.q1.identity(); p.s1 = 1; p.end = 'thud'; setCell(30 + slot, p.label);
      if (instant) { p.t = 1; p.end = null; p.m.position.copy(p.p1); p.m.quaternion.copy(p.q1); p.m.scale.setScalar(1); }
    },
    pos(id) { const p = pk(id); return p ? p.m.getWorldPosition(p.world) : null; },
    reset(id) { const p = pk(id); if (!p) return; freeSlot(p); root.attach(p.m); looseGoal(p, p.home.x, heightAt(p.home.x, p.home.z), p.home.z, 0); p.t = 1; p.end = null; p.m.position.copy(p.p1); p.m.quaternion.copy(p.q1); p.m.scale.setScalar(0.5); p.stand = 1; },
  };
  function updatePlanks(dt) {
    let n = 0; for (const p of planks) {
      if (p.t < 1) {
        p.t = Math.min(1, p.t + dt / p.dur); const k = smooth(0, 1, p.t); p.m.position.lerpVectors(p.p0, p.p1, k); p.m.position.y += Math.sin(p.t * PI) * p.arc; p.m.quaternion.slerpQuaternions(p.q0, p.q1, k); p.m.scale.setScalar(lerp(p.s0, p.s1, k));
        if (p.t === 1 && p.end) { const b = p.p1; if (p.end === 'thud') { dust(b.x, b.y + 0.15, b.z, 3, 2.8, 16); burst(b.x, b.y + 0.3, b.z, 0xffe2a0, 12); p.kick = 0.3; } else dust(p.base.x, p.base.y, p.base.z, 1.2, 1.2, 8); p.end = null; }
      } else if (p.kick > 0) { p.kick = Math.max(0, p.kick - dt); p.m.position.y = p.p1.y - Math.sin(p.kick / 0.3 * PI) * 0.09; }
      if (p.mode === 'loose' && p.m.visible) { p.stand = damp(p.stand, p.t >= 1 ? 1 : 0, 14, dt); M.compose(p.base, Q.setFromAxisAngle(UP, p.yaw), S.setScalar(Math.max(0.01, p.stand))); stands.setMatrixAt(n++, M); }
    } stands.count = n; stands.instanceMatrix.needsUpdate = true;
  }

  // Plak nombor di sisi kiri jambatan: dekat ke jauh dibaca dari kiri ke kanan.
  mesh(mergeGeometries(BRIDGE.slots.flatMap((zs, i) => {
    const z = i ? zs : zs + 2.4; // plak pertama di hadapan tiang supaya tidak terlindung
    const x = BRIDGE.x - BRIDGE.width / 2 - 1.2, y = BRIDGE.deckY + 1.35, r = (i * 37 % 7 - 3) * 0.012, yaw = 0.22, o = [];
    const put = (g, px, py, pz) => { at(g, px, py, pz, 0, 0, r); o.push(at(g, x, y, z, 0, yaw)); };
    o.push(solid(at(new THREE.CylinderGeometry(0.06, 0.08, 2.1, 7), x, y - 0.75, z - 0.1), 0x573620, 0x8a5c36)); if (i) o.push(solid(at(box(1.3, 0.1, 0.12), x + 0.56, BRIDGE.deckY - 0.12, z - 0.1), 0x6b4427));
    put(solid(slab(0.98, 0.98, 0.1, 0.03), 0x7a4e2d, 0xa36c3c), 0, 0, 0); put(face(0.86, 0.86, 30 + i), 0, 0, 0.054); const b = face(0.86, 0.86, 30 + i); b.rotateY(PI); put(b, 0, 0, -0.054); return o;
  })), atlasMat);
  const bridgeSigns = { setup(labels) { labels.forEach((l, i) => { signLabels[i] = String(l); setCell(30 + i, l); }); for (const p of planks) if (p.slot >= 0) setCell(30 + p.slot, p.label); } };

  // ---------- Batu nombor ----------
  const TH = 0.85, tileGeo = (() => {
    const p = [], r = rng(31), w = TILES.half * 2; p.push(tint(at(slab(w, w, TH, 0.07), 0, -TH / 2, 0, -PI / 2), (x, y) => y > -0.02 ? 0xb9c4b4 : y > -0.1 ? 0x9eaaa0 : y > -0.7 ? 0x8b978f : 0x6f7d78));
    let y = -TH; for (let i = 0; i < 4; i++) { const h = 1.45, s = 0.62 + r() * 0.1 - i * 0.015; p.push(paint(at(new THREE.CylinderGeometry(s, s + 0.08, h, 6), (r() - 0.5) * 0.08, y - h / 2, (r() - 0.5) * 0.08, 0, r() * 3), 0x4d5b59, 0x7b8882)); y -= h - 0.03; }
    for (const [x, z, s] of [[0.78, -0.8, 0.2], [-0.84, -0.7, 0.15], [0.86, 0.5, 0.11]]) p.push(paint(at(new THREE.IcosahedronGeometry(1, 0), x, -0.03, z, 0, s * 9, 0, [s, 0.055, s * 0.8]), 0x4f8a34, 0x86b84a));
    return merge(p, true);
  })();
  const tMesh = inst(tileGeo, vtoon(), 25, true), tFace = (() => {
    const q = new THREE.PlaneGeometry(1.74, 1.74); at(q, 0, 0.012, 0, -PI / 2); const s = new THREE.PlaneGeometry(0.7, 0.7); at(s, 0, -TH / 2 - 0.01, TILES.half + 0.012); const g = mergeGeometries([q, s]), u = g.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, lerp(0.01, 0.99, u.getX(i)) / AC, lerp(0.01, 0.99, u.getY(i)) / AR);
    const c = new Float32Array(50); for (let i = 0; i < 25; i++) c.set(cellUV(i), i * 2); g.setAttribute('aCell', new THREE.InstancedBufferAttribute(c, 2));
    return inst(g, perCell(new THREE.MeshBasicMaterial({ map: atlas, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 })), 25);
  })();
  const IDLE = new THREE.Color(1, 1, 1), SAFE = new THREE.Color(1.15, 1.35, 0.55), BAD = new THREE.Color(1.25, 0.72, 0.6), FSAFE = new THREE.Color(1, 0.86, 0.3), FBAD = new THREE.Color(1, 0.5, 0.38);
  const tiles = TILES.rows.flatMap((z, r) => TILES.cols.map((x, c) => ({ r, c, x, z, state: 'idle', t: 0, dy: 0, dirty: true, rot: rand.int(0, 3) * PI / 2, mix: 0, col: { type: 'box', x, z, hx: TILES.half, hz: TILES.half, rot: 0, y0: TILES.y - TH, y1: TILES.y, enabled: true } })));
  const tileApi = {
    setup(grid) { grid.forEach((row, r) => row.forEach((l, c) => setCell(r * 5 + c, l))); tiles.forEach((o) => { o.state = 'idle'; o.dy = 0; o.mix = 0; o.dirty = true; o.col.enabled = true; }); },
    colliders: tiles.map((o) => o.col),
    setState(r, c, s) { const o = tiles[r * 5 + c]; if (!o || (o.state === s) || (o.state === 'sink' && s === 'safe')) return; if (s === 'idle' && o.state === 'sink') return; o.from = o.state; o.state = s; o.t = 0; o.dirty = true; if (s === 'safe') burst(o.x, TILES.y + 0.15, o.z, 0xd9f56b, 12); if (s === 'sink') dust(o.x, TILES.y - 0.1, o.z, 2, 2, 8); },
  };
  function updateTiles(dt) {
    let any = false; for (let i = 0; i < 25; i++) {
      const o = tiles[i]; if (!o.dirty) continue; any = true; o.t += dt; let jx = 0, jz = 0, tilt = 0; const t = o.t;
      if (o.state === 'safe') { o.dy = -0.09 * Math.sin(Math.min(1, t / 0.32) * PI) ; o.mix = Math.min(1, t / 0.25); if (t > 0.4) { o.dirty = false; o.dy = 0; } }
      else if (o.state === 'idle') { o.mix = Math.max(0, o.mix - dt * 4); o.dy = 0; if (!o.mix) o.dirty = false; }
      else { // goncang 0-.42 s, jatuh, tenggelam, naik semula pada 2.2 s
        o.mix = t < 2.1 ? Math.min(1, t * 6) : Math.max(0, 1 - (t - 2.1) * 1.6); const a = Math.min(1, t / 0.42);
        if (t < 0.42) { jx = Math.sin(t * 95) * 0.045 * a; jz = Math.cos(t * 78) * 0.035 * a; tilt = Math.sin(t * 60) * 0.022 * a; o.dy = -0.1 * a; }
        else if (t < 2.2) { const f = t - 0.42; o.col.enabled = false; o.dy = Math.max(-4.6, -0.1 - 13 * f * f); tilt = Math.min(0.16, f * 0.4); }
        else { const u = Math.min(1, (t - 2.2) / 0.75); o.dy = lerp(-4.6, 0, u < 1 ? outBack(u) : 1); if (u > 0.4 && !o.puff) { o.puff = true; dust(o.x, TILES.y - 0.2, o.z, 2.2, 2.2, 6, 0xd9d6bd, 1); } if (u >= 1) { o.state = 'idle'; o.puff = false; o.col.enabled = true; o.mix = 0; o.dy = 0; } }
      }
      M.compose(A.set(o.x + jx, TILES.y + o.dy, o.z + jz), Q.setFromEuler(E.set(tilt, 0, tilt * 0.7)), S.set(1, 1, 1)); tFace.setMatrixAt(i, M);
      M.compose(A, Q.multiply(ROT.setFromAxisAngle(UP, o.rot)), S); tMesh.setMatrixAt(i, M);
      const bad = o.state === 'sink'; tMesh.setColorAt(i, C.lerpColors(IDLE, bad ? BAD : SAFE, o.mix)); tFace.setColorAt(i, C.lerpColors(IDLE, bad ? FBAD : FSAFE, o.mix));
    }
    if (any) for (const m of [tMesh, tFace]) { m.instanceMatrix.needsUpdate = true; m.instanceColor.needsUpdate = true; }
  }

  // Papan pola di tepi jurang
  const sc = document.createElement('canvas'); sc.width = 1024; sc.height = 288; const sg = sc.getContext('2d'), sTex = new THREE.CanvasTexture(sc); sTex.colorSpace = THREE.SRGBColorSpace; sTex.anisotropy = 8; let signText = '';
  function drawSign() {
    sg.fillStyle = '#f6dfae'; sg.fillRect(0, 0, 1024, 288); sg.fillStyle = 'rgba(180,120,50,.2)'; for (let i = 0; i < 9; i++) { sg.beginPath(); sg.ellipse(i * 131 + 20, (i * 97) % 288, 60, 24, i, 0, 7); sg.fill(); }
    sg.strokeStyle = '#8a5a2b'; sg.lineWidth = 9; sg.strokeRect(18, 18, 988, 252); sg.fillStyle = '#1d2b2a'; sg.textAlign = 'center'; sg.textBaseline = 'middle'; fit(sg, signText, 150, 920); sg.fillText(signText, 512, 152); sTex.needsUpdate = true;
  }
  const signMesh = mesh(new THREE.PlaneGeometry(2.7, 0.78), new THREE.MeshToonMaterial({ map: sTex, gradientMap: ramp }), root, false); signMesh.position.set(TILES.signX, 1.75, TILES.signZ + 0.125);
  drawSign();
  const sign = { setText(s) { signText = String(s); drawSign(); }, mesh: signMesh };

  // ---------- Jurnal ----------
  const jy = heightAt(JOURNAL.x, JOURNAL.z), stumpH = 0.78;
  mesh((() => { const p = [paint(at(new THREE.CylinderGeometry(0.44, 0.56, stumpH, 9), 0, stumpH / 2), 0x573620, 0x8a5c36), paint(at(new THREE.CylinderGeometry(0.4, 0.43, 0.05, 9), 0, stumpH + 0.01), 0xd39a55), paint(at(new THREE.CylinderGeometry(0.24, 0.24, 0.012, 9), 0.02, stumpH + 0.038), 0xb0713a), paint(at(new THREE.CylinderGeometry(0.16, 0.16, 0.012, 9), 0.02, stumpH + 0.044), 0xd39a55)]; for (let i = 0; i < 5; i++) { const a = i * 1.26 + 0.3; p.push(paint(at(new THREE.ConeGeometry(0.17, 0.5, 5), Math.cos(a) * 0.5, 0.14, Math.sin(a) * 0.5, -Math.sin(a) * 0.6, 0, Math.cos(a) * 0.6), 0x573620, 0x7a4e2d)); } return merge(p, true); })(), vtoon()).position.set(JOURNAL.x, jy, JOURNAL.z);
  const book = mesh((() => {
    const L = 0x9c3b22, G = 0xffc83d, p = [paint(slab(0.56, 0.74, 0.035, 0.012).translate(0, 0, 0.085), L, 0xb94a2a), paint(slab(0.56, 0.74, 0.035, 0.012).translate(0, 0, -0.085), L, 0xb94a2a), paint(at(box(0.05, 0.74, 0.2), -0.265, 0, 0), 0x7d2c18), paint(at(box(0.48, 0.67, 0.14), 0.01, 0, 0), 0xfff1d0), paint(at(box(0.05, 0.75, 0.215), 0.15, 0, 0), 0x4a2416)];
    for (const x of [-0.25, 0.25]) for (const y of [-0.34, 0.34]) p.push(paint(at(box(0.1, 0.1, 0.215), x, y, 0), G)); p.push(paint(at(new THREE.TorusGeometry(0.115, 0.018, 5, 14), -0.04, 0.03, 0.108), G)); for (let i = 0; i < 2; i++) p.push(paint(at(new THREE.OctahedronGeometry(0.1, 0), -0.04, 0.03, 0.105, 0, 0, i * PI / 2, [0.25, 0.9, 0.2]), i ? 0xffe88a : G)); return merge(p);
  })(), vtoon({ emissive: 0x2a1206 })); let bookT = -1, bookTaken = false;
  const journal = { setTaken(b, instant) { if (b && !bookTaken && !instant && time > 0) { bookT = 0; burst(JOURNAL.x, jy + 1.4, JOURNAL.z, PAL.gold, 20); } bookTaken = b; if (!b) bookT = -1; }, collider: { type: 'cyl', x: JOURNAL.x, z: JOURNAL.z, r: 0.5, y0: jy - 0.5, y1: jy + stumpH }, y: jy + 1.35 };
  function updateBook(dt) {
    book.visible = !bookTaken || bookT >= 0; if (!book.visible) return; let y = jy + 1.38 + Math.sin(time * 1.8) * 0.06, k = 1, x = JOURNAL.x, z = JOURNAL.z;
    if (bookT >= 0) { bookT += dt / 0.6; if (bookT >= 1) { bookT = -1; book.visible = false; return; } const u = smooth(0.4, 1, bookT); y = lerp(y + outCubic(bookT) * 0.5, player.y + 1.1, u); x = lerp(x, player.x, u); z = lerp(z, player.z, u); k = (1 + 0.35 * Math.sin(bookT * PI)) * (1 - smooth(0.7, 1, bookT)); }
    book.position.set(x, y, z); book.rotation.set(-0.22, Math.sin(time * 0.8) * 0.45 + (bookT >= 0 ? bookT * 9 : 0), 0.06); book.scale.setScalar(k);
  }

  // ---------- Pintu batu kuil ----------
  const T = TEMPLE, dy = heightAt(T.doorX, T.z1 + 1), DH = T.doorH, DW = T.doorW, doorG = new THREE.Group(); doorG.position.set(T.doorX, dy, T.z1); root.add(doorG);
  const DF = 0.3, slabMesh = mesh((() => {
    const a = 0x7f8d86, b = 0xaab3a2, p = [paint(at(slab(DW - 0.03, DH - 0.03, DF * 2, 0.05), 0, DH / 2, 0), 0x6d7c77, 0x97a398)], fz = DF;
    const add = (w, h, x, y, d = 0.12, c = a, c2 = b) => p.push(paint(at(slab(w, h, d, 0.025), x, y, fz + d / 2 - 0.03), c, c2));
    add(DW - 0.12, 0.3, 0, DH - 0.2, 0.16); add(DW - 0.12, 0.36, 0, 0.2, 0.16); for (const s of [-1, 1]) { add(0.24, DH - 0.8, s * (DW / 2 - 0.18), DH / 2 + 0.04, 0.14); for (let i = 0; i < 4; i++) add(0.15, 0.15, s * (DW / 2 - 0.18), 0.95 + i * 0.8, 0.2, 0x5f6d6a, 0x7b8882); }
    // anak tangga berukir mengelilingi mata, dan jalur geometri di bawah
    for (let i = 0; i < 3; i++) add(1.7 - i * 0.46, 0.13, 0, 3.72 + i * 0.12 - 0.12, 0.1 + i * 0.03); for (const s of [-1, 1]) for (let i = 0; i < 3; i++) add(0.13, 0.62 - i * 0.18, s * (1.12 - i * 0.17), 3.06, 0.1);
    for (let i = 0; i < 6; i++) { const x = -1.15 + i * 0.46; add(0.34, 0.09, x, 0.86, 0.09); add(0.09, 0.3, x + (i % 2 ? 0.12 : -0.12), 0.72, 0.09); }
    for (const s of [-1, 1]) p.push(paint(at(new THREE.TorusGeometry(0.69, 0.07, 6, 28), s * 0.7, 1.95, fz + 0.02), 0x5f6d6a, 0x8f9a93)); p.push(paint(at(new THREE.TorusGeometry(0.44, 0.07, 6, 24), 0, 3.1, fz + 0.03, 0, 0, 0, [1.35, 0.85, 1]), 0xc98412, PAL.gold));
    p.push(paint(at(new THREE.OctahedronGeometry(1, 0), 0, 3.1, fz + 0.12, 0, 0, 0, [0.075, 0.27, 0.06]), 0x1c0b03));
    for (const [x, y, s] of [[-1.35, 4.28, 0.3], [-0.9, 4.32, 0.18], [1.3, 0.42, 0.24], [1.5, 0.5, 0.16]]) p.push(paint(at(new THREE.IcosahedronGeometry(s, 0), x, y, fz + 0.06, 0.4, x, 0, [1, 0.4, 0.5]), 0x4f8a34, 0x86b84a)); return merge(p);
  })(), vtoon(), doorG);
  const dialGeo = (() => {
    const p = [paint(at(new THREE.CylinderGeometry(0.6, 0.63, 0.16, 20), 0, 0, 0, PI / 2), 0x93a097, 0xb9c0ad), paint(at(new THREE.TorusGeometry(0.4, 0.028, 5, 24), 0, 0, 0.085), 0x5f6d6a), paint(at(new THREE.CylinderGeometry(0.17, 0.21, 0.13, 8), 0, 0, 0.1, PI / 2), 0xc98412, PAL.gold)];
    for (let i = 0; i < 10; i++) { const a = i / 10 * PI * 2, x = Math.sin(a), y = Math.cos(a), big = i === 0; p.push(paint(at(box(big ? 0.12 : 0.06, i % 2 ? 0.1 : 0.15, 0.06), x * 0.505, y * 0.505, 0.085, 0, 0, -a), big ? PAL.gold : 0x4d5b59)); if (i % 2 === 0) p.push(paint(at(box(0.045, 0.13, 0.05), x * 0.3, y * 0.3, 0.085, 0, 0, -a + 0.6), 0x4d5b59)); }
    return merge(p);
  })();
  const dials = [-0.7, 0.7].map((x) => { const m = mesh(dialGeo, vtoon(), doorG); m.position.set(x, 1.95, DF + 0.04); return m; });
  const eyeMat = new THREE.MeshToonMaterial({ vertexColors: true, gradientMap: ramp, emissive: 0xff8a1e, emissiveIntensity: 0.12 });
  mesh(tint(at(ball(0.42, 16, 10), 0, 3.1, DF - 0.02, 0, 0, 0, [1.25, 0.78, 0.4]), (x, y) => Math.hypot(x, y - 3.1) < 0.2 ? 0xffb52e : 0xd9741a), eyeMat, doorG, false);
  const DDOWN = DH + 0.06, doorS = { open: false, k: 0, spin: 0, t: 0, puff: 0 };
  const door = {
    collider: { type: 'box', x: T.doorX, z: T.z1, hx: DW / 2, hz: DF + 0.05, rot: 0, y0: dy - 0.5, y1: dy + DH, enabled: true },
    setOpen(b, instant) { if (b === doorS.open && !instant) return; doorS.open = b; doorS.t = 0; if (instant) { doorS.k = b ? 1 : 0; doorS.spin = 0; poseDoor(0); } else if (b) burst(T.doorX, dy + 3.1, T.z1 + 0.7, PAL.gold, 18); },
    get opening() { return doorS.k > 0 && doorS.k < 1; },
  };
  function poseDoor(shake) {
    const k = doorS.k; doorG.position.set(T.doorX + shake * 0.018 * Math.sin(time * 71), dy - DDOWN * k + shake * 0.01 * Math.sin(time * 53), T.z1); doorG.visible = k < 1; door.collider.enabled = k < 0.8;
    dials[0].rotation.z = -doorS.spin; dials[1].rotation.z = doorS.spin * 1.4; eyeMat.emissiveIntensity = 0.12 + 0.4 * smooth(0, 0.6, doorS.open ? doorS.t : 0);
  }
  poseDoor(0);
  function updateDoor(dt) {
    const s = doorS, goal = s.open ? 1 : 0; if (s.k === goal) return; s.t += dt; let shake = 0;
    if (s.open && s.t < 0.95) { s.spin = smooth(0, 0.85, s.t) * PI * 1.2; shake = s.t > 0.8 ? 1 : 0; } // roda berputar dahulu, kunci terlepas
    else { const v = (s.open ? smooth(0.9, 1.5, s.t) : 1) * (0.8 + 0.25 * Math.sin(s.t * 9)) / 2.1; s.k = clamp(s.k + (s.open ? v : -v) * dt, 0, 1); shake = 1; s.puff -= dt; if (s.puff <= 0) { s.puff = 0.09; dust(T.doorX, dy + 0.05, T.z1 + 0.45, DW, 0.5, 3, 0xcbbf9f, 1); } if (s.k === goal) { shake = 0; dust(T.doorX, dy + 0.05, T.z1 + 0.2, DW, 1, 14); } }
    poseDoor(shake);
  }

  // ---------- Peti harta ----------
  const cy = heightAt(CHEST.x, CHEST.z), CW = 1.5, CD = 0.96, CB = 0.62, chestG = new THREE.Group(); chestG.position.set(CHEST.x, cy, CHEST.z); chestG.rotation.y = CHEST.yaw; root.add(chestG);
  mesh((() => {
    const p = [], wood = 0x9a5b2e, woodT = 0xb97640, w = CW, d = CD, h = CB; for (let i = 0; i < 3; i++) { const y = h * (i + 0.5) / 3, hh = h / 3 - 0.015; for (const s of [-1, 1]) { p.push(paint(at(box(w - 0.08, hh, 0.08), 0, y, s * (d / 2 - 0.05)), wood, woodT)); p.push(paint(at(box(0.08, hh, d - 0.1), s * (w / 2 - 0.05), y, 0), wood, woodT)); } }
    p.push(paint(at(box(w - 0.12, 0.06, d - 0.12), 0, 0.03, 0), 0x4a2a16)); for (const x of [-1, 1]) for (const z of [-1, 1]) p.push(paint(at(slab(0.16, h + 0.04, 0.16, 0.02), x * (w / 2 - 0.06), h / 2, z * (d / 2 - 0.06)), 0xb06f10, PAL.gold)); for (const s of [-1, 1]) p.push(paint(at(box(w, 0.07, 0.05), 0, h - 0.03, s * (d / 2 - 0.01)), 0xc98412, PAL.gold)), p.push(paint(at(box(w, 0.09, 0.06), 0, 0.05, s * (d / 2 - 0.01)), 0xb06f10, 0xd9951c)), p.push(paint(at(new THREE.TorusGeometry(0.1, 0.022, 5, 10), s * (w / 2 + 0.02), h * 0.55, 0, 0, PI / 2), 0x5b4a2c));
    // timbunan emas di dalam
    p.push(paint(at(ball(1, 10, 6), 0, h - 0.18, 0, 0, 0, 0, [w / 2 - 0.12, 0.24, d / 2 - 0.12]), 0xd98f12, 0xffc83d)); const r = rng(8); for (let i = 0; i < 16; i++) { const a = r() * 6.28, q = r() * 0.8; p.push(paint(at(new THREE.CylinderGeometry(0.1, 0.1, 0.03, 9), Math.cos(a) * q * 0.55, h - 0.02 + (1 - q) * 0.1, Math.sin(a) * q * 0.3, r() * 1.4 - 0.7, r() * 3, r() * 1.4 - 0.7), 0xffc83d, 0xffe88a)); }
    for (const [x, z, c] of [[0.3, 0.1, 0xf0603f], [-0.35, 0.05, 0x5be7ff], [0.02, -0.1, 0x6fdc6a]]) p.push(paint(at(new THREE.OctahedronGeometry(0.1, 0), x, h + 0.09, z, 0.4, x * 5), c)); return merge(p);
  })(), vtoon({ emissive: 0x1e1000 }), chestG);
  const lid = mesh((() => { // tudung melengkung, engsel di belakang
    const p = [], n = 6, R = CD / 2; for (let i = 0; i < n; i++) { const a = PI * (i + 0.5) / n, len = PI * R / n * 1.04; p.push(paint(at(box(CW - 0.06, 0.07, len), 0, Math.sin(a) * R * 0.8, Math.cos(a) * R + R, Math.atan2(Math.cos(a) * 0.8, Math.sin(a)) , 0, 0), i % 2 ? 0xa56533 : 0xb97640)); }
    for (const x of [-CW / 2 + 0.09, 0, CW / 2 - 0.09]) for (let i = 0; i < n; i++) { const a = PI * (i + 0.5) / n; p.push(paint(at(box(0.16, 0.1, PI * R / n * 1.12), x, Math.sin(a) * R * 0.82, Math.cos(a) * R * 1.02 + R, Math.atan2(Math.cos(a) * 0.8, Math.sin(a))), 0xe0a020)); }
    for (const x of [-1, 1]) { const s = new THREE.Shape(); s.absellipse(0, 0, R, R * 0.8, 0, PI); p.push(paint(at(new THREE.ExtrudeGeometry(s, { depth: 0.06, bevelEnabled: false, curveSegments: 8 }), x * (CW / 2 - 0.06) + 0.03, 0, R, 0, -PI / 2), 0x8a4f27, 0xa56533)); }
    p.push(paint(at(slab(0.3, 0.34, 0.1, 0.03), 0, -0.03, CD + 0.03), 0xc98412, 0xffd45e)); p.push(paint(at(new THREE.CylinderGeometry(0.05, 0.05, 0.05, 8), 0, 0, CD + 0.075, PI / 2), 0x2a1a0c)); p.push(paint(at(box(0.04, 0.11, 0.05), 0, -0.07, CD + 0.075), 0x2a1a0c)); return merge(p);
  })(), vtoon({ emissive: 0x1e1000 }), chestG); lid.position.set(0, CB, -CD / 2);
  const mound = mesh((() => { const p = [], r = rng(4); for (let i = 0; i < 15; i++) { const a = i / 15 * PI * 2 + r() * 0.2, q = 1.02 + r() * 0.2, s = 0.2 + r() * 0.16; p.push(paint(at(new THREE.DodecahedronGeometry(1, 0), Math.cos(a) * q * 1.12, 0, Math.sin(a) * q * 0.9, r() * 2, r() * 2, 0, [s, s * 0.62, s]), 0x7a4e2d, 0xa9744a)); } p.push(paint(at(new THREE.SphereGeometry(1, 12, 5, 0, PI * 2, 0, PI / 2), 0, -0.05, 0, 0, 0.3, 0, [1.2, 0.27, 0.95]), 0x8a5a36, 0xb07c50)); return merge(p, true); })(), vtoon()); mound.position.set(CHEST.x, cy, CHEST.z);
  // Bucu emas dan dua kayu bersilang: petunjuk halus bahawa sesuatu tertanam.
  const mark = mesh(merge([0.78, -0.78].map((a, i) => paint(at(slab(1.15, 0.17, 0.07, 0.02), 0, 0.25 + i * 0.05, 0.02, -PI / 2 + 0.12, 0, 0).applyMatrix4(new THREE.Matrix4().makeRotationY(a)), i ? 0xb03a24 : 0xd2492e, i ? 0xc9452b : 0xf0603f))), vtoon()); mark.position.set(CHEST.x, cy, CHEST.z);
  const chestS = { state: 'buried', up: 0, lid: 0, t: 0, puff: 0 };
  const chest = {
    collider: { type: 'box', x: CHEST.x, z: CHEST.z, hx: CW / 2, hz: CD / 2, rot: CHEST.yaw, y0: cy - 0.5, y1: cy + 1, enabled: false },
    setState(s, instant) { if (s === chestS.state && !instant) return; chestS.state = s; chestS.t = 0; if (instant) { chestS.up = s === 'buried' ? 0 : 1; chestS.lid = s === 'open' ? 1 : 0; poseChest(0); } else if (s === 'raised') { dust(CHEST.x, cy + 0.2, CHEST.z, 2, 1.6, 16, 0xa9744a, 1.4); } },
  };
  function poseChest(shake) {
    const u = chestS.up, s = u >= 1 ? 1 : u; chestG.visible = u > 0; chestG.position.set(CHEST.x + shake * Math.sin(time * 67) * 0.03, cy + lerp(-1.25, 0.02, s), CHEST.z + shake * Math.cos(time * 59) * 0.02); chestG.rotation.z = shake * Math.sin(time * 41) * 0.035; lid.rotation.x = -1.95 * chestS.lid; chest.collider.enabled = u > 0.5; mark.visible = u <= 0; mound.scale.y = 1 - 0.55 * smooth(0.2, 1, u); 
  }
  poseChest(0);
  function updateChest(dt) {
    const s = chestS; s.t += dt; if (s.state === 'buried') { if (s.up) { s.up = 0; s.lid = 0; poseChest(0); } return; }
    if (s.up < 1) { // tanah bergegar, kemudian peti meletus keluar
      s.puff -= dt; if (s.puff <= 0) { s.puff = 0.07; dust(CHEST.x, cy + 0.15, CHEST.z, 2.2, 1.7, 3, 0xa9744a, 1); emit(CHEST.x + (Math.random() - 0.5) * 1.6, cy + 0.2, CHEST.z + (Math.random() - 0.5), 0x8a5a36, (Math.random() - 0.5) * 3, 3 + Math.random() * 2, (Math.random() - 0.5) * 3, 0.1, 0.8, 11, false); }
      const k = clamp((s.t - 0.45) / 0.75, 0, 1); s.up = k <= 0 ? 0.03 : k >= 1 ? 1 : Math.max(0.03, outBack(k)); poseChest(k < 1 ? 1 - k * 0.8 : 0); if (k < 1) { chestS.up = Math.min(s.up, 0.999); chestG.position.y = cy + lerp(-1.25, 0.02, k > 0 ? outBack(k) : 0.03); } else { s.t = 0; burst(CHEST.x, cy + 0.6, CHEST.z, PAL.gold, 14); } return;
    }
    if (s.state === 'open' && s.lid !== 1) { const k = clamp(s.t / 0.7, 0, 1); if (!s.pop && k > 0.18) { s.pop = true; for (let i = 0; i < 46; i++) { const a = Math.random() * 6.28, v = Math.random() * 2; emit(CHEST.x + (Math.random() - 0.5), cy + 0.75, CHEST.z, i % 4 ? PAL.gold : 0xfff1b0, Math.cos(a) * v, 4 + Math.random() * 4, Math.sin(a) * v + 1, 0.06 + Math.random() * 0.07, 1 + Math.random() * 0.6, 10, false); } } s.lid = k >= 1 ? 1 : outBack(k) * 0.999; poseChest(0); }
    else if (s.state === 'raised' && s.lid) { s.lid = 0; s.pop = false; poseChest(0); }
  }

  // ---------- Mata Rimba ----------
  const artG = new THREE.Group(); root.add(artG);
  mesh((() => { // topeng harimau emas yang memegang mata ambar
    const G = PAL.gold, D = 0xb8720c, p = [tint(at(new THREE.TorusGeometry(0.3, 0.062, 7, 60), 0, 0.1, 0, 0, 0, 0, [1.18, 0.92, 1.5]), (x, y) => { const a = Math.abs(Math.atan2(x, y - 0.1)); return [0.3, 1.25, 1.62, 1.98].some((b) => Math.abs(a - b) < 0.075) ? 0x5b2609 : y > 0 ? 0xffd257 : 0xe89c1c; }), paint(at(new THREE.CylinderGeometry(0.33, 0.33, 0.07, 26), 0, 0.1, -0.05, PI / 2, 0, 0, [1.14, 1, 0.9]), 0x7a3d0c, 0x9a5412)];
    for (const s of [-1, 1]) {
      p.push(paint(at(ball(0.13, 10, 8), s * 0.26, 0.41, -0.02, 0, 0, s * -0.5, [1, 1.05, 0.5]), D, G), paint(at(ball(0.08, 8, 6), s * 0.255, 0.4, 0.04, 0, 0, s * -0.5, [1, 1.05, 0.4]), 0x5b2609)); // telinga
      for (let i = 0; i < 3; i++) p.push(paint(at(new THREE.ConeGeometry(0.05, 0.2 - i * 0.025, 4), s * (0.43 - i * 0.045), 0.17 - i * 0.12, 0, 0, 0, s * (-1.45 - i * 0.28), [1, 1, 0.55]), 0x5b2609, 0xffb52e)); // belang pipi
      p.push(paint(horn([[-0.24, 0.07, s * 0.11], [-0.33, 0.1, s * 0.115], [-0.4, 0.07, s * 0.1]], [0.04, 0.03, 0.004], 1, 6), 0xfff1d0)); // taring
      p.push(paint(at(ball(0.095, 9, 7), s * 0.085, -0.21, 0.055, 0, 0, 0, [1.05, 0.8, 0.8]), D, 0xffd968));
    }
    p.push(paint(at(new THREE.OctahedronGeometry(0.07, 0), 0, -0.145, 0.12, 0, 0, 0, [1.1, 0.7, 0.8]), 0x5b2609)); for (let i = -1; i <= 1; i++) p.push(paint(at(new THREE.ConeGeometry(0.05, i ? 0.17 : 0.26, 4), i * 0.1, i ? 0.44 : 0.49, 0.01, 0, 0, -i * 0.25, [1, 1, 0.6]), D, 0xffe88a));
    p.push(paint(at(new THREE.CylinderGeometry(0.12, 0.2, 0.09, 8), 0, -0.36, 0), 0x8a4f0a, G)); return merge(p);
  })(), vtoon({ emissive: 0x5a3000 }), artG, true);
  mesh(tint(at(ball(0.27, 28, 20), 0, 0.1, 0.02, 0, 0, 0, [1.18, 0.92, 0.72]), (x, y) => { y -= 0.1; const slit = 0.045 * (1 - (y / 0.21) ** 2), r = Math.hypot(x, y); return Math.abs(x) < slit ? 0x1c0b03 : Math.abs(x) < slit + 0.03 ? 0xffe27a : Math.sin(x * 60 + y * 9) > 0.35 && r < 0.27 ? 0xe07a12 : r < 0.15 ? 0xffc02e : 0xb8500c; }), vtoon({ emissive: 0x3a1600 }), artG, false);
  const artS = { taken: false, t: -1 }, artifact = { setTaken(b, instant) { if (b && !artS.taken && !instant) { artS.t = 0; burst(ARTIFACT.x, ARTIFACT.y, ARTIFACT.z, PAL.gold, 40); } artS.taken = b; if (!b || instant) artS.t = -1; } };
  function updateArtifact(dt) {
    artG.visible = !artS.taken || artS.t >= 0; if (!artG.visible) return; let k = 1.15, y = ARTIFACT.y + 0.12 + Math.sin(time * 1.4) * 0.06, x = ARTIFACT.x, z = ARTIFACT.z, r = Math.sin(time * 0.6) * 0.6;
    if (artS.t >= 0) { artS.t += dt / 1.7; if (artS.t >= 1) { artS.t = -1; artG.visible = false; return; } const u = artS.t, p = smooth(0.7, 1, u); y += outCubic(Math.min(1, u * 1.8)) * 1.1; x = lerp(x, player.x, p); z = lerp(z, player.z, p); y = lerp(y, player.y + 1.2, p); k *= (1 + 0.35 * smooth(0, 0.3, u)) * (1 - smooth(0.8, 1, u)); r += smooth(0, 0.8, u) * PI * 4; if (Math.random() < dt * 30) burst(x, y, z, PAL.gold, 1); }
    artG.position.set(x, y, z); artG.rotation.y = r; artG.scale.setScalar(k);
  }

  // ---------- Enggang badak, burung pemandu ----------
  const bird = new THREE.Group(), body = new THREE.Group(), head = new THREE.Group(), BK = 0x18242b, BL = 0x2c4450; root.add(bird); bird.add(body); bird.scale.setScalar(1.15); body.position.y = 0.42;
  mesh(merge([
    paint(at(ball(1, 14, 10), 0, 0, 0, 0.1, 0, 0, [0.2, 0.21, 0.4]), BK, BL), paint(at(ball(1, 12, 8), 0, -0.075, -0.15, 0.1, 0, 0, [0.165, 0.16, 0.27]), 0xffffff, 0xf4ead2),
    paint(horn([[0.02, 0.22], [0.14, 0.38], [0.26, 0.45]], [0.17, 0.12, 0.11], 0.95, 10), BK, BL),
    ...[-1, 0, 1].flatMap((s) => [[0, 0.3, 0xfff8e6], [0.3, 0.16, BK], [0.46, 0.09, 0xfff8e6]].map(([a, l, c]) => { const g = paint(box(0.13, 0.025, l), c); g.translate(0, 0, -a - l / 2); return at(g, s * 0.04, 0.0 - Math.abs(s) * 0.012, -0.3, 0.06, s * 0.17, 0); })),
  ]), vtoon({ emissive: 0x10181c }), body);
  body.add(head); head.position.set(0, 0.27, 0.45);
  const billC = (x, y, z) => z < 0.14 ? 0xe2552b : z < 0.24 ? 0xf6a62b : 0xffe9a8;
  mesh(merge([
    paint(at(ball(0.145, 12, 9), 0, 0.02, 0.0, 0, 0, 0, [0.88, 1, 1.05]), BK, BL), ...[-1, 1].flatMap((s) => [paint(at(ball(0.055, 9, 6), s * 0.105, 0.045, 0.05, 0, 0, 0, [0.6, 1, 1]), 0xf0603f), paint(at(ball(0.036, 8, 6), s * 0.128, 0.05, 0.056, 0, 0, 0, [0.6, 1, 1]), 0xfff1d0), paint(at(ball(0.021, 6, 5), s * 0.143, 0.05, 0.062, 0, 0, 0, [0.4, 1, 1]), 0x101010)]),
    paint(at(new THREE.ConeGeometry(0.05, 0.16, 5), 0, 0.12, -0.12, -1.0), BK, BL),
    tint(horn([[0.01, 0.08], [0.02, 0.3], [-0.06, 0.52], [-0.19, 0.66]], [0.1, 0.082, 0.05, 0.008], 0.72, 10), billC),
    tint(horn([[0.09, 0.02], [0.145, 0.16], [0.2, 0.31], [0.32, 0.4], [0.43, 0.33]], [0.055, 0.088, 0.085, 0.062, 0.01], 0.8, 10), (x, y, z) => y > 0.36 ? 0xffc83d : y > 0.24 ? 0xf98a22 : y > 0.16 && z > 0.12 ? 0xf0603f : 0xd93a22),
    paint(at(box(0.012, 0.018, 0.2), 0.068, 0.13, 0.17, -0.25), BK), paint(at(box(0.012, 0.018, 0.2), -0.068, 0.13, 0.17, -0.25), BK),
  ]), vtoon({ emissive: 0x2a1408 }), head);
  const jaw = mesh(tint(horn([[0, 0], [0.0, 0.2], [-0.07, 0.38], [-0.16, 0.5]], [0.055, 0.05, 0.03, 0.006], 0.8, 8), (x, y, z) => billC(x, y, z + 0.08)), vtoon({ emissive: 0x2a1408 }), head); jaw.position.set(0, -0.055, 0.09);
  const feet = mesh(merge([-1, 1].flatMap((s) => [paint(at(new THREE.CylinderGeometry(0.022, 0.026, 0.26, 5), s * 0.085, 0.14, -0.06), 0x8a8a62), ...[-0.5, 0, 0.5].map((a) => paint(at(box(0.026, 0.026, 0.14), s * 0.085 + Math.sin(a) * 0.06, 0.013, -0.06 + Math.cos(a) * 0.06, 0, a), 0x6d6d4c))])), vtoon(), bird);
  // Sayap dua sendi, memanjang ke +X; sayap kiri ialah cermin.
  const flat = (pts, c, c2) => tint(at(plate(pts, 0.026), 0, 0.013, 0, PI / 2), (x, y, z) => (z < -0.2 ? c2 : c)), inner = flat([[0, 0.15], [0.25, 0.19], [0.5, 0.16], [0.5, -0.24], [0.38, -0.3], [0.3, -0.25], [0.18, -0.29], [0.1, -0.23], [0, -0.18]], BL, BK);
  const outer = flat([[0, 0.16], [0.28, 0.13], [0.6, -0.02], [0.5, -0.05], [0.58, -0.16], [0.43, -0.14], [0.46, -0.25], [0.3, -0.2], [0.29, -0.3], [0.14, -0.22], [0, -0.24]], BL, BK), wMat = vtoon({ emissive: 0x10181c, side: THREE.DoubleSide });
  const wings = [1, -1].map((s) => { const piv = new THREE.Group(); piv.position.set(s * 0.13, 0.1, 0.12); piv.scale.x = s; body.add(piv); const a = mesh(inner, wMat, piv), b = mesh(outer, wMat, a); b.position.set(0.49, 0, 0); return { s, piv, a, b }; });
  const G = { pos: new V(4, heightAt(4, 46) , 46), vel: new V(), wp: new V(4, heightAt(4, 46), 46), land: true, final: false, target: null, tv: new V(), yaw: 0, fold: 1, ph: 0, age: 9, say: false, sayT: 0, bank: 0, perch: true, pitch: 0, look: 0 };
  const guide = { object: bird, position: G.pos, setTarget(v) { if (!v) { if (G.target) G.age = 9; G.target = null; return; } if (!G.target || G.tv.distanceToSquared(v) > 0.25) G.age = 99; G.tv.copy(v); G.target = G.tv; }, say(b) { G.say = !!b; if (b) G.sayT = 0; } };
  function pickWaypoint() { // terbang dahulu, hinggap, tunggu pemain mendekat
    const px = player.x, pz = player.z; let x, z, ref = player.y; G.final = false;
    if (G.target) { let dx = G.tv.x - px, dz = G.tv.z - pz; const d = Math.hypot(dx, dz) || 1; dx /= d; dz /= d; if (d < 10) { const o = d > 2.4 ? 1.8 : 0; x = G.tv.x - dx * o + dz * 1.3; z = G.tv.z - dz * o - dx * 1.3; ref = G.tv.y; G.final = true; } else { x = px + dx * 8; z = pz + dz * 8; } }
    else { let dx = G.pos.x - px, dz = G.pos.z - pz; const d = Math.hypot(dx, dz) || 1; x = px + dx / d * 2.8; z = pz + dz / d * 2.8; }
    const h = heightAt(x, z); G.land = h > WATER_Y + 0.35 && slopeAt(x, z) < 0.6 && Math.abs(h - ref) < 1.6; G.wp.set(x, G.land ? h : Math.max(h, WATER_Y, ref) + 2.1, z); G.age = 0; G.perch = false;
  }
  function updateGuide(dt) {
    if (player.z > 900) player.copy(G.pos).x += 3; G.age += dt; const p = G.pos, pd = Math.hypot(p.x - player.x, p.z - player.z), wd = Math.hypot(G.wp.x - player.x, G.wp.z - player.z);
    if (pd > 45) { p.set(player.x + 5, player.y + 6, player.z + 5); G.vel.set(0, 0, 0); G.age = 99; }
    if (G.age > 50 || (G.age > 0.7 && (G.target ? (!G.final && wd < 4.2) || wd > 14 : wd > 6.5))) pickWaypoint();
    let speed = 0;
    if (!G.perch) {
      const dx = G.wp.x - p.x, dz = G.wp.z - p.z, d = Math.hypot(dx, dz), ty = d > 2.2 ? Math.max(heightAt(p.x, p.z), WATER_Y, G.wp.y - (G.land ? 0 : 2.1)) + 2.3 : G.wp.y + (G.land ? smooth(0.3, 2.2, d) * 1.6 : 0), sp = Math.min(10.5, d * 2.4) / Math.max(d, 1e-4);
      G.vel.x = damp(G.vel.x, dx * sp, 4, dt); G.vel.z = damp(G.vel.z, dz * sp, 4, dt); G.vel.y = damp(G.vel.y, clamp((ty - p.y) * 3.2, -5, 6), 6, dt); p.addScaledVector(G.vel, dt); const h = heightAt(p.x, p.z); if (p.y < h) p.y = h; speed = Math.hypot(G.vel.x, G.vel.z);
      if (G.land && d < 0.18 && p.y - G.wp.y < 0.08) { G.perch = true; p.copy(G.wp); G.vel.set(0, 0, 0); dust(p.x, p.y, p.z, 0.4, 0.4, 3, 0xd8d8b0, 0.3); }
    }
    const want = speed > 1.5 ? Math.atan2(G.vel.x, G.vel.z) : Math.atan2(player.x - p.x, player.z - p.z), turn = Math.atan2(Math.sin(want - G.yaw), Math.cos(want - G.yaw)); G.yaw = dampAngle(G.yaw, want, G.perch ? 3 : 6, dt); G.bank = damp(G.bank, G.perch ? 0 : clamp(-turn * 0.8, -0.6, 0.6), 5, dt);
    G.fold = damp(G.fold, G.perch ? 1 : 0, 9, dt); const f = G.fold, climb = clamp(G.vel.y * 0.2, -0.3, 1); G.ph += dt * (9 + climb * 5 - Math.min(3, speed * 0.25)); G.pitch = damp(G.pitch, G.perch ? -0.55 : clamp(0.12 - (speed < 2 ? 0.55 : 0) - G.vel.y * 0.05, -0.7, 0.4), 6, dt);
    const flap = Math.sin(G.ph), flap2 = Math.sin(G.ph - 0.9); let hop = 0; G.sayT += dt; const talk = G.say ? Math.max(0, Math.sin(G.sayT * 17)) * (0.55 + 0.45 * Math.sin(G.sayT * 5.3)) : 0; if (G.say && G.perch) hop = Math.abs(Math.sin(G.sayT * 6)) * 0.05;
    bird.position.set(p.x, p.y + hop + (G.perch ? 0 : flap * -0.05), p.z); bird.rotation.set(0, G.yaw, 0); body.rotation.set(G.pitch, 0, G.bank); feet.visible = f > 0.4;
    for (const w of wings) { w.piv.rotation.set(lerp(0, 0.1, f), w.s * lerp(0.05, 1.42, f), w.s * lerp(flap * 0.75 + 0.12, -0.18, f)); w.a.rotation.set(lerp(0, 1.12, f), 0, 0); w.b.rotation.set(0, lerp(0.12, 0.12, f), lerp(flap2 * 0.6, 0, f)); w.b.scale.setScalar(lerp(1, 0.78, f)); w.a.scale.x = lerp(1, 0.72, f); }
    const cur = G.perch && !G.say ? Math.sign(Math.sin(time * 0.7)) * (Math.sin(time * 0.31) > 0.2 ? 0.5 : 0) : 0; G.look = damp(G.look, cur, 9, dt); head.rotation.set(-G.pitch * 0.85 + 0.12 - talk * 0.3, G.look, G.look * 0.3); jaw.rotation.x = 0.06 + talk * 0.42;
  }

  // ---------- Penanda objektif ----------
  const mk2 = mesh((() => { const V1 = [[0, -0.42], [0.46, 0.06], [0.46, 0.34], [0, -0.12], [-0.46, 0.34], [-0.46, 0.06]], V2 = V1.map(([x, y]) => [x, y + 0.42]).map(([x, y]) => [x * 0.72, y * 0.72 + 0.12]); return merge([paint(at(plate(V1, 0.16), 0, 0, -0.08), 0xf09a12, 0xffe07a), paint(at(plate(V2, 0.16), 0, 0.12, -0.08), 0xffc83d, 0xfff1b8)]); })(), new THREE.MeshToonMaterial({ vertexColors: true, gradientMap: ramp, emissive: 0x8a5200, fog: false }), root, false);
  const mkS = { on: false, k: 0, p: new V() }, marker = { set(x, y, z) { if (!mkS.on || mkS.p.x !== x || mkS.p.z !== z) mkS.k = 0; mkS.p.set(x, y, z); mkS.on = true; }, hide() { mkS.on = false; } };
  function updateMarker(dt) {
    mkS.k = clamp(mkS.k + (mkS.on ? dt * 2.4 : -dt * 5), 0, 1); mk2.visible = mkS.k > 0.01; if (!mk2.visible) return; const d = Math.hypot(mkS.p.x - player.x, mkS.p.z - player.z), s = clamp(d / 14, 0.75, 3.2) * (mkS.on ? outBack(mkS.k) : mkS.k);
    mk2.position.set(mkS.p.x, mkS.p.y + 0.4 * s + Math.sin(time * 3) * 0.12 * s, mkS.p.z); mk2.rotation.y = time * 1.6; mk2.scale.setScalar(Math.max(0.01, s));
  }

  // Lukis semula jika fon selesai dimuat selepas teks disediakan.
  document.fonts?.load?.('40px "Bowlby One"').then(() => { cells.forEach((c, i) => c && drawCell(i)); atlas.needsUpdate = true; drawSign(); }).catch(() => {});
  function update(dt, t, playerPos) { time += dt; if (playerPos) player.set(playerPos.x, playerPos.y, playerPos.z); updateItems(dt); updatePlanks(dt); updateTiles(dt); updateBook(dt); updateDoor(dt); updateChest(dt); updateArtifact(dt); updateGuide(dt); updateMarker(dt); updateParticles(dt); }
  updateTiles(0);
  return { update, object: root, coins, crystals, fragments, setCollected, planks: plankApi, bridgeSigns, tiles: tileApi, sign, journal, door, chest, artifact, guide, burst, marker, colliders: [...tileApi.colliders, door.collider, chest.collider, journal.collider] };
}
