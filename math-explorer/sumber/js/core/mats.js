// Bahan dan pembantu geometri dikongsi: satu gaya kartun, sedikit panggilan lukis.
import * as THREE from 'three';
import { mergeGeometries } from '../../vendor/BufferGeometryUtils.js';

export const PAL = {
  leaf: 0x3f9b46, leafDeep: 0x1f6b45, leafLime: 0x8cc63f, leafTeal: 0x1d8a72, bark: 0x7a4e2d, barkDark: 0x573620, wood: 0xb0713a, woodLight: 0xd39a55,
  stone: 0x8f9a93, stoneDark: 0x5f6d6a, stoneWarm: 0xb8ab8c, moss: 0x6fa03c, sand: 0xe0c48a, earth: 0xa9744a, grass: 0x6dbb45, grassDeep: 0x3f9440,
  water: 0x2bb3c0, waterDeep: 0x0f7f94, gold: 0xffc83d, crystal: 0x5be7ff, coral: 0xf0603f, cream: 0xfff1d0, ink: 0x1d2b2a, orchid: 0xd9549b,
};
const ramp = new THREE.DataTexture(new Uint8Array([118, 176, 226, 255]), 4, 1, THREE.RedFormat); ramp.minFilter = ramp.magFilter = THREE.NearestFilter; ramp.needsUpdate = true;
const cache = new Map();
// toon(0xff0000) | toon(0xffffff,{vertexColors:true}) | {emissive, emissiveIntensity, side, transparent, opacity}
export function toon(color = 0xffffff, o = {}) {
  const k = color + JSON.stringify(o); if (!cache.has(k)) cache.set(k, new THREE.MeshToonMaterial({ color, gradientMap: ramp, ...o })); return cache.get(k);
}
export const vtoon = (o = {}) => toon(0xffffff, { vertexColors: true, ...o });
// Warnakan semua bucu; pilihan warna kedua untuk kecerunan bawah ke atas.
export function paint(geo, color, colorTop) {
  const g = geo.index ? geo.toNonIndexed() : geo, p = g.attributes.position, a = new THREE.Color(color), b = new THREE.Color(colorTop ?? color), c = new Float32Array(p.count * 3), t = new THREE.Color();
  g.computeBoundingBox(); const y0 = g.boundingBox.min.y, h = Math.max(1e-5, g.boundingBox.max.y - y0);
  for (let i = 0; i < p.count; i++) { t.copy(a).lerp(b, (p.getY(i) - y0) / h); c.set([t.r, t.g, t.b], i * 3); }
  g.setAttribute('color', new THREE.BufferAttribute(c, 3)); g.deleteAttribute('uv'); return g;
}
// Gabung bahagian berwarna (hasil paint) menjadi satu geometri. flat = segi kasar low-poly.
export function merge(parts, flat = false) {
  const g = mergeGeometries(parts.map((q) => { const n = q.index ? q.toNonIndexed() : q; if (n.attributes.uv) n.deleteAttribute('uv'); return n; })); if (flat) g.computeVertexNormals(); return g;
}
export const at = (geo, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, s = 1) => geo.applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), typeof s === 'number' ? new THREE.Vector3(s, s, s) : new THREE.Vector3(...s)));
// Tulisan dipahat/dicat pada objek dunia: kembalikan CanvasTexture.
export function textTexture(text, { w = 256, h = 256, size = 150, color = '#fff1d0', bg = null, stroke = '#1d2b2a', font = '"Bowlby One", sans-serif' } = {}) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); if (bg) { x.fillStyle = bg; x.fillRect(0, 0, w, h); }
  x.font = `${size}px ${font}`; x.textAlign = 'center'; x.textBaseline = 'middle'; const m = x.measureText(text).width; if (m > w * 0.9) x.font = `${size * w * 0.9 / m}px ${font}`;
  x.lineJoin = 'round'; x.lineWidth = size * 0.12; if (stroke) { x.strokeStyle = stroke; x.strokeText(text, w / 2, h / 2 + size * 0.04); } x.fillStyle = color; x.fillText(text, w / 2, h / 2 + size * 0.04);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
