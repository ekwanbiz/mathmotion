// Kesan pertempuran. Semua dalam pool tetap, setiap keluarga satu draw call berinstans.
import * as THREE from '../lib/three.js';

const TAU = Math.PI * 2, rawak = (a, b) => a + Math.random() * (b - a);
const V = () => new THREE.Vector3();
const p0 = V(), p1 = V(), p2 = V(), wrn = new THREE.Color(), wrn2 = new THREE.Color();
const JINGGA = 0xff7a2a, ATAS = new THREE.Vector3(0, 1, 0);

// Campuran pra-darab: tambah=0 menutup latar (nampak di arena cerah), tambah=1 bercahaya sahaja.
const TAMAT = `
uniform float dummy;
void siap(vec3 c, float a, float tambah){
  if (a < .004) discard;
  gl_FragColor = vec4(c, 1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  gl_FragColor = vec4(gl_FragColor.rgb * a, a * (1. - tambah));
}`;
const HINGAR = `
float acak(vec2 p){ return fract(sin(dot(p, vec2(12.99, 78.23))) * 43758.55); }
float hingar(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f);
  return mix(mix(acak(i), acak(i+vec2(1,0)), f.x), mix(acak(i+vec2(0,1)), acak(i+vec2(1,1)), f.x), f.y); }`;

function bahan(vertexShader, fragmentShader, lain) {
  return new THREE.ShaderMaterial({
    vertexShader, fragmentShader, uniforms: { dummy: { value: 0 } }, transparent: true, depthWrite: false, side: THREE.DoubleSide,
    blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
    ...lain,
  });
}

// Data instans padat dalam satu Float32Array; yang mati ditukar dengan yang terakhir.
class Kolam {
  constructor(scene, n, medan, geoAsas, mat, susun) {
    this.maks = n; this.n = 0; this.putar = 0;
    this.L = medan.reduce((j, m) => j + m[1], 0);
    this.d = new Float32Array(n * this.L);
    this.buf = new THREE.InstancedInterleavedBuffer(this.d, this.L, 1).setUsage(THREE.DynamicDrawUsage);
    const g = new THREE.InstancedBufferGeometry();
    g.index = geoAsas.index;
    for (const k in geoAsas.attributes) g.setAttribute(k, geoAsas.attributes[k]);
    let o = 0;
    for (const [nama, s] of medan) { g.setAttribute(nama, new THREE.InterleavedBufferAttribute(this.buf, s, o)); o += s; }
    g.instanceCount = 0;
    this.g = g;
    this.mesh = new THREE.Mesh(g, mat);
    this.mesh.frustumCulled = false; this.mesh.visible = false; this.mesh.renderOrder = susun;
    scene.add(this.mesh);
  }
  tambah() {                       // pulangkan ofset; bila penuh, guna semula secara bergilir
    const i = this.n < this.maks ? this.n++ : (this.putar = (this.putar + 1) % this.maks);
    return i * this.L;
  }
  buang(i) {
    const L = this.L, z = --this.n * L;
    if (i * L !== z) this.d.copyWithin(i * L, z, z + L);
  }
  hantar() {
    this.g.instanceCount = this.n; this.mesh.visible = this.n > 0;
    if (!this.n) return;
    this.buf.clearUpdateRanges(); this.buf.addUpdateRange(0, this.n * this.L); this.buf.needsUpdate = true;
  }
}

/* ---------- zarah (kepul legap + cahaya) ---------- */
// 0-3 pos,saiz | 4-7 vel,pusing | 8-11 warna,jenis | 12-15 t,hayat,benih,kembang | 16-19 graviti,seret,pusingan,slot
const MEDAN_ZARAH = [['aPos', 4], ['aVel', 4], ['aCol', 4], ['aHid', 4], ['aFiz', 4]];

const KEPUL_V = `
attribute vec4 aPos, aVel, aCol, aHid;
varying vec2 vUv; varying vec4 vCol; varying vec2 vT;
void main(){
  vUv = position.xy; vCol = aCol; vT = vec2(aHid.x, aHid.z);
  float t = max(aHid.x, 0.);
  float s = aPos.w * mix(.35, 1., 1. - pow(1. - min(t * 3.5, 1.), 3.)) * (1. + aHid.w * t);
  if (aHid.x < 0.) s = 0.;
  vec4 mv = modelViewMatrix * vec4(aPos.xyz, 1.);
  mv.xy += position.xy * s;
  gl_Position = projectionMatrix * mv;
}`;
// Kepulan bola kartun: tepi berlobus, cahaya tiga jalur, terhakis bila tua.
const KEPUL_F = `
varying vec2 vUv; varying vec4 vCol; varying vec2 vT;
${TAMAT}${HINGAR}
void main(){
  float r = length(vUv), a = atan(vUv.y, vUv.x), b = vT.y * 40.;
  float tepi = .9 + .035 * abs(sin(a * 2.5 + b)) * 2. - .05 + .03 * sin(a * 3. - b * 1.7);
  r /= tepi;
  if (r > 1.) discard;
  float t = clamp(vT.x, 0., 1.);
  float h = hingar(vUv * 2.6 + b) * .65 + hingar(vUv * 6. - b) * .35;
  float hakis = smoothstep(.42, 1., t) * 1.05;
  if (h < hakis) discard;
  vec3 n = vec3(vUv / tepi, sqrt(max(0., 1. - r * r)));
  n.xy += (h - .5) * .28;
  float l = dot(normalize(n), normalize(vec3(-.4, .75, .5))) * .5 + .5;
  float jalur = l > .74 ? 1. : l > .45 ? .55 : .15;
  vec3 c;
  if (vCol.a < .5) {                         // api
    vec3 w = vCol.rgb;
    float panas = clamp((1. - t * 1.75) * .75 + (l - .5) * .7, 0., 1.);
    vec3 cerah = mix(w, vec3(1., .72, .12), .6) * 2.3;
    if (w.b > w.r) cerah = mix(w, vec3(1.), .55) * 1.7;
    c = panas > .72 ? mix(cerah, vec3(2.6, 2.4, 1.9), .55) : panas > .5 ? cerah : panas > .28 ? w * w * 1.9 + w * .2 : panas > .12 ? w * .62 : w * .2 + .05;
    float tua = smoothstep(.38, .7, t);
    c = mix(c, mix(vec3(.10, .10, .13), vec3(.34, .34, .40), jalur), tua);
    c = mix(c, w * 2.2, step(h, hakis + .07) * step(.02, hakis) * (1. - tua * .6));
  } else {                                   // asap
    c = mix(vCol.rgb * .6, vCol.rgb * 1.35, jalur);
  }
  c *= mix(1., .55, smoothstep(.86, .97, r)); // garis tepi kartun
  siap(c, 1., 0.);
}`;

const CAHAYA_V = `
attribute vec4 aPos, aVel, aCol, aHid;
varying vec2 vUv; varying vec4 vCol; varying vec2 vT;
void main(){
  vUv = position.xy; vCol = aCol; vT = vec2(aHid.x, aHid.z);
  float t = max(aHid.x, 0.), s = aPos.w * (1. + aHid.w * t);
  if (aHid.x < 0.) s = 0.;
  vec4 mv = modelViewMatrix * vec4(aPos.xyz, 1.);
  if (aCol.a < .5) {                         // percikan: regang ikut halaju
    vec3 v = (modelViewMatrix * vec4(aVel.xyz, 0.)).xyz;
    float pj = length(v.xy);
    vec2 d = pj > .001 ? v.xy / pj : vec2(0., 1.);
    float tebal = s * (1. - t * t * .85);
    mv.xy += d * position.y * (tebal + min(pj * .032, .75) * (1. - t * .6)) + vec2(-d.y, d.x) * position.x * tebal;
  } else {
    float k = cos(aVel.w), j = sin(aVel.w);
    mv.xy += mat2(k, j, -j, k) * position.xy * s;
    mv.z += .15;
  }
  gl_Position = projectionMatrix * mv;
}`;
// jenis 0 percikan, 1 sinar lembut (tambah), 2 kilat berbucu (menutup latar), 3 bebola tenaga
const CAHAYA_F = `
varying vec2 vUv; varying vec4 vCol; varying vec2 vT;
${TAMAT}
void main(){
  float r = length(vUv), t = clamp(vT.x, 0., 1.), pudar = 1. - t;
  vec3 w = vCol.rgb;
  if (vCol.a < .5) {
    float x = abs(vUv.x), d = max(x, abs(vUv.y) * .92 + x * .3);
    float a = 1. - smoothstep(.8, 1., d);
    float teras = 1. - smoothstep(.12, .4, x + abs(vUv.y) * .35);
    siap(mix(w * 1.25, vec3(2.2), teras * (1. - t * .5)), a * smoothstep(0., .25, pudar), .15);
  } else if (vCol.a < 1.5) {
    float a = pow(max(0., 1. - r), 2.);
    siap(w * 1.8, a * pudar * pudar * .9, .8);
  } else if (vCol.a < 2.5) {
    float sd = atan(vUv.y, vUv.x), b = vT.y * 30.;
    float bucu = .5 + .32 * pow(abs(cos(sd * 3. + b)), 5.) + .2 * pow(abs(cos(sd * 5. - b)), 9.);
    bucu *= 1. - t * .35;
    float a = 1. - smoothstep(bucu - .04, bucu, r);
    float dalam = 1. - smoothstep(bucu * .56, bucu * .7, r);
    float lubang = smoothstep(t * 1.3 - .55, t * 1.3 - .45, r);
    vec3 c = mix(mix(w * 1.3, w * .8, smoothstep(bucu * .75, bucu, r)), vec3(2.6), dalam);
    siap(c, a * lubang, 0.);
  } else {
    float a = 1. - smoothstep(.5, .56, r), luar = pow(max(0., 1. - r), 1.5) * .7;
    vec3 c = mix(w * 1.1, vec3(2.4), 1. - smoothstep(.2, .34, r));
    siap(mix(w * 1.5, c, a), max(a, luar), (1. - a) * .7);
  }
}`;

/* ---------- alur laser ---------- */
// 0-3 a,lebar | 4-7 b,t | 8-11 warna,jenis | 12-13 hayat,benih
const ALUR_V = `
attribute vec4 aA, aB, aCol; attribute vec2 aHid;
varying vec2 vUv; varying vec4 vCol; varying vec4 vI;
void main(){
  float pj = distance(aA.xyz, aB.xyz);
  vec3 a = (modelViewMatrix * vec4(aA.xyz, 1.)).xyz, b = (modelViewMatrix * vec4(aB.xyz, 1.)).xyz;
  vec3 p = mix(a, b, position.x);
  vec3 sisi = cross(b - a, p); float m = length(sisi);
  sisi = m > .0001 ? sisi / m : vec3(1., 0., 0.);
  float w = aA.w * (aCol.a > .5 && aCol.a < 1.5 ? 1. : 1. + max(0., -p.z - 8.) * .035);
  p += sisi * position.y * w;
  vUv = vec2(position.x * pj, position.y); vCol = aCol; vI = vec4(aB.w, pj, aHid.y, w);
  gl_Position = projectionMatrix * vec4(p, 1.);
}`;
const ALUR_F = `
varying vec2 vUv; varying vec4 vCol; varying vec4 vI;
${TAMAT}
void main(){
  float t = clamp(vI.x, 0., 1.), pj = vI.y, s = vUv.x, y = vUv.y, ay = abs(y);
  vec3 w = vCol.rgb;
  if (vCol.a < .5 || vCol.a > 1.5) {         // bolt nipis: ekor mengejar kepala
    float ekor = pj * max(0., (t - .22) / .78), depan = pj;
    if (s < ekor) discard;
    float tirus = smoothstep(ekor, ekor + max(1.2, (depan - ekor) * .6), s);
    float hujung = 1. - smoothstep(depan - .25, depan, s) * .7;
    float leb = max(.08, tirus * hujung) * .62;
    float badan = 1. - smoothstep(leb - .1, leb, ay);
    float teras = 1. - smoothstep(leb * .34, leb * .52, ay);
    float cahaya = pow(max(0., 1. - ay), 2.2) * .5 * tirus;
    vec3 c = mix(w * 1.05, vec3(2.5), teras);
    siap(mix(w * 1.6, c, badan), max(badan, cahaya), (1. - badan) * .7);
    return;
  }
  // kuat: teras putih, sarung berwarna, dua helai lingkaran
  float buka = smoothstep(0., .1, t), tutup = 1. - smoothstep(.55, 1., t);
  float tb = (.5 + .16 * (1. - smoothstep(.06, .3, t))) * buka * mix(.04, 1., tutup);
  tb *= 1. + .07 * sin(s * 7. - t * 60. + vI.z * 9.);
  tb *= mix(.6, 1., smoothstep(0., .5, s));
  float dari = pj * smoothstep(.72, 1.05, t);
  if (s < dari) discard;
  float badan = 1. - smoothstep(tb - .05, tb, ay);
  float teras = 1. - smoothstep(tb * .42, tb * .56, ay);
  float cahaya = pow(max(0., 1. - ay), 2.) * .6 * tutup * buka;
  vec3 c = mix(w * 1.25, w * .55, smoothstep(tb * .62, tb * .95, ay));
  c = mix(c, vec3(2.7), teras);
  float a = max(badan, cahaya), tambah = (1. - badan) * .75;
  vec3 k = mix(w * 1.5, c, badan);
  float amp = (.52 + t * .22) * buka, f = s * 3.4 - t * 26.;
  for (int i = 0; i < 2; i++) {
    float fz = f + float(i) * 3.14159, yy = sin(fz) * amp, z = cos(fz);
    float jr = abs(y - yy) / (1. + abs(cos(fz)) * amp * .9);
    float hl = (1. - smoothstep(.045, .075, jr)) * tutup;
    if (z < 0.) hl *= 1. - badan;
    vec3 hc = mix(w * .7, mix(w, vec3(1.), .55) * 1.7, step(jr, .035));
    k = mix(k, hc, hl); a = max(a, hl); tambah *= 1. - hl;
  }
  siap(k, a, tambah);
}`;

/* ---------- cincin dan cakera ---------- */
// 0-3 pos,r | 4-7 normal,t | 8-11 warna,jenis | 12-13 hayat,benih   (jenis 0 kejutan, 1 amaran, 2 cincin alur)
const CINCIN_V = `
attribute vec4 aPos, aNor, aCol; attribute vec2 aHid;
varying vec2 vUv; varying vec4 vCol; varying vec4 vI;
void main(){
  vec3 n = normalize(aNor.xyz), u = abs(n.y) > .9 ? vec3(1., 0., 0.) : normalize(cross(vec3(0., 1., 0.), n)), v = cross(n, u);
  float s = aNor.w < 0. ? 0. : aPos.w * 1.12;
  vUv = position.xy * 1.12; vCol = aCol; vI = vec4(aNor.w, aHid.x, aHid.y, aPos.w);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(aPos.xyz + (u * position.x + v * position.y) * s, 1.);
}`;
const CINCIN_F = `
varying vec2 vUv; varying vec4 vCol; varying vec4 vI;
${TAMAT}
float jalur(float x, float a, float b, float h){ return smoothstep(a - h, a + h, x) * (1. - smoothstep(b - h, b + h, x)); }
void main(){
  float r = length(vUv), t = clamp(vI.x, 0., 1.), h = max(fwidth(r), .002), sd = atan(vUv.y, vUv.x);
  vec3 w = vCol.rgb;
  if (vCol.a > .5 && vCol.a < 1.5) {
    if (r > 1.08) discard;
    float lepas = vI.x * vI.y, isi = min(1., lepas / max(.01, vI.y - .14)), kilat = step(1., isi);
    float masuk = min(1., lepas * 9.);
    float d = r / mix(.6, 1., masuk);
    float denyut = .5 + .5 * sin(isi * isi * 46.);
    vec3 c = w * .55; float a = (1. - smoothstep(.97 - h, .97 + h, d)) * .34;   // dasar
    float penuh = 1. - smoothstep(isi * .93 - h, isi * .93 + h, d);             // isian
    float serong = smoothstep(.42, .5, abs(fract((vUv.x + vUv.y) * vI.w * .55 - lepas * .9) - .5) * 1.0);
    c = mix(c, mix(w, w * .62, serong * .8), penuh); a = mix(a, .82, penuh);
    float muka = jalur(d, isi * .93 - .035, isi * .93, h);                       // muka isian
    c = mix(c, vec3(2.2, 1.7, 1.2), muka); a = max(a, muka);
    float gelap = jalur(d, .9, 1.04, h);                                         // rangka gelap + jalur cerah + sengkang
    c = mix(c, vec3(.09, .0, .01), gelap); a = max(a, gelap * .92);
    float putus = step(.22, fract(sd / 6.28318 * 16. + lepas * .35));
    float terang = jalur(d, .935, 1.0, h) * mix(.35, 1., putus);
    c = mix(c, mix(w * 1.5, vec3(2.3, 1.6, 1.2), denyut * .6), terang);
    c = mix(c, vec3(2.4, 1.8, 1.4), kilat * .75 * step(d, .93));
    siap(c, a * masuk, 0.);
    return;
  }
  float k = 1. - pow(1. - t, 3.), tebal = (vCol.a > 1.5 ? .2 : .3) * (1. - t) * (1. - t * .4) + .012;
  float luar = k, dalam = max(0., k - tebal);
  float cin = jalur(r, dalam, luar, h), muka = jalur(r, luar - tebal * .3, luar, h);
  float jejari = step(.45, fract(sd / 6.28318 * 22. + vI.z * 7.));
  float ekor = smoothstep(max(0., dalam - .32), dalam, r) * (1. - step(dalam, r)) * .45 * mix(.35, 1., jejari);
  float pudar = 1. - smoothstep(.55, 1., t);
  vec3 c = mix(mix(w * .6, w * 1.35, smoothstep(dalam, luar, r)), mix(w, vec3(1.), .7) * 2.1, muka);
  siap(c, max(cin, ekor) * pudar, .1 + .4 * (1. - cin));
}`;

/* ---------- bayang dash ---------- */
const HANTU_V = `
attribute vec4 aPos; attribute vec2 aHid; varying vec3 vN, vP; varying float vT;
void main(){
  float c = cos(aPos.w), s = sin(aPos.w); mat3 m = mat3(c, 0., -s, 0., 1., 0., s, 0., c);
  vT = aHid.x; vec4 mv = modelViewMatrix * vec4(m * (position * (1. - aHid.x * .12)) + aPos.xyz, 1.);
  vN = normalMatrix * (m * normal); vP = mv.xyz; gl_Position = projectionMatrix * mv;
}`;
const HANTU_F = `
varying vec3 vN, vP; varying float vT;
${TAMAT}
void main(){
  float f = 1. - abs(dot(normalize(vN), normalize(-vP)));
  vec3 c = mix(vec3(.0, .13, .9), vec3(.05, .75, 1.7), smoothstep(.35, .9, f));
  siap(c, (.4 + .5 * smoothstep(.2, .9, f)) * (1. - vT), .1);
}`;
function geoHantu() {
  const b = [], tambah = (g, x, y, z, rx = 0) => {
    g = g.index ? g.toNonIndexed() : g; g.deleteAttribute('uv'); g.rotateX(rx); g.translate(x, y, z); b.push(g);
  };
  const K = (w, h, d, r) => new THREE.RoundedBoxGeometry(w, h, d, 2, r);
  tambah(K(0.92, 0.72, 0.62, 0.2), 0, 1.3, 0.12, 0.3);
  tambah(K(0.66, 0.5, 0.56, 0.18), 0, 1.92, 0.36, 0.15);
  tambah(K(0.54, 0.3, 0.42, 0.12), 0, 0.88, -0.05);
  for (const s of [-1, 1]) {
    tambah(K(0.32, 0.36, 0.38, 0.12), s * 0.62, 1.48, 0.12);
    tambah(new THREE.CapsuleGeometry(0.13, 0.5, 3, 8), s * 0.68, 1.12, -0.12, 0.9);
    tambah(new THREE.CapsuleGeometry(0.16, 0.42, 3, 8), s * 0.26, 0.6, s * 0.16 - 0.15, s * -0.55 + 0.3);
    tambah(K(0.32, 0.22, 0.5, 0.09), s * 0.26, 0.24, s * 0.36 - 0.26, 0.2);
  }
  return THREE.mergeGeometries(b);
}

/* ---------- teks terapung: atlas glif, satu draw call ---------- */
const AKS = Array.from({ length: 95 }, (_, i) => String.fromCharCode(32 + i)).join('') + '×÷−', LAJUR = 10;
const TEKS_V = `
attribute vec4 aPos, aGlif, aCol; attribute vec2 aSel; varying vec2 vUv; varying vec4 vCol; varying float vY;
void main(){
  vec4 mv = modelViewMatrix * vec4(aPos.xyz, 1.);
  float s = aPos.w * max(1., -mv.z / 11.);
  mv.xy += (position.xy * .5 * vec2(1., 1.) + vec2(aGlif.x, 0.)) * s;
  vec2 q = position.xy * .5 + .5; vY = q.y;
  vUv = vec2((aSel.x + q.x) / ${LAJUR}., 1. - (aSel.y + 1. - q.y) / ${LAJUR}.); vCol = aCol;
  gl_Position = projectionMatrix * mv;
}`;
const TEKS_F = `
uniform sampler2D peta; varying vec2 vUv; varying vec4 vCol; varying float vY;
${TAMAT}
void main(){
  vec4 x = texture2D(peta, vUv);
  vec3 c = mix(vCol.rgb * vCol.rgb * 1.1, mix(vCol.rgb, vec3(1.), .12) * 1.8, smoothstep(.36, .62, vY));
  siap(mix(vec3(.008, .014, .045), c, smoothstep(.35, .65, x.r / max(x.a, .01))), smoothstep(.05, .75, x.a) * vCol.a, 0.);
}`;
class Atlas {
  constructor(besar) {
    this.c = document.createElement('canvas'); this.c.width = this.c.height = besar;
    this.lebar = new Float32Array(AKS.length); this.peta = new Map([...AKS].map((k, i) => [k, i]));
    this.tex = new THREE.CanvasTexture(this.c); this.tex.anisotropy = 2;
    this.lukis();
    document.fonts?.load?.('64px "Russo One"').then(f => { if (f.length) this.lukis(); }).catch(() => {});
  }
  lukis() {
    const x = this.c.getContext('2d'), s = this.c.width / LAJUR, f = s * 0.6;
    x.clearRect(0, 0, this.c.width, this.c.width);
    x.font = `${f}px "Russo One", "Arial Black", Impact, sans-serif`; x.textAlign = 'center'; x.textBaseline = 'alphabetic'; x.lineJoin = 'round';
    [...AKS].forEach((k, i) => {
      const cx = (i % LAJUR + 0.5) * s, cy = (Math.floor(i / LAJUR) + 0.72) * s;
      this.lebar[i] = x.measureText(k).width / s;
      x.strokeStyle = '#000'; x.lineWidth = s * 0.17; x.strokeText(k, cx, cy);
      x.fillStyle = '#f00'; x.fillText(k, cx, cy);
    });
    this.tex.needsUpdate = true;
  }
}

export class Kesan {
  constructor(scene, { kualiti = 'tinggi' } = {}) {
    const T = kualiti === 'tinggi';
    this.k = T ? 1 : 0.6;
    const petak = new THREE.PlaneGeometry(2, 2), alur = new THREE.PlaneGeometry(1, 2, 24, 1).translate(0.5, 0, 0);
    this.kepul = new Kolam(scene, T ? 150 : 80, MEDAN_ZARAH, petak, bahan(KEPUL_V, KEPUL_F, { transparent: false, depthWrite: true, blending: THREE.NoBlending }), 0);
    this.cincin = new Kolam(scene, 40, [['aPos', 4], ['aNor', 4], ['aCol', 4], ['aHid', 2]], petak,
      bahan(CINCIN_V, CINCIN_F, { polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -8 }), 2);
    this.hantu = new Kolam(scene, 8, [['aPos', 4], ['aHid', 2]], geoHantu(), bahan(HANTU_V, HANTU_F, { side: THREE.FrontSide }), 3);
    this.alur = new Kolam(scene, 24, [['aA', 4], ['aB', 4], ['aCol', 4], ['aHid', 2]], alur, bahan(ALUR_V, ALUR_F), 5);
    this.cahaya = new Kolam(scene, T ? 420 : 220, MEDAN_ZARAH, petak, bahan(CAHAYA_V, CAHAYA_F), 6);
    this.atlas = new Atlas(T ? 1024 : 640);
    this.glif = new Kolam(scene, 200, [['aPos', 4], ['aGlif', 4], ['aCol', 4], ['aSel', 2]], petak,
      bahan(TEKS_V, TEKS_F, { depthTest: false, uniforms: { dummy: { value: 0 }, peta: { value: this.atlas.tex } } }), 20);

    // Serpihan logam: berlanggar dengan lantai.
    const gs = new THREE.DodecahedronGeometry(0.5, 0).scale(1, 0.4, 0.7);
    this.nSerpih = T ? 56 : 28;
    this.serpih = new THREE.InstancedMesh(gs, new THREE.MeshStandardMaterial({ metalness: 0.55, roughness: 0.42, flatShading: true }), this.nSerpih);
    this.serpih.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.serpih.frustumCulled = false; this.serpih.count = 0; this.serpih.visible = false;
    for (let i = 0; i < this.nSerpih; i++) this.serpih.setColorAt(i, wrn.set(0xffffff));
    scene.add(this.serpih);
    this.cip = Array.from({ length: this.nSerpih }, () => ({ t: 9, hayat: 1, p: V(), v: V(), paksi: V(), s: 0.2, sudut: 0, w: 0, warna: new THREE.Color() }));
    this.iCip = 0;
    this.m4 = new THREE.Matrix4(); this.q = new THREE.Quaternion(); this.sk = V();

    this.tulis = Array.from({ length: 14 }, () => ({ t: 9, hayat: 1, s: '', p: V(), vx: 0, z: 1, warna: new THREE.Color(), id: new Uint8Array(20), n: 0, pj: 0 }));
    this.iTulis = 0;
    this.casan = Array.from({ length: 6 }, () => ({ o: null, t: 0, masa: 0, p: V(), baki: 0, warna: new THREE.Color() }));
    this.iCas = 0;
  }

  _zarah(K, jenis, x, y, z, vx, vy, vz, saiz, hayat, w, { lengah = 0, kembang = 0, graviti = 0, seret = 0, pusing = 0, slot = -1 } = KOSONG) {
    const o = K.tambah(), d = K.d;
    d[o] = x; d[o + 1] = y; d[o + 2] = z; d[o + 3] = saiz;
    d[o + 4] = vx; d[o + 5] = vy; d[o + 6] = vz; d[o + 7] = Math.random() * TAU;
    d[o + 8] = w.r; d[o + 9] = w.g; d[o + 10] = w.b; d[o + 11] = jenis;
    d[o + 12] = -lengah / hayat; d[o + 13] = hayat; d[o + 14] = Math.random(); d[o + 15] = kembang;
    d[o + 16] = graviti; d[o + 17] = seret; d[o + 18] = pusing; d[o + 19] = slot;
  }
  _cincin(jenis, p, r, n, w, hayat, lengah = 0) {
    const K = this.cincin, o = K.tambah(), d = K.d;
    d[o] = p.x; d[o + 1] = p.y; d[o + 2] = p.z; d[o + 3] = r;
    d[o + 4] = n.x; d[o + 5] = n.y; d[o + 6] = n.z; d[o + 7] = -lengah / hayat;
    d[o + 8] = w.r; d[o + 9] = w.g; d[o + 10] = w.b; d[o + 11] = jenis; d[o + 12] = hayat; d[o + 13] = Math.random();
  }

  laser(dari, ke, jenis = 'biasa') {
    const kuat = jenis === 'kuat', musuh = jenis === 'musuh';
    p0.copy(dari); p1.copy(ke); p2.subVectors(p1, p0);
    const pj = p2.length() || 0.001; p2.divideScalar(pj);
    wrn.set(musuh ? 0xff1426 : kuat ? 0x0a8dff : 0x0fb4ff);
    const K = this.alur, o = K.tambah(), d = K.d;
    d[o] = p0.x; d[o + 1] = p0.y; d[o + 2] = p0.z; d[o + 3] = kuat ? 0.62 : musuh ? 0.27 : 0.2;
    d[o + 4] = p1.x; d[o + 5] = p1.y; d[o + 6] = p1.z; d[o + 7] = 0;
    d[o + 8] = wrn.r; d[o + 9] = wrn.g; d[o + 10] = wrn.b; d[o + 11] = kuat ? 1 : musuh ? 2 : 0;
    d[o + 12] = kuat ? 0.36 : musuh ? 0.2 : 0.15; d[o + 13] = Math.random();
    const C = this.cahaya;
    this._zarah(C, 2, p0.x, p0.y, p0.z, 0, 0, 0, kuat ? 1.05 : 0.42, kuat ? 0.2 : 0.08, wrn);
    this._zarah(C, 1, p0.x, p0.y, p0.z, 0, 0, 0, kuat ? 2.2 : 0.9, kuat ? 0.34 : 0.12, wrn);
    if (!kuat) return;
    this._zarah(C, 2, p1.x, p1.y, p1.z, 0, 0, 0, 1.3, 0.24, wrn);
    wrn2.set(0x1fc4ff);
    const n = Math.min(5, 2 + Math.floor(pj / 3));
    for (let i = 0; i < n; i++) {
      sem.copy(p0).addScaledVector(p2, 0.5 + (pj - 1) * i / n);
      this._cincin(2, sem, 0.95 - i * 0.07, p2, wrn2, 0.26, i * 0.025);
    }
    for (let i = 0; i < 12 * this.k; i++) {   // percikan sepanjang alur
      const s = Math.random() * pj;
      this._zarah(C, 0, p0.x + p2.x * s, p0.y + p2.y * s, p0.z + p2.z * s, p2.x * 5 + rawak(-3, 3), p2.y * 5 + rawak(-2, 3), p2.z * 5 + rawak(-3, 3),
        rawak(0.035, 0.07), rawak(0.2, 0.42), wrn2, SERET);
    }
  }

  letupan(pos, { saiz = 1, warna = JINGGA } = KOSONG) {
    p0.copy(pos); wrn.set(warna);
    const s = saiz, a = Math.sqrt(s), C = this.cahaya, k = this.k * Math.min(1.5, 0.75 + s * 0.25);
    this._zarah(C, 2, p0.x, p0.y, p0.z, 0, 0, 0, 2.1 * s, 0.13, wrn, KEMBANG);
    this._zarah(C, 1, p0.x, p0.y, p0.z, 0, 0, 0, 2.6 * s, 0.34, wrn);
    for (let i = 0, n = Math.round(17 * k); i < n; i++) {
      arah(sem); const j = rawak(0.05, 0.4) * s, l = rawak(2, 8) * a;
      this._zarah(this.kepul, 0, p0.x + sem.x * j, p0.y + sem.y * j, p0.z + sem.z * j, sem.x * l, sem.y * l + 1.1, sem.z * l,
        (i < 4 ? rawak(0.48, 0.62) : rawak(0.2, 0.42)) * s, rawak(0.42, 0.8) * Math.min(1.5, a), wrn, setO(API, rawak(0, 0.06)));
    }
    wrn2.set(0x5a5f6e);
    for (let i = 0, n = Math.round(6 * k); i < n; i++) {
      arah(sem);
      this._zarah(this.kepul, 1, p0.x + sem.x * 0.4 * s, p0.y + sem.y * 0.3 * s, p0.z + sem.z * 0.4 * s, sem.x * 1.6 * a, rawak(0.8, 2), sem.z * 1.6 * a,
        rawak(0.24, 0.5) * s, rawak(0.75, 1.25), wrn2, setO(ASAP, rawak(0.1, 0.24)));
    }
    wrn2.copy(wrn).lerp(sem2.set(0xffd34a), wrn.b > wrn.r ? 0 : 0.5);
    this._percik(p0, i2(20 * k), 4 * a, 11 * a, wrn2, Math.min(1.6, a));
    this._cincin(0, p0, 2.5 * s, ATAS, wrn2, 0.42);
    for (let i = 0, n = Math.round(8 * k); i < n; i++) {
      const c = this.cip[this.iCip = (this.iCip + 1) % this.nSerpih];
      arah(sem); c.t = 0; c.hayat = rawak(0.9, 1.5); c.s = rawak(0.13, 0.3) * Math.min(1.8, a);
      c.p.copy(p0).addScaledVector(sem, 0.3 * s); c.v.copy(sem).multiplyScalar(rawak(3, 7) * a); c.v.y = Math.abs(c.v.y) + 2.5;
      arah(c.paksi); c.sudut = Math.random() * TAU; c.w = rawak(8, 20);
      if (i % 3) c.warna.set(0x2c2f3a); else c.warna.copy(wrn).multiplyScalar(0.8);
    }
  }
  _percik(p, n, l0, l1, w, z = 1) {
    for (let i = 0; i < n; i++) {
      arah(sem); const l = rawak(l0, l1);
      this._zarah(this.cahaya, 0, p.x, p.y, p.z, sem.x * l, sem.y * l + l0 * 0.5, sem.z * l, rawak(0.045, 0.095) * z, rawak(0.3, 0.7), w, PERCIK);
    }
  }
  percikan(pos, warna = 0x4fe3ff, n = 8) {
    p0.copy(pos); wrn.set(warna); lebat(wrn);
    this._zarah(this.cahaya, 2, p0.x, p0.y, p0.z, 0, 0, 0, 0.5, 0.11, wrn);
    this._percik(p0, Math.max(3, i2(n * this.k)), 2.5, 7, wrn, 0.85);
  }
  gelombang(pos, r = 4, warna = 0xffa040, masa = 0.6) {
    p0.copy(pos); p0.y += 0.09; wrn.set(warna); lebat(wrn);
    this._cincin(0, p0, r, ATAS, wrn, masa);
    this._cincin(0, p0, r * 0.62, ATAS, wrn, masa * 0.85, masa * 0.14);
    wrn2.set(0x9a9ba6);
    for (let i = 0, n = Math.round(10 * this.k); i < n; i++) {   // habuk ditolak keluar
      const a = i / n * TAU + rawak(-0.2, 0.2), l = r / masa * 0.8;
      this._zarah(this.kepul, 1, p0.x + Math.cos(a) * r * 0.2, p0.y + 0.1, p0.z + Math.sin(a) * r * 0.2, Math.cos(a) * l, rawak(0.3, 1), Math.sin(a) * l,
        rawak(0.14, 0.27) * Math.min(1.6, Math.sqrt(r / 3)), masa * rawak(0.8, 1.2), wrn2, HABUK);
    }
  }
  amaran(pos, r = 2, masa = 1) {
    p0.copy(pos); p0.y += 0.07; wrn.set(0xff1a1f);
    this._cincin(1, p0, r, ATAS, wrn, masa + 0.14);
  }
  teks(pos, teks, warna = 0xffffff, saiz = 1) {
    const e = this.tulis[this.iTulis = (this.iTulis + 1) % this.tulis.length], A = this.atlas;
    teks = String(teks);
    e.t = 0; e.hayat = 0.95; e.p.copy(pos); e.p.x += rawak(-0.18, 0.18); e.z = saiz; e.vx = rawak(-0.5, 0.5);
    e.warna.set(warna); e.n = Math.min(20, teks.length);
    for (let i = 0; i < e.n; i++) e.id[i] = A.peta.get(teks[i]) ?? 31;
  }
  jejak(pos, yaw = 0) {
    const K = this.hantu, o = K.tambah(), d = K.d;
    d[o] = pos.x; d[o + 1] = pos.y; d[o + 2] = pos.z; d[o + 3] = yaw; d[o + 4] = 0; d[o + 5] = 0.3;
    wrn.set(0x18b8ff); const s = Math.sin(yaw), c = Math.cos(yaw);
    for (let i = 0; i < 3; i++) this._zarah(this.cahaya, 0, pos.x + rawak(-0.5, 0.5), pos.y + rawak(0.2, 2), pos.z + rawak(-0.5, 0.5),
      s * -9, 0, c * -9, rawak(0.03, 0.06), rawak(0.16, 0.3), wrn, SERET);
  }
  cas(obj3d, masa = 0.3, warna = 0x4fe3ff) {
    const i = this.iCas = (this.iCas + 1) % this.casan.length, c = this.casan[i];
    c.o = obj3d; c.t = 0; c.masa = masa; c.warna.set(warna); lebat(c.warna); c.baki = 9 * this.k;
    obj3d.getWorldPosition(c.p);
    this._zarah(this.cahaya, 3, c.p.x, c.p.y, c.p.z, 0, 0, 0, 0.14, masa, c.warna, setO(CAS, 0, i, 2.6));
  }

  update(dt) {
    for (let i = 0; i < this.casan.length; i++) {
      const c = this.casan[i]; if (!c.o) continue;
      c.t += dt; c.o.getWorldPosition(c.p);
      if (c.t >= c.masa) { c.o = null; continue; }
      c.baki += dt * 70 * this.k;
      while (c.baki >= 1) {
        c.baki--; const h = Math.min(c.masa - c.t, rawak(0.16, 0.3)); if (h < 0.03) continue;
        arah(sem).multiplyScalar(rawak(0.7, 1.5));   // vel menyimpan ofset asal; slot mengikat pada sasaran
        this._zarah(this.cahaya, 0, c.p.x + sem.x, c.p.y + sem.y, c.p.z + sem.z, sem.x, sem.y, sem.z, rawak(0.04, 0.075), h, c.warna, setO(CAS, 0, i, 0));
      }
    }
    this._gerak(this.kepul, dt); this._gerak(this.cahaya, dt);
    this._umur(this.cincin, dt, 7, 12); this._umur(this.alur, dt, 7, 12); this._umur(this.hantu, dt, 4, 5);

    let n = 0;
    for (const c of this.cip) {
      if (c.t >= c.hayat) continue;
      c.t += dt; c.v.y -= 22 * dt; c.p.addScaledVector(c.v, dt); c.sudut += c.w * dt;
      if (c.p.y < c.s * 0.3 && c.v.y < 0) { c.p.y = c.s * 0.3; c.v.y *= -0.42; c.v.x *= 0.6; c.v.z *= 0.6; c.w *= 0.45; }
      const s = c.s * Math.min(1, Math.max(0, (c.hayat - c.t) * 4));
      this.m4.compose(c.p, this.q.setFromAxisAngle(c.paksi, c.sudut), this.sk.setScalar(s));
      this.serpih.setMatrixAt(n, this.m4); this.serpih.setColorAt(n++, c.warna);
    }
    this.serpih.count = n; this.serpih.visible = n > 0;
    if (n) { this.serpih.instanceMatrix.needsUpdate = true; this.serpih.instanceColor.needsUpdate = true; }
    this._teks(dt);
  }
  _umur(K, dt, iT, iH) {
    for (let i = K.n - 1; i >= 0; i--) { const o = i * K.L; if ((K.d[o + iT] += dt / K.d[o + iH]) >= 1) K.buang(i); }
    K.hantar();
  }
  _gerak(K, dt) {
    const d = K.d;
    for (let i = K.n - 1; i >= 0; i--) {
      const o = i * K.L, t = d[o + 12] += dt / d[o + 13];
      if (t >= 1) { K.buang(i); continue; }
      if (t < 0) continue;
      const slot = d[o + 19];
      if (slot >= 0) {
        const c = this.casan[slot], f = 1 - t * t;
        d[o] = c.p.x + d[o + 4] * f; d[o + 1] = c.p.y + d[o + 5] * f; d[o + 2] = c.p.z + d[o + 6] * f; continue;
      }
      const s = Math.exp(-d[o + 17] * dt);
      d[o + 4] *= s; d[o + 5] = (d[o + 5] - d[o + 16] * dt) * s; d[o + 6] *= s;
      d[o] += d[o + 4] * dt; d[o + 1] += d[o + 5] * dt; d[o + 2] += d[o + 6] * dt; d[o + 7] += d[o + 18] * dt;
      if (d[o + 16] > 0 && d[o + 1] < 0.05 && d[o + 5] < 0) { d[o + 1] = 0.05; d[o + 5] *= -0.4; }
    }
    K.hantar();
  }
  _teks(dt) {
    const K = this.glif, d = K.d, L = this.atlas.lebar; K.n = 0;
    for (const e of this.tulis) {
      if (e.t >= e.hayat) continue;
      e.t += dt; const u = Math.min(1, e.t / e.hayat);
      e.p.y += dt * 2.3 * (1 - u) * (1 - u); e.p.x += e.vx * dt * (1 - u);
      const m = e.t < 0.09 ? 0.4 + e.t / 0.09 * 1.05 : 1 + 0.45 * Math.exp(-(e.t - 0.09) * 16);
      const s = 0.95 * e.z * m * (1 - Math.max(0, u - 0.8) * 1.5), a = 1 - Math.max(0, (u - 0.75) / 0.25);
      let pj = 0; for (let i = 0; i < e.n; i++) pj += L[e.id[i]];
      let x = -pj / 2;
      for (let i = 0; i < e.n; i++) {
        const g = e.id[i], w = L[g];
        if (g && K.n < K.maks) {
          const o = K.tambah();
          d[o] = e.p.x; d[o + 1] = e.p.y; d[o + 2] = e.p.z; d[o + 3] = s; d[o + 4] = x + w / 2;
          d[o + 8] = e.warna.r; d[o + 9] = e.warna.g; d[o + 10] = e.warna.b; d[o + 11] = a; d[o + 12] = g % LAJUR; d[o + 13] = Math.floor(g / LAJUR);
        }
        x += w;
      }
    }
    K.hantar();
  }
  bersih() {
    for (const K of [this.kepul, this.cahaya, this.cincin, this.alur, this.hantu, this.glif]) { K.n = 0; K.hantar(); }
    for (const c of this.cip) c.t = 99;
    for (const e of this.tulis) e.t = 99;
    for (const c of this.casan) c.o = null;
    this.serpih.count = 0; this.serpih.visible = false;
  }
}

// Pilihan zarah tetap, diguna semula supaya tiada objek baharu.
const sem = V(), sem2 = new THREE.Color(), KOSONG = {};
const SERET = { seret: 4 }, KEMBANG = { kembang: 0.35 }, PERCIK = { graviti: 15, seret: 1.3 };
const API = { seret: 5, kembang: 0.35, graviti: -1.5, lengah: 0 }, ASAP = { seret: 1.8, kembang: 0.9, graviti: -1, lengah: 0 }, HABUK = { seret: 2.2, kembang: 0.8 };
const CAS = { slot: 0, lengah: 0, kembang: 0 };
const setO = (o, lengah, slot, kembang) => { o.lengah = lengah; if (slot !== undefined) { o.slot = slot; o.kembang = kembang; } return o; };
const i2 = x => Math.round(x);
const arah = v => { const z = rawak(-1, 1), a = Math.random() * TAU, r = Math.sqrt(1 - z * z); return v.set(r * Math.cos(a), z, r * Math.sin(a)); };
const hsl = {};
// Warna pucat ditepukan supaya kekal nampak di lantai cerah.
const lebat = c => { c.getHSL(hsl); return c.setHSL(hsl.h, Math.min(1, hsl.s * 1.1), Math.min(hsl.l, 0.5)); };
