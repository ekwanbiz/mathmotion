// Pulau terapung: batu berfaset, bibir bercahaya, air terjun cahaya, dan pulau-pulau jauh.
import {
  AdditiveBlending, BufferAttribute, BufferGeometry, Color, DoubleSide, Group, InstancedMesh, Mesh,
  MeshBasicMaterial, MeshLambertMaterial, Object3D, PlaneGeometry, ShaderMaterial,
} from 'three';
import { BIL_HIASAN, TEMA } from './tema.js';
import { rawakBenih, vek } from './warna.js';

// Garis luar segi empat bulat. Sudut dipotong supaya pulau tidak kelihatan seperti kotak.
function jejari(sudut, separuh, n) {
  const c = Math.abs(Math.cos(sudut)), s = Math.abs(Math.sin(sudut));
  return separuh / (c ** n + s ** n) ** (1 / n);
}

const LAPIS = [
  { y: 0, s: 1, w: 0 }, { y: -0.7, s: 1.02, w: 0x6a55c0 }, { y: -2.2, s: 0.97, w: 0x5243a4 },
  { y: -4.4, s: 0.84, w: 0x40388c }, { y: -7.4, s: 0.62, w: 0x322f78 }, { y: -11, s: 0.36, w: 0x262663 }, { y: -16, s: 0.05, w: 0x1c1d50 },
];

// Kembalikan geometri tanpa indeks (faset rata) dan titik bibir atas.
function batu({ separuh, tegak = 1, bucu, segmen, benih, kasar, puncak }) {
  const r = rawakBenih(benih), lapis = LAPIS.map((l, li) => {
    const barisan = [];
    for (let i = 0; i < segmen; i++) {
      const a = (i + (li % 2) * 0.5) / segmen * Math.PI * 2;
      const j = jejari(a, separuh, bucu) * l.s * (1 + (r() - 0.5) * (li < 2 ? 0.035 : kasar));
      const y = l.y * separuh / 7.5 * tegak * (li > 1 ? 1 + (r() - 0.5) * 0.4 : 1);
      barisan.push([Math.cos(a) * j, y, -Math.sin(a) * j]);
    }
    return barisan;
  });
  const pos = [], warna = [], w = new Color();
  const tiga = (a, b, c, hex, terang) => {
    pos.push(...a, ...b, ...c);
    w.set(hex).multiplyScalar(terang);
    for (let i = 0; i < 3; i++) warna.push(w.r, w.g, w.b);
  };
  for (let l = 0; l < lapis.length - 1; l++) {
    const A = lapis[l], B = lapis[l + 1], hex = LAPIS[l + 1].w;
    for (let i = 0; i < segmen; i++) {
      const j = (i + 1) % segmen, t = () => 0.8 + r() * 0.5;
      if (l % 2 === 0) { tiga(A[i], B[i], A[j], hex, t()); tiga(A[j], B[i], B[j], hex, t()); }
      else { tiga(A[i], B[i], B[j], hex, t()); tiga(A[i], B[j], A[j], hex, t()); }
    }
  }
  for (let i = 0; i < segmen; i++) tiga([0, 0, 0], lapis[0][i], lapis[0][(i + 1) % segmen], puncak, 0.92 + r() * 0.16);
  const geo = new BufferGeometry();
  geo.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3));
  geo.setAttribute('color', new BufferAttribute(new Float32Array(warna), 3));
  geo.computeVertexNormals();
  return { geo, bibir: lapis[0], bawah: lapis[1] };
}

// Jalur mengikut bibir pulau; aT = kedudukan merentas (0..1).
function jalur(atas, bawah) {
  const pos = [], t = [], n = atas.length;
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n;
    pos.push(...atas[i], ...bawah[i], ...atas[j], ...atas[j], ...bawah[i], ...bawah[j]);
    t.push(0, 1, 0, 0, 1, 1);
  }
  const g = new BufferGeometry();
  g.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3));
  g.setAttribute('aT', new BufferAttribute(new Float32Array(t), 1));
  return g;
}

export function createPulau(had, ringan) {
  const kumpulan = new Group(), o = new Object3D();
  const masa = { value: 0 };
  const rona = Object.fromEntries(['kiri', 'kanan', 'terjun', 'haloBawah', 'haloAtas'].map((n) => [n, { value: vek(0) }]));
  const batuBesar = new MeshLambertMaterial({ vertexColors: true, flatShading: true });

  const utama = batu({ separuh: had + 1.3, bucu: 7, segmen: 44, benih: 21, kasar: 0.17, puncak: 0x24266a });
  const pulau = new Mesh(utama.geo, batuBesar);
  pulau.position.y = -0.05;
  kumpulan.add(pulau);

  // Bibir bercahaya
  const kembang = (p, s, dy) => p.map(([x, y, z]) => [x * s, y + dy, z * s]);
  const bibir = new Mesh(jalur(kembang(utama.bibir, 0.985, 0.03), kembang(utama.bawah, 1.012, 0)), new ShaderMaterial({
    uniforms: { uKiri: rona.kiri, uKanan: rona.kanan }, transparent: true, depthWrite: false, blending: AdditiveBlending, side: DoubleSide,
    vertexShader: 'attribute float aT; varying float vT; varying vec3 vP; void main() { vT = aT; vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `uniform vec3 uKiri, uKanan; varying float vT; varying vec3 vP;
      void main() { vec3 w = mix(uKiri, uKanan, smoothstep(-6.0, 6.0, vP.x + vP.z * 0.4));
      gl_FragColor = vec4(w, smoothstep(0.34, 0.12, vT) + (1.0 - vT) * (1.0 - vT) * 0.42); }`,
  }));
  bibir.position.y = -0.05; bibir.renderOrder = 1;
  kumpulan.add(bibir);

  // Air terjun cahaya di sisi hadapan
  const pos = [], uv = [], dz = [[-4.7, 0.95, 5.2], [-1.9, 0.5, 3.4], [2.6, 0.75, 6], [5.0, 0.45, 3.6]];
  for (const [x, l, t] of dz) {
    const z = had + 1.62, a = [x - l / 2, -0.35, z], b = [x + l / 2, -0.35, z], c = [x + l * 0.4, -t, z - 0.1], d = [x - l * 0.4, -t, z - 0.1];
    pos.push(...a, ...d, ...b, ...b, ...d, ...c);
    uv.push(0, 1, 0, 0, 1, 1, 1, 1, 0, 0, 1, 0);
  }
  const geoT = new BufferGeometry();
  geoT.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3));
  geoT.setAttribute('uv', new BufferAttribute(new Float32Array(uv), 2));
  const terjun = new Mesh(geoT, new ShaderMaterial({
    uniforms: { uMasa: masa, uRona: rona.terjun }, transparent: true, depthWrite: false, blending: AdditiveBlending,
    vertexShader: 'varying vec2 vUv; varying float vX; void main() { vUv = uv; vX = position.x; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `uniform float uMasa; uniform vec3 uRona; varying vec2 vUv; varying float vX;
      void main() { float s = floor(vUv.x * 9.0), h = fract(sin(s * 41.3 + floor(vX) * 7.0) * 917.3);
      float alir = 0.55 + 0.45 * sin((vUv.y * (3.0 + h * 5.0) + uMasa * (0.8 + h)) * 6.283 + h * 20.0);
      float tepi = smoothstep(0.0, 0.25, vUv.x) * smoothstep(1.0, 0.75, vUv.x);
      gl_FragColor = vec4(mix(vec3(0.42, 0.45, 1.0), vec3(0.55, 0.82, 1.0), vUv.y) * uRona, tepi * vUv.y * vUv.y * smoothstep(1.0, 0.9, vUv.y) * 1.3 * (0.28 + 0.5 * alir * h)); }`,
  }));
  terjun.renderOrder = 1;
  kumpulan.add(terjun);

  const hiasan = new InstancedMesh(undefined, new MeshLambertMaterial({ flatShading: true }), BIL_HIASAN);
  const struktur = new Mesh(new BufferGeometry(), new MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.92 }));
  hiasan.frustumCulled = struktur.frustumCulled = false;
  kumpulan.add(hiasan, struktur);

  // Pulau jauh: [x, y, z, saiz]
  const jauh = [
    [-6.5, -16, -30, 1.7], [5.5, -20, -37, 2.4], [0.5, -26, -52, 2.2], [-13, -14, -14, 1.9], [13.5, -17, -17, 2.4],
    [-6, -22, 6, 1.3], [7, -28, 12, 1.4], [3, -24, -14, 1], [-19, -19, 1, 2.8], [20, -15, 1, 2.2], [27, -22, -20, 3.6], [-27, -20, -24, 3.4], [15, -20, 14, 1.8],
  ];
  const kecil = batu({ separuh: 1, tegak: 1.5, bucu: 2.5, segmen: 12, benih: 8, kasar: 0.3, puncak: 0x5f86e6 });
  const pulauJauh = new InstancedMesh(kecil.geo, batuBesar, jauh.length);
  const menara = new InstancedMesh(undefined, new MeshLambertMaterial({ flatShading: true }), jauh.length * 2);
  const lampu = new Color();
  function susunJauh(t) {
    jauh.forEach(([x, y, z, s], i) => {
      const dy = y + Math.sin(t * 0.35 + i * 1.9) * 0.35;
      o.position.set(x, dy, z); o.rotation.set(0, i * 1.3, 0); o.scale.set(s, s * 1.25, s);
      o.updateMatrix(); pulauJauh.setMatrixAt(i, o.matrix);
      for (let m = 0; m < 2; m++) {
        o.position.set(x + (m ? 0.4 : -0.25) * s, dy + 0.3 * s, z + (m ? 0.2 : -0.2) * s); o.scale.setScalar(s * (m ? 0.5 : 0.9));
        o.updateMatrix(); menara.setMatrixAt(i * 2 + m, o.matrix);
      }
    });
    pulauJauh.instanceMatrix.needsUpdate = menara.instanceMatrix.needsUpdate = true;
  }
  jauh.forEach(([, y], i) => {
    const t = Math.max(0.42, 1 + y / 42);
    pulauJauh.setColorAt(i, lampu.setRGB(t * 0.85, t * 0.85, t));
    for (let m = 0; m < 2; m++) menara.setColorAt(i * 2 + m, lampu.setRGB(t, t, t));
  });
  pulauJauh.frustumCulled = menara.frustumCulled = false;
  susunJauh(0);
  kumpulan.add(pulauJauh, menara);

  // Cahaya lembut di belakang pulau, dilukis sebelum semua batu
  const halo = new Mesh(new PlaneGeometry(46, 40), new ShaderMaterial({
    uniforms: { uBawah: rona.haloBawah, uAtas: rona.haloAtas }, depthTest: false, depthWrite: false, blending: AdditiveBlending,
    vertexShader: 'varying vec2 vP; void main() { vP = uv * 2.0 - 1.0; gl_Position = projectionMatrix * (modelViewMatrix * vec4(0.0, -3.0, 0.0, 1.0) + vec4(position.xy, 0.0, 0.0)); }',
    fragmentShader: 'uniform vec3 uBawah, uAtas; varying vec2 vP; void main() { float d = max(0.0, 1.0 - length(vP)); gl_FragColor = vec4(mix(uBawah, uAtas, vP.y * 0.5 + 0.5), d * d * 0.62); }',
  }));
  halo.renderOrder = -18; halo.frustumCulled = false;
  kumpulan.add(halo);

  function setTema(zon) {
    const t = TEMA[zon](had), r = rawakBenih(3);
    batuBesar.color.setRGB(...t.batu);
    rona.kiri.value.copy(vek(t.bibir[0])); rona.kanan.value.copy(vek(t.bibir[1])); rona.terjun.value.copy(vek(t.terjun));
    rona.haloBawah.value.copy(vek(t.halo[0])); rona.haloAtas.value.copy(vek(t.halo[1]));
    for (const [m, isi] of [[hiasan, t.hiasan], [menara, t.menara]]) {
      m.geometry.dispose(); m.geometry = isi.geo;
      m.material.color.set(isi.warna); m.material.emissive.set(isi.nyala);
    }
    for (let i = 0; i < BIL_HIASAN; i++) {
      const { x, z, pusing, skala } = t.hiasan.susun(i, r);
      o.position.set(x, -0.05, z); o.rotation.set(...pusing); o.scale.set(...skala);
      o.updateMatrix(); hiasan.setMatrixAt(i, o.matrix);
    }
    hiasan.instanceMatrix.needsUpdate = true;
    struktur.geometry.dispose(); struktur.geometry = t.struktur ?? new BufferGeometry(); struktur.visible = !!t.struktur;
    return t;
  }

  return {
    kumpulan, setTema,
    kemas(t) {
      masa.value = t;
      if (ringan) return;
      susunJauh(t);
      struktur.position.y = Math.sin(t * 0.5) * 0.12;
    },
  };
}
