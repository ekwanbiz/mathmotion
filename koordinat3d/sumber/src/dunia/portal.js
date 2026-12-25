// Portal koordinat: cakera rata berjejari kurang setengah unit, terbaring tepat pada titik kekisi,
// jadi dua portal yang bersebelahan tidak pernah bersentuhan. Semua portal: satu panggilan lukis.
import { BufferAttribute, Group, InstancedBufferAttribute, InstancedBufferGeometry, Mesh, ShaderMaterial } from 'three';
import { WARNA, vek } from './warna.js';
import { lantun } from './animasi.js';

const SASAR = { biasa: [0, 0], salah: [1, 0], betul: [0, 1] };

export function createPortal(anim) {
  const kumpulan = new Group(), u = { uMasa: { value: 0 }, uX: { value: vek(WARNA.x) }, uY: { value: vek(WARNA.y) }, uEmas: { value: vek(WARNA.matlamat) } };
  const bahan = new ShaderMaterial({
    uniforms: u, transparent: true, depthTest: false, depthWrite: false,
    vertexShader: `attribute vec3 aPortal; attribute vec2 aTanda; varying vec2 vP, vTanda; varying float vN;
      void main() { vP = position.xz * vec2(0.74, -0.74); vTanda = aTanda; vN = aPortal.x * 1.7 + aPortal.y * 2.3;
      vec2 q = position.xz * 0.74 * aPortal.z;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(aPortal.x + q.x, 0.0, -aPortal.y + q.y, 1.0); }`,
    fragmentShader: `uniform float uMasa; uniform vec3 uX, uY, uEmas; varying vec2 vP, vTanda; varying float vN;
      float isi(float d, float px) { return clamp(0.5 - d / px, 0.0, 1.0); }
      void main() { float d = length(vP), r = min(1.0, d / 0.37), a = atan(vP.y, vP.x), px = max(fwidth(vP.x), fwidth(vP.y));
      float l = 0.5 + 0.5 * sin(a * 2.0 + 5.0 * (1.0 - r) * (1.0 - r) + uMasa * 1.6 + vN);
      vec3 rona = mix(uX, uY, smoothstep(-0.26, 0.26, vP.x - vP.y * 0.4)), cincin = mix(rona, uEmas, vTanda.y);
      // Dalam: pusaran gelap ke tepi terang, dengan teras putih tepat pada titik
      vec3 dalam = mix(mix(vec3(0.05, 0.05, 0.22), rona, 0.22), rona, (0.25 + 0.6 * l) * smoothstep(0.05, 1.0, r));
      dalam = mix(dalam, mix(uEmas * vec3(0.8, 0.55, 0.3), uEmas, l), vTanda.y);
      dalam = mix(dalam, vec3(0.97, 0.98, 1.0), isi(d - 0.075, px) + exp(-d * d * 60.0) * 0.45);
      vec2 q = abs(vP);
      float palang = isi(abs(q.x - q.y) * 0.707 - 0.03, px) * isi(d - 0.22, px);
      dalam = mix(dalam, mix(vec3(0.03, 0.035, 0.11), vec3(0.62, 0.66, 0.88), palang), vTanda.x);
      cincin = mix(cincin, vec3(0.26, 0.28, 0.48), vTanda.x);
      float gelang = isi(abs(d - 0.385) - 0.048, px), cakera = isi(d - 0.433, px), sarung = isi(d - 0.47, px);
      float nyala = exp(-max(0.0, d - 0.43) * 10.0) * smoothstep(0.74, 0.55, d) * 0.75 * (1.0 - vTanda.x);
      vec3 w = mix(cincin, vec3(0.02, 0.03, 0.12), sarung * 0.7);
      w = mix(mix(w, dalam, cakera), cincin, gelang);
      gl_FragColor = vec4(w, max(max(cakera * 0.97, sarung * 0.8), nyala)); }`,
  });
  let portal = [], mesh = null, kotor = false;

  function buang() {
    if (mesh) { kumpulan.remove(mesh); mesh.geometry.dispose(); }
    mesh = null; portal = [];
  }
  function pasang(senarai) {
    buang();
    if (!senarai?.length) return;
    const n = senarai.length, geo = new InstancedBufferGeometry();
    portal = senarai.map(({ x, y }) => ({ x, y, skala: 0.01, tanda: [0, 0] }));
    geo.setAttribute('position', new BufferAttribute(new Float32Array([-1, 0, 1, 1, 0, 1, 1, 0, -1, -1, 0, -1]), 3));
    geo.setIndex([0, 1, 2, 0, 2, 3]);
    geo.setAttribute('aPortal', new InstancedBufferAttribute(new Float32Array(n * 3), 3));
    geo.setAttribute('aTanda', new InstancedBufferAttribute(new Float32Array(n * 2), 2));
    geo.instanceCount = n;
    mesh = new Mesh(geo, bahan);
    mesh.frustumCulled = false; mesh.renderOrder = 3.8;
    kumpulan.add(mesh);
    portal.forEach((p, i) => anim.main(320 + i * 70, (t) => { p.skala = Math.max(0.01, t); kotor = true; }, lantun));
  }
  function tanda(x, y, gaya) {
    const p = portal.find((q) => q.x === x && q.y === y);
    if (!p) return;
    p.anim?.tutup(false);
    const dari = [...p.tanda], ke = SASAR[gaya];
    p.anim = anim.main(380, (t) => { p.tanda = dari.map((v, i) => v + (ke[i] - v) * t); kotor = true; });
  }
  function tulis() {
    const { aPortal, aTanda } = mesh.geometry.attributes;
    portal.forEach((p, i) => { aPortal.setXYZ(i, p.x, p.y, p.skala); aTanda.setXY(i, ...p.tanda); });
    aPortal.needsUpdate = aTanda.needsUpdate = true;
    kotor = false;
  }
  return { kumpulan, pasang, tanda, buang, kemas(t) { u.uMasa.value = t; if (kotor && mesh) tulis(); } };
}
