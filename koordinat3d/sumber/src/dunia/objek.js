// Watak dan objek misi: penjelajah, halangan kristal, gerbang, ganjaran, suar, percikan.
import {
  AdditiveBlending, BoxGeometry, BufferAttribute, BufferGeometry, CanvasTexture, CapsuleGeometry, Color, ConeGeometry,
  CylinderGeometry, DodecahedronGeometry, Group, InstancedMesh, Mesh, MeshBasicMaterial, MeshLambertMaterial, Object3D,
  OctahedronGeometry, PlaneGeometry, Points, RingGeometry, ShaderMaterial, SphereGeometry, Sprite, SpriteMaterial, TorusGeometry, Vector3, CircleGeometry,
} from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { WARNA, rawakBenih, vek } from './warna.js';

function teksturJejari() {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const g = c.getContext('2d'), gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.25, 'rgba(255,255,255,0.42)'); gr.addColorStop(0.6, 'rgba(255,255,255,0.09)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  return new CanvasTexture(c);
}
function teksturPancar() {
  const c = document.createElement('canvas'); c.width = 64; c.height = 128;
  const g = c.getContext('2d'), h = g.createLinearGradient(0, 0, 64, 0);
  h.addColorStop(0, 'rgba(255,255,255,0)'); h.addColorStop(0.5, 'rgba(255,255,255,0.9)'); h.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = h; g.fillRect(0, 0, 64, 128);
  g.globalCompositeOperation = 'destination-in';
  const v = g.createLinearGradient(0, 0, 0, 128);
  v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,1)');
  g.fillStyle = v; g.fillRect(0, 0, 64, 128);
  return new CanvasTexture(c);
}

// Cantum bahagian berwarna menjadi satu geometri. warna: hex, atau [bawah, atas] untuk gradien.
export function cantum(bahagian) {
  return mergeGeometries(bahagian.map(([geo, warna]) => {
    const g = geo.index ? geo.toNonIndexed() : geo, p = g.attributes.position, w = new Float32Array(p.count * 3);
    const [a, b] = (Array.isArray(warna) ? warna : [warna, warna]).map((h) => new Color(h)), c = new Color();
    g.computeBoundingBox();
    const { min, max } = g.boundingBox;
    for (let i = 0; i < p.count; i++) c.lerpColors(a, b, (p.getY(i) - min.y) / (max.y - min.y || 1)).toArray(w, i * 3);
    g.setAttribute('color', new BufferAttribute(w, 3));
    g.deleteAttribute('uv');
    return g;
  }));
}

export function createKilang() {
  const jejari = teksturJejari(), pancar = teksturPancar();
  const cahaya = (warna, saiz, alfa) => {
    const s = new Sprite(new SpriteMaterial({ map: jejari, color: warna, blending: AdditiveBlending, transparent: true, opacity: alfa, depthWrite: false }));
    s.scale.setScalar(saiz); s.renderOrder = 6;
    return s;
  };
  const geoPancar = new PlaneGeometry(1, 1).translate(0, 0.5, 0);
  const tiang = (warna, lebar, tinggi, alfa) => {
    const m = new Mesh(geoPancar, new MeshBasicMaterial({ map: pancar, color: warna, blending: AdditiveBlending, transparent: true, opacity: alfa, depthWrite: false }));
    m.scale.set(lebar, tinggi, 1); m.renderOrder = 7;
    return m;
  };

  /* Penjelajah */
  function penjelajah() {
    const akar = new Group(), badan = new Group();
    badan.scale.setScalar(1.16);
    akar.add(badan);
    const sut = new MeshLambertMaterial({ vertexColors: true, emissive: 0x20264f, transparent: true });
    const PUTIH = [0xb9c4f2, 0xffffff], BIRU = 0x4a52c4, GELAP = 0x262a66;
    badan.add(new Mesh(cantum([
      [new CapsuleGeometry(0.2, 0.17, 5, 14).scale(1, 1, 0.86).translate(0, 0.56, 0), PUTIH],
      [new CylinderGeometry(0.205, 0.2, 0.07, 14).scale(1, 1, 0.88).translate(0, 0.44, 0), BIRU],
      [new SphereGeometry(0.315, 20, 14).translate(0, 1.02, 0), PUTIH],
      [new TorusGeometry(0.19, 0.045, 8, 18).rotateX(Math.PI / 2).translate(0, 0.76, 0), BIRU],
      [new TorusGeometry(0.235, 0.036, 8, 22).scale(1, 0.82, 1).translate(0, 1.01, 0.2), BIRU],
      [new BoxGeometry(0.34, 0.4, 0.16).translate(0, 0.62, -0.23), [GELAP, BIRU]],
      [new SphereGeometry(0.075, 10, 8).translate(0.32, 1.03, 0), BIRU],
      [new SphereGeometry(0.075, 10, 8).translate(-0.32, 1.03, 0), BIRU],
      [new CylinderGeometry(0.013, 0.013, 0.2, 5).translate(0.32, 1.19, 0), PUTIH],
    ]), sut));
    badan.add(new Mesh(cantum([
      [new SphereGeometry(0.25, 20, 12).scale(1, 0.8, 0.72).translate(0, 1.01, 0.155), [0x2c49d8, 0x0b1250]],
      [new SphereGeometry(0.05, 10, 8).scale(1.5, 0.75, 0.4).rotateZ(0.5).translate(-0.095, 1.1, 0.318), 0xe9f6ff],
      [new BoxGeometry(0.13, 0.07, 0.03).translate(0, 0.62, 0.172), 0x9fd4ff],
      [new SphereGeometry(0.035, 8, 6).translate(0.32, 1.3, 0), 0xdff0ff],
      [new BoxGeometry(0.06, 0.24, 0.02).translate(0.09, 0.63, -0.312), 0x9fd4ff],
      [new BoxGeometry(0.06, 0.24, 0.02).translate(-0.09, 0.63, -0.312), 0x9fd4ff],
    ]), new MeshBasicMaterial({ vertexColors: true, transparent: true })));

    const kaki = cantum([[new CapsuleGeometry(0.082, 0.16, 4, 10).translate(0, -0.13, 0), PUTIH], [new SphereGeometry(0.105, 10, 8).scale(1, 0.72, 1.3).translate(0, -0.27, 0.03), BIRU]]);
    const lengan = cantum([[new CapsuleGeometry(0.068, 0.2, 4, 10).translate(0, -0.13, 0), PUTIH], [new SphereGeometry(0.08, 10, 8).translate(0, -0.29, 0), BIRU]]);
    const anggota = (geo, x, y) => { const m = new Mesh(geo, sut); m.position.set(x, y, 0); badan.add(m); return m; };
    const kk = anggota(kaki, -0.105, 0.36), kn = anggota(kaki, 0.105, 0.36);
    const lk = anggota(lengan, -0.255, 0.73), ln = anggota(lengan, 0.255, 0.73);
    const rehat = 0.24;
    lk.rotation.z = -rehat; ln.rotation.z = rehat;
    const aura = cahaya(0x7fb0ff, 2.1, 0.3); aura.position.y = 0.62;
    akar.add(aura);
    // Dilukis selepas nombor paksi (yang sentiasa di atas halangan), jadi nombor tidak menindih watak
    badan.traverse((m) => { m.renderOrder = 6; });
    return {
      akar, badan,
      ayun(a) { kk.rotation.x = a; kn.rotation.x = -a; lk.rotation.x = -a * 0.8; ln.rotation.x = a * 0.8; },
      angkat(t) { lk.rotation.z = -rehat - t * 2.2; ln.rotation.z = rehat + t * 2.2; },
    };
  }

  /* Halangan: batu dengan kristal biru, dua InstancedMesh */
  const rb = rawakBenih(77);
  const geoBatu = cantum([
    [new CylinderGeometry(0.4, 0.45, 0.07, 6).translate(0, 0.035, 0), [0x2a37a8, 0x4458d8]],
    [new DodecahedronGeometry(0.33).scale(1.05, 0.62, 1).translate(0, 0.13, 0), [0x2a2c62, 0x6a6fb8]],
    [new DodecahedronGeometry(0.17).scale(1, 0.8, 1).translate(0.27, 0.08, 0.15), [0x2a2c62, 0x5d62aa]],
    [new DodecahedronGeometry(0.14).translate(-0.29, 0.07, 0.13), [0x2a2c62, 0x5d62aa]],
  ]);
  const geoKristal = cantum([[0, 0.02, 1, 0, 0], [0.17, 0.06, 0.66, 0.1, -0.42], [-0.17, 0.05, 0.74, 0.08, 0.38], [0.03, 0.17, 0.52, 0.5, -0.06]].map(([x, z, s, rx, rz]) =>
    [mergeGeometries([new CylinderGeometry(0.1, 0.125, 0.62, 6).translate(0, 0.31, 0), new ConeGeometry(0.1, 0.24, 6).translate(0, 0.74, 0)]).scale(s, s, s).rotateX(rx).rotateZ(rz).translate(x, 0.16, z), [0x2b45c9, 0xa9c4ff]]));
  const bahanBatu = new MeshLambertMaterial({ vertexColors: true, flatShading: true });
  const bahanKristal = new MeshLambertMaterial({ vertexColors: true, flatShading: true, emissive: 0x1b2f9c });
  function halangan(senarai) {
    const o = new Object3D(), a = new InstancedMesh(geoBatu, bahanBatu, senarai.length), b = new InstancedMesh(geoKristal, bahanKristal, senarai.length);
    senarai.forEach((p, i) => {
      const s = 0.95 + rb() * 0.18;
      o.position.set(p.x, 0, -p.y); o.rotation.y = (rb() - 0.5) * 1.6; o.scale.set(s, s * (0.9 + rb() * 0.25), s);
      o.updateMatrix(); a.setMatrixAt(i, o.matrix); b.setMatrixAt(i, o.matrix);
    });
    return [a, b];
  }

  /* Gerbang */
  function gerbang() {
    // Terbaring tepat pada titiknya, supaya koordinatnya tidak boleh disalah baca
    const akar = new Group(), cincin = new Group();
    cincin.rotation.x = -Math.PI / 2; cincin.position.y = 0.09;
    akar.add(cincin);
    const rangka = new MeshLambertMaterial({ vertexColors: true, flatShading: true, emissive: WARNA.matlamat, emissiveIntensity: 0.1 });
    const nyala = new MeshBasicMaterial({ color: WARNA.matlamat });
    const bongkah = [];
    for (let i = 0; i < 4; i++) bongkah.push([new BoxGeometry(0.24, 0.17, 0.24).translate(0, 0.66, 0).rotateZ((i + 0.5) * Math.PI / 2), 0x8f86e6]);
    cincin.add(new Mesh(cantum([[new TorusGeometry(0.62, 0.075, 8, 32), [0x4b4796, 0xb7b0f5]], ...bongkah]), rangka));
    cincin.add(new Mesh(new TorusGeometry(0.535, 0.032, 6, 40), nyala));
    const u = { uMasa: { value: 0 }, uBuka: { value: 0 }, uWarna: { value: vek(WARNA.matlamat) } };
    const pusar = new Mesh(new CircleGeometry(0.54, 40), new ShaderMaterial({
      uniforms: u, transparent: true, depthWrite: false,
      vertexShader: 'varying vec2 vP; void main() { vP = position.xy / 0.54; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: `uniform float uMasa, uBuka; uniform vec3 uWarna; varying vec2 vP;
        void main() { float r = length(vP), a = atan(vP.y, vP.x);
        float l = 0.5 + 0.5 * sin(a * 3.0 + 7.0 * (1.0 - r) * (1.0 - r) + uMasa * 2.4 + r * 5.0);
        vec3 buka = mix(uWarna * vec3(0.95, 0.72, 0.5), vec3(1.0, 0.96, 0.82), clamp(smoothstep(1.0, 0.0, r) * 0.7 + l * l * 0.35, 0.0, 1.0));
        float jeriji = max(step(0.86, abs(sin(vP.x * 9.0))), step(0.86, abs(sin(vP.y * 9.0))));
        vec3 tutup = mix(vec3(0.06, 0.05, 0.16), uWarna * 0.6, jeriji * 0.6);
        gl_FragColor = vec4(mix(tutup, buka, uBuka), mix(0.8, 0.94, uBuka)); }`,
    }));
    pusar.renderOrder = 4; cincin.add(pusar);
    const sinar = cahaya(WARNA.matlamat, 2.9, 0.4), tapak = tiang(WARNA.matlamat, 1.25, 3.2, 0);
    sinar.position.y = 0.2;
    akar.add(sinar, tapak);
    let buka = 0;
    return {
      akar,
      get buka() { return buka; },
      setBuka(b) {
        buka = b; u.uBuka.value = b;
        nyala.color.set(WARNA.matlamat).multiplyScalar(0.45 + 0.55 * b);
        sinar.material.opacity = 0.12 + 0.33 * b; tapak.material.opacity = 0.6 * b;
      },
      kemas(t) { u.uMasa.value = t; },
      buang() { for (const m of [...cincin.children, sinar, tapak]) { m.material.dispose(); if (m !== sinar && m !== tapak) m.geometry.dispose(); } },
    };
  }

  /* Ganjaran: tiga rupa, semuanya ambar */
  const emas = new MeshLambertMaterial({ color: WARNA.matlamat, emissive: 0xb87a1c, flatShading: true });
  const teras = new MeshBasicMaterial({ color: 0xfff1cf });
  const bingkai = new MeshLambertMaterial({ color: 0xdfe4ff, emissive: 0x3b3f7a });
  const rupa = [
    [[mergeGeometries([new ConeGeometry(0.21, 0.36, 6).translate(0, 0.18, 0), new ConeGeometry(0.21, 0.24, 6).rotateX(Math.PI).translate(0, -0.12, 0)]), emas], [new TorusGeometry(0.34, 0.022, 6, 36).rotateX(1.25), bingkai]],
    [[new SphereGeometry(0.13, 14, 10), teras], [mergeGeometries([new TorusGeometry(0.3, 0.035, 8, 32), new TorusGeometry(0.23, 0.03, 8, 28).rotateY(Math.PI / 2)]), emas], [new TorusGeometry(0.37, 0.018, 6, 36).rotateX(Math.PI / 2), bingkai]],
    [[new BoxGeometry(0.2, 0.2, 0.2), teras], [mergeGeometries([-1, 1].flatMap((a) => [-1, 1].flatMap((b) => [
      new BoxGeometry(0.44, 0.05, 0.05).translate(0, a * 0.2, b * 0.2), new BoxGeometry(0.05, 0.44, 0.05).translate(a * 0.2, 0, b * 0.2), new BoxGeometry(0.05, 0.05, 0.44).translate(a * 0.2, b * 0.2, 0)]))), emas]],
  ];
  const geoTapak = new RingGeometry(0.3, 0.36, 40).rotateX(-Math.PI / 2).translate(0, 0.01, 0);
  const bahanTapak = new MeshBasicMaterial({ color: WARNA.matlamat, transparent: true, depthWrite: false });
  function ganjaran(x, y) {
    const akar = new Group(), model = new Group(), tapak = new Mesh(geoTapak, bahanTapak);
    tapak.renderOrder = 4; akar.add(tapak);
    for (const [g, m] of rupa[Math.abs(x * 7 + y * 5 + 13) % 3]) model.add(new Mesh(g, m));
    const sinar = cahaya(WARNA.matlamat, 1.7, 0.5), t = tiang(WARNA.matlamat, 0.7, 2.6, 0.35);
    model.add(sinar); akar.add(model, t);
    akar.position.set(x, 0, -y);
    return { akar, model, tiang: t, sinar, x, y, buang() { sinar.material.dispose(); t.material.dispose(); } };
  }

  /* Suar */
  const geoTiang = cantum([
    [new CylinderGeometry(0.24, 0.29, 0.09, 8).translate(0, 0.045, 0), 0x9a95f0], [new CylinderGeometry(0.06, 0.1, 0.62, 8).translate(0, 0.38, 0), [0xaab2f5, 0xffffff]],
    [new CylinderGeometry(0.15, 0.06, 0.09, 8).translate(0, 0.7, 0), 0xdfe4ff],
  ]);
  const geoLampu = new OctahedronGeometry(0.2).scale(1, 1.35, 1);
  function suar(x, y) {
    const akar = new Group(), lampu = new Mesh(geoLampu, emas), sinar = cahaya(WARNA.matlamat, 1.5, 0.6), t = tiang(WARNA.matlamat, 0.5, 2.4, 0.4);
    lampu.position.y = sinar.position.y = 0.98; t.position.y = 0.9;
    const tapak = new Mesh(geoTapak, bahanTapak);
    tapak.scale.setScalar(1.15); tapak.renderOrder = 4;
    akar.add(new Mesh(geoTiang, bahanBatu), lampu, sinar, t, tapak);
    akar.position.set(x, 0, -y);
    return { akar, lampu, buang() { sinar.material.dispose(); t.material.dispose(); } };
  }

  /* Percikan raikan */
  function percikan() {
    const N = 72, r = rawakBenih(9), arah = new Float32Array(N * 3), sifat = new Float32Array(N * 2);
    for (let i = 0; i < N; i++) {
      const a = r() * 6.283, l = 0.7 + r() * 2.1;
      arah.set([Math.cos(a) * l, 1.6 + r() * 2.8, Math.sin(a) * l], i * 3); sifat.set([3 + r() * 5, r()], i * 2);
    }
    const g = new BufferGeometry();
    g.setAttribute('position', new BufferAttribute(arah, 3)); g.setAttribute('aSifat', new BufferAttribute(sifat, 2));
    const u = { uT: { value: 0 }, uDpr: { value: 1 }, uPusat: { value: new Vector3() } };
    const p = new Points(g, new ShaderMaterial({
      uniforms: u, transparent: true, depthWrite: false, blending: AdditiveBlending,
      vertexShader: `uniform float uT, uDpr; uniform vec3 uPusat; attribute vec2 aSifat; varying vec4 vC;
        void main() { float k = 1.0 - pow(1.0 - uT, 2.0); vec3 q = uPusat + vec3(position.x * k, 0.5 + position.y * k - 2.6 * uT * uT, position.z * k);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(q, 1.0); gl_PointSize = aSifat.x * uDpr * (1.0 - uT * 0.6);
        vC = vec4(aSifat.y < 0.6 ? vec3(1.0, 0.78, 0.34) : vec3(1.0, 0.95, 0.82), 1.0 - uT * uT); }`,
      fragmentShader: 'varying vec4 vC; void main() { float d = length(gl_PointCoord - 0.5) * 2.0; gl_FragColor = vec4(vC.rgb, vC.a * smoothstep(1.0, 0.2, d)); }',
    }));
    p.frustumCulled = false; p.visible = false; p.renderOrder = 9;
    return { p, u };
  }

  return { penjelajah, halangan, gerbang, ganjaran, suar, percikan, tiang };
}
