// Latar: kabus nebula (tekstur kecil sekali jana), bintang berkelip, debu cahaya terapung.
import { AdditiveBlending, BufferAttribute, BufferGeometry, DataTexture, DataUtils, HalfFloatType, LinearFilter, Mesh, PlaneGeometry, Points, RGBAFormat, ShaderMaterial, Vector2, Vector3 } from 'three';
import { rawakBenih } from './warna.js';

// Dikira dalam titik apungan: kecerunan 8-bit yang dibesarkan nampak berjalur pada skrin telefon.
function petaNebula() {
  const W = 72, H = 144, r = rawakBenih(11), data = new Uint16Array(W * H * 4), piksel = new Float32Array(W * H * 3);
  const dasar = [[7, 10, 31], [21, 17, 63], [10, 13, 44]];
  for (let y = 0; y < H; y++) {
    const t = y / (H - 1) * 2, i = Math.min(1, Math.floor(t));
    for (let x = 0; x < W; x++) for (let c = 0; c < 3; c++) piksel[(y * W + x) * 3 + c] = (dasar[i][c] + (dasar[i + 1][c] - dasar[i][c]) * (t - i)) / 255;
  }
  const tompok = [[60, 52, 190], [104, 48, 190], [20, 90, 170], [132, 60, 190], [30, 60, 170]];
  for (let n = 0; n < 80; n++) {
    // Tompok disusun sepanjang jalur pepenjuru supaya kelihatan seperti lengan galaksi
    const t = r(), cx = (t * 1.2 - 0.1 + (r() - 0.5) * 0.36) * W, cy = (0.18 + t * 0.66 + (r() - 0.5) * 0.36) * H;
    const j = (0.1 + r() * 0.3) * W, w = tompok[Math.floor(r() * tompok.length)], kuat = (0.05 + r() * 0.08) / 255;
    for (let y = Math.max(0, Math.ceil(cy - j)); y < Math.min(H, cy + j); y++) for (let x = Math.max(0, Math.ceil(cx - j)); x < Math.min(W, cx + j); x++) {
      const d = 1 - ((x - cx) ** 2 + (y - cy) ** 2) / (j * j);
      if (d > 0) for (let c = 0; c < 3; c++) piksel[(y * W + x) * 3 + c] += w[c] * kuat * d * d;
    }
  }
  for (let i = 0; i < W * H; i++) {
    for (let c = 0; c < 3; c++) data[i * 4 + c] = DataUtils.toHalfFloat(piksel[i * 3 + c]);
    data[i * 4 + 3] = DataUtils.toHalfFloat(1);
  }
  const t = new DataTexture(data, W, H, RGBAFormat, HalfFloatType);
  t.minFilter = t.magFilter = LinearFilter;
  t.needsUpdate = true;
  return t;
}

export function createLangit(bilBintang) {
  const u = { uRona: { value: new Vector3(1, 1, 1) }, uPeta: { value: petaNebula() }, uGeser: { value: new Vector2() }, uMasa: { value: 0 }, uDpr: { value: 1 } };
  const latar = new Mesh(new PlaneGeometry(2, 2), new ShaderMaterial({
    uniforms: u, depthTest: false, depthWrite: false,
    vertexShader: 'uniform vec2 uGeser; varying vec2 vUv; void main() { vUv = 0.5 + (uv - 0.5) * 0.86 + uGeser * 0.5; gl_Position = vec4(position.xy, 1.0, 1.0); }',
    fragmentShader: `uniform sampler2D uPeta; uniform vec3 uRona; varying vec2 vUv;
      void main() { float n = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
      gl_FragColor = vec4(texture2D(uPeta, vUv).rgb * uRona + (n - 0.5) / 255.0, 1.0); }`,
  }));
  latar.frustumCulled = false; latar.renderOrder = -20;

  const r = rawakBenih(5), pos = new Float32Array(bilBintang * 3), sifat = new Float32Array(bilBintang * 3);
  for (let i = 0; i < bilBintang; i++) {
    pos.set([r() * 2.4 - 1.2, r() * 2.4 - 1.2, 0.3 + r() * 1.6], i * 3);
    const terang = r() ** 5;
    sifat.set([1.1 + terang * 4.2, r() * 6.28, r()], i * 3);
  }
  const geo = new BufferGeometry();
  geo.setAttribute('position', new BufferAttribute(pos, 3));
  geo.setAttribute('aSifat', new BufferAttribute(sifat, 3));
  const bintang = new Points(geo, new ShaderMaterial({
    uniforms: u, depthTest: false, depthWrite: false, blending: AdditiveBlending,
    vertexShader: `uniform vec2 uGeser; uniform float uMasa, uDpr; attribute vec3 aSifat; varying vec4 vC;
      void main() { gl_Position = vec4(position.xy - uGeser * position.z, 0.9999, 1.0);
      gl_PointSize = aSifat.x * uDpr * 1.5;
      float k = 0.62 + 0.38 * sin(uMasa * (0.5 + aSifat.z) + aSifat.y);
      vC = vec4(mix(vec3(0.66, 0.78, 1.0), vec3(0.88, 0.76, 1.0), aSifat.z), k); }`,
    fragmentShader: 'varying vec4 vC; void main() { float d = length(gl_PointCoord - 0.5) * 2.0; gl_FragColor = vec4(vC.rgb, vC.a * (smoothstep(0.55, 0.1, d) + 0.3 * smoothstep(1.0, 0.0, d))); }',
  }));
  bintang.frustumCulled = false; bintang.renderOrder = -19;
  return { latar, bintang, u };
}
