// Semua teks dalam dunia: nombor paksi (satu mesh, saiz tetap dalam piksel), nombor kuadran, label terapung.
import {
  BufferAttribute, BufferGeometry, CanvasTexture, Mesh, MeshBasicMaterial, NoColorSpace, PlaneGeometry,
  ShaderMaterial, Vector2, Vector3,
} from 'three';
import { fmtNombor } from '../logik.js';
import { FON, WARNA, css, vek } from './warna.js';
import { bahagianKoordinat } from './label.js';

const VERT = `
attribute vec2 aSudut; attribute vec2 aAnjak; attribute vec3 aWarna; attribute vec2 aNilai;
uniform vec2 uSkrin, uSaiz; uniform vec3 uTanda; uniform vec2 uGeser;
varying vec2 vUv; varying vec3 vWarna;
void main() {
  vUv = uv; vWarna = aWarna;
  // aNilai.x: 0 paksi-x, 1 paksi-y, 2 asalan, 3 tiada
  float sx = step(abs(aNilai.y - uTanda.x), 0.1), sy = step(abs(aNilai.y - uTanda.y), 0.1);
  float kena = aNilai.x < 0.5 ? sx : aNilai.x < 1.5 ? sy : aNilai.x < 2.5 ? max(sx, sy) : 0.0;
  float skala = 1.0 + 0.42 * kena * uTanda.z;
  vec4 q = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  q.xy += ((aSudut * skala + aAnjak * (1.0 + 0.18 * kena * uTanda.z)) * uSaiz + uGeser) * 2.0 / uSkrin * q.w;
  gl_Position = q;
}`;
const FRAG = `
uniform sampler2D uPeta; uniform float uAlfa; varying vec2 vUv; varying vec3 vWarna;
void main() { vec4 t = texture2D(uPeta, vUv); gl_FragColor = vec4(t.rgb * vWarna, t.a * uAlfa); if (gl_FragColor.a < 0.01) discard; }`;

function kanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const g = c.getContext('2d');
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
  return [c, g];
}

function bahanTeks(peta) {
  return new ShaderMaterial({
    vertexShader: VERT, fragmentShader: FRAG, transparent: true, depthWrite: false, depthTest: false,
    uniforms: {
      uPeta: { value: peta }, uSkrin: { value: new Vector2(1, 1) }, uSaiz: { value: new Vector2(13, 13) },
      uTanda: { value: new Vector3(99, 99, 0) }, uGeser: { value: new Vector2() }, uAlfa: { value: 1 },
    },
  });
}

// senarai: {titik:[x,y,z], uv:[u0,v0,u1,v1], saiz:[w,h], anjak:[x,y], warna, nilai:[kod,n]}
function meshLabel(senarai, bahan) {
  const n = senarai.length, geo = new BufferGeometry(), indeks = [];
  const data = { position: [3, []], uv: [2, []], aSudut: [2, []], aAnjak: [2, []], aWarna: [3, []], aNilai: [2, []] };
  senarai.forEach((l, i) => {
    const w = vek(l.warna), [u0, v0, u1, v1] = l.uv;
    for (const [a, b] of [[0, 0], [1, 0], [1, 1], [0, 1]]) {
      data.position[1].push(...l.titik);
      data.uv[1].push(a ? u1 : u0, b ? v1 : v0);
      data.aSudut[1].push((a - 0.5) * l.saiz[0], (b - 0.5) * l.saiz[1]);
      data.aAnjak[1].push(...l.anjak);
      data.aWarna[1].push(w.x, w.y, w.z);
      data.aNilai[1].push(...l.nilai);
    }
    indeks.push(i * 4, i * 4 + 1, i * 4 + 2, i * 4, i * 4 + 2, i * 4 + 3);
  });
  for (const [nama, [s, d]] of Object.entries(data)) geo.setAttribute(nama, new BufferAttribute(new Float32Array(d), s));
  geo.setIndex(indeks);
  const m = new Mesh(geo, bahan);
  m.frustumCulled = false;
  return m;
}

export function createTeks(had) {
  // Atlas: dua baris sel 128x128 (nombor, x, y), kemudian empat sel 256x256 (kuadran)
  const [c, g] = kanvas(1024, 512);
  const isi = [];
  for (let i = -had; i <= had; i++) isi.push(fmtNombor(i));
  isi.push('x', 'y');
  const sel = {};
  isi.forEach((t, i) => {
    const x = (i % 8) * 128, y = Math.floor(i / 8) * 128;
    g.font = `700 78px ${FON}`;
    g.strokeStyle = '#060920'; g.lineWidth = 20; g.strokeText(t, x + 64, y + 66);
    g.fillStyle = '#fff'; g.fillText(t, x + 64, y + 66);
    sel[t] = [x / 1024, 1 - (y + 128) / 512, (x + 128) / 1024, 1 - y / 512];
  });
  g.font = `700 170px ${FON}`; g.fillStyle = '#fff';
  const kuad = ['I', 'II', 'III', 'IV'];
  kuad.forEach((t, i) => g.fillText(t, i * 256 + 128, 390));
  const peta = new CanvasTexture(c);
  peta.colorSpace = NoColorSpace; peta.anisotropy = 4;

  const label = [], besar = [1.64, 1.64];
  for (let i = -had; i <= had; i++) {
    const uv = sel[fmtNombor(i)];
    if (i === 0) { label.push({ titik: [0, 0, 0], uv, saiz: besar, anjak: [-0.72, -0.86], warna: WARNA.teks, nilai: [2, 0] }); continue; }
    label.push({ titik: [i, 0, 0], uv, saiz: besar, anjak: [i < 0 ? -0.12 : 0, -0.92], warna: WARNA.x, nilai: [0, i] });
    label.push({ titik: [0, 0, -i], uv, saiz: besar, anjak: [i < 0 ? -0.98 : -0.76, 0], warna: WARNA.y, nilai: [1, i] });
  }
  label.push({ titik: [had + 0.62, 0, 0], uv: sel.x, saiz: [2, 2], anjak: [0, 0.98], warna: WARNA.x, nilai: [3, 0] });
  label.push({ titik: [0, 0, -had - 0.55], uv: sel.y, saiz: [2, 2], anjak: [0.98, 0], warna: WARNA.y, nilai: [3, 0] });
  const nombor = meshLabel(label, bahanTeks(peta));
  nombor.renderOrder = 5;

  // Nombor kuadran terbaring pada satah
  const geoK = new BufferGeometry(), pos = [], uvs = [], idx = [];
  [[1, 1], [-1, 1], [-1, -1], [1, -1]].forEach(([sx, sy], i) => {
    const q = new PlaneGeometry(2.7, 2.7).rotateX(-Math.PI / 2).translate(sx * 3.5, 0, -sy * 3.5);
    pos.push(...q.attributes.position.array);
    for (let j = 0; j < 4; j++) uvs.push((i + (j % 2)) / 4, j < 2 ? 0.49 : 0);
    idx.push(...Array.from(q.index.array, (v) => v + i * 4));
  });
  geoK.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3));
  geoK.setAttribute('uv', new BufferAttribute(new Float32Array(uvs), 2));
  geoK.setIndex(idx);
  const kuadran = new Mesh(geoK, new MeshBasicMaterial({ map: peta, color: 0x9db4ff, transparent: true, opacity: 0.24, depthWrite: false }));
  kuadran.renderOrder = 3;

  // Label terapung bagi titik dipilih
  const LW = 384, LH = 120;
  const [lc, lg] = kanvas(LW, LH);
  const petaL = new CanvasTexture(lc);
  petaL.colorSpace = NoColorSpace; petaL.generateMipmaps = true;
  const bahanL = bahanTeks(petaL);
  bahanL.uniforms.uSaiz.value.set(32, 32);
  const terapung = meshLabel([{ titik: [0, 0, 0], uv: [0, 0, 1, 1], saiz: [LW / LH, 1], anjak: [0, 0], warna: 0xffffff, nilai: [3, 0] }], bahanL);
  terapung.renderOrder = 20;
  terapung.visible = false;
  let kunci = '', separuhPil = 44, akhir = [null, 0];

  function tulis(p, warna) {
    akhir = [p, warna];
    const bahagian = bahagianKoordinat(p), k = bahagian.map(([t]) => t).join('') + warna;
    if (k === kunci) return;
    kunci = k;
    lg.clearRect(0, 0, LW, LH);
    lg.font = `700 64px ${FON}`;
    const lebar = bahagian.reduce((j, [t]) => j + lg.measureText(t).width, 0), w = lebar + 56;
    lg.beginPath(); lg.roundRect((LW - w) / 2, 8, w, LH - 16, 30);
    lg.fillStyle = 'rgba(8,11,38,0.94)'; lg.fill();
    lg.strokeStyle = css(warna); lg.lineWidth = 5; lg.stroke();
    lg.textAlign = 'left';
    let x = (LW - lebar) / 2;
    for (const [t, wn] of bahagian) { lg.fillStyle = css(wn); lg.fillText(t, x, LH / 2 + 3); x += lg.measureText(t).width; }
    petaL.needsUpdate = true;
    separuhPil = w / 2 * 32 / LH;
  }

  return {
    nombor, kuadran, terapung, tulis,
    get separuhPil() { return separuhPil; },
    lukisSemula() { const [p, warna] = akhir; kunci = ''; if (p) tulis(p, warna); },
    // Kotak piksel setiap nombor dan nama paksi; w dan h ialah separuh saiz
    kotakNombor(kam) {
      const s = nombor.material.uniforms.uSaiz.value.x;
      return label.map(({ titik: [x, , z], anjak }) => { const q = kam.keSkrin(x, -z); return { x: q.px + anjak[0] * s, y: q.py - anjak[1] * s, w: s * 0.55, h: s * 0.45 }; });
    },
    setSkrin(w, h, pxSeunit) {
      const s = Math.min(22, Math.max(13, pxSeunit * 0.47));
      nombor.material.uniforms.uSaiz.value.set(s, s);
      nombor.material.uniforms.uSkrin.value.set(w, h);
      bahanL.uniforms.uSkrin.value.set(w, h);
    },
  };
}
