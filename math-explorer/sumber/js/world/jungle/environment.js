// Alam sekitar Mystery Jungle: muka bumi, air, air terjun, langit, cahaya, kabus dan zarah terapung.
import * as THREE from 'three';
import { SIZE, GRID, WATER_Y, RIVER, WATERFALL, CAVE, PLATEAU_Y, CLIMBS, heightAt, riverZ, riverDist, gullyZ, cliffX, pathDist } from './layout.js';
import { smooth, clamp, lerp, noise2, rng } from '../../core/util.js';
import { PAL } from '../../core/mats.js';

const N = SIZE + 1, HALF = SIZE / 2, RIM = 85;
const SUN_DIR = new THREE.Vector3(-0.62, 0.64, 0.5).normalize(); // petang: matahari di barat daya, menyinari muka tebing dan kuil
const FOG = 0xb9ddcf;
const lin = (hex) => { const c = new THREE.Color(hex); return `vec3(${c.r.toFixed(4)},${c.g.toFixed(4)},${c.b.toFixed(4)})`; };
const h = (i, j) => GRID[clamp(j, 0, N - 1) * N + clamp(i, 0, N - 1)];

// ---------- Tekstur hingar berjubin: R awan lembut, G sel (jarak terdekat), B hingar halus, A garis sel ----------
function noiseTexture(S = 256) {
  const r = rng(77), data = new Uint8Array(S * S * 4), lat = new Float32Array(64 * 64).map(() => r());
  const val = (x, y, p) => { // hingar nilai dengan tempoh p
    const xi = Math.floor(x), yi = Math.floor(y), a = x - xi, b = y - yi, u = a * a * (3 - 2 * a), v = b * b * (3 - 2 * b);
    const L = (i, j) => lat[((j % p + p) % p) * 64 + ((i % p + p) % p)];
    return lerp(lerp(L(xi, yi), L(xi + 1, yi), u), lerp(L(xi, yi + 1), L(xi + 1, yi + 1), u), v);
  };
  const C = 14, pts = Array.from({ length: C * C }, () => [r(), r()]);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const u = x / S, v = y / S, k = (y * S + x) * 4;
    const soft = val(u * 4, v * 4, 4) * 0.5 + val(u * 8 + 3, v * 8, 8) * 0.28 + val(u * 16, v * 16 + 5, 16) * 0.15 + val(u * 32, v * 32, 32) * 0.07;
    const fine = val(u * 32 + 7, v * 32, 32) * 0.55 + val(u * 64, v * 64 + 9, 64) * 0.45;
    const cx = u * C, cy = v * C, ix = Math.floor(cx), iy = Math.floor(cy); let d1 = 9, d2 = 9;
    for (let j = -1; j < 2; j++) for (let i = -1; i < 2; i++) {
      const p = pts[((iy + j + C) % C) * C + (ix + i + C) % C], d = Math.hypot(ix + i + p[0] - cx, iy + j + p[1] - cy);
      if (d < d1) { d2 = d1; d1 = d; } else if (d < d2) d2 = d;
    }
    data[k] = clamp((soft - 0.5) * 1.7 + 0.5, 0, 1) * 255; data[k + 1] = clamp(d1, 0, 1) * 255;
    data[k + 2] = fine * 255; data[k + 3] = clamp(d2 - d1, 0, 1) * 255;
  }
  const t = new THREE.DataTexture(data, S, S); t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true;
  return t;
}

// ---------- Muka bumi ----------
function buildTerrain(U) {
  const pos = new Float32Array(N * N * 3), nor = new Float32Array(N * N * 3), mix = new Uint8Array(N * N * 4), n = new THREE.Vector3();
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const k = j * N + i, x = i - HALF, z = j - HALF, y = GRID[k];
    pos.set([x, y, z], k * 3);
    n.set(h(i - 1, j) - h(i + 1, j), 2, h(i, j - 1) - h(i, j + 1)).normalize(); nor.set([n.x, n.y, n.z], k * 3);
    // lekuk jadi lebih gelap (AO dibakar)
    let sum = 0; for (let a = 0; a < 8; a++) { const s = a < 4 ? 2 : 4; sum += clamp(h(i + Math.round(Math.cos(a * 1.571) * s), j + Math.round(Math.sin(a * 1.571) * s)) - y, -3, 6); }
    const ao = clamp(sum / 8 / 3.2, 0, 1), c = cliffX(z);
    const path = 1 - smooth(0.7, 2.7, pathDist(x, z));
    let wet = x < 60 && x < c - 0.5 ? 1 - smooth(RIVER.core + 2.2, RIVER.bank + 2.6, riverDist(x, z)) : 0;
    if (x > c + 1 && y > 8) wet = Math.max(wet, 1 - smooth(2.6, 4.8, Math.abs(z - WATERFALL.z)));      // anak sungai di atas tebing
    const room = Math.max(x < CAVE.x1 ? 1 - smooth(3, 5, Math.abs(z - CAVE.z)) : 0, 1 - smooth(4.6, 6.6, Math.hypot(x - CAVE.chamber.x, z - CAVE.chamber.z)));
    const rock = x > c - 1.4 ? room * smooth(c - 1.4, c - 0.2, x) : 0;
    mix.set([path * 255, wet * 255, rock * 255, ao * 255], k * 4);
  }
  const aP = new THREE.BufferAttribute(pos, 3), aN = new THREE.BufferAttribute(nor, 3), aM = new THREE.BufferAttribute(mix, 4, true);
  const mat = new THREE.MeshLambertMaterial();
  mat.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, U);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 aMix; varying vec4 vMix; varying vec3 vW; varying vec3 vN0;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvMix = aMix; vW = position; vN0 = normal;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      uniform sampler2D uNoise; varying vec4 vMix; varying vec3 vW; varying vec3 vN0;`)
      .replace('#include <color_fragment>', `
      vec3 wn = normalize(vN0);
      vec4 nBig = texture2D(uNoise, vW.xz * .0135), nMid = texture2D(uNoise, vW.zx * .061 + .3), nDab = texture2D(uNoise, vW.xz * vec2(.17, .13) + nMid.r * .12);
      vec4 nFine = texture2D(uNoise, vW.xz * vec2(.62, .41));
      float dist = length(vViewPosition), near = 1. - smoothstep(14., 46., dist);
      // rumput: tompok besar, sapuan berus, bilah halus berdekatan
      float g = nBig.r * .62 + nMid.r * .48 - .05;
      vec3 col = mix(${lin(0x3a8a45)}, ${lin(0x64a93f)}, smoothstep(.3, .52, g));
      col = mix(col, ${lin(0x9dc64a)}, smoothstep(.53, .74, g) * .85);
      col = mix(col, col * vec3(1.16, 1.12, .92), smoothstep(.42, .30, nDab.g) * .75);
      col = mix(col, col * vec3(.80, .90, .88), smoothstep(.10, .04, nDab.a) * .55);
      col *= 1. + (smoothstep(.5, .66, nFine.b) * .15 - smoothstep(.46, .32, nFine.b) * .13) * near;
      float high = smoothstep(${(PLATEAU_Y - 1.2).toFixed(1)}, ${(PLATEAU_Y - 0.2).toFixed(1)}, vW.y);
      col = mix(col, mix(${lin(0x74bb3f)}, ${lin(0xb4d653)}, smoothstep(.35, .68, g)) * (.92 + .16 * step(nDab.g, .34)), high * .7 * smoothstep(40., 52., vW.x));
      float jungle = smoothstep(69., 76., length(vW.xz)); // lereng gunung lebih rimbun
      col = mix(col, mix(${lin(0x1f6d47)}, ${lin(0x3f8f45)}, smoothstep(.55, .2, nDab.g)), jungle * (1. - high * .35));
      // denai tanah
      float edge = (nMid.b - .5) * .5 + (nDab.r - .5) * .55;
      float pw = vMix.r + edge * (1. - abs(vMix.r * 2. - 1.) * .6);
      float path = smoothstep(.42, .56, pw), rim = smoothstep(.28, .44, pw) * (1. - path);
      vec3 earth = mix(${lin(0x9a6840)}, ${lin(0xd0a066)}, smoothstep(.3, .75, nMid.r * .6 + vMix.r * .35));
      earth *= 1. + smoothstep(.5, .7, nFine.b) * .10 * near - smoothstep(.07, .0, nDab.a) * .10;
      float pebble = smoothstep(.20, .15, texture2D(uNoise, vW.xz * .11 + .5).g) * step(.52, nMid.b);
      earth = mix(earth, ${lin(0xdcc59a)}, pebble * .75);
      col = mix(col, col * vec3(.74, .80, .66), rim * .8); col = mix(col, earth, path);
      // tebing sungai: pasir kering ke pasir basah ke dasar
      float bankN = vMix.g + (nMid.r - .5) * .7 + (nFine.b - .5) * .12;
      float sand = smoothstep(.46, .62, bankN) * smoothstep(-6., -3.4, vW.y);
      sand *= 1. - smoothstep(.8, .6, wn.y) * smoothstep(1.5, 2.2, vW.y); sand *= smoothstep(.34, .50, wn.y);
      vec3 sandC = mix(${lin(0xcfa468)}, ${lin(0xf0d79c)}, smoothstep(.3, .7, nDab.r)) * (.96 + .08 * nFine.b);
      float lvl = vW.y - (vW.x > 53. && vW.y > 8. ? ${(PLATEAU_Y - 0.4).toFixed(1)} : ${WATER_Y.toFixed(2)});
      float wet = smoothstep(.42, .16, lvl + (nMid.b - .5) * .2);
      sandC = mix(sandC, ${lin(0x9c7a4c)}, wet * .85);
      sandC = mix(sandC, mix(${lin(0x3f7f6c)}, ${lin(0x6fa07c)}, step(.32, nDab.g)), smoothstep(-.25, -1.6, lvl));
      col = mix(col, sandC, sand);
      // batu tebing berlumut: lapisan mendatar, retak dan lumut di bahagian landai
      vec3 aw = abs(wn); aw.xz /= (aw.x + aw.z + 1e-4);
      vec4 rA = texture2D(uNoise, vec2(vW.z * .075, vW.y * .13)), rB = texture2D(uNoise, vec2(vW.x * .075, vW.y * .13));
      float flat_ = smoothstep(.62, .84, wn.y); // lantai gua guna unjuran dari atas
      vec4 rN = mix(rA * aw.x + rB * aw.z, texture2D(uNoise, vW.xz * .085), flat_);
      vec2 side = wn.y > .73 ? vW.xz : mix(vec2(vW.x, vW.y), vec2(vW.z, vW.y), aw.x);
      float steep = smoothstep(.70, .52, wn.y + (nMid.r - .5) * .22 + jungle * .16 * (1. - step(8.5, abs(vW.y - 4.)) * .5));
      float rock = max(steep * (1. - sand * .75), smoothstep(.3, .6, vMix.b + (nMid.b - .5) * .3));
      vec2 cu = side * vec2(.030, .046) + (rN.rb - .5) * .035; float crack = smoothstep(.055, .0, texture2D(uNoise, cu).a) * smoothstep(.42, .62, nMid.r * .5 + rN.b * .5);
      float band = fract(vW.y * .40 + rN.r * .42 + nBig.r * 2.2); band = mix(band, .4, flat_);
      vec3 stone = mix(${lin(0x6e7c78)}, ${lin(0xb2ac96)}, smoothstep(.25, .8, rN.r * .75 + rN.b * .3));
      stone = mix(stone, ${lin(0xc9b893)}, smoothstep(.55, .72, band) * smoothstep(1., .9, band) * .5);
      stone *= 1. - crack * .34 - smoothstep(.14, 0., band) * .24;
      vec4 fN = texture2D(uNoise, side * vec2(.27, .46) + rN.r * .2);
      stone *= 1. + (smoothstep(.40, .60, fN.b) * .20 - .10 + smoothstep(.30, .22, fN.g) * .13) * (1. - smoothstep(20., 60., dist));
      float inCave = smoothstep(.4, .9, vMix.b);
      stone = mix(stone, stone * mix(${lin(0xc4d2d2)}, ${lin(0x9fbdc6)}, smoothstep(54., 66., vW.x)), inCave);
      float moss = smoothstep(.52, .70, rN.r * .55 + nMid.r * .35 + wn.y * .32 + smoothstep(5., 9., vW.y) * .10) * (1. - inCave * .8);
      stone = mix(stone, mix(${lin(0x4c8a3c)}, ${lin(0x86b244)}, rN.b), moss * .9);
      stone *= mix(1., .62, smoothstep(.2, -5., vW.y) * (1. - vMix.g));
      stone = mix(stone, ${lin(0x2e5f5c)}, smoothstep(-1.6, -5.6, vW.y) * .75);
      col = mix(col, stone, rock);
      if (rock < .5 && vMix.g < .4) col = mix(col, ${lin(0x2e5f5c)}, smoothstep(-1.6, -5.4, vW.y) * .85);
      col *= mix(vec3(1.), vec3(.60, .74, .80), vMix.a * (.85 - .3 * inCave));
      diffuseColor.rgb = col;`)
      .replace('#include <normal_fragment_maps>', `
      vec3 facet = normalize(cross(dFdx(vViewPosition), dFdy(vViewPosition)));
      vec3 bump = vec3(aw.z * (rN.r - .5), rN.b - .5 + (band - .5) * .5, aw.x * (rN.r - .5)) * 1.1;
      normal = normalize(mix(normal, facet, rock * .55) + mat3(viewMatrix) * (bump + vec3(aw.z, 0., aw.x) * (fN.b - .5) * .7) * rock + mat3(viewMatrix) * vec3(nMid.r - .5, 0., nDab.r - .5) * .22 * (1. - rock) + mat3(viewMatrix) * vec3(0., 1., 0.) * sand * (1. - rock) * 2.6);`);
  };
  const g = new THREE.Group(), M = SIZE / 2;
  for (let b = 0; b < 2; b++) for (let a = 0; a < 2; a++) { // empat kepingan supaya yang di belakang kamera tidak dilukis
    const idx = []; let y0 = 1e9, y1 = -1e9;
    for (let j = b * M; j < (b + 1) * M; j++) for (let i = a * M; i < (a + 1) * M; i++) {
      const x = Math.max(0, Math.abs(i + 0.5 - HALF) - 0.5), z = Math.max(0, Math.abs(j + 0.5 - HALF) - 0.5); if (Math.hypot(x, z) > RIM) continue;
      const p = j * N + i, q = p + N; idx.push(p, q, p + 1, q, q + 1, p + 1); y0 = Math.min(y0, GRID[p]); y1 = Math.max(y1, GRID[p]);
    }
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', aP); geo.setAttribute('normal', aN); geo.setAttribute('aMix', aM); geo.setIndex(idx);
    geo.boundingBox = new THREE.Box3(new THREE.Vector3(a * M - HALF, y0 - 1, b * M - HALF), new THREE.Vector3((a + 1) * M - HALF, y1 + 1, (b + 1) * M - HALF));
    geo.boundingSphere = geo.boundingBox.getBoundingSphere(new THREE.Sphere());
    const m = new THREE.Mesh(geo, mat); m.receiveShadow = m.castShadow = true; m.matrixAutoUpdate = false; m.name = 'terrain'; g.add(m);
  }
  return g;
}

// Helaian rata yang mengikut sel GRID, jadi kedalaman (aDepth) tepat di garis pantai.
function sheet(level, inside, extra) {
  const map = new Map(), pos = [], dep = [], idx = [];
  const vert = (i, j) => { const k = j * N + i; if (!map.has(k)) { map.set(k, pos.length / 3); pos.push(i - HALF, level, j - HALF); dep.push(level - GRID[k]); } return map.get(k); };
  for (let j = 0; j < SIZE; j++) for (let i = 0; i < SIZE; i++) {
    if (!inside(i + 0.5 - HALF, j + 0.5 - HALF) || Math.min(h(i, j), h(i + 1, j), h(i, j + 1), h(i + 1, j + 1)) > level) continue;
    const a = vert(i, j), b = vert(i, j + 1), c = vert(i + 1, j + 1), d = vert(i + 1, j); idx.push(a, b, d, b, c, d);
  }
  extra?.(pos, dep, idx);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('aDepth', new THREE.Float32BufferAttribute(dep, 1));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(pos.map((_, i) => (i % 3 === 1 ? 1 : 0)), 3)); g.setIndex(idx); return g;
}

// ---------- Sungai dan kolam ----------
function buildRiver(U) {
  const geo = sheet(WATER_Y, (x, z) => riverDist(x, z) < RIVER.bank + 1.5 && x < 53.5, (pos, dep, idx) => { // sungai bersambung ke ufuk barat
    const n = pos.length / 3; for (const [x, z, d] of [[-82, riverZ(-82) - 14, 2], [-82, riverZ(-82) + 14, 2], [-150, 26, 3], [-150, -26, 3]]) { pos.push(x, WATER_Y - 0.02, z); dep.push(d); } idx.push(n, n + 3, n + 1, n + 3, n + 2, n + 1);
  });
  const mat = new THREE.MeshLambertMaterial({ transparent: true, depthWrite: false });
  mat.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, U);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float aDepth; varying float vD; varying vec3 vW;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvD = aDepth; vW = position;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D uNoise; uniform float uT; varying float vD; varying vec3 vW;')
      .replace('#include <color_fragment>', `
      float cz = 8. * sin(min(vW.x, 45.) * .045) + 2.; vec2 p = vec2(vW.x, vW.z - cz);
      float pool = smoothstep(38., 46., vW.x), sp = mix(1., .35, pool);
      float w1 = texture2D(uNoise, p * vec2(.028, .07) + vec2(uT * .034, uT * .004)).r;
      vec4 w2 = texture2D(uNoise, p * vec2(.034, .10) + vec2(uT * .040, -uT * .006) + w1 * .10);
      vec4 w3 = texture2D(uNoise, p * vec2(.10, .21) + vec2(uT * .085, .4) + w1 * .06);
      float deep = smoothstep(.1, 2.3, vD + (w1 - .5) * .7);
      vec3 col = mix(${lin(0x5fd6c4)}, ${lin(0x17a3ae)}, smoothstep(0., .55, deep)); col = mix(col, ${lin(0x0d7388)}, smoothstep(.55, 1., deep) * .85);
      col = mix(col, col * 1.22 + .015, smoothstep(.52, .60, w2.r) * .55); // tompok cahaya
      col = mix(col, col * .82, smoothstep(.40, .32, w2.r) * .5);
      // garis buih mengalir ikut arus, putus-putus
      float ln = 1. - smoothstep(.018, .040, abs(w2.r - .5)); ln *= smoothstep(.40, .58, w3.r) * smoothstep(.5, 1.1, vD);
      float ln2 = (1. - smoothstep(.012, .03, abs(w3.r - .62))) * smoothstep(.45, .62, w1) * .7;
      float foam = max(ln, ln2) * mix(.62, .25, pool);
      // buih pantai: jalur tepi yang bernafas dan satu garis kedua
      float jag = (w3.b - .5) * .30 + (w3.r - .5) * .34, puls = sin(uT * 1.1 + vW.x * .35 + w1 * 6.) * .06;
      foam = max(foam, 1. - smoothstep(.34, .42, vD + jag + puls));
      foam = max(foam, (1. - smoothstep(.035, .075, abs(vD - .95 - puls * 2.2 + jag * .9))) * .75 * step(.36, w2.r));
      // hentaman air terjun: buih padat dan gelang mengembang
      float fd = length(vec2(vW.x - ${WATERFALL.x.toFixed(1)}, max(abs(vW.z - ${WATERFALL.z.toFixed(1)}) - 3., 0.)));
      vec4 bub = texture2D(uNoise, vW.xz * .12 + vec2(-uT * .05, uT * .03));
      foam = max(foam, 1. - smoothstep(1.5, 1.8, fd + (bub.g - .4) * 2.2));
      float ring = fract(fd * .42 - uT * .38 + (bub.r - .5) * .55);
      foam = max(foam, smoothstep(.80, .86, ring) * smoothstep(1., .95, ring) * smoothstep(8.5, 2.5, fd) * step(.40, bub.b + (1. - fd / 9.) * .2) * .85);
      vec3 V = normalize(cameraPosition - vW); float fr = pow(1. - clamp(V.y + (w3.r - .5) * .12, 0., 1.), 3.);
      col = mix(col, ${lin(0xa9dfd6)}, fr * .42);
      float gl = step(.80, w3.b) * step(.64, w2.b + w1 * .12) * smoothstep(50., 10., length(vViewPosition)); // kilauan kecil
      foam = clamp(max(foam, gl * .9), 0., 1.);
      diffuseColor.rgb = mix(col, vec3(.93, 1., .95), foam);
      diffuseColor.a = max(mix(.58, .93, max(deep, fr)), foam * .96);`);
  };
  const m = new THREE.Mesh(geo, mat); m.receiveShadow = true; m.renderOrder = 1; m.name = 'river'; return m;
}

const VERT_FOG = '#include <common>\n#include <fog_pars_vertex>\n', FRAG_FOG = '#include <common>\n#include <fog_pars_fragment>\n';
function shader(U, vertexShader, fragmentShader, o = {}) {
  const { uniforms, ...rest } = o;
  return new THREE.ShaderMaterial({ uniforms: { ...THREE.UniformsUtils.clone(THREE.UniformsLib.fog), ...U, ...uniforms }, fog: true, vertexShader: VERT_FOG + vertexShader, fragmentShader: FRAG_FOG + fragmentShader, transparent: true, depthWrite: false, ...rest });
}

// ---------- Anak sungai atas tebing, lata di gunung dan tirai air terjun: satu jalur bersambung ----------
function buildFall(U) {
  const rows = [], lip = 53.3; // [x, y tetap | null, lebar, kecuraman]
  for (let x = 83; x > 70; x -= 1) rows.push([x, null, 3.4 + (83 - x) * 0.12]);
  for (const x of [70, 66, 62, 58, 55.5, 54.2]) rows.push([x, PLATEAU_Y + 0.14, lerp(4.8, WATERFALL.width, smooth(66, 54, x))]);
  for (let i = 0; i <= 22; i++) { const t = i / 22, e = t * t * 0.45 + t * 0.55; rows.push([WATERFALL.x + (lip - WATERFALL.x) * Math.exp(-e * 8), lerp(WATERFALL.top - 0.05, WATERFALL.bottom - 0.1, e), WATERFALL.width * (1 + 0.05 * t), 1]); }
  const C = 14, pos = [], uv = [], st = [], idx = []; let s = 0, px = 83, py = 18;
  rows.forEach(([x, y, w], r) => {
    const yc = y ?? Math.max(PLATEAU_Y, heightAt(Math.min(x, 81.9), WATERFALL.z)) + 0.16; const dx = Math.hypot(x - px, yc - py); if (r) s += dx; const steep = r ? smooth(0.3, 0.9, Math.abs(yc - py) / (dx || 1)) : 0; px = x; py = yc;
    for (let c = 0; c <= C; c++) {
      const u = c / C, z = WATERFALL.z + (u - 0.5) * w, col = Math.sin(u * 23) * 0.09 + Math.sin(u * 51 + 1) * 0.05;
      let yy = y == null ? Math.max(PLATEAU_Y, heightAt(Math.min(x, 81.9), z)) + 0.16 : yc; if (y != null && x < lip - 1.2) yy = Math.max(yy, heightAt(x, z) - 0.15);
      pos.push(x + (r > rows.length - 23 ? col * smooth(0, 6, r - rows.length + 23) : 0), yy, z); uv.push(u, s); st.push(steep, clamp((yc - WATERFALL.bottom) / 10, 0, 2));
      if (r && c) { const a = (r - 1) * (C + 1) + c - 1, b = a + C + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
    }
  });
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute('aS', new THREE.Float32BufferAttribute(st, 2)); g.setIndex(idx);
  const m = new THREE.Mesh(g, shader(U, `attribute vec2 aS; varying vec2 vUv, vS; varying vec3 vW; uniform float uT;
    void main(){ vUv = uv; vS = aS; vec3 q = position; float drop = aS.x * step(q.x, 53.); q.x += sin(uv.y * 1.3 - uT * 5. + uv.x * 9.) * .05 * drop; vW = q;
      vec4 mvPosition = modelViewMatrix * vec4(q, 1.); gl_Position = projectionMatrix * mvPosition;
      #include <fog_vertex>
    }`, `uniform sampler2D uNoise; uniform float uT; varying vec2 vUv, vS; varying vec3 vW;
    void main(){
      if (!gl_FrontFacing && vS.x < .5) discard; // dasar anak sungai tidak kelihatan dari bawah
      float z = vW.z, st = vS.x, sp = mix(.35, 1., st), y = vUv.y, inside = step(cameraPosition.x, vW.x) * -1. + 1.;
      vec4 a = texture2D(uNoise, vec2(z * .13, y * .018 - uT * .16 * sp)), b = texture2D(uNoise, vec2(z * .34 + .37, y * .030 - uT * .30 * sp)), c = texture2D(uNoise, vec2(z * .83 + a.r * .05, y * .042 - uT * .42 * sp));
      float k = a.r * .38 + b.r * .50 + c.r * .26 - .07;
      float edge = min(vUv.x, 1. - vUv.x) * 2.;                       // tepi berjurai
      float cut = smoothstep(.0, .09, edge - (b.r - .32) * .34 - (c.b - .5) * .08);
      vec3 col = mix(${lin(0x2aa5b4)}, ${lin(0x7fdcd6)}, smoothstep(.34, .52, k));
      float white = smoothstep(.555, .60, k) + smoothstep(.62, .68, c.r) * .55;                 // jalur putih tegas
      white = max(white, smoothstep(.30, .0, vS.y + (b.r - .5) * .34) * st);              // berbuih di kaki
      white = max(white, smoothstep(.10, .0, abs(vS.y - 1.0) - (c.r - .4) * .10) * st * .85);     // buih di bibir
      white = max(white, (1. - st) * (1. - smoothstep(.10, .20, edge + (c.r - .5) * .3)));
      white = clamp(white, 0., 1.);
      col = mix(col, vec3(.95, 1., .97), white * .92); col *= mix(.86, 1.06, clamp(vS.y, 0., 1.));
      col = mix(col, col * vec3(.86, 1.02, 1.02) + vec3(.02, .06, .05), inside);         // dari dalam: cahaya menembusi air
      float al = mix(.80, .97, white) * cut; al *= mix(1., mix(.62, .9, white), inside);
      gl_FragColor = vec4(col, al);
      #include <colorspace_fragment>
      #include <fog_fragment>
    }`, { side: THREE.DoubleSide }));
  m.renderOrder = 2; m.name = 'waterfall'; return m;
}

// ---------- Kabus jurang (dua lapisan) ----------
function buildGullyMist(U) {
  const parts = [-4.1, -2.9].map((y) => sheet(y, (x, z) => Math.abs(z - gullyZ(x)) < 10 && x < cliffX(z) + 1));
  const pos = [], dep = [], idx = []; parts.forEach((g) => { const n = pos.length / 3; pos.push(...g.attributes.position.array); dep.push(...g.attributes.aDepth.array); idx.push(...[...g.index.array].map((i) => i + n)); });
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('aDepth', new THREE.Float32BufferAttribute(dep, 1)); g.setIndex(idx);
  const m = new THREE.Mesh(g, shader(U, `attribute float aDepth; varying float vD; varying vec3 vW;
    void main(){ vD = aDepth; vW = position; vec4 mvPosition = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * mvPosition;
      #include <fog_vertex>
    }`, `uniform sampler2D uNoise; uniform float uT; varying float vD; varying vec3 vW;
    void main(){ float up = step(-3.5, vW.y);
      float a = texture2D(uNoise, vW.xz * vec2(.026, .05) + vec2(uT * (.010 + up * .008), up * .4)).r, b = texture2D(uNoise, vW.xz * .06 - vec2(uT * .013, a * .15)).r;
      float n = a * .65 + b * .45; float al = smoothstep(0., 1.1, vD) * mix(.34 + .46 * smoothstep(.3, .6, n), smoothstep(.42, .68, n) * .66, up);
      gl_FragColor = vec4(mix(${lin(0xa3cfc6)}, ${lin(0xf0f8ea)}, smoothstep(.25, .65, n)), al);
      #include <colorspace_fragment>
      #include <fog_fragment>
    }`));
  m.renderOrder = 1; m.name = 'gullyMist'; return m;
}

// ---------- Gumpalan wap: hentaman air terjun, jurang dan hujung sungai ----------
function buildPuffs(U) {
  const r = rng(5), P = [], S = []; // P: x,y,z,fasa  S: saiz, naik, kadar, alfa
  const add = (x, y, z, s, up, rate, al) => { P.push(x, y, z, r()); S.push(s, up, rate, al); };
  for (let i = 0; i < 26; i++) add(WATERFALL.x - r.range(-0.1, 1.6), WATER_Y + 0.1, WATERFALL.z + r.range(-3.4, 3.6), r.range(1.3, 2.9), r.range(1.2, 3.4), r.range(0.22, 0.42), 0.42);
  for (let i = 0; i < 16; i++) { const x = r.range(-70, 48); add(x, -3.6, gullyZ(x) + r.range(-3, 3), r.range(5, 8), 0.9, r.range(0.05, 0.09), 0.26); }
  for (let i = 0; i < 6; i++) add(-86 - i * 4, 0, riverZ(-82) + (i - 2.5) * 5, 17, 0.8, 0.04, 0.5);
  for (let i = 0; i < 5; i++) add(-84 - i * 3, -2, gullyZ(-82) + (i - 2) * 4, 15, 0.8, 0.04, 0.6);
  for (let i = 0; i < 4; i++) add(70 - i * 0.5, 9.4, 7.2 + r.range(-2, 2), 2.6, 1.2, 0.2, 0.35);
  const g = quads(P.length / 4); g.setAttribute('aP', new THREE.InstancedBufferAttribute(new Float32Array(P), 4)); g.setAttribute('aQ', new THREE.InstancedBufferAttribute(new Float32Array(S), 4));
  const m = new THREE.Mesh(g, shader(U, `attribute vec4 aP, aQ; varying vec2 vC; varying float vA, vPh; uniform float uT;
    void main(){ float l = fract(uT * aQ.z + aP.w); vC = position.xy; vPh = aP.w; vA = aQ.w * smoothstep(0., .22, l) * smoothstep(1., .45, l);
      vec3 c = aP.xyz; c.y += aQ.y * l; c.x -= l * aQ.y * .45; vec4 mvPosition = modelViewMatrix * vec4(c, 1.); mvPosition.xy += position.xy * aQ.x * (.55 + .6 * l);
      vA *= smoothstep(.6, 3.5, -mvPosition.z); gl_Position = projectionMatrix * mvPosition;
      #include <fog_vertex>
    }`, `uniform sampler2D uNoise; uniform float uT; varying vec2 vC; varying float vA, vPh;
    void main(){ float d = length(vC) * 2.; float n = texture2D(uNoise, vC * .32 + vPh * 7. + uT * .012).r;
      float al = smoothstep(1., .25, d + (n - .5) * .7) * smoothstep(1., .82, d) * vA; if (al < .004) discard;
      gl_FragColor = vec4(mix(${lin(0xbfe4de)}, ${lin(0xfbfff4)}, smoothstep(.35, .65, n + vC.y * .4)), al);
      #include <colorspace_fragment>
      #include <fog_fragment>
    }`));
  m.renderOrder = 3; m.frustumCulled = false; m.name = 'puffs'; return m;
}
function quads(count) {
  const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-0.5, -0.5, 0, 0.5, -0.5, 0, 0.5, 0.5, 0, -0.5, 0.5, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); g.instanceCount = count; return g;
}

// ---------- Debunga, daun gugur, rama-rama. Semua digerakkan dalam shader dan berlegar di sekeliling pemain ----------
function buildMotes(U) {
  const r = rng(11), A = [], K = []; const n = 118, kinds = []; // jenis 0 debunga, 1 daun
  for (let i = 0; i < n; i++) { A.push(r(), r(), r(), r()); K.push(i % 5 === 4 ? 1 : 0); kinds.push(0); }
  const g = quads(n); g.setAttribute('aP', new THREE.InstancedBufferAttribute(new Float32Array(A), 4)); g.setAttribute('aK', new THREE.InstancedBufferAttribute(new Float32Array(K), 1));
  const m = new THREE.Mesh(g, shader(U, `attribute vec4 aP; attribute float aK; varying vec2 vC; varying float vA, vK, vH; uniform float uT; uniform vec3 uP;
    void main(){ vec3 box = vec3(34., 11., 34.), w = aP.xyz * box; float a = aP.w * 6.283;
      w += mix(vec3(uT * .35 + sin(uT * .5 + a) * .9, sin(uT * .4 + a * 2.) * .7, cos(uT * .37 + a) * .9), vec3(uT * .8 + sin(uT * 1.3 + a) * .8, -uT * (.55 + aP.w * .3), sin(uT * .9 + a * 3.) * .8), aK);
      vec3 c = uP + vec3(0., 3.6, 0.) + mod(w - uP, box) - box * .5; vec3 e = abs(c - uP - vec3(0., 3.6, 0.)) / (box * .5);
      vA = smoothstep(1., .75, max(max(e.x, e.y), e.z)); vK = aK; vH = aP.w; vC = position.xy;
      float t = uT * (1.6 + aP.w * 1.5) + a; vec3 leaf = vec3(position.x * cos(t), position.y * .5 * cos(t * .7) + position.x * sin(t) * .6, position.y * sin(t * .7)) * (.17 + aP.x * .12);
      vec4 mvPosition = modelViewMatrix * vec4(c + leaf * aK, 1.); mvPosition.xy += position.xy * (.045 + .05 * aP.x) * (1. - aK); vA *= smoothstep(1.2, 3., -mvPosition.z);
      gl_Position = projectionMatrix * mvPosition;
      #include <fog_vertex>
    }`, `varying vec2 vC; varying float vA, vK, vH;
    void main(){ float dot_ = smoothstep(.5, .15, length(vC)), leaf = step(length(vec2(vC.x, vC.y * (1.7 + vC.x * 1.6))), .47);
      vec3 col = mix(${lin(0xfff0b0)}, vH < .4 ? ${lin(0xd9a531)} : vH < .75 ? ${lin(0x86b93c)} : ${lin(0xd06a35)}, vK); col *= 1. - vK * .18 * step(0., vC.y);
      float al = mix(dot_ * .62, leaf, vK) * vA; if (al < .02) discard; gl_FragColor = vec4(col, al);
      #include <colorspace_fragment>
      #include <fog_fragment>
    }`, { side: THREE.DoubleSide }));
  m.renderOrder = 4; m.frustumCulled = false; m.name = 'motes'; return m;
}
function buildButterflies(U) {
  const r = rng(23), H = [], C = [], pal = [0xffb52e, 0x35a7e0, 0xf0603f, 0xfff1d0].map((c) => new THREE.Color(c));
  const homes = [[6, 45], [-6, 36], [3, 24], [-20, 37], [24, 41], [-8, 15], [10, -13], [-30, -8], [-44, -8], [40, -16], [58, -18], [-55, 38]];
  for (const [x, z] of homes) { H.push(x, Math.max(heightAt(x, z), WATER_Y) + r.range(0.9, 1.7), z, r()); const c = r.pick(pal); C.push(c.r, c.g, c.b); }
  // dua sayap: setiap satu sayap depan dan belakang
  const wing = [0, 0, 0.02, 0.17, 0, 0.17, 0.2, 0, 0.03, 0, 0, 0.03, 0.15, 0, -0.01, 0.12, 0, -0.14, 0, 0, 0.0, 0.12, 0, -0.14, 0.03, 0, -0.12], p = [...wing, ...wing.map((v, i) => (i % 3 ? v : -v))];
  const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.instanceCount = homes.length;
  g.setAttribute('aP', new THREE.InstancedBufferAttribute(new Float32Array(H), 4)); g.setAttribute('aC', new THREE.InstancedBufferAttribute(new Float32Array(C), 3));
  const m = new THREE.Mesh(g, shader(U, `attribute vec4 aP; attribute vec3 aC; varying vec3 vCol; uniform float uT;
    vec3 way(float t){ return vec3(sin(t * .7) * 2.4 + sin(t * 1.9) * .5, sin(t * 1.7) * .45 + sin(t * 5.) * .06, cos(t * .53) * 2.2 + cos(t * 2.3) * .4); }
    void main(){ float t = uT * .8 + aP.w * 60.; vec3 a = way(t), d = way(t + .06) - a; float yaw = atan(d.x, d.z), f = sin(uT * 15. + aP.w * 40.) * .95 + .25;
      vec3 q = position * 1.35; q.y = abs(q.x) * sin(f); q.x *= cos(f); q = vec3(q.x * cos(yaw) + q.z * sin(yaw), q.y, q.z * cos(yaw) - q.x * sin(yaw));
      vCol = aC * mix(1., .28, step(.19, length(position.xz))) * (.88 + .2 * sin(f)); vec4 mvPosition = modelViewMatrix * vec4(aP.xyz + a + q, 1.); gl_Position = projectionMatrix * mvPosition;
      #include <fog_vertex>
    }`, `varying vec3 vCol; void main(){ gl_FragColor = vec4(vCol, 1.);
      #include <colorspace_fragment>
      #include <fog_fragment>
    }`, { side: THREE.DoubleSide, transparent: false, depthWrite: true }));
  m.frustumCulled = false; m.name = 'butterflies'; return m;
}

// ---------- Langit ----------
function buildSky(U) {
  const g = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 16), new THREE.ShaderMaterial({ uniforms: { uSun: { value: SUN_DIR } }, side: THREE.BackSide, depthWrite: false,
    vertexShader: 'varying vec3 vDir; void main(){ vDir = position; vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position * 50., 1.); gl_Position = p.xyww; }',
    fragmentShader: `varying vec3 vDir; uniform vec3 uSun; void main(){ vec3 d = normalize(vDir); float y = max(d.y, 0.), s = max(dot(d, uSun), 0.), side = dot(normalize(d.xz + 1e-4), normalize(uSun.xz)) * .5 + .5;
      vec3 hor = mix(${lin(0xdceed2)}, ${lin(0xffdc9e)}, side * side), mid = mix(${lin(0x7ccdd3)}, ${lin(0xf2dfb4)}, side * side), top = ${lin(0x2c8fbd)};
      vec3 c = mix(hor, mid, smoothstep(.02, .30, y)); c = mix(c, top, smoothstep(.22, .85, y));
      c = mix(c, ${lin(0xffe6b0)}, pow(s, 5.) * .62); c = mix(c, ${lin(0xfff8df)}, smoothstep(.9962, .9972, s));
      gl_FragColor = vec4(c, 1.);
      #include <colorspace_fragment>
    }` }));
  g.frustumCulled = false; g.renderOrder = 5; g.name = 'sky'; return g;
}
// Awan kumulus dilukis sekali pada kanvas, kemudian dipasang sebagai papan jauh yang berpusing perlahan.
function buildClouds() {
  const W = 1024, H = 512, cv = document.createElement('canvas'); cv.width = W; cv.height = H; const x = cv.getContext('2d', { willReadFrequently: true }), r = rng(41);
  for (let v = 0; v < 4; v++) {
    const c = document.createElement('canvas'); c.width = W / 2; c.height = H / 2; const q = c.getContext('2d'), base = 218, puffs = [], wide = [200, 215, 150, 220][v], tall = [120, 70, 135, 95][v];
    for (let i = 0; i < 64; i++) { const a = r.range(-1, 1), env = Math.pow(1 - a * a, 0.6) * (0.65 + 0.35 * Math.sin(a * 5 + v * 2.1)), up = r() * env * tall, s = lerp(40, 17, up / 130) * (0.5 + env * 0.65) * r.range(0.8, 1.15); puffs.push([256 + a * wide, base - up - s * 0.55, s]); }
    puffs.sort((a, b) => a[1] - b[1]);
    for (const [px, py, s] of puffs) { q.fillStyle = '#e9ece2'; q.beginPath(); q.arc(px, py, s * 0.93, 0, 7); q.fill(); }
    for (const [px, py, s] of puffs) { const g = q.createRadialGradient(px - s * 0.32, py - s * 0.42, s * 0.1, px - s * 0.06, py - s * 0.08, s * 0.92); g.addColorStop(0, '#fffdf2'); g.addColorStop(0.45, 'rgba(255,248,230,.96)'); g.addColorStop(0.78, 'rgba(238,238,226,.62)'); g.addColorStop(1, 'rgba(214,228,226,0)'); q.fillStyle = g; q.beginPath(); q.arc(px, py, s, 0, 7); q.fill(); }
    q.globalCompositeOperation = 'source-atop'; const sh = q.createLinearGradient(0, base - tall, 0, base + 14); sh.addColorStop(0.2, 'rgba(255,240,205,.25)'); sh.addColorStop(0.55, 'rgba(180,212,218,.12)'); sh.addColorStop(1, 'rgba(142,190,204,.85)'); q.fillStyle = sh; q.fillRect(0, 0, 512, 256);
    q.globalCompositeOperation = 'destination-out'; const cut = q.createLinearGradient(0, base - 14, 0, base + 14); cut.addColorStop(0, 'rgba(0,0,0,0)'); cut.addColorStop(1, '#000'); q.fillStyle = cut; q.fillRect(0, base - 14, 512, 60);
    x.drawImage(c, (v % 2) * 512, (v >> 1) * 256);
  }
  const px = x.getImageData(0, 0, W, H).data, d = new Uint8Array(W * H * 4); // piksel kosong diberi warna awan supaya tiada garis gelap di tepi
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { const a = (j * W + i) * 4, b = ((H - 1 - j) * W + i) * 4, e = px[a + 3] > 12; d[b] = e ? px[a] : 225; d[b + 1] = e ? px[a + 1] : 232; d[b + 2] = e ? px[a + 2] : 228; d[b + 3] = px[a + 3]; }
  const t = new THREE.DataTexture(d, W, H); t.colorSpace = THREE.SRGBColorSpace; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.needsUpdate = true;
  const pos = [], uv = [], idx = [], R = 290, put = (az, el, w, hgt, v, flip) => {
    const n = pos.length / 3, ce = Math.cos(el), cx = Math.sin(az) * ce, cy = Math.sin(el), cz = Math.cos(az) * ce, rx = Math.cos(az), rz = -Math.sin(az), ux = -Math.sin(az) * cy, uy = ce, uz = -Math.cos(az) * cy;
    for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { pos.push(cx * R + rx * a * w + ux * b * hgt, cy * R + uy * b * hgt, cz * R + rz * a * w + uz * b * hgt); uv.push(((v % 2) + (flip ? 1 - (a + 1) / 2 : (a + 1) / 2)) / 2, 1 - ((v >> 1) + 1 - (b + 1) / 2) / 2); }
    idx.push(n, n + 1, n + 2, n, n + 2, n + 3);
  };
  for (let i = 0; i < 13; i++) { const w = r.range(62, 104); put(i / 13 * 6.283 + r.range(-0.15, 0.15), r.range(0.29, 0.40), w, w * 0.5, i % 4, r() > 0.5); }  // deretan ufuk
  for (let i = 0; i < 9; i++) { const w = r.range(34, 62); put(i / 9 * 6.283 + r.range(-0.3, 0.3), r.range(0.52, 0.92), w, w * 0.42, (i + 1) % 4, r() > 0.5); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx);
  const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, fog: false, side: THREE.DoubleSide })); m.renderOrder = -2; m.frustumCulled = false; m.name = 'clouds'; return m;
}
// Tiga lapis siluet: kanopi hutan, bukit, gunung kapur di kejauhan.
function buildBackdrop(U) {
  const pos = [], col = [], idx = [], c = new THREE.Color(), hz = new THREE.Color(0xcfe6d3);
  const saw = (v) => { const f = v - Math.floor(v); return Math.sqrt(Math.max(0, 1 - (f * 2 - 1) ** 2)); }; // bonggol kanopi
  const layers = [
    { r: 222, n: 360, y0: -20, lo: 0x8dc0bf, hi: 0x6fa9b4, haze: 0.75, f: (a) => 34 + 52 * Math.pow(Math.abs(noise2(Math.cos(a) * 5 + 40, Math.sin(a) * 5)), 0.65) + 5 * noise2(Math.cos(a) * 22, Math.sin(a) * 22) },
    { r: 158, n: 300, y0: -20, lo: 0x74b39c, hi: 0x478f83, haze: 0.62, f: (a) => 27 + 20 * noise2(Math.cos(a) * 3.4, Math.sin(a) * 3.4 + 9) + 4 * noise2(Math.cos(a) * 16, Math.sin(a) * 16) + saw(a * 13.05) * 1.3 },
    { r: 106, n: 640, y0: -16, lo: 0x4e9a72, hi: 0x2d7a59, haze: 0.5, f: (a) => 18 + 4 * noise2(Math.cos(a) * 6 + 3, Math.sin(a) * 6) + saw(a * 9.07 + noise2(a * 3, 2) * 0.8) * 3.4 + saw(a * 21.17 + 0.4) * 1.5 },
  ];
  for (const L of layers) {
    const V = L.n > 600 ? [0, 0.6, 1] : [0, 0.45, 0.72, 0.9, 1], S = L.n;
    for (let i = 0; i <= S; i++) {
      const a = i / S * Math.PI * 2, top = L.f(i === S ? 0 : a), d = (L.f(a + 0.02) - L.f(a - 0.02)) * 0.05, lit = clamp(d * Math.sign(Math.sin(a - 5.4)) * 0.8 + 0.35, 0, 1);
      V.forEach((v, k) => { const y = lerp(L.y0, top, v), rr = L.r + (v - 0.5) * L.r * 0.06; pos.push(Math.sin(a) * rr, y, Math.cos(a) * rr); c.set(L.hi).lerp(new THREE.Color(L.lo), lit * 0.8 * v).lerp(hz, (1 - smooth(0, 0.85, clamp(y / top, 0, 1))) * L.haze); col.push(c.r, c.g, c.b);
        if (i && k) { const q = i * V.length + k + (pos.length / 3 - 1 - (i * V.length + k)), p = q - V.length; idx.push(p - 1, p, q - 1, p, q, q - 1); } });
    }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx);
  const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ uniforms: { ...U }, side: THREE.DoubleSide, vertexColors: true,
    vertexShader: 'varying vec3 vCol, vW; void main(){ vCol = color; vW = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    fragmentShader: `uniform sampler2D uNoise; varying vec3 vCol, vW; void main(){ float a = atan(vW.x, vW.z) * 1.5915, n = texture2D(uNoise, vec2(a * 5., vW.y * .017)).g, b = texture2D(uNoise, vec2(a * 2.5 + vW.y * .004, vW.y * .009)).r;
      gl_FragColor = vec4(vCol * (1. + (.42 - n) * .16 + (b - .5) * .24), 1.);
      #include <colorspace_fragment>
    }` }));
  m.frustumCulled = false; m.name = 'backdrop'; m.renderOrder = 4; return m;
}

// ---------- Bongkah batu yang memecah garis tebing dan membingkai air terjun (hiasan, tanpa pelanggar) ----------
function buildCliffRocks(U) {
  const g = new THREE.IcosahedronGeometry(1, 1), p = g.attributes.position; // sudut dipotong supaya nampak seperti batu pecah
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = 1 + noise2(x * 1.7 + 4, z * 1.7 + y * 2.3) * 0.28; p.setXYZ(i, clamp(x * k, -0.8, 0.78), clamp(y * k, -0.8, 0.72), clamp(z * k, -0.76, 0.84)); }
  g.computeVertexNormals(); const r = rng(91), L = [];
  const add = (x, y, z, sx, sy, sz) => L.push([x, y, z, sx, sy, sz, r.range(0, 6.28)]);
  for (let z = -58; z < 58; z += r.range(1.7, 3.2)) {
    if (Math.abs(z - CLIMBS[1].base[2]) < 3.2 || Math.abs(z - WATERFALL.z) < 5.4 || Math.abs(z - gullyZ(cliffX(z))) < 9 || (z > 10 && z < 16)) continue;
    const c = cliffX(z), s = r.range(0.8, 1.5), lv = r();
    if (lv < 0.6) add(c + 1.75, 8.55, z, s, s * 0.7, s * 1.5); else add(c + 0.45, 0.6, z, s, s * 1.1, s * 1.3);
  }
  for (const s of [-1, 1]) { const z = WATERFALL.z + s * 4.3; add(53.6, 9.0, z, 1.5, 1.2, 1.0); add(55.2, 9.1, z + s * 0.8, 1.3, 0.9, 1.2); }
  add(50.2, -0.75, 11.6, 1.0, 0.95, 0.9); add(48.9, -0.95, 12.7, 0.75, 0.65, 0.7); add(49.0, -0.8, 5.0, 0.7, 0.7, 0.8); add(45.6, -1.05, 14.0, 0.8, 0.6, 0.7);
  for (const x of [-64, -47, -39, -21, -12, 14, 22, 33, 41]) { const s = x % 2 ? 1 : -1, z = gullyZ(x) + s * 8.1; add(x, heightAt(x, z) - 0.35, z, r.range(0.8, 1.3), r.range(0.7, 1), r.range(0.7, 1.1)); }
  for (const [x, o] of [[-58, 6.6], [-31, -6.3], [-17, 6.4], [13, -6.4], [27, 6.2], [36, -6.6]]) add(x, WATER_Y - 0.15, riverZ(x) + o, r.range(0.7, 1.1), r.range(0.6, 0.9), r.range(0.6, 1));
  const mat = new THREE.MeshLambertMaterial({ flatShading: true }); mat.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, U);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW, vU;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvW = (instanceMatrix * vec4(position, 1.)).xyz; vU = mat3(instanceMatrix) * normal;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D uNoise; varying vec3 vW, vU;').replace('#include <color_fragment>', `
      vec4 n = texture2D(uNoise, vec2((vW.x + vW.z) * .09, vW.y * .13)); vec3 c = mix(${lin(0x75837e)}, ${lin(0xbab39b)}, smoothstep(.25, .75, n.r));
      c *= .90 + .2 * n.b; c = mix(c, mix(${lin(0x4c8a3c)}, ${lin(0x93bd48)}, n.b), smoothstep(.22, .46, normalize(vU).y + (n.r - .5) * .7) * step(-.45, vW.y));
      c *= mix(.55, 1., smoothstep(${(WATER_Y - 0.1).toFixed(2)}, ${(WATER_Y + 0.3).toFixed(2)}, vW.y)); diffuseColor.rgb = c;`);
  };
  const m = new THREE.InstancedMesh(g, mat, L.length), o = new THREE.Object3D();
  L.forEach(([x, y, z, sx, sy, sz, a], i) => { o.position.set(x, y, z); o.rotation.set(Math.sin(a) * 0.15, Math.sin(a) * 0.5 + (i % 2) * Math.PI, Math.cos(a) * 0.15); o.scale.set(sx, sy, sz); o.updateMatrix(); m.setMatrixAt(i, o.matrix); });
  m.castShadow = m.receiveShadow = true; m.name = 'cliffRocks'; m.computeBoundingSphere(); return m;
}

export function createEnvironment(scene, { quality = 'high' } = {}) {
  const U = { uNoise: { value: noiseTexture() }, uT: { value: 0 }, uP: { value: new THREE.Vector3(0, 0, 55) } };
  scene.background = new THREE.Color(FOG); scene.fog = new THREE.Fog(FOG, 38, 250);
  const root = new THREE.Group(); root.name = 'environment';
  const clouds = buildClouds(), motes = buildMotes(U), flies = buildButterflies(U), puffs = buildPuffs(U);
  root.add(buildTerrain(U), buildCliffRocks(U), buildRiver(U), buildFall(U), buildGullyMist(U), puffs, motes, flies, buildSky(U), clouds, buildBackdrop(U));

  const hemi = new THREE.HemisphereLight(0xb8e4f2, 0x5d7f55, 1.55);
  const sun = new THREE.DirectionalLight(0xffdca4, 3.0); sun.castShadow = true; sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.05; sun.shadow.intensity = 0.86;
  root.add(hemi, sun, sun.target); scene.add(root);

  // Paksi bayang tetap: anjakan dibundarkan ke satu teksel supaya tepi bayang tidak menggeletar.
  const right = new THREE.Vector3(0, 1, 0).cross(SUN_DIR).normalize(), up = SUN_DIR.clone().cross(right), c = new THREE.Vector3(); let texel = 0.03;
  function follow(p) {
    c.set(p.x, clamp(p.y, -2, 12), p.z); const a = c.dot(right), b = c.dot(up);
    c.addScaledVector(right, Math.round(a / texel) * texel - a).addScaledVector(up, Math.round(b / texel) * texel - b);
    sun.target.position.copy(c); sun.position.copy(c).addScaledVector(SUN_DIR, 60);
  }
  function setQuality(q) {
    const hi = q !== 'low', e = hi ? 30 : 22, size = hi ? 2048 : 1024, cam = sun.shadow.camera;
    cam.left = cam.bottom = -e; cam.right = cam.top = e; cam.near = 5; cam.far = 120; cam.updateProjectionMatrix(); texel = 2 * e / size;
    if (sun.shadow.mapSize.x !== size) { sun.shadow.mapSize.set(size, size); sun.shadow.map?.dispose(); sun.shadow.map = null; }
    motes.geometry.instanceCount = hi ? 118 : 50;
  }
  setQuality(quality); follow(U.uP.value);
  return {
    sun, setQuality,
    update(dt, t, playerPos) {
      U.uT.value = t; clouds.rotation.y = t * 0.0022;
      if (playerPos) { U.uP.value.copy(playerPos); follow(playerPos); }
    },
  };
}
