// Model 3D empat musuh. Setiap robot = SATU SkinnedMesh bertulang tegar (1 draw call) + 1-2 sprite cahaya.
// Warna, kekasaran, logam dan cahaya disimpan pada bucu; geometri dikongsi antara contoh, uniform milik setiap contoh.
import * as THREE from '../lib/three.js';
import { MUSUH } from './config.js';

const TULANG = ['pinggul', 'badan', 'kepala', 'bahuL', 'sikuL', 'bahuR', 'sikuR', 'pahaL', 'lututL', 'kakiL', 'pahaR', 'lututR', 'kakiR', 'tambahA', 'tambahB'];
const T = Object.fromEntries(TULANG.map((n, i) => [n, i]));
const INDUK = [-1, 0, 1, 1, 3, 1, 5, 0, 7, 8, 0, 10, 11, 1, 1];
const PI = Math.PI;

// ---------- bahan bucu: warna, kasar, logam, cahaya, saluran (0 garis, 1 mata/teras, 2 retakan fasa marah) ----------
const bahan = (hex, kasar, logam, cahaya = 0, saluran = 0) => ({ w: new THREE.Color(hex), kasar, logam, cahaya, saluran });
const B = {
  merah: bahan(0xe3172a, .3, .22), merahTua: bahan(0x9c0f20, .38, .3),
  hitam: bahan(0x23252e, .42, .45), panel: bahan(0x474d5f, .36, .5), besi: bahan(0xa4adbd, .28, .85),
  gelap: bahan(0x0d0e13, .6, .3), emas: bahan(0xffa726, .28, .75),
  garis: bahan(0xff2a1c, .4, 0, 1.5), mata: bahan(0xff3414, .3, 0, 2.2, 1), inti: bahan(0xffb45a, .3, 0, 2.6, 1),
  bilah: bahan(0xff2238, .3, 0, 2.2, 1), bilahInti: bahan(0xffc4b0, .3, 0, 1.9, 1),
  jingga: bahan(0xff7414, .4, 0, 1.6), mataBos: bahan(0xff8a1c, .3, 0, 2.6, 1), retak: bahan(0xff4a08, .5, 0, 2.6, 2),
};

// ---------- pembina geometri ----------
const Y_KE_Z = [PI / 2, 0, 0];
class Bina {
  constructor(tinggiMutu, sendi, h) { this.hq = tinggiMutu; this.h = h; this.sendi = sendi; this.b = []; }
  kotak(w, h, d, r, s) { return new THREE.RoundedBoxGeometry(w, h, d, s ?? (this.hq && Math.max(w, h, d) > this.h * .17 ? 2 : 1), Math.min(r, w / 2.02, h / 2.02, d / 2.02)); }
  // Kotak bulat yang menirus ke atas; normal dibetulkan secara analitik supaya kekal licin.
  tirus(w, h, d, r, tx, tz, s) {
    const g = this.kotak(w, h, d, r, s), p = g.attributes.position, n = g.attributes.normal;
    for (let i = 0; i < p.count; i++) {
      const v = p.getY(i) / h + .5, sx = 1 + (tx - 1) * v, sz = 1 + (tz - 1) * v, x = p.getX(i), z = p.getZ(i);
      const nx = n.getX(i) / sx, nz = n.getZ(i) / sz, ny = n.getY(i) - nx * x * (tx - 1) / h - nz * z * (tz - 1) / h, q = 1 / Math.hypot(nx, ny, nz);
      p.setXYZ(i, x * sx, p.getY(i), z * sz); n.setXYZ(i, nx * q, ny * q, nz * q);
    }
    return g;
  }
  bola(r, a = 0, l = PI) { const s = (this.hq ? 22 : 14) - (r < this.h * .06 ? 6 : 0); return new THREE.SphereGeometry(r, s, Math.round(s * .7 * l / PI) + 1, 0, PI * 2, a, l); }
  kapsul(r, p) { return new THREE.CapsuleGeometry(r, p, 3, this.hq && r > this.h * .03 ? 12 : 8); }
  cincin(R, r, l = PI * 2) { return new THREE.TorusGeometry(R, r, this.hq ? 6 : 5, Math.round((this.hq && R > this.h * .06 ? 26 : 16) * Math.max(.4, l / (PI * 2))), l); }
  larik(titik, seg) { return new THREE.LatheGeometry(titik.map(t => new THREE.Vector2(t[0], t[1])), seg ?? (this.hq ? 22 : 14)); }
  dram(r, h, b = .02, r2 = r) {   // silinder berserong tepi
    const e = b * .25, a = h / 2;
    return this.larik([[0, -a], [r - b - e, -a], [r - b, -a], [r, -a + b], [r, -a + b + e], [r2, a - b - e], [r2, a - b], [r2 - b, a], [r2 - b - e, a], [0, a]], this.hq && r > this.h * .05 ? 18 : 10);
  }
  plat(titik, tebal, serong) {   // poligon disemperit, berserong, berpusat pada z
    const s = new THREE.Shape(titik.map(t => new THREE.Vector2(t[0], t[1])));
    const g = new THREE.ExtrudeGeometry(s, { depth: tebal, bevelEnabled: true, bevelSize: serong, bevelThickness: serong, bevelSegments: 2, bevelOffset: -serong });
    return g.translate(0, 0, -tebal / 2);
  }
  tanduk(p, w, naik, tebal) {    // tanduk melengkung dari asal ke +x lalu ke atas
    const s = new THREE.Shape(); s.moveTo(0, -w); s.quadraticCurveTo(p * .75, -w * .9, p, naik); s.quadraticCurveTo(p * .5, w * .9, 0, w); s.closePath();
    const b = Math.min(tebal * .35, w * .3);
    return new THREE.ExtrudeGeometry(s, { depth: tebal, bevelEnabled: true, bevelSize: b, bevelThickness: b, bevelSegments: 2, bevelOffset: -b, curveSegments: 7 }).translate(0, 0, -tebal / 2);
  }
  // Letak bahagian dalam ruang tempatan tulang.
  P(g, m, tulang, p = [0, 0, 0], r = [0, 0, 0], s = [1, 1, 1]) {
    if (g.index) g = g.toNonIndexed();
    const M = new THREE.Matrix4().compose(new THREE.Vector3(...p), new THREE.Quaternion().setFromEuler(new THREE.Euler(...r)), new THREE.Vector3(...s));
    g.applyMatrix4(M);
    this.b.push({ g, m, t: T[tulang], balik: M.determinant() < 0 });
  }
  siap() {
    const jum = this.b.reduce((a, x) => a + x.g.attributes.position.count, 0);
    const pos = new Float32Array(jum * 3), nor = new Float32Array(jum * 3), war = new Float32Array(jum * 3), bah = new Float32Array(jum * 4), si = new Uint8Array(jum * 4), sw = new Uint8Array(jum * 4);
    let o = 0;
    for (const { g, m, t, balik } of this.b) {
      const p = g.attributes.position, n = g.attributes.normal, J = this.sendi[t];
      for (let i = 0; i < p.count; i++, o++) {
        const k = balik ? i - i % 3 + 2 - i % 3 : i, ny = n.getY(k);
        pos[o * 3] = p.getX(k) + J[0]; pos[o * 3 + 1] = p.getY(k) + J[1]; pos[o * 3 + 2] = p.getZ(k) + J[2];
        nor[o * 3] = n.getX(k); nor[o * 3 + 1] = ny; nor[o * 3 + 2] = n.getZ(k);
        const l = m.cahaya ? 1 : .86 + .16 * ny;   // teduhan palsu: bawah lebih gelap
        war[o * 3] = m.w.r * l; war[o * 3 + 1] = m.w.g * l; war[o * 3 + 2] = m.w.b * l;
        bah[o * 4] = m.kasar; bah[o * 4 + 1] = m.logam; bah[o * 4 + 2] = m.cahaya; bah[o * 4 + 3] = m.saluran;
        si[o * 4] = t; sw[o * 4] = 255;
      }
      g.dispose();
    }
    const G = new THREE.BufferGeometry();
    G.setAttribute('position', new THREE.BufferAttribute(pos, 3)); G.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
    G.setAttribute('color', new THREE.BufferAttribute(war, 3)); G.setAttribute('aBahan', new THREE.BufferAttribute(bah, 4));
    G.setAttribute('skinIndex', new THREE.BufferAttribute(si, 4)); G.setAttribute('skinWeight', new THREE.BufferAttribute(sw, 4, true));
    return G;
  }
}
const dua = f => { f(1, 'L'); f(-1, 'R'); };   // s=+1 kiri robot (+x)

// Penumbuk: tapak, empat jari menggenggam, ibu jari. u = lebar.
function penumbuk(b, tl, s, y, u, m1, m2) {
  b.P(b.kotak(u * .8, u * .8, u, u * .22), m1, tl, [0, y, 0]);
  for (let i = 0; i < 4; i++) b.P(b.kotak(u * .5, u * .42, u * .25, u * .1), m2, tl, [-s * u * .16, y - u * .34, (i - 1.5) * u * .26]);
  b.P(b.kotak(u * .24, u * .52, u * .26, u * .1), m2, tl, [-s * u * .42, y - u * .02, u * .3], [-.5, 0, 0]);
}

// ---------- MINI: kepala bola besar, satu mata, badan kecil ----------
function binaMini(b) {
  const { P } = b, p = P.bind(b);
  // kepala (asal di leher, pusat bola y=.35)
  p(b.bola(.4), B.merah, 'kepala', [0, .35, 0], [0, 0, 0], [1.08, .95, 1]);
  p(b.bola(.408, PI * .6, PI * .4), B.hitam, 'kepala', [0, .345, 0], [0, 0, 0], [1.08, .95, 1]);
  p(b.cincin(.394, .022), B.panel, 'kepala', [0, .235, 0], [PI / 2, 0, 0], [1.05, .98, 1]);
  p(b.kotak(.1, .06, .5, .028), B.panel, 'kepala', [0, .715, -.08], [-.2, 0, 0]);
  // mata tunggal
  p(b.larik([[0, 0], [.27, 0], [.285, .06], [.27, .12], [.235, .135], [.215, .1], [0, .08]]), B.hitam, 'kepala', [0, .36, .27], Y_KE_Z);
  p(b.cincin(.25, .02), B.besi, 'kepala', [0, .36, .4]);
  p(b.bola(.2, 0, PI / 2), B.mata, 'kepala', [0, .36, .35], Y_KE_Z, [1, .5, 1]);
  p(b.bola(.095, 0, PI / 2), B.inti, 'kepala', [0, .36, .425], Y_KE_Z, [1, .5, 1]);
  // kelopak marah: dua plat condong
  dua(s => p(b.kotak(.27, .1, .17, .045), B.merahTua, 'kepala', [s * .115, .545, .36], [.25, s * .18, s * .36]));
  // telinga dan sirip tanduk
  dua(s => {
    p(b.dram(.15, .1, .03), B.hitam, 'kepala', [s * .43, .33, 0], [0, 0, -s * PI / 2]);
    p(b.cincin(.095, .018), B.garis, 'kepala', [s * .487, .33, 0], [0, PI / 2, 0]);
    p(b.dram(.055, .05, .015), B.besi, 'kepala', [s * .49, .33, 0], [0, 0, -s * PI / 2]);
    p(b.tanduk(.24, .06, .2, .06), B.hitam, 'kepala', [s * .22, .64, -.02], [0, 0, 0], [s, 1, 1]);
  });
  // gigi kecil
  [-.1, 0, .1].forEach(x => p(b.plat([[-.035, .03], [.035, .03], [0, -.045]], .025, .006), B.besi, 'kepala', [x, .06 + Math.abs(x) * .12, .345 - Math.abs(x) * .2], [.55, 0, 0]));
  // antena (tambahA)
  p(b.kapsul(.013, .1), B.besi, 'tambahA', [0, .05, 0]);
  p(b.bola(.036), B.mata, 'tambahA', [0, .12, 0]);
  // badan
  p(b.larik([[0, -.1], [.12, -.09], [.2, -.01], [.215, .09], [.17, .2], [.09, .25], [0, .26]]), B.hitam, 'badan', [0, .03, 0]);
  p(b.kotak(.24, .19, .12, .05), B.merah, 'badan', [0, .11, .14], [-.12, 0, 0]);
  p(b.dram(.045, .03, .01), B.mata, 'badan', [0, .12, .205], Y_KE_Z);
  p(b.kotak(.24, .2, .14, .05), B.panel, 'badan', [0, .1, -.18]);
  dua(s => p(b.dram(.045, .1, .012, .055), B.besi, 'badan', [s * .065, 0, -.22], [.4, 0, 0]));
  p(b.larik([[0, -.06], [.1, -.05], [.15, .01], [.13, .06], [0, .07]]), B.panel, 'pinggul');
  dua((s, k) => {
    p(b.bola(.085), B.merah, 'bahu' + k); p(b.kapsul(.042, .08), B.panel, 'bahu' + k, [s * .01, -.09, 0]);
    p(b.bola(.052), B.hitam, 'siku' + k);
    p(b.kapsul(.05, .07), B.panel, 'paha' + k, [0, -.07, 0]); p(b.bola(.06), B.hitam, 'lutut' + k);
    p(b.tirus(.13, .14, .14, .04, .75, .75), B.merah, 'lutut' + k, [0, -.08, .005]);
    p(b.tirus(.19, .1, .29, .04, .72, .7), B.hitam, 'kaki' + k, [0, -.03, .045]);
    p(b.kotak(.15, .06, .1, .028), B.merah, 'kaki' + k, [0, -.02, .15], [.25, 0, 0]);
  });
  // tangan kiri: cakar; kanan: meriam comel
  p(b.tirus(.12, .15, .12, .04, .75, .75), B.merah, 'sikuL', [0, -.1, 0]);
  [[.05, .03], [-.05, .03], [0, -.05]].forEach(([x, z]) => p(b.kapsul(.018, .05), B.besi, 'sikuL', [x, -.2, z], [z * -5, 0, x * 5]));
  p(b.dram(.09, .17, .025, .07), B.merah, 'sikuR', [0, -.1, 0]);
  p(b.dram(.066, .13, .012), B.hitam, 'sikuR', [0, -.23, 0]);
  p(b.cincin(.068, .018), B.besi, 'sikuR', [0, -.29, 0], Y_KE_Z);
  p(b.dram(.048, .02, .006), B.mata, 'sikuR', [0, -.292, 0]);
  p(b.cincin(.082, .012), B.garis, 'sikuR', [0, -.17, 0], Y_KE_Z);
}

// ---------- WARRIOR: atletik, bertanduk, bilah tenaga dan perisai ----------
function binaWarrior(b) {
  const p = b.P.bind(b);
  // kepala
  p(b.dram(.09, .16, .02), B.panel, 'kepala', [0, 0, 0]);
  p(b.tirus(.27, .3, .3, .08, .9, .9), B.hitam, 'kepala', [0, .2, .01]);
  p(b.tirus(.32, .19, .37, .08, .6, .7), B.merah, 'kepala', [0, .345, -.01]);
  dua(s => {
    p(b.plat([[0, 0], [.13, .045], [.135, .1], [0, .05]], .04, .01), B.mata, 'kepala', [s * .012, .2, .155], [0, 0, 0], [s, 1, 1]);
    p(b.plat([[0, .02], [.17, .09], [.17, .16], [0, .12]], .09, .018), B.merahTua, 'kepala', [s * .001, .235, .165], [0, 0, 0], [s, 1, 1]);
    p(b.tirus(.07, .26, .24, .03, .9, 1.1), B.merah, 'kepala', [s * .155, .16, .02], [0, 0, s * .08]);
    p(b.tanduk(.27, .062, .32, .075), B.besi, 'kepala', [s * .15, .34, 0], [0, s * .25, 0], [s, 1, 1]);
    p(b.dram(.06, .07, .015), B.hitam, 'kepala', [s * .175, .33, 0], [0, 0, PI / 2]);
  });
  p(b.plat([[-.075, .1], [.075, .1], [.045, -.09], [0, -.12], [-.045, -.09]], .07, .016), B.panel, 'kepala', [0, .1, .16]);
  p(b.plat([[-.2, 0], [.1, .02], [-.02, .17], [-.24, .13]], .03, .01), B.merah, 'kepala', [0, .42, -.04], [0, -PI / 2, 0]);
  // badan V
  p(b.tirus(.42, .5, .34, .1, 1.62, 1.12), B.hitam, 'badan', [0, .4, 0]);
  p(b.larik([[0, -.14], [.17, -.12], [.19, -.07], [.165, -.03], [.185, .02], [.165, .07], [.2, .14], [0, .16]]), B.panel, 'badan', [0, .06, 0], [0, 0, 0], [1, 1, .85]);
  dua(s => {
    p(b.plat([[.02, -.2], [.16, -.24], [.33, .02], [.31, .2], [.05, .22], [.02, .16]], .1, .03), B.merah, 'badan', [0, .43, .185], [-.1, s * .2, 0], [s, 1, 1]);
    p(b.plat([[0, -.02], [.23, .2], [.2, .235], [0, .04]], .025, .006), B.garis, 'badan', [s * .02, .3, .262], [-.1, s * .2, 0], [s, 1, 1]);
    p(b.tirus(.16, .4, .1, .04, .8, .8), B.merahTua, 'badan', [s * .15, .45, -.21], [.1, 0, s * .15]);
    p(b.dram(.06, .2, .02, .045), B.besi, 'badan', [s * .15, .22, -.24], [.35, 0, 0]);
    p(b.tirus(.15, .15, .24, .04, .7, .8), B.panel, 'badan', [s * .22, .68, 0], [0, 0, -s * .35]);
  });
  p(b.plat([[0, .09], [.075, 0], [0, -.11], [-.075, 0]], .05, .014), B.inti, 'badan', [0, .36, .245]);
  p(b.tirus(.34, .18, .26, .06, .85, .9), B.hitam, 'pinggul', [0, 0, 0]);
  p(b.plat([[-.1, .1], [.1, .1], [.07, -.13], [0, -.2], [-.07, -.13]], .05, .016), B.merah, 'pinggul', [0, -.03, .15], [-.1, 0, 0]);
  dua((s, k) => {
    p(b.plat([[-.12, .1], [.12, .1], [.09, -.2], [-.05, -.24]], .04, .014), B.merahTua, 'pinggul', [s * .235, -.02, 0], [0, s * PI / 2, s * .2]);
    // bahu berlapis bersudut
    p(b.bola(.13), B.panel, 'bahu' + k);
    p(b.plat([[-.12, -.14], [.15, -.19], [.25, .02], [.2, .15], [-.13, .13]], .32, .045), B.merah, 'bahu' + k, [s * .05, .07, 0], [0, 0, 0], [s, 1, 1]);
    p(b.plat([[-.05, -.06], [.13, -.1], [.32, .16], [.02, .07]], .13, .025), B.hitam, 'bahu' + k, [s * .1, .19, 0], [0, 0, 0], [s, 1, 1]);
    p(b.kotak(.02, .03, .24, .009), B.garis, 'bahu' + k, [s * .272, .03, 0], [0, 0, -s * .4]);
    p(b.kapsul(.075, .2), B.hitam, 'bahu' + k, [0, -.22, 0]);
    p(b.dram(.09, .17, .03), B.panel, 'siku' + k, [0, 0, 0], [0, 0, PI / 2]);
    p(b.tirus(.17, .32, .19, .05, 1.15, 1.15), B.hitam, 'siku' + k, [0, -.21, 0]);
    p(b.tirus(.09, .28, .2, .03, 1.2, 1.1), B.merah, 'siku' + k, [s * .06, -.2, .01]);
    p(b.dram(.075, .08, .015), B.panel, 'siku' + k, [0, -.38, 0]);
    penumbuk(b, 'siku' + k, s, -.46, .16, B.hitam, B.panel);
    // kaki panjang
    p(b.bola(.12), B.panel, 'paha' + k); p(b.tirus(.17, .4, .19, .06, 1.25, 1.25), B.hitam, 'paha' + k, [0, -.24, 0]);
    p(b.tirus(.17, .3, .07, .03, 1.2, 1), B.merah, 'paha' + k, [0, -.22, .11], [-.06, 0, 0]);
    p(b.dram(.095, .2, .03), B.panel, 'lutut' + k, [0, 0, 0], [0, 0, PI / 2]);
    p(b.plat([[-.08, -.08], [.08, -.08], [.1, .06], [0, .19], [-.1, .06]], .06, .02), B.merah, 'lutut' + k, [0, .01, .1], [-.1, 0, 0]);
    p(b.tirus(.15, .42, .19, .05, 1.3, 1.2), B.hitam, 'lutut' + k, [0, -.26, 0]);
    p(b.plat([[-.07, .2], [.07, .2], [.05, -.17], [0, -.2], [-.05, -.17]], .05, .016), B.merah, 'lutut' + k, [0, -.26, .1], [-.04, 0, 0]);
    p(b.kotak(.025, .24, .03, .01), B.garis, 'lutut' + k, [0, -.26, .128], [-.04, 0, 0]);
    p(b.plat([[-.12, .13], [0, .16], [.02, -.16], [-.05, -.12]], .05, .015), B.hitam, 'lutut' + k, [0, -.2, -.08], [0, -PI / 2, 0]);
    p(b.tirus(.19, .13, .38, .045, .7, .62), B.hitam, 'kaki' + k, [0, -.055, .06]);
    p(b.tirus(.16, .1, .16, .035, .7, .5), B.merah, 'kaki' + k, [0, -.04, .19], [.15, 0, 0]);
  });
  // bilah tenaga di lengan kanan, memanjang ke arah -y
  p(b.kotak(.1, .34, .13, .035), B.hitam, 'sikuR', [-.12, -.28, 0]);
  p(b.plat([[-.12, .05], [.12, .05], [.08, -.1], [-.08, -.1]], .09, .02), B.besi, 'sikuR', [-.12, -.47, 0], [0, PI / 2, 0]);
  p(b.plat([[-.08, 0], [.075, 0], [.1, -.62], [.0, -1.02], [-.075, -.6]], .022, .016), B.bilah, 'sikuR', [-.12, -.53, 0], [0, PI / 2, 0]);
  p(b.plat([[-.03, 0], [.03, 0], [.045, -.6], [0, -.88], [-.03, -.58]], .06, .008), B.bilahInti, 'sikuR', [-.12, -.55, 0], [0, PI / 2, 0]);
  // perisai (tambahA, anak lengan kiri)
  const R = [[-.3, .3], [0, .42], [.3, .3], [.27, -.18], [0, -.56], [-.27, -.18]];
  const kecil = k => R.map(([x, y]) => [x * k, y * k]);
  p(b.plat(R, .06, .025), B.hitam, 'tambahA', [0, 0, 0]);
  p(b.plat(kecil(.86), .07, .03), B.merah, 'tambahA', [0, 0, .025]);
  p(b.plat(kecil(.5), .06, .015), B.garis, 'tambahA', [0, 0, .045]);
  p(b.plat(kecil(.42), .07, .02), B.hitam, 'tambahA', [0, 0, .055]);
  p(b.plat([[0, .1], [.07, 0], [0, -.13], [-.07, 0]], .05, .012), B.mata, 'tambahA', [0, 0, .095]);
}

// ---------- HEAVY: kereta kebal berjalan ----------
function binaHeavy(b) {
  const p = b.P.bind(b);
  // kepala kecil terbenam
  p(b.tirus(.42, .34, .4, .13, .8, .85), B.hitam, 'kepala', [0, .1, 0]);
  p(b.tirus(.46, .15, .46, .065, .72, .8), B.merah, 'kepala', [0, .26, -.01]);
  p(b.kotak(.36, .095, .1, .04), B.gelap, 'kepala', [0, .12, .17]);
  p(b.kotak(.31, .055, .06, .025), B.mata, 'kepala', [0, .12, .21]);
  dua(s => p(b.kapsul(.035, .1), B.panel, 'kepala', [s * .09, -.03, .19], [0, 0, PI / 2 + s * .3]));
  // badan lebar
  p(b.tirus(1.3, .95, 1.0, .28, 1.28, 1.05, b.hq ? 3 : 2), B.hitam, 'badan', [0, .72, 0]);
  p(b.tirus(1.12, .36, .4, .13, 1.18, .9), B.merah, 'badan', [0, .92, .4], [-.12, 0, 0]);
  p(b.tirus(.78, .3, .3, .1, 1.35, 1.1), B.merahTua, 'badan', [0, .52, .42], [.12, 0, 0]);
  p(b.cincin(.36, .1, PI), B.panel, 'badan', [0, 1.12, .3], [-1.1, 0, PI]);
  // teras dada
  p(b.dram(.2, .12, .035), B.gelap, 'badan', [0, .76, .6], Y_KE_Z);
  p(b.cincin(.18, .035), B.besi, 'badan', [0, .76, .66]);
  p(b.bola(.13, 0, PI / 2), B.inti, 'badan', [0, .76, .64], Y_KE_Z, [1, .45, 1]);
  dua(s => {
    for (let i = 0; i < 3; i++) p(b.kotak(.2, .045, .05, .018), B.garis, 'badan', [s * .43, .84 + i * .085, .605 - i * .008], [-.12, s * .08, s * .12]);
    p(b.tirus(.5, .22, .85, .09, .8, .9), B.merah, 'badan', [s * .56, 1.22, -.05], [0, 0, -s * .12]);
    p(b.dram(.12, .5, .03, .1), B.panel, 'badan', [s * .3, .75, -.56]);
    p(b.dram(.085, .1, .02), B.garis, 'badan', [s * .3, .47, -.56]);
    p(b.kotak(.12, .5, .5, .05), B.panel, 'badan', [s * .72, .62, 0], [0, 0, -s * .2]);
  });
  p(b.tirus(.62, .7, .3, .1, .9, .8), B.merahTua, 'badan', [0, .8, -.52]);
  p(b.larik([[0, -.2], [.4, -.18], [.46, -.1], [.4, -.03], [.46, .05], [.4, .14], [0, .16]]), B.panel, 'badan', [0, .14, 0]);
  p(b.tirus(.85, .36, .66, .13, 1.08, 1), B.hitam, 'pinggul');
  p(b.tirus(.36, .36, .16, .06, 1.25, 1), B.merah, 'pinggul', [0, -.06, .34], [.08, 0, 0]);
  dua((s, k) => {
    // bahu gergasi
    p(b.bola(.3), B.panel, 'bahu' + k);
    p(b.bola(.5, 0, PI * .56), B.merah, 'bahu' + k, [s * .12, .02, 0], [0, 0, -s * .32], [1, .92, 1.12]);
    p(b.cincin(.485, .055), B.hitam, 'bahu' + k, [s * .1, -.05, 0], [PI / 2, s * .32, 0], [1, 1.12, 1]);
    p(b.tirus(.2, .12, .62, .05, .7, .85), B.hitam, 'bahu' + k, [s * .27, .42, 0], [0, 0, -s * .52]);
    [-.2, 0, .2].forEach(z => p(b.dram(.045, .05, .012), B.besi, 'bahu' + k, [s * .53, .2, z], [0, 0, -s * 1.05]));
    p(b.kapsul(.17, .2), B.hitam, 'bahu' + k, [s * .06, -.34, 0]);
    // lengan bawah dan penumbuk gergasi
    p(b.dram(.2, .34, .05), B.panel, 'siku' + k, [0, 0, 0], [0, 0, PI / 2]);
    p(b.tirus(.56, .5, .58, .14, .74, .74), B.merah, 'siku' + k, [0, -.29, 0]);
    p(b.kotak(.5, .07, .52, .03), B.garis, 'siku' + k, [0, -.545, 0]);
    p(b.tirus(.16, .34, .3, .05, .8, .8), B.hitam, 'siku' + k, [s * .24, -.27, 0], [0, 0, -s * .13]);
    penumbuk(b, 'siku' + k, s, -.78, .56, B.hitam, B.panel);
    // kaki tiang
    p(b.dram(.22, .3, .05), B.panel, 'paha' + k, [0, 0, 0], [0, 0, PI / 2]);
    p(b.tirus(.4, .36, .46, .12, 1.05, 1.05), B.hitam, 'paha' + k, [0, -.2, 0]);
    p(b.bola(.2), B.panel, 'lutut' + k);
    p(b.tirus(.6, .44, .64, .13, .74, .74), B.merah, 'lutut' + k, [0, -.22, 0]);
    p(b.tirus(.3, .26, .12, .05, .8, 1), B.hitam, 'lutut' + k, [0, .0, .24], [-.15, 0, 0]);
    p(b.kotak(.3, .04, .05, .018), B.garis, 'lutut' + k, [0, -.24, .29], [-.17, 0, 0]);
    p(b.tirus(.66, .22, .82, .085, .82, .8), B.hitam, 'kaki' + k, [0, -.09, .07]);
    [-.2, 0, .2].forEach(x => p(b.tirus(.17, .17, .24, .055, .8, .7), B.panel, 'kaki' + k, [x, -.105, .42]));
  });
  // meriam bahu berkembar
  ['tambahA', 'tambahB'].forEach(t => {
    p(b.tirus(.32, .26, .5, .08, .85, .9), B.hitam, t, [0, .02, -.12]);
    p(b.kotak(.2, .06, .36, .025), B.merah, t, [0, .16, -.12]);
    p(b.dram(.13, .3, .03), B.panel, t, [0, .03, .22], Y_KE_Z);
    p(b.dram(.1, .56, .02), B.hitam, t, [0, .03, .5], Y_KE_Z);
    p(b.cincin(.11, .022), B.garis, t, [0, .03, .5]);
    p(b.larik([[.07, 0], [.15, 0], [.165, .03], [.165, .13], [.14, .16], [.09, .16], [.075, .1]]), B.merah, t, [0, .03, .7], Y_KE_Z);
    p(b.dram(.09, .03, .008), B.mata, t, [0, .03, .79], Y_KE_Z);
  });
}

// ---------- MEGA TITAN ----------
function binaTitan(b) {
  const p = b.P.bind(b);
  // kepala
  p(b.dram(.34, .5, .06, .3), B.panel, 'kepala', [0, 0, 0]);
  p(b.tirus(.72, .72, .74, .2, .9, .9), B.hitam, 'kepala', [0, .42, .05]);
  p(b.tirus(.84, .34, .9, .14, .72, .8), B.merah, 'kepala', [0, .76, .02]);
  dua(s => {
    p(b.plat([[.03, 0], [.3, .1], [.31, .22], [.03, .1]], .09, .02), B.mataBos, 'kepala', [0, .4, .4], [0, s * .12, 0], [s, 1, 1]);
    p(b.plat([[0, .04], [.42, .2], [.42, .36], [0, .24]], .2, .04), B.merahTua, 'kepala', [0, .46, .42], [0, s * .12, 0], [s, 1, 1]);
    p(b.tirus(.17, .66, .56, .07, .85, 1.1), B.merah, 'kepala', [s * .4, .34, .08], [0, 0, s * .06]);
    p(b.dram(.17, .14, .04), B.emas, 'kepala', [s * .5, .5, 0], [0, 0, PI / 2]);
    // mahkota: duri sisi
    p(b.plat([[-.13, 0], [.13, 0], [.13, .3], [.02, .68], [-.1, .3]], .1, .03), B.emas, 'kepala', [s * .25, .78, .3], [-.14, 0, -s * .3]);
    p(b.plat([[-.12, 0], [.12, 0], [.12, .24], [.03, .52], [-.09, .24]], .1, .03), B.emas, 'kepala', [s * .42, .74, .08], [-.2, s * .6, -s * .55]);
  });
  p(b.plat([[-.17, 0], [.17, 0], [.2, .4], [0, 1.0], [-.2, .4]], .12, .035), B.emas, 'kepala', [0, .76, .38], [-.16, 0, 0]);
  p(b.plat([[0, .0], [.07, .2], [0, .5], [-.07, .2]], .06, .015), B.mataBos, 'kepala', [0, .88, .44], [-.16, 0, 0]);
  p(b.tirus(.48, .3, .24, .08, 1.25, 1), B.panel, 'kepala', [0, .16, .38], [.12, 0, 0]);
  for (let i = -2; i <= 2; i++) p(b.kotak(.05, .19, .05, .02), i % 2 ? B.gelap : B.jingga, 'kepala', [i * .09, .16, .5], [.12, 0, 0]);
  // badan
  p(b.tirus(2.0, 1.55, 1.5, .42, 1.42, 1.12, b.hq ? 3 : 2), B.hitam, 'badan', [0, 1.3, 0]);
  p(b.larik([[0, -.45], [.6, -.42], [.72, -.28], [.6, -.18], [.72, -.04], [.6, .08], [.74, .24], [.6, .36], [0, .4]]), B.panel, 'badan', [0, .3, 0]);
  p(b.cincin(.68, .075), B.retak, 'badan', [0, .19, 0], [PI / 2, 0, 0]); p(b.cincin(.67, .075), B.retak, 'badan', [0, .43, 0], [PI / 2, 0, 0]);
  dua(s => {
    // plat dada berlapis dengan kemasan emas
    p(b.plat([[.34, -.62], [.86, -.5], [1.4, .1], [1.36, .62], [.3, .66], [.62, .3], [.66, -.14]], .3, .07), B.emas, 'badan', [0, 1.5, .76], [-.06, s * .16, 0], [s, 1, 1]);
    p(b.plat([[.42, -.52], [.84, -.43], [1.31, .1], [1.27, .54], [.46, .58], [.7, .3], [.74, -.16]], .36, .08), B.merah, 'badan', [0, 1.5, .79], [-.06, s * .16, 0], [s, 1, 1]);
    p(b.plat([[.82, -.2], [.94, -.25], [1.22, .1], [1.18, .4], [1.06, .38], [1.08, .12]], .08, .015), B.retak, 'badan', [0, 1.5, .97], [-.06, s * .16, 0], [s, 1, 1]);
    p(b.tirus(.5, .4, .3, .1, 1.2, 1), B.merahTua, 'badan', [s * .36, .62, .66], [.2, s * .2, s * .2]);
    // kolar
    p(b.tirus(.75, .42, 1.2, .14, .75, .8), B.merah, 'badan', [s * .85, 2.12, -.02], [0, 0, -s * .28]);
    p(b.kotak(.66, .07, .08, .03), B.emas, 'badan', [s * .84, 2.12, .6], [0, 0, -s * .28]);
    // paip ekzos belakang
    [[.5, 0, 1], [.95, -.14, .82]].forEach(([x, dz, k]) => {
      const e = [-.18, 0, -s * .1], di = (h) => new THREE.Vector3(0, h * k, 0).applyEuler(new THREE.Euler(...e)).add(new THREE.Vector3(s * x, 2.45, -1.02 + dz)).toArray();
      p(b.dram(.2, 1.7 * k, .04, .17), B.panel, 'badan', di(-.1), e);
      p(b.larik([[.1, 0], [.21, 0], [.25, .04], [.25, .24], [.21, .28], [.15, .28], [.12, .12]]), B.emas, 'badan', di(.68), e);
      p(b.dram(.15, .05, .01), B.jingga, 'badan', di(.9), e);
      p(b.cincin(.195, .045), B.retak, 'badan', di(.3), [PI / 2 - .18, -s * .1, 0]);
      p(b.cincin(.195, .045), B.retak, 'badan', di(.48), [PI / 2 - .18, -s * .1, 0]);
    });
  });
  p(b.tirus(1.5, 1.2, .5, .16, 1.1, .8), B.merahTua, 'badan', [0, 1.4, -.82]);
  // reaktor dada
  p(b.larik([[0, 0], [.6, 0], [.66, .08], [.66, .24], [.58, .34], [.5, .34], [.46, .22], [0, .18]]), B.gelap, 'badan', [0, 1.5, .72], Y_KE_Z);
  p(b.cincin(.59, .06), B.emas, 'badan', [0, 1.5, 1.05]);
  p(b.cincin(.42, .035), B.mataBos, 'badan', [0, 1.5, 1.0]);
  p(b.bola(.31, 0, PI / 2), B.inti, 'badan', [0, 1.5, .92], Y_KE_Z, [1, .7, 1]);
  for (let i = 0; i < 6; i++) { const a = i * PI / 3 + PI / 6; p(b.kotak(.24, .09, .1, .03), B.besi, 'badan', [Math.cos(a) * .45, 1.5 + Math.sin(a) * .45, 1.02], [0, 0, a]); }
  // pinggul dan skirt
  p(b.tirus(1.25, .56, 1.0, .18, 1.05, 1), B.hitam, 'pinggul', [0, .02, 0]);
  p(b.plat([[-.34, .3], [.34, .3], [.28, -.3], [0, -.62], [-.28, -.3]], .14, .04), B.emas, 'pinggul', [0, 0, .56], [-.06, 0, 0]);
  p(b.plat([[-.26, .24], [.26, .24], [.21, -.26], [0, -.5], [-.21, -.26]], .16, .04), B.merah, 'pinggul', [0, 0, .59], [-.06, 0, 0]);
  dua((s, k) => {
    p(b.plat([[-.44, .28], [.44, .28], [.36, -.5], [-.36, -.62]], .12, .045), B.merah, 'pinggul', [s * .92, -.02, 0], [0, s * PI / 2, s * .22]);
    p(b.kotak(.06, .07, .74, .025), B.emas, 'pinggul', [s * 1.09, -.44, .01], [-.12, 0, s * .22]);
    // bahu berlapis tiga
    p(b.bola(.52), B.panel, 'bahu' + k);
    p(b.bola(.86, 0, PI * .54), B.merah, 'bahu' + k, [s * .2, .05, 0], [0, 0, -s * .3], [1, .9, 1.1]);
    p(b.cincin(.84, .075), B.emas, 'bahu' + k, [s * .18, .0, 0], [PI / 2, s * .3, 0], [1, 1.1, 1]);
    p(b.bola(.72, PI * .3, PI * .36), B.hitam, 'bahu' + k, [s * .16, -.12, 0], [0, 0, -s * .3], [1, .95, 1.1]);
    p(b.tirus(.34, .2, 1.1, .08, .7, .85), B.hitam, 'bahu' + k, [s * .42, .74, 0], [0, 0, -s * .42]);
    [-.36, 0, .36].forEach(z => p(b.larik([[0, 0], [.13, 0], [.12, .07], [.02, .4 - Math.abs(z) * .25], [0, .42 - Math.abs(z) * .25]], 10), B.emas, 'bahu' + k, [s * .46, .8, z], [0, 0, -s * .42]));
    p(b.kotak(.05, .06, .8, .02), B.retak, 'bahu' + k, [s * 1.0, .34, 0], [0, 0, 0]);
    p(b.kapsul(.33, .5), B.hitam, 'bahu' + k, [s * .06, -.66, 0]);
    p(b.cincin(.34, .075), B.retak, 'bahu' + k, [s * .06, -.76, 0], [PI / 2, 0, 0]);
    p(b.dram(.38, .72, .1), B.panel, 'siku' + k, [0, 0, 0], [0, 0, PI / 2]);
    p(b.dram(.2, .8, .05), B.emas, 'siku' + k, [0, 0, 0], [0, 0, PI / 2]);
    // kaki
    p(b.dram(.42, .6, .1), B.panel, 'paha' + k, [0, 0, 0], [0, 0, PI / 2]);
    p(b.tirus(.72, 1.0, .84, .22, 1.12, 1.1), B.hitam, 'paha' + k, [0, -.55, 0]);
    p(b.tirus(.62, .74, .24, .09, 1.15, 1), B.merah, 'paha' + k, [0, -.52, .42], [-.06, 0, 0]);
    p(b.kotak(.11, .56, .07, .03), B.retak, 'paha' + k, [0, -.52, .56], [-.06, 0, 0]);
    p(b.dram(.36, .74, .1), B.panel, 'lutut' + k, [0, 0, 0], [0, 0, PI / 2]);
    p(b.plat([[-.3, -.26], [.3, -.26], [.36, .12], [0, .56], [-.36, .12]], .2, .06), B.emas, 'lutut' + k, [0, .02, .38], [-.12, 0, 0]);
    p(b.plat([[-.2, -.18], [.2, -.18], [.25, .1], [0, .4], [-.25, .1]], .24, .05), B.merah, 'lutut' + k, [0, .02, .4], [-.12, 0, 0]);
    p(b.tirus(1.02, 1.05, 1.1, .24, .7, .72), B.merah, 'lutut' + k, [0, -.64, 0]);
    p(b.tirus(.44, .7, .16, .06, .75, 1), B.hitam, 'lutut' + k, [0, -.68, .47], [-.13, 0, 0]);
    [-.5, -.68, -.86].forEach((y, i) => p(b.kotak(.27 + i * .04, .09, .07, .03), B.retak, 'lutut' + k, [0, y, .53 + i * .025], [-.13, 0, 0]));
    p(b.kotak(1.02, .1, 1.1, .05, 1), B.emas, 'lutut' + k, [0, -1.0, 0]);
    p(b.tirus(1.16, .42, 1.5, .16, .8, .78), B.hitam, 'kaki' + k, [0, -.18, .16]);
    [-.36, 0, .36].forEach(x => p(b.tirus(.32, .34, .46, .1, .78, .65), x ? B.merah : B.merahTua, 'kaki' + k, [x, -.21, .82]));
  });
  // lengan kiri: penumbuk gergasi
  p(b.tirus(1.0, 1.05, 1.04, .24, .7, .7), B.merah, 'sikuL', [0, -.62, 0]);
  p(b.kotak(.98, .1, 1.02, .045), B.emas, 'sikuL', [0, -1.12, 0]);
  p(b.tirus(.26, .8, .56, .09, .8, .8), B.hitam, 'sikuL', [.42, -.6, 0], [0, 0, -.14]);
  [-.36, -.58, -.8].forEach(y => p(b.kotak(.05, .06, .36, .02), B.retak, 'sikuL', [.535 - (y + .58) * .14, y, 0], [0, 0, -.14]));
  penumbuk(b, 'sikuL', 1, -1.52, .96, B.hitam, B.panel);
  // lengan kanan: meriam
  p(b.dram(.56, .9, .12, .42), B.merah, 'sikuR', [0, -.52, 0]);
  p(b.cincin(.56, .06), B.emas, 'sikuR', [0, -.88, 0], [PI / 2, 0, 0]);
  p(b.dram(.44, .5, .06), B.hitam, 'sikuR', [0, -1.15, 0]);
  p(b.cincin(.45, .05), B.jingga, 'sikuR', [0, -1.12, 0], [PI / 2, 0, 0]);
  for (let i = 0; i < 4; i++) { const a = i * PI / 2 + PI / 4; p(b.kotak(.17, .8, .17, .05), B.panel, 'sikuR', [Math.cos(a) * .45, -1.3, Math.sin(a) * .45], [0, -a, 0]); }
  p(b.larik([[.3, 0], [.5, 0], [.56, .06], [.56, .26], [.48, .34], [.36, .34], [.3, .2]]), B.emas, 'sikuR', [0, -1.56, 0], [PI, 0, 0]);
  p(b.dram(.33, .06, .015), B.mataBos, 'sikuR', [0, -1.74, 0]);
}

// ---------- konfigurasi rangka, gerak rehat dan gaya jalan ----------
const JENIS = {
  mini: {
    bina: binaMini, had: 1.1,
    sendi: { pinggul: [0, .4, 0], badan: [0, .44, 0], kepala: [0, .68, .02], bahu: [.24, .62, .02], siku: [.27, .47, .02], paha: [.1, .36, 0], lutut: [.11, .22, 0], kaki: [.115, .08, 0], tambahA: [0, 1.38, -.1], tambahB: [0, .5, 0] },
    indukA: 'kepala', indukB: 'badan', muzzle: ['sikuR', 0, -.32, 0],
    halo: [['kepala', 0, .36, .56, .95]], warnaHalo: 0xff4a22,
    rehat: { duduk: .22, 'bahuL.z': .55, 'bahuR.z': -.4, 'bahuR.x': -.45, 'sikuR.x': -.7, 'bahuL.x': -.2, 'sikuL.x': -.8, 'pahaL.z': .1, 'pahaR.z': -.1 },
    siaga: { 'bahuR.x': -.7, 'sikuR.x': .35, 'badan.x': .12, duduk: .15, 'kepala.x': -.1 },
    jalan: { ayun: .75, lutut: 1.15, langkah: .95, lengan: .7, goyang: .13, pusing: .22, henyak: .02, condong: .22 },
    nafas: { f: 3.4, a: .012, sway: .05 },
    aksi: {
      serang: { 'badan.x': [0, 0, .16, -.35, .27, .5, .5, 0], z: [0, 0, .16, -.12, .27, .4, .5, 0], 'kepala.x': [0, 0, .16, -.25, .27, .25, .5, 0], 'bahuL.x': [0, 0, .16, .7, .27, -1.5, .5, 0], 'bahuR.x': [0, 0, .16, .6, .27, -1.0, .5, 0], duduk: [0, 0, .14, .35, .26, -.1, .5, 0] },
      tembak: { 'bahuR.x': [0, 0, .07, -.95, .1, -1.0, .15, -1.35, .4, 0], 'sikuR.x': [0, 0, .07, .7, .1, .7, .16, .1, .4, 0], 'badan.y': [0, 0, .08, .15, .15, -.3, .4, 0], 'badan.x': [0, 0, .08, .1, .15, -.22, .4, 0], z: [0, 0, .1, 0, .16, -.1, .4, 0] },
      hentak: { y: [0, 0, .15, 0, .32, .65, .44, 0, .8, 0], duduk: [0, 0, .15, .55, .28, .1, .4, 0, .48, .65, .8, 0], 'bahuL.z': [0, 0, .3, 1.5, .45, -.2, .8, 0], 'bahuR.z': [0, 0, .3, -1.5, .45, .2, .8, 0], 'kepala.x': [0, 0, .3, -.3, .47, .35, .8, 0] },
      mati: { 'kepala.z': [0, 0, .15, .35, .3, -.3, 1.1, -.3], 'badan.x': [0, 0, .15, -.4, .35, .2, 1.1, .2], 'bahuL.z': [0, 0, .2, 1.6, 1.1, 1.6], 'bahuR.z': [0, 0, .2, -1.6, 1.1, -1.6], duduk: [0, 0, .3, .5, 1.1, .5] },
      menang: { tempoh: .7, y: [0, 0, .12, 0, .35, .32, .58, 0, .7, 0], duduk: [0, .35, .12, .45, .3, -.15, .55, .1, .7, .35], 'bahuL.z': [0, .5, .35, 2.0, .7, .5], 'bahuR.z': [0, -.5, .35, -2.0, .7, -.5], 'kepala.z': [0, -.2, .35, .2, .7, -.2] },
    },
    pecah: .34,
  },
  warrior: {
    bina: binaWarrior, had: 1.6,
    sendi: { pinggul: [0, 1.12, 0], badan: [0, 1.2, 0], kepala: [0, 1.88, 0], bahu: [.43, 1.74, 0], siku: [.45, 1.34, 0], paha: [.17, 1.08, 0], lutut: [.18, .6, 0], kaki: [.18, .12, 0], tambahA: [.62, 1.12, 0], tambahB: [0, 1.4, 0] },
    indukA: 'sikuL', indukB: 'badan', muzzle: ['sikuR', -.12, -1.4, 0],
    halo: [['kepala', 0, .24, .32, .75]], warnaHalo: 0xff3a22,
    rehat: { duduk: .26, 'badan.y': .3, 'kepala.y': -.28, 'badan.x': .08, 'bahuL.x': -.75, 'bahuL.z': .18, 'bahuL.y': -.15, 'sikuL.x': -.75, 'bahuR.x': .1, 'bahuR.z': -.38, 'sikuR.x': -1.3, 'pahaL.x': -.22, 'pahaR.x': .24, 'pahaL.z': .1, 'pahaR.z': -.12, 'tambahA.y': .75, 'tambahA.x': 1.15 },
    siaga: { 'bahuR.x': .55, 'bahuR.z': -.35, 'badan.y': -.45, 'kepala.y': .4, duduk: .16, 'badan.x': .1 },
    jalan: { ayun: .62, lutut: 1.05, langkah: 1.9, lengan: .28, goyang: .05, pusing: .14, henyak: .02, condong: .2 },
    nafas: { f: 2.0, a: .014, sway: .035 },
    aksi: {
      serang: { 'bahuR.x': [0, 0, .17, -2.7, .27, -.7, .34, .1, .5, 0], 'bahuR.z': [0, 0, .17, -.35, .28, .55, .5, 0], 'sikuR.x': [0, 0, .17, -.5, .26, .85, .35, .6, .5, 0], 'badan.y': [0, 0, .17, -.75, .28, .75, .5, 0], 'badan.x': [0, 0, .17, -.18, .28, .35, .5, 0], 'kepala.y': [0, 0, .17, .6, .28, -.6, .5, 0], z: [0, 0, .15, -.12, .28, .45, .5, 0], duduk: [0, 0, .16, -.1, .28, .3, .5, 0] },
      tembak: { 'bahuR.x': [0, 0, .08, -1.75, .14, -1.55, .4, 0], 'sikuR.x': [0, 0, .06, .3, .1, 1.0, .18, .85, .4, 0], 'badan.y': [0, 0, .08, .5, .16, .25, .4, 0], 'kepala.y': [0, 0, .08, -.45, .4, 0], 'badan.x': [0, 0, .09, .15, .16, -.12, .4, 0] },
      hentak: { y: [0, 0, .15, 0, .33, .9, .45, 0, .8, 0], z: [0, 0, .3, .1, .45, .3, .8, 0], duduk: [0, 0, .14, .45, .3, .15, .46, .65, .8, 0], 'bahuR.x': [0, 0, .32, -3.0, .45, -.8, .6, -.6, .8, 0], 'sikuR.x': [0, 0, .32, .2, .45, .8, .8, 0], 'bahuL.x': [0, 0, .32, -1.4, .45, .3, .8, 0], 'badan.x': [0, 0, .32, -.35, .46, .6, .8, 0], 'badan.y': [0, 0, .3, -.3, .8, 0] },
      mati: { 'badan.x': [0, 0, .12, -.5, .45, .7, 1.1, .8], 'kepala.x': [0, 0, .12, -.4, .45, .5, 1.1, .5], duduk: [0, 0, .14, .1, .42, 1.0, 1.1, 1.0], 'bahuR.x': [0, 0, .15, -.7, .45, .5, 1.1, .5], 'bahuL.x': [0, 0, .15, -.4, .45, 1, 1.1, 1], 'sikuR.x': [0, 0, .4, .7, 1.1, .7] },
      menang: { tempoh: 1.3, 'bahuR.x': [0, -2.7, .3, -3.0, .65, -2.7, .95, -3.0, 1.3, -2.7], 'bahuR.z': [0, .1, 1.3, .1], 'sikuR.x': [0, .5, .3, .95, .65, .5, .95, .95, 1.3, .5], 'badan.x': [0, -.12, .65, -.2, 1.3, -.12], 'kepala.x': [0, -.2, .65, -.3, 1.3, -.2], duduk: [0, 0, .3, -.2, .65, 0, .95, -.2, 1.3, 0], 'bahuL.z': [0, .3, 1.3, .3] },
    },
    pecah: .5,
  },
  heavy: {
    bina: binaHeavy, had: 2.1,
    sendi: { pinggul: [0, 1.08, 0], badan: [0, 1.2, 0], kepala: [0, 2.4, .4], bahu: [1.0, 2.12, 0], siku: [1.12, 1.58, 0], paha: [.4, 1.0, 0], lutut: [.42, .6, 0], kaki: [.43, .2, 0], tambahA: [.55, 2.66, -.02], tambahB: [-.55, 2.66, -.02] },
    indukA: 'badan', indukB: 'badan', muzzle: ['tambahB', 0, .03, .92], selang: true,
    halo: [['kepala', 0, .12, .36, .8], ['badan', 0, .76, .86, 1.0]], warnaHalo: 0xff4a1c,
    rehat: { duduk: .16, 'badan.x': .08, 'bahuL.z': .16, 'bahuR.z': -.16, 'bahuL.x': -.1, 'bahuR.x': -.1, 'sikuL.x': -.45, 'sikuR.x': -.45, 'pahaL.z': .06, 'pahaR.z': -.06 },
    siaga: { duduk: .22, 'badan.x': .12, 'kepala.x': -.12, 'bahuL.z': .25, 'bahuR.z': -.25, 'tambahA.pz': -.12, 'tambahB.pz': -.12 },
    jalan: { ayun: .4, lutut: .75, langkah: 1.35, lengan: .32, goyang: .11, pusing: .12, henyak: .06, condong: .08 },
    nafas: { f: 1.5, a: .02, sway: .018 },
    aksi: {
      serang: { 'bahuR.x': [0, 0, .2, .9, .3, -1.6, .5, 0], 'sikuR.x': [0, 0, .2, -.9, .3, .35, .5, 0], 'badan.y': [0, 0, .2, -.6, .3, .65, .5, 0], 'badan.x': [0, 0, .2, -.08, .3, .28, .5, 0], 'kepala.y': [0, 0, .2, .4, .3, -.4, .5, 0], z: [0, 0, .2, -.12, .31, .35, .5, 0], duduk: [0, 0, .2, .2, .31, .05, .5, 0], 'bahuL.x': [0, 0, .3, .4, .5, 0] },
      tembak: { 'badan.x': [0, 0, .06, .08, .13, -.26, .4, 0], z: [0, 0, .07, 0, .13, -.16, .4, 0], duduk: [0, 0, .07, .12, .15, .28, .4, 0], 'kepala.x': [0, 0, .13, .15, .4, 0], 'bahuL.z': [0, 0, .13, .25, .4, 0], 'bahuR.z': [0, 0, .13, -.25, .4, 0] },
      hentak: { 'bahuL.x': [0, 0, .3, -2.9, .36, -2.95, .45, -.7, .6, -.6, .8, 0], 'bahuR.x': [0, 0, .3, -2.9, .36, -2.95, .45, -.7, .6, -.6, .8, 0], 'sikuL.x': [0, 0, .3, -.2, .45, .4, .8, 0], 'sikuR.x': [0, 0, .3, -.2, .45, .4, .8, 0], 'badan.x': [0, 0, .32, -.4, .45, .8, .6, .72, .8, 0], duduk: [0, 0, .12, .25, .32, -.12, .46, .68, .6, .6, .8, 0], 'kepala.x': [0, 0, .32, .2, .45, -.45, .8, 0], y: [0, 0, .3, .05, .36, .1, .45, 0, .8, 0] },
      mati: { 'badan.z': [0, 0, .15, .18, .3, -.15, .5, .1, 1.1, .1], 'badan.x': [0, 0, .15, -.2, .55, .45, 1.1, .5], duduk: [0, 0, .5, .85, 1.1, .9], 'bahuL.x': [0, 0, .2, -.6, .5, .3, 1.1, .3], 'bahuR.x': [0, 0, .2, -.6, .5, .3, 1.1, .3], 'kepala.x': [0, 0, .5, .4, 1.1, .4] },
      menang: { tempoh: 1.0, 'bahuL.x': [0, -.5, .25, -1.1, .5, -.5, 1, -.5], 'sikuL.x': [0, -.5, .25, -1.45, .5, -.5, 1, -.5], 'bahuL.y': [0, 0, .25, -.55, .5, 0, 1, 0], 'bahuR.x': [0, -.5, .5, -.5, .75, -1.1, 1, -.5], 'sikuR.x': [0, -.5, .5, -.5, .75, -1.45, 1, -.5], 'bahuR.y': [0, 0, .5, 0, .75, .55, 1, 0], 'badan.y': [0, 0, .25, -.14, .75, .14, 1, 0], 'badan.x': [0, -.2, 1, -.2], 'kepala.x': [0, -.15, 1, -.15], duduk: [0, .1, .25, 0, .5, .1, .75, 0, 1, .1] },
    },
    pecah: .52,
  },
  titan: {
    bina: binaTitan, had: 4.8,
    sendi: { pinggul: [0, 2.8, 0], badan: [0, 3.0, 0], kepala: [0, 5.12, .18], bahu: [1.72, 4.86, 0], siku: [1.85, 3.62, 0], paha: [.72, 2.66, 0], lutut: [.78, 1.54, 0], kaki: [.8, .4, 0], tambahA: [0, 4.4, 0], tambahB: [0, 4.4, 0] },
    indukA: 'badan', indukB: 'badan', muzzle: ['sikuR', 0, -1.95, 0],
    halo: [['kepala', 0, .5, .75, 1.7], ['badan', 0, 1.5, 1.45, 3.0]], warnaHalo: 0xff7a1e,
    rehat: { duduk: .13, 'badan.x': .05, 'bahuL.z': .16, 'bahuR.z': -.16, 'bahuL.x': -.08, 'bahuR.x': -.12, 'sikuL.x': -.4, 'sikuR.x': -.5, 'pahaL.z': .05, 'pahaR.z': -.05 },
    siaga: { 'bahuR.x': -.4, 'badan.x': -.08, 'kepala.x': .14, 'bahuL.z': .3, 'bahuR.z': -.16, duduk: .1 },
    jalan: { ayun: .36, lutut: .7, langkah: 3.4, lengan: .28, goyang: .065, pusing: .1, henyak: .12, condong: .07 },
    nafas: { f: 1.15, a: .035, sway: .014 },
    aksi: {
      serang: { 'bahuL.x': [0, 0, .22, .4, .33, -1.5, .5, 0], 'bahuL.z': [0, 0, .22, 1.15, .33, .05, .5, 0], 'bahuL.y': [0, 0, .22, .2, .33, -.7, .5, 0], 'sikuL.x': [0, 0, .22, -.6, .33, .2, .5, 0], 'badan.y': [0, 0, .22, .55, .33, -.6, .5, 0], 'badan.x': [0, 0, .22, -.1, .33, .28, .5, 0], 'kepala.y': [0, 0, .22, -.35, .33, .4, .5, 0], z: [0, 0, .2, -.2, .33, .5, .5, 0], duduk: [0, 0, .22, .1, .33, .22, .5, 0] },
      tembak: { 'bahuR.x': [0, 0, .08, -.95, .12, -1.0, .18, -1.25, .4, 0], 'sikuR.x': [0, 0, .08, .15, .12, .15, .18, -.15, .4, 0], 'badan.y': [0, 0, .08, .2, .18, -.2, .4, 0], 'badan.x': [0, 0, .1, .08, .18, -.18, .4, 0], z: [0, 0, .11, 0, .18, -.25, .4, 0], 'kepala.y': [0, 0, .08, -.15, .4, 0] },
      hentak: { 'bahuL.x': [0, 0, .31, -2.75, .37, -2.8, .45, -.85, .6, -.75, .8, 0], 'bahuR.x': [0, 0, .31, -2.75, .37, -2.8, .45, -.85, .6, -.75, .8, 0], 'sikuL.x': [0, 0, .31, -.3, .45, .4, .8, 0], 'sikuR.x': [0, 0, .31, -.3, .45, .45, .8, 0], 'badan.x': [0, 0, .33, -.35, .45, .85, .6, .78, .8, 0], duduk: [0, 0, .12, .2, .33, -.1, .46, .85, .6, .75, .8, 0], 'kepala.x': [0, 0, .33, .15, .45, -.5, .8, 0], y: [0, 0, .3, .1, .38, .2, .45, 0, .8, 0] },
      mati: { 'badan.z': [0, 0, .12, .14, .26, -.14, .42, .1, 1.1, .16], 'badan.x': [0, 0, .15, -.35, .6, .4, 1.1, .5], duduk: [0, 0, .2, .15, .55, 1.05, 1.1, 1.1], 'kepala.x': [0, 0, .15, -.5, .55, .4, 1.1, .5], 'bahuL.z': [0, 0, .18, .8, .55, .1, 1.1, .1], 'bahuR.z': [0, 0, .18, -.8, .55, -.1, 1.1, -.1] },
      menang: { tempoh: 2.0, 'bahuL.z': [0, .7, .5, 1.25, 1.2, 1.15, 2, .7], 'bahuR.z': [0, -.7, .5, -1.25, 1.2, -1.15, 2, -.7], 'bahuL.x': [0, -.4, .5, -.7, 2, -.4], 'bahuR.x': [0, -.4, .5, -.7, 2, -.4], 'sikuL.x': [0, -.6, .5, -1.1, 2, -.6], 'sikuR.x': [0, -.6, .5, -1.1, 2, -.6], 'badan.x': [0, -.05, .5, -.28, 1.2, -.24, 2, -.05], 'kepala.x': [0, .1, .5, -.4, 1.2, -.35, 2, .1], 'kepala.y': [0, 0, .6, .15, .9, -.15, 1.2, .1, 2, 0], duduk: [0, .15, .5, 0, 2, .15] },
    },
    pecah: .6,
  },
};
const TEMPOH = { muncul: .8, serang: .5, tembak: .4, kena: .35, hentak: .8, mati: 1.1, menang: Infinity };

// ---------- saluran pose: 6 setiap tulang (rx ry rz px py pz) + akar ----------
const PAKSI = { x: 0, y: 1, z: 2, px: 3, py: 4, pz: 5 }, NT = TULANG.length, AK = NT * 6, NS = AK + 4;
const AKAR = { x: AK, y: AK + 1, z: AK + 2, duduk: AK + 3 };
const saluran = k => { if (k in AKAR) return AKAR[k]; const [t, a] = k.split('.'); return T[t] * 6 + PAKSI[a]; };
const susun = o => Object.entries(o).filter(([k]) => k !== 'tempoh').map(([k, v]) => ({ i: saluran(k), v }));
const lembut = x => x * x * (3 - 2 * x), apit = (x, a, b) => x < a ? a : x > b ? b : x;
function kunci(a, t) {
  if (t <= a[0]) return a[1];
  for (let i = 2; i < a.length; i += 2) if (t < a[i]) return a[i - 1] + (a[i + 1] - a[i - 1]) * lembut((t - a[i - 2]) / (a[i] - a[i - 2]));
  return a[a.length - 1];
}
const KENA = susun({ 'badan.x': [0, -.32, .06, -.4, .2, .08, .35, 0], 'kepala.x': [0, -.3, .08, -.45, .22, .15, .35, 0], 'badan.y': [0, .18, .07, .25, .35, 0], 'bahuL.z': [0, .3, .08, .5, .35, 0], 'bahuR.z': [0, -.3, .08, -.5, .35, 0], z: [0, -.03, .08, -.1, .35, 0], duduk: [0, .1, .1, .22, .35, 0] });
const MUNCUL = susun({ duduk: [0, .9, .3, .8, .5, -.12, .8, 0], 'badan.x': [0, .7, .3, .6, .52, -.2, .8, 0], 'kepala.x': [0, .5, .35, .4, .55, -.25, .8, 0], 'bahuL.z': [0, 0, .3, .1, .52, .7, .8, 0], 'bahuR.z': [0, 0, .3, -.1, .52, -.7, .8, 0] });

// ---------- cache templat ----------
const TEMPLAT = new Map();
let texHalo = null;
function halo() {
  if (texHalo) return texHalo;
  const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'), r = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(.2, 'rgba(255,255,255,.5)'); r.addColorStop(.5, 'rgba(255,255,255,.13)'); r.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = r; g.fillRect(0, 0, 64, 64); texHalo = new THREE.CanvasTexture(c); texHalo.colorSpace = THREE.SRGBColorSpace; return texHalo;
}
function templat(jenis, kualiti) {
  const k = jenis + kualiti; if (TEMPLAT.has(k)) return TEMPLAT.get(k);
  const J = JENIS[jenis];
  const sendi = TULANG.map(n => { const a = J.sendi[n]; if (a) return a; const b = J.sendi[n.slice(0, -1)]; return n.endsWith('L') ? b : [-b[0], b[1], b[2]]; });
  const b = new Bina(kualiti !== 'rendah', sendi, MUSUH[jenis].tinggi); J.bina(b);
  const geo = b.siap(), induk = INDUK.slice(); induk[13] = T[J.indukA]; induk[14] = T[J.indukB];
  geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, MUSUH[jenis].tinggi / 2, 0), MUSUH[jenis].tinggi * 1.3);
  const aksi = {}; for (const a in J.aksi) aksi[a] = susun(J.aksi[a]);
  aksi.muncul = MUNCUL;
  // arah serpihan ketika pecah: [saluran asas, vx, vy, vz, putaran]
  const h = MUSUH[jenis].tinggi, pecah = [['kepala', .1, 1.7, .25, 5], ['bahuL', 1.0, .9, .2, 7], ['bahuR', -1.0, .8, -.1, -7], ['sikuL', .5, .2, .5, 6], ['sikuR', -.5, .3, .4, -6], ['badan', 0, .55, -.2, -1.5], ['pahaL', .7, .15, .2, 4], ['pahaR', -.7, .1, .1, -4], ['lututL', .2, .1, .4, 3], ['lututR', -.2, .1, .3, -3], ['tambahA', .5, .8, .3, 9], ['tambahB', -.5, .8, .1, -9]].map(([n, x, y, z, p]) => [T[n] * 6, x * h, y * h, z * h, p]);
  const t = { J, sendi, induk, geo, songsang: sendi.map(p => new THREE.Matrix4().makeTranslation(-p[0], -p[1], -p[2])), rehat: susun(J.rehat), siaga: susun(J.siaga), aksi, pecah };
  TEMPLAT.set(k, t); return t;
}

function bahanBaru(u) {
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .4, metalness: .3 });
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 aBahan; varying vec4 vBahan;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvBahan=aBahan;');
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec4 vBahan; uniform float uGaris,uMata,uPanas,uRetak,uKilat; uniform vec3 uTepi;')
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=vBahan.x;').replace('#include <metalnessmap_fragment>', 'float metalnessFactor=vBahan.y;')
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
        float kM=step(.5,vBahan.w)*step(vBahan.w,1.5), kR=step(1.5,vBahan.w);
        vec3 wC=mix(vColor.rgb,vec3(1.,.72,.3),kM*uPanas*.75);
        totalEmissiveRadiance+=wC*vBahan.z*mix(mix(uGaris,uMata,kM),uRetak,kR);
        diffuseColor.rgb*=1.-min(vBahan.z,1.)*.8;
        float tp=1.-saturate(dot(normal,normalize(vViewPosition)));
        totalEmissiveRadiance+=uTepi*tp*tp*tp*(1.-min(vBahan.z,1.));`)
      .replace('#include <opaque_fragment>', 'outgoingLight=mix(outgoingLight,vec3(1.9,1.8,1.7),uKilat);\n#include <opaque_fragment>');
  };
  m.customProgramCacheKey = () => 'mathrobot-musuh';
  return m;
}

export function ciptaModelMusuh(jenis, { kualiti = 'tinggi' } = {}) {
  const tpl = templat(jenis, kualiti), { J, sendi, induk, rehat, siaga, aksi, pecah } = tpl, C = MUSUH[jenis], W = J.jalan, N = J.nafas;
  const bos = jenis === 'titan';
  const u = { uGaris: { value: 1 }, uMata: { value: 1 }, uPanas: { value: 0 }, uRetak: { value: .06 }, uKilat: { value: 0 }, uTepi: { value: new THREE.Color(.3, .1, .12) } };
  const mat = bahanBaru(u), group = new THREE.Group(), mesh = new THREE.SkinnedMesh(tpl.geo, mat);
  mesh.castShadow = true; mesh.receiveShadow = kualiti !== 'rendah'; group.name = 'musuh-' + jenis;
  // sfera sempadan tetap supaya three tidak mengira semula bucu berkulit
  mesh.boundingSphere = tpl.geo.boundingSphere.clone();
  const tulang = TULANG.map((n, i) => { const b = new THREE.Bone(); b.name = n; return b; }), asas = new Float32Array(NT * 3);
  tulang.forEach((b, i) => {
    const p = sendi[i], q = induk[i] < 0 ? [0, 0, 0] : sendi[induk[i]]; (induk[i] < 0 ? mesh : tulang[induk[i]]).add(b);
    for (let k = 0; k < 3; k++) asas[i * 3 + k] = p[k] - q[k];
    b.position.set(asas[i * 3], asas[i * 3 + 1], asas[i * 3 + 2]);
  });
  const rangka = new THREE.Skeleton(tulang, tpl.songsang); mesh.bind(rangka, new THREE.Matrix4()); group.add(mesh);
  const muzzle = new THREE.Object3D(); muzzle.position.set(...J.muzzle.slice(1)); tulang[T[J.muzzle[0]]].add(muzzle);
  const cahaya = J.halo.map(([t, x, y, z, s]) => {
    const m = new THREE.SpriteMaterial({ map: halo(), color: J.warnaHalo, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: .3, fog: false });
    const sp = new THREE.Sprite(m); sp.position.set(x, y, z); sp.userData.s = s; tulang[T[t]].add(sp); return sp;
  });

  const P = new Float32Array(NS), S = new Float32Array(NS);
  const L1 = sendi[T.pahaL][1] - sendi[T.lututL][1], L2 = sendi[T.lututL][1] - sendi[T.kakiL][1];
  let masa = Math.random() * 20, fasa = Math.random() * 6, w = 0, kini = null, tA = 0, tKena = 9, amaranS = 0, amaranN = 0, marahN = 0, marahS = 0, mula = true, bilTembak = 0, tolak = 0, sisiTolak = 0;

  const guna = (tr, k) => { for (let i = 0; i < tr.length; i++) P[tr[i].i] += tr[i].v * k; };
  const gunaKunci = (tr, t, k) => { for (let i = 0; i < tr.length; i++) P[tr[i].i] += kunci(tr[i].v, t) * k; };
  const kaki = (paha, lutut, buku) => {
    const c = P[AKAR.duduk], a = P[paha * 6] -= c, b = P[lutut * 6] += 2 * c;
    P[buku * 6] -= a + b + P[0]; P[buku * 6 + 2] -= P[paha * 6 + 2] + P[lutut * 6 + 2];
    return (L1 * Math.cos(a) + L2 * Math.cos(a + b)) * Math.cos(P[paha * 6 + 2]);
  };

  function update(dt, { laju = 0, maks = C.laju } = {}) {
    masa += dt; tKena += dt; if (kini) { tA += dt; if (tA >= TEMPOH[kini] && kini !== 'mati') kini = null; }
    const mati = kini === 'mati', raya = kini === 'menang', ka = 1 - Math.exp(-dt * 9);
    amaranS += (amaranN - amaranS) * (1 - Math.exp(-dt * 16)); marahS += (marahN - marahS) * (1 - Math.exp(-dt * 4));
    w += ((mati || raya ? 0 : apit(laju / (maks * .55 || 1), 0, 1.25)) - w) * ka;
    fasa = (fasa + laju * dt / W.langkah * PI * 2) % (PI * 2);
    P.fill(0); guna(rehat, 1);

    // melahu: nafas, imbang badan, kepala meninjau
    const n = masa * N.f * (1 + marahS * .7), diam = 1 - Math.min(w, 1) * .7, nf = Math.sin(n);
    P[T.badan * 6 + 4] += nf * N.a; P[T.badan * 6] += nf * N.a * .7; P[T.kepala * 6] -= nf * N.a * .8;
    P[T.badan * 6 + 2] += Math.sin(n * .5) * N.sway * diam; P[T.pinggul * 6 + 2] -= Math.sin(n * .5) * N.sway * .4 * diam;
    P[AKAR.duduk] += (nf + 1) * N.a * diam;
    P[T.bahuL * 6 + 2] += nf * N.a * 1.6; P[T.bahuR * 6 + 2] -= nf * N.a * 1.6; P[T.sikuL * 6] += Math.sin(n + .8) * .04; P[T.sikuR * 6] += Math.sin(n + 1.4) * .04;
    const tinjau = Math.tanh(3 * Math.sin(masa * (jenis === 'mini' ? 1.7 : .6)) + Math.sin(masa * .9)) * diam * (1 - amaranS);
    P[T.kepala * 6 + 1] += tinjau * (jenis === 'mini' ? .32 : bos ? .12 : .2);
    if (jenis === 'mini') { P[T.kepala * 6 + 2] += Math.sin(masa * 2.3) * .1 * diam; P[T.tambahA * 6] += Math.sin(masa * 9) * (.08 + w * .3); P[T.tambahA * 6 + 2] += Math.sin(masa * 7.3) * (.06 + w * .2); }

    // berjalan: kaki memijak pada fasa PI/2, badan menghenyak selepas pijakan
    if (w > .002) {
      const s = Math.sin(fasa), c = Math.cos(fasa), q = Math.min(w, 1), rapat = 1 - q * .8;
      P[T.pahaL * 6] = P[T.pahaL * 6] * rapat - W.ayun * s * q; P[T.pahaR * 6] = P[T.pahaR * 6] * rapat + W.ayun * s * q;
      P[T.lututL * 6] += W.lutut * Math.max(0, c) * q; P[T.lututR * 6] += W.lutut * Math.max(0, -c) * q;
      P[T.bahuL * 6] += W.lengan * s * q; P[T.bahuR * 6] -= W.lengan * s * q;
      P[T.sikuL * 6] -= W.lengan * .4 * Math.max(0, -s) * q; P[T.sikuR * 6] -= W.lengan * .4 * Math.max(0, s) * q;
      P[T.badan * 6 + 1] += W.pusing * s * q; P[T.pinggul * 6 + 1] -= W.pusing * .6 * s * q; P[T.kepala * 6 + 1] -= W.pusing * .5 * s * q;
      P[T.badan * 6 + 2] += W.goyang * c * q; P[T.pinggul * 6 + 2] -= W.goyang * .35 * c * q; P[AKAR.x] -= W.goyang * c * q * C.tinggi * .12;
      const pj = ((fasa / PI + .5) % 1), hy = Math.exp(-pj * 6) * Math.min(1, pj * 14) * q;
      P[AKAR.duduk] += hy * W.henyak * 2.2; P[T.badan * 6] += W.condong * q + hy * W.henyak; P[T.kepala * 6] -= W.condong * .7 * q - hy * W.henyak * 1.2;
      P[T.bahuL * 6 + 2] -= hy * W.henyak; P[T.bahuR * 6 + 2] += hy * W.henyak;
    }
    // bersedia menyerang: sikap + getaran
    if (amaranS > .002 && !mati) { guna(siaga, kini && kini !== 'muncul' ? 0 : amaranS); const g = Math.sin(masa * 55) * .012 * amaranS; P[T.badan * 6 + 2] += g; P[T.kepala * 6 + 2] -= g * 1.5; }
    if (marahS > .002) { P[T.badan * 6] += .1 * marahS; P[T.bahuL * 6 + 2] += .16 * marahS; P[T.bahuR * 6 + 2] -= .16 * marahS; }
    if (kini) gunaKunci(aksi[kini], raya ? tA % J.aksi.menang.tempoh : tA, 1);
    if (tKena < .35 && !mati) gunaKunci(KENA, tKena, bos ? .35 : jenis === 'heavy' ? .6 : 1);
    // meriam Heavy menyentak ke belakang bergilir
    if (J.selang) { tolak *= Math.exp(-dt * 9); P[(sisiTolak ? T.tambahA : T.tambahB) * 6 + 5] -= tolak * .32; P[(sisiTolak ? T.tambahA : T.tambahB) * 6] -= tolak * .12; }

    const pj = Math.max(kaki(T.pahaL, T.lututL, T.kakiL), kaki(T.pahaR, T.lututR, T.kakiR));
    P[AKAR.y] += pj - L1 - L2; P[AKAR.duduk] = 0;
    P[AKAR.z] *= C.tinggi / 2.2;

    // penapis licin supaya semua peralihan bercampur
    const kl = mula ? 1 : 1 - Math.exp(-dt * (kini || tKena < .35 ? 38 : 20)); mula = false;
    for (let i = 0; i < NS; i++) S[i] += (P[i] - S[i]) * kl;
    for (let i = 0; i < NT; i++) {
      const b = tulang[i], k = i * 6, a = i * 3;
      b.rotation.set(S[k], S[k + 1], S[k + 2]); b.position.set(asas[a] + S[k + 3], asas[a + 1] + S[k + 4], asas[a + 2] + S[k + 5]);
    }
    tulang[0].position.x += S[AKAR.x]; tulang[0].position.y += S[AKAR.y]; tulang[0].position.z += S[AKAR.z];

    // skala dan kilat
    let sk = 1, gepeng = 1, kilat = tKena < .35 ? Math.max(0, 1 - tKena / .16) * .75 + (tKena > .17 && tKena < .23 ? .3 : 0) : 0;
    if (kini === 'muncul') { const x = apit(tA / .5, 0, 1) - 1; sk = Math.max(.01, 1 + 2.4 * x * x * x + 1.4 * x * x); kilat = Math.max(kilat, 1 - tA / .45); }
    if (tKena < .3 && !mati) gepeng = 1 - .07 * Math.sin(tKena / .3 * PI);
    if (mati) {
      kilat = tA < J.pecah ? (Math.sin(tA * 60) > .2 ? .55 : 0) : Math.max(0, 1 - (tA - J.pecah) / .16);
      const v = tA - J.pecah;
      if (v > 0) {   // pecah: setiap tulang terbang dengan graviti sendiri
        const g = C.tinggi * 2.6;
        for (let i = 0; i < pecah.length; i++) { const [k, vx, vy, vz, r] = pecah[i], b = tulang[k / 6]; b.position.x += vx * v; b.position.y += Math.max(vy * v - g * v * v * .5, -C.tinggi * .1); b.position.z += vz * v; b.rotation.x += r * v; b.rotation.z += r * .6 * v; }
        const x = apit(v / (1.08 - J.pecah), 0, 1); sk = Math.max(.001, 1 - x * x * x);
      }
      mesh.visible = tA < 1.09;
    } else mesh.visible = true;
    mesh.scale.set(sk * (2 - gepeng), sk * gepeng, sk * (2 - gepeng));

    // cahaya
    const denyut = .5 + .5 * Math.sin(masa * (3 + amaranS * 22 + marahS * 5)), a = amaranS, padam = mati ? Math.max(0, 1 - tA / J.pecah) : 1;
    u.uKilat.value = kilat;
    u.uMata.value = (.85 + denyut * .2 + a * (2.4 + denyut) + marahS * .9) * padam; u.uPanas.value = Math.min(1, a + marahS * .25);
    u.uGaris.value = (.85 + denyut * .15 + a * 1.6 + marahS * .8) * padam;
    u.uRetak.value = (.05 + a * .5 + marahS * (.62 + denyut * .5)) * (mati ? 1 + tA * 3 : 1);
    u.uTepi.value.setRGB(.26 + marahS * .55 + a * .35, .1 + marahS * .16, .13 - marahS * .1);
    for (let i = 0; i < cahaya.length; i++) {
      const sp = cahaya[i], z = sp.userData.s * (.75 + a * 1.1 + marahS * .6 + denyut * .06); sp.scale.set(z, z, 1);
      sp.material.opacity = Math.min(1, .3 + a * .7 + marahS * .25) * padam;
    }
  }

  function main(nama) {
    if (kini === 'mati' && nama !== 'muncul' || !(nama in TEMPOH)) return;
    if (nama === 'kena') { tKena = 0; return; }
    kini = nama; tA = 0;
    if (nama === 'muncul') { tKena = 9; mula = true; }
    if (nama === 'tembak' && J.selang) {   // tukar laras kiri/kanan setiap tembakan
      sisiTolak = bilTembak++ % 2; tolak = 1; tulang[sisiTolak ? T.tambahA : T.tambahB].add(muzzle);
    }
  }
  update(0);
  return {
    group, muzzle, tinggi: C.tinggi, jejari: C.jejari, update, main,
    amaran(k) { amaranN = apit(k, 0, 1); }, marah(b) { marahN = b ? 1 : 0; },
    // Geometri dan tekstur kekal dalam cache kerana dikongsi; hanya milik contoh ini dibuang.
    dispose() { group.removeFromParent(); mat.dispose(); rangka.dispose(); for (const s of cahaya) s.material.dispose(); },
  };
}
