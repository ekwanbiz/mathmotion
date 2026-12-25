// Satah Cartes: satu segi empat dengan shader. Garis dikira terus daripada koordinat,
// jadi grid, paksi, garis panduan dan gelombang sentiasa tepat dan tajam pada semua zum.
import { Mesh, PlaneGeometry, ShaderMaterial, Vector3, Vector4 } from 'three';
import { WARNA, vek } from './warna.js';

const VERT = `
varying vec2 vP;
void main() { vP = vec2(position.x, -position.z); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;

const FRAG = `
precision highp float;
varying vec2 vP;
uniform float uHad, uMasa;
uniform vec3 uWarnaX, uWarnaY, uSorotWarna;
uniform vec3 uPenjelajah;
uniform vec4 uSorot;
uniform float uTumbuh, uPutus;
uniform vec4 uGel[2];
uniform vec3 uGelWarna[2];

float garis(float d, float separuh, float px) { return clamp((separuh - d) / px + 0.5, 0.0, 1.0); }
float antara(float v, float a, float b, float px) { return garis(abs(v - (a + b) * 0.5), abs(b - a) * 0.5, px); }
float cincin(float d, float r, float tebal, float px) { return garis(abs(d - r), tebal, px); }
float anakPanah(vec2 q, float px) {
  // q.x sepanjang paksi dari hujung, q.y merentas
  float tepi = abs(q.y) - (-q.x) * 0.42;
  return clamp(-tepi / px + 0.5, 0.0, 1.0) * step(-0.46, q.x) * step(q.x, 0.0);
}
void campur(inout vec4 c, vec3 w, float a) { a = clamp(a, 0.0, 1.0); c.rgb = mix(c.rgb, w, a); c.a = max(c.a, a); }

void main() {
  vec2 p = vP, px = fwidth(vP), ap = abs(p);
  float pxm = max(px.x, px.y);
  float luar = max(ap.x, ap.y);
  float dalam = garis(luar, uHad, pxm);
  vec4 c = vec4(0.0);

  // Kaca satah, dengan rona berselang ikut kuadran
  float jejari = length(p) / uHad;
  vec3 rona = p.x * p.y > 0.0 ? vec3(0.070, 0.135, 0.365) : vec3(0.135, 0.100, 0.430);
  rona *= mix(1.22, 0.72, smoothstep(0.0, 1.35, jejari));
  float papan = length(max(ap - uHad - 0.1, 0.0));
  campur(c, vec3(0.060, 0.068, 0.215), garis(papan, 0.5, pxm) * 0.9);
  campur(c, vec3(0.34, 0.36, 0.86), cincin(papan, 0.5, 0.018, pxm) * 0.8);
  campur(c, rona, dalam * 0.97);

  // Garis grid pada setiap integer
  vec2 d = abs(fract(p - 0.5) - 0.5);
  float gx = garis(d.x, 0.013, px.x) * antara(p.y, -uHad, uHad, px.y);
  float gy = garis(d.y, 0.013, px.y) * antara(p.x, -uHad, uHad, px.x);
  float tebalPudar = clamp(0.026 / pxm, 0.55, 1.0);
  c.rgb += dalam * vec3(0.10, 0.17, 0.42) * (exp(-d.x * 13.0) + exp(-d.y * 13.0)) * 0.55;
  campur(c, vec3(0.42, 0.56, 1.0), max(gx, gy) * 0.62 * tebalPudar * step(luar, uHad + 0.05));
  // Titik kekisi: tempat sebenar sesuatu koordinat
  campur(c, vec3(0.72, 0.82, 1.0), garis(length(d), 0.05, pxm) * 0.75 * step(luar, uHad + 0.1));
  // Bingkai
  float bing = abs(luar - uHad);
  campur(c, vec3(0.50, 0.62, 1.0), garis(bing, 0.03, pxm) * 0.9);
  c.rgb += vec3(0.22, 0.30, 0.85) * exp(-bing * 5.5) * 0.45; c.a = max(c.a, exp(-bing * 5.5) * 0.5);

  // Kedudukan penjelajah: cahaya dan garis panduan malap ke kedua-dua paksi
  vec2 e = p - uPenjelajah.xy; float ed = length(e);
  c.rgb += vec3(0.55, 0.72, 1.0) * exp(-ed * ed * 2.2) * 0.42 * uPenjelajah.z;
  float sengkang = step(0.42, fract((p.x + p.y) * 3.0));
  campur(c, uWarnaX, garis(abs(e.x), 0.022, px.x) * antara(p.y, 0.0, uPenjelajah.y, px.y) * sengkang * 0.62 * uPenjelajah.z);
  campur(c, uWarnaY, garis(abs(e.y), 0.022, px.y) * antara(p.x, 0.0, uPenjelajah.x, px.x) * sengkang * 0.62 * uPenjelajah.z);

  // Paksi
  float ax = antara(p.x, -uHad - 0.35, uHad + 0.45, px.x), ay = antara(p.y, -uHad - 0.35, uHad + 0.45, px.y);
  c.rgb += uWarnaX * exp(-ap.y * 7.0) * ax * 0.34; c.rgb += uWarnaY * exp(-ap.x * 7.0) * ay * 0.34;
  float tandaX = garis(d.x, 0.024, px.x) * garis(ap.y, 0.13, px.y) * step(ap.x, uHad + 0.3) * step(0.5, ap.x);
  float tandaY = garis(d.y, 0.024, px.y) * garis(ap.x, 0.13, px.x) * step(ap.y, uHad + 0.3) * step(0.5, ap.y);
  float tebal = max(0.042, pxm * 1.1);
  campur(c, uWarnaY, max(max(garis(ap.x, tebal, px.x) * ay, tandaY), anakPanah(vec2(p.y - uHad - 0.86, p.x), pxm)));
  campur(c, uWarnaX, max(max(garis(ap.y, tebal, px.y) * ax, tandaX), anakPanah(vec2(p.x - uHad - 0.86, p.y), pxm)));
  campur(c, vec3(0.92, 0.94, 1.0), garis(length(p), 0.085, pxm));

  // Cincin tapak penjelajah
  campur(c, vec3(0.80, 0.88, 1.0), cincin(ed, 0.40, 0.022, pxm) * 0.85 * uPenjelajah.z);

  // Titik dipilih: garis panduan serenjang, kaki pada paksi, cincin sasaran
  if (uSorot.w > 0.001) {
    vec2 s = p - uSorot.xy; float sd = length(s);
    float tg = max(0.035, pxm * 1.1);
    vec2 hujung = uSorot.xy * (1.0 - uTumbuh);
    float corak = mix(1.0, step(0.35, fract((p.x + p.y) * 2.5 - uMasa * 0.8)), uPutus);
    float lx = antara(p.y, hujung.y, uSorot.y, px.y), ly = antara(p.x, hujung.x, uSorot.x, px.x);
    c.rgb += (uWarnaX * exp(-abs(s.x) * 9.0) * lx + uWarnaY * exp(-abs(s.y) * 9.0) * ly) * 0.38 * uSorot.w;
    campur(c, uWarnaX, garis(abs(s.x), tg, px.x) * lx * corak * uSorot.w);
    campur(c, uWarnaY, garis(abs(s.y), tg, px.y) * ly * corak * uSorot.w);
    float siap = uSorot.w * smoothstep(0.7, 1.0, uTumbuh);
    float kx = length(p - vec2(uSorot.x, 0.0)), ky = length(p - vec2(0.0, uSorot.y));
    campur(c, vec3(0.03, 0.05, 0.16), max(garis(kx, 0.19, pxm), garis(ky, 0.19, pxm)) * siap);
    campur(c, uWarnaY, garis(ky, 0.14, pxm) * siap);
    campur(c, uWarnaX, garis(kx, 0.14, pxm) * siap);
    float r = uSorot.z * (1.0 + 0.05 * sin(uMasa * 4.0));
    c.rgb += uSorotWarna * exp(-abs(sd - r) * 9.0) * 0.45 * uSorot.w;
    campur(c, uSorotWarna, cincin(sd, r, max(0.035, pxm), pxm) * uSorot.w);
    campur(c, uSorotWarna, garis(sd, 0.10, pxm) * uSorot.w);
  }

  // Gelombang imbasan dan raikan
  for (int i = 0; i < 2; i++) {
    vec4 g = uGel[i];
    if (g.w <= 0.001) continue;
    float gd = length(p - g.xy);
    float ekor = gd < g.z ? exp(-(g.z - gd) * 2.2) * 0.38 : 0.0;
    float a = (cincin(gd, g.z, 0.05, pxm) + ekor) * g.w * garis(luar, uHad + 0.6, pxm);
    campur(c, uGelWarna[i], a); c.rgb += uGelWarna[i] * a * 0.5;
  }
  gl_FragColor = c;
}`;

export function createSatah(had) {
  const u = {
    uHad: { value: had }, uMasa: { value: 0 },
    uWarnaX: { value: vek(WARNA.x) }, uWarnaY: { value: vek(WARNA.y) },
    uPenjelajah: { value: new Vector3(0, 0, 1) },
    uSorot: { value: new Vector4(0, 0, 0.3, 0) }, uSorotWarna: { value: vek(WARNA.teks) },
    uTumbuh: { value: 0 }, uPutus: { value: 0 },
    uGel: { value: [new Vector4(), new Vector4()] },
    uGelWarna: { value: [vek(WARNA.teks), vek(WARNA.matlamat)] },
  };
  const geo = new PlaneGeometry(2 * had + 2, 2 * had + 2).rotateX(-Math.PI / 2);
  const mesh = new Mesh(geo, new ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, uniforms: u, transparent: true, depthWrite: false }));
  mesh.renderOrder = 2;
  return { mesh, u };
}

