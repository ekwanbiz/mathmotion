/* =================== JASAD: pepejal + bentangan sebagai objek 3D ===================
   Setiap "kepingan" (satu muka rata, atau satu permukaan melengkung) ialah satu mesh. setT(t) mengira semula
   kedudukan bucu daripada pokok engsel, jadi animasi lipatan ialah pergerakan muka yang sebenar. */
import { THREE } from './dunia.js';
import * as G from './geometri.js';
export const WARNA = ['#22D3F5', '#8B5CFF', '#3B7BFF', '#E05CFF', '#19E0B8', '#6E6BFF', '#5AB0FF', '#B07BFF'];
const HURUF = 'ABCDEFGHIJ';
const VS = `attribute float tb;varying float vT;varying vec3 vN,vP;void main(){vT=tb;vN=normalize(normalMatrix*normal);vec4 p=modelViewMatrix*vec4(position,1.);vP=-p.xyz;gl_Position=projectionMatrix*p;}`;
const FS = `precision mediump float;uniform vec3 uW;uniform float uS,uM,uG,uA;varying float vT;varying vec3 vN,vP;
void main(){vec3 N=normalize(vN),V=normalize(vP);bool blk=!gl_FrontFacing;if(blk)N=-N;float f=pow(1.-max(dot(N,V),0.),3.),l=.62+.38*max(dot(N,normalize(vec3(-.35,.8,.55))),0.);
vec3 R=reflect(-V,N);float lk=smoothstep(.25,.95,R.y*.6+R.x*.25+.3);vec3 w=blk?mix(uW,vec3(.16,.1,.42),.42):uW;
vec3 c=w*l*.8+mix(vec3(.25,.08,.6),vec3(.45,.9,1.),lk)*(.1+.5*f);float t=1.-smoothstep(0.,.3,vT);c+=mix(w,vec3(.7,.97,1.),.6)*t*t*.42;
c=mix(c,vec3(1.,.8,.36),uS*(.42+.3*t));c=mix(c,vec3(1.,.27,.42),uM*.68);c*=mix(1.,.34,uG);gl_FragColor=vec4(c,uA);}`;
const LV = `varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;
const LF = `precision mediump float;uniform sampler2D uP;uniform float uA;varying vec2 vU;void main(){vec2 u=vU;if(!gl_FrontFacing)u.x=1.-u.x;vec4 c=texture2D(uP,u);gl_FragColor=vec4(c.rgb,c.a*uA);if(gl_FragColor.a<.02)discard;}`;
const simpanHuruf = {};
function hurufTekstur(h) { if (simpanHuruf[h]) return simpanHuruf[h]; const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'); x.font = '700 92px SG, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#fff'; x.fillText(h, 64, 70); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.NoColorSpace; return simpanHuruf[h] = t; }
const silGeo = new THREE.CylinderGeometry(1, 1, 1, 6, 1, true), bolGeo = new THREE.SphereGeometry(1, 12, 8), Y = new THREE.Vector3(0, 1, 0), v1 = new THREE.Vector3(), v2 = new THREE.Vector3(), qq = new THREE.Quaternion(), mm = new THREE.Matrix4(), sk = new THREE.Vector3(), cc = new THREE.Color();
const PUTIH = new THREE.Color('#BFF6FF'), EMAS = new THREE.Color('#FFC857'), MERAH = new THREE.Color('#FF5C7A'), MALAP = new THREE.Color('#4B3F9A');

export class Jasad {
  constructor(id, B, pilihan = {}) { this.id = id; this.S = G.PEPEJAL[id]; this.o = Object.assign({ huruf: false, tebal: .022, segar: true }, pilihan); this.g = new THREE.Group(); this.isi = new THREE.Group(); this.g.add(this.isi); this.t = 0; this.huruf = this.o.huruf; this.setB(B || G.senaraiSah(this.S)[0] || G.kulitSfera(this.S)); }
  buang() { this.isi.traverse(o => { if (o.geometry && o.geometry !== silGeo && o.geometry !== bolGeo) o.geometry.dispose(); if (o.material) o.material.dispose(); if (o.isInstancedMesh) o.dispose(); }); this.isi.clear(); }
  setB(B) {
    this.buang(); this.B = B; const S = this.S, N = B.N; tahanGanda(B); this.K = []; const kp = {};
    N.forEach((x, i) => { const f = S.F[x.f], id = f.jalur && !x.cakera ? 'L' + (f.ulas ?? '') : 'n' + i; if (kp[id] == null) { kp[id] = this.K.length; this.K.push({ nod: [], jalur: !!f.jalur && !x.cakera, f: x.f, nama: f.nama }); } this.K[kp[id]].nod.push(i); x.kp = kp[id]; });
    const duaKali = {}; N.forEach(x => { duaKali[x.f] = (duaKali[x.f] || 0) + 1; }); let hi = 0;
    this.K.forEach((k, ki) => {
      const P = [], T = [], NR = []; k.nod.forEach(i => { const f = S.F[N[i].f], v = G.bucuNod(B, i), c = v.reduce(G.jumlah, [0, 0, 0]).map(a => a / v.length), put = (p, t, r) => { P.push([i, p]); T.push(t); NR.push(r); };
        if (k.jalur) { const rad = p => S.lengkung === 'sfera' ? G.unit(p) : S.lengkung === 'kon' ? G.unit([p[0] || f.n[0] * .001, 0, p[2] || f.n[2] * .001].map((a, j) => j === 1 ? f.n[1] : a * Math.hypot(f.n[0], f.n[2]) / (Math.hypot(p[0], p[2]) || .001))) : G.unit([p[0], 0, p[2]]), n = v.length; if (n === 4 && S.lengkung !== 'sfera') { const y = v.map(p => p[1]), t0 = Math.min(...y), sg = [[v[0], v[1], v[2], v[3]]].map(q => { const a = q.filter(p => p[1] - t0 < .01), b = q.filter(p => p[1] - t0 >= .01), s = Math.hypot(a[0][0] - b[0][0], a[0][2] - b[0][2]) < .01 ? b : [b[1], b[0]]; return [a[0], a[1], s[0], s[1]]; })[0], [a, b, c2, d] = sg, m1 = G.kali(G.jumlah(a, c2), .5), m2 = G.kali(G.jumlah(b, d), .5); [[a, b, m1, m2, 0, 1], [m1, m2, c2, d, 1, 0]].forEach(([p, q, r, s, t1, t2]) => { [[p, t1], [q, t1], [r, t2], [q, t1], [s, t2], [r, t2]].forEach(([z, tt]) => put(z, tt, rad(z))); }); }
          else for (let j = 1; j < n - 1; j++) [v[0], v[j], v[j + 1]].forEach(p => put(p, S.lengkung === 'kon' ? (p[1] > .5 ? 1 : 0) : 1, rad(p))); }
        else for (let j = 0; j < v.length; j++) { put(c, 1, f.n); put(v[j], 0, f.n); put(v[(j + 1) % v.length], 0, f.n); } });
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(P.length * 3), 3)); g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(P.length * 3), 3)); g.setAttribute('tb', new THREE.BufferAttribute(new Float32Array(T), 1));
      /* tertib bucu supaya sisi hadapan = sisi luar */
      for (let j = 0; j < P.length; j += 3) { const n = G.silang(G.tolak(P[j + 1][1], P[j][1]), G.tolak(P[j + 2][1], P[j][1])); if (G.titik(n, S.F[N[P[j][0]].f].n) < 0) { [P[j + 1], P[j + 2]] = [P[j + 2], P[j + 1]]; [NR[j + 1], NR[j + 2]] = [NR[j + 2], NR[j + 1]]; const a = g.attributes.tb.array; [a[j + 1], a[j + 2]] = [a[j + 2], a[j + 1]]; } }
      const warna = k.jalur ? (S.lengkung === 'sfera' ? ['#22D3F5', '#6E6BFF'][ki % 2] : '#3B7BFF') : WARNA[S.lengkung ? (S.F[k.f].nama === 'tapak atas' ? 3 : 0) : k.f % WARNA.length];
      const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: FS, side: THREE.DoubleSide, uniforms: { uW: { value: new THREE.Color(warna) }, uS: { value: 0 }, uM: { value: 0 }, uG: { value: 0 }, uA: { value: 1 } } })); m.frustumCulled = false; m.userData.k = ki; k.P = P; k.NR = NR; k.m = m; k.warna = warna; k.sorot = k.merah = k.gelap = 0; k.ganda = !k.jalur && duaKali[k.f] > 1; this.isi.add(m);
      if (S.lengkung !== 'sfera') { k.h = HURUF[hi++]; const s = k.jalur ? .62 : Math.min(.9, Math.sqrt(luas(G.bucuNod(B, k.nod[0]))) * .46), l = new THREE.Mesh(new THREE.PlaneGeometry(s, s), new THREE.ShaderMaterial({ vertexShader: LV, fragmentShader: LF, side: THREE.DoubleSide, forceSinglePass: true, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -8, uniforms: { uP: { value: hurufTekstur(k.h) }, uA: { value: 0 } } })); l.matrixAutoUpdate = false; l.renderOrder = 3; l.frustumCulled = false; k.l = l; this.isi.add(l); }
    });
    /* garis tepi: setiap muka ada tepinya sendiri supaya pasangan tepi yang bercantum boleh dilihat bila dibuka */
    this.T = []; this.C = []; const dalamJalur = S.lengkung;
    N.forEach((x, i) => { const f = S.F[x.f], v = G.bucuNod(B, i); f.e.forEach((e, j) => { const E = S.E[e], antara = dalamJalur && E.f.every(a => S.F[a].jalur); let jenis = 'tepi'; if (antara) { const lain = N.some((y, yi) => yi !== i && y.e === e && (y.p === i || x.p === yi)) || x.e === e; if (lain && S.lengkung !== 'sfera') return; if (S.lengkung === 'sfera' && (lain || N.some(y => y.e === e))) return; jenis = 'potong'; } this.T.push({ i, a: v[j], b: v[(j + 1) % v.length], e: dalamJalur ? (antara ? 'p' : 'b' + E.f.find(a => !S.F[a].jalur)) : e, jenis }); }); if (!f.jalur) { if (!dalamJalur) f.v.forEach((vi, j) => this.C.push({ i, p: v[j], v: vi })); } else if (S.lengkung === 'kon' && i % 9 === 1) this.C.push({ i, p: S.V[S.V.length - 1], v: S.V.length - 1 }); });
    const mt = () => new THREE.MeshBasicMaterial({ color: '#fff', toneMapped: false }); this.mT = new THREE.InstancedMesh(silGeo, mt(), Math.max(1, this.T.length)); this.mC = new THREE.InstancedMesh(bolGeo, mt(), Math.max(1, this.C.length)); this.mT.count = this.T.length; this.mC.count = this.C.length; this.mT.frustumCulled = this.mC.frustumCulled = false; this.isi.add(this.mT, this.mC); this.pilih = { tepi: null, bucu: null, semuaBucu: false, semuaTepi: false }; this.setT(this.t); this.warnai();
  }
  setT(t) {
    this.t = t; const B = this.B, S = this.S, M = this.M = G.pose(B, t), a = G.pose(B, 1), rataT = t > .999; let lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9];
    this.K.forEach(k => {
      const p = k.m.geometry.attributes.position, n = k.m.geometry.attributes.normal, pa = p.array, na = n.array;
      for (let j = 0; j < k.P.length; j++) { const [i, q] = k.P[j], w = G.guna(M[i], q); let r = k.NR[j]; if (k.jalur && t > 0) { const fn = S.F[B.N[i].f].n, s = rataT ? 1 : t; r = [r[0] + (fn[0] - r[0]) * s, r[1] + (fn[1] - r[1]) * s, r[2] + (fn[2] - r[2]) * s]; } r = G.arah(M[i], r); for (let d = 0; d < 3; d++) { pa[j * 3 + d] = w[d]; na[j * 3 + d] = r[d]; if (w[d] < lo[d]) lo[d] = w[d]; if (w[d] > hi[d]) hi[d] = w[d]; } }
      p.needsUpdate = n.needsUpdate = true; k.m.geometry.boundingSphere = null; k.m.geometry.boundingBox = null;
      if (k.l) { const i = k.nod[0], A = a[i], bw = G.bucuNod(B, i), c = bw.reduce(G.jumlah, [0, 0, 0]).map(x => x / bw.length), inv = v => [A[0] * v[0] + A[4] * v[1] + A[8] * v[2], A[1] * v[0] + A[5] * v[1] + A[9] * v[2], A[2] * v[0] + A[6] * v[1] + A[10] * v[2]], R = G.arah(M[i], inv([1, 0, 0])), U = G.arah(M[i], inv([0, 0, -1])), Z = G.silang(R, U), o = G.guna(M[i], c); k.l.matrix.set(R[0], U[0], Z[0], o[0], R[1], U[1], Z[1], o[1], R[2], U[2], Z[2], o[2], 0, 0, 0, 1); k.l.matrixWorldNeedsUpdate = true; k.pusat = o; k.lOk = !k.jalur || rataT || t < .02; }
      else k.pusat = [0, 0, 0];
    });
    this.tengah = [0, 1, 2].map(d => (lo[d] + hi[d]) / 2); this.jejari = Math.hypot(hi[0] - lo[0], hi[1] - lo[1], hi[2] - lo[2]) / 2; this.luasan = [hi[0] - lo[0], hi[2] - lo[2]]; this.isi.position.set(-this.tengah[0], -this.tengah[1], -this.tengah[2]);
    this.letakGaris();
  }
  letakGaris() {
    const t = this.o.tebal, p = this.pilih, S = this.S;
    this.T.forEach((e, j) => { const A = G.guna(this.M[e.i], e.a), C = G.guna(this.M[e.i], e.b), sorot = p.semuaTepi || p.tepi === e.e, r = e.jenis === 'potong' ? (this.t > .02 ? t * .8 : .0001) : sorot ? t * 2.1 : t; e.A = A; e.Bb = C; v1.set(...A); v2.set(...C); sk.subVectors(v2, v1); const l = sk.length(); qq.setFromUnitVectors(Y, sk.normalize()); mm.compose(v1.add(v2).multiplyScalar(.5), qq, sk.set(r, l, r)); this.mT.setMatrixAt(j, mm); });
    this.C.forEach((c, j) => { const q = G.guna(this.M[c.i], c.p), sorot = p.semuaBucu || p.bucu === c.v, r = sorot ? t * 4.6 : S.lengkung ? t * 1.6 : t * 1.25; c.q = q; mm.compose(v1.set(...q), qq.identity(), sk.set(r, r, r)); this.mC.setMatrixAt(j, mm); });
    this.mT.instanceMatrix.needsUpdate = this.mC.instanceMatrix.needsUpdate = true;
  }
  warnai() {
    const p = this.pilih, ada = p.tepi != null || p.bucu != null || p.semuaBucu || p.semuaTepi; this.T.forEach((e, j) => this.mT.setColorAt(j, p.semuaTepi || p.tepi === e.e ? EMAS : ada ? MALAP : PUTIH)); this.C.forEach((c, j) => this.mC.setColorAt(j, p.semuaBucu || p.bucu === c.v ? EMAS : ada ? MALAP : PUTIH)); if (this.mT.instanceColor) this.mT.instanceColor.needsUpdate = true; if (this.mC.instanceColor) this.mC.instanceColor.needsUpdate = true; this.letakGaris();
  }
  sorotKosong() { this.K.forEach(k => { k.sorot = k.merah = k.gelap = 0; }); Object.assign(this.pilih, { tepi: null, bucu: null, semuaBucu: false, semuaTepi: false }); this.warnai(); }
  sorotMuka(ki) { this.sorotKosong(); this.K.forEach((k, i) => { const s = ki === 'semua' || (Array.isArray(ki) ? ki.includes(i) : i === ki) || (this.S.lengkung === 'sfera'); k.sorot = s ? 1 : 0; k.gelap = s ? 0 : .55; }); }
  tandaRalat() { const s = this.K.some(k => k.ganda || this.B.N[k.nod[0]].skala); this.K.forEach(k => { k.merah = k.ganda || this.B.N[k.nod[0]].skala && this.B.N[k.nod[0]].skala !== 1 || (!s && k.jalur) ? 1 : 0; }); }
  gerak(dt) { const k0 = Math.min(1, dt * 9); this.K.forEach(k => { const u = k.m.material.uniforms; u.uS.value += (k.sorot - u.uS.value) * k0; u.uM.value += (k.merah - u.uM.value) * k0; u.uG.value += (k.gelap - u.uG.value) * k0; if (k.l) { const a = this.huruf && k.lOk ? .95 : 0; k.l.material.uniforms.uA.value += (a - k.l.material.uniforms.uA.value) * k0; k.l.visible = k.l.material.uniforms.uA.value > .02; } }); }
}
/* bentangan palsu: muka terakhir yang bertindih berhenti sedikit sebelum rapat, supaya perlanggarannya nampak */
function tahanGanda(B) { if (B.ditahan) return; B.ditahan = true; const N = B.N, ada = new Set(); N.forEach((x, i) => { if (ada.has(x.f) && !N.some(y => y.p === i)) x.tahan = .17; ada.add(x.f); }); }
const luas = P => { let a = [0, 0, 0]; P.forEach((q, i) => { a = G.jumlah(a, G.silang(q, P[(i + 1) % P.length])); }); return G.pjg(a) / 2; };
