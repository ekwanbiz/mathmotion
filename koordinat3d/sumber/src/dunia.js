// Dunia 3D semua zon. Satu-satunya pemetaan: titik satah (x, y) -> dunia (x, tinggi, -y).
import { DirectionalLight, HemisphereLight, Scene, WebGLRenderer } from 'three';
import { WARNA, vek } from './dunia/warna.js';
import { createAnimasi, keluar, lantun, lembut, linear } from './dunia/animasi.js';
import { createKamera } from './dunia/kamera.js';
import { createSatah } from './dunia/satah.js';
import { createTeks } from './dunia/teks.js';
import { createLangit } from './dunia/langit.js';
import { createPulau } from './dunia/pulau.js';
import { createKilang } from './dunia/objek.js';
import { createLabel } from './dunia/label.js';
import { createPlot } from './dunia/plot.js';
import { createPortal } from './dunia/portal.js';

const GAYA_SOROT = {
  pilih: { warna: WARNA.teks, jejari: 0.3, putus: 0 },
  seret: { warna: WARNA.teks, jejari: 0.44, putus: 0 },
  petunjuk: { warna: WARNA.matlamat, jejari: 0.36, putus: 1 },
};
const TEPI_BELAKANG = (had) => ({ x: -3, y: had + 0.98 });
const SELANG_TENANG = 1 / 40; // had kadar bingkai apabila tiada apa-apa bergerak

export function createDunia({ canvas, had, ringan = false, gerakMinimum = false }) {
  const renderer = new WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.info.autoReset = false;
  const scene = new Scene();
  const matahari = new DirectionalLight(0xe4e6ff, 2.3), sisi = new DirectionalLight(0x4f8dff, 1.3);
  matahari.position.set(-4, 9, 6); sisi.position.set(7, 1, 3);
  scene.add(new HemisphereLight(0x8f9cff, 0x5b3fd0, 1.7), matahari, sisi);

  const anim = createAnimasi(), kam = createKamera(had), kilang = createKilang();
  const satah = createSatah(had), teks = createTeks(had), langit = createLangit(ringan ? 120 : 240), pulau = createPulau(had, ringan || gerakMinimum);
  const label = createLabel(), plot = createPlot({ anim, label }), portal = createPortal(anim);
  const percik = kilang.percikan(), tiangRaikan = kilang.tiang(WARNA.matlamat, 1.3, 6, 0);
  const wira = kilang.penjelajah();
  scene.add(langit.latar, langit.bintang, pulau.kumpulan, satah.mesh, teks.nombor, teks.kuadran, teks.terapung, percik.p, tiangRaikan, wira.akar, plot.kumpulan, portal.kumpulan, label.mesh);
  // Barlow (kurungan) mungkin hanya dimuatkan apabila label pertama dilukis
  document.fonts?.addEventListener('loadingdone', () => { label.lukisSemula(); teks.lukisSemula(); kotor = true; });

  let masa = 0, kotor = true, dpr = 1, lebar = 0, tinggi = 0;
  let pandangan = '3d', mod = 'main', condongAnim = null, condongSasar = null, ikutKe = null;
  let tema = '';
  let diTepi = false; // Graph Builder: penjelajah menonton dari bibir belakang supaya tidak menutup titik
  let nomborMisi = 0; // imbasan misi lama tidak bersambung ke misi baharu
  let halangan = [], gerbang = null, gerbangAnim = null;
  const ganjaran = [], suar = new Map();
  const w = { x: 0, y: 0, arah: 0, diam: 0, sisiKaki: 1, gerak: null };
  const sorotan = { p: null, alfa: 0 };

  /* Saiz dan kamera */
  function setSaiz() {
    lebar = canvas.clientWidth || 1; tinggi = canvas.clientHeight || 1;
    dpr = Math.min(window.devicePixelRatio || 1, ringan ? 1.5 : 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(lebar, tinggi, false);
    langit.u.uDpr.value = percik.u.uDpr.value = dpr;
    kam.setSaiz(lebar, tinggi);
    kotor = true;
  }
  function semakSaiz() { if (canvas.clientWidth !== lebar || canvas.clientHeight !== tinggi) setSaiz(); }

  function condongKe(sasar) {
    condongSasar = sasar;
    condongAnim?.tutup(false);
    const dari = kam.k.condong;
    condongAnim = anim.main(gerakMinimum ? 1 : 520, (t) => kam.setCondong(dari + (sasar - dari) * t));
  }
  function pusatkan() {
    const { ox, oz, zum } = kam.k;
    ikutKe = null;
    anim.main(gerakMinimum ? 1 : 380, (t) => { kam.k.ox = ox * (1 - t); kam.k.oz = oz * (1 - t); kam.k.zum = zum + (1 - zum) * t; kam.terap(); });
    condongKe(kam.condongBagi(mod, pandangan));
  }

  /* Penjelajah */
  function letakPenjelajah(x, y) {
    w.gerak?.tutup(false); w.gerak = null;
    w.x = x; w.y = y; w.arah = 0; w.diam = 0;
    wira.ayun(0); wira.angkat(0);
    wira.badan.position.y = 0; wira.akar.scale.setScalar(1);
    kotor = true;
  }
  function hadap(dx, dy) {
    const sasar = Math.atan2(dx, -dy), dari = w.arah;
    const beza = Math.atan2(Math.sin(sasar - dari), Math.cos(sasar - dari));
    return (t) => { w.arah = dari + beza * Math.min(1, t * 2.2); };
  }
  function langkah(ms, dx, dy, fn) {
    w.gerak?.tutup(true);
    w.diam = 0;
    const pusing = hadap(dx, dy);
    w.gerak = anim.main(ms, (t) => { pusing(t); fn(t); }, linear);
    return w.gerak.janji;
  }
  function gerakPenjelajah(x, y) {
    w.gerak?.tutup(true);
    const x0 = w.x, y0 = w.y;
    w.sisiKaki *= -1;
    return langkah(170, x - x0, y - y0, (t) => {
      w.x = x0 + (x - x0) * t; w.y = y0 + (y - y0) * t;
      wira.ayun(Math.sin(t * Math.PI) * 0.85 * w.sisiKaki);
      wira.badan.position.y = Math.sin(t * Math.PI) * 0.07;
    });
  }
  function luncurPenjelajah(x, y) {
    w.gerak?.tutup(true);
    const x0 = w.x, y0 = w.y, jarak = Math.hypot(x - x0, y - y0);
    if (!jarak) return Promise.resolve();
    return langkah(Math.min(1300, 280 + jarak * 110), x - x0, y - y0, (t) => {
      const s = lembut(t);
      w.x = x0 + (x - x0) * s; w.y = y0 + (y - y0) * s;
      wira.badan.position.y = Math.sin(t * Math.PI) * 0.16;
    });
  }
  // Tenggelam ke dalam pusaran, kemudian muncul semula di titik yang sama untuk pusingan seterusnya
  async function masukPortal(x, y) {
    const misi = nomborMisi;
    w.gerak?.tutup(true);
    w.x = x; w.y = y; w.diam = 0;
    gelombang(0, x, y, WARNA.matlamat, 1.8, 620);
    w.gerak = anim.main(520, (t) => { w.arah = t * 7; wira.akar.scale.setScalar(Math.max(0.01, 1 - t)); wira.badan.position.y = -0.4 * t; });
    await w.gerak.janji;
    if (misi !== nomborMisi) return;
    w.gerak = anim.main(380, (t) => { wira.akar.scale.setScalar(Math.max(0.01, t)); wira.badan.position.y = -0.4 * (1 - t); }, lantun);
    w.arah = 0;
    await w.gerak.janji;
  }
  function langgar(dx, dy) {
    w.gerak?.tutup(true);
    const x0 = w.x, y0 = w.y;
    gelombang(0, x0 + dx * 0.5, y0 + dy * 0.5, WARNA.silap, 0.55, 260);
    return langkah(210, dx, dy, (t) => {
      const j = Math.sin(t * Math.PI) * 0.24 * (1 - t * t);
      w.x = x0 + dx * j; w.y = y0 + dy * j;
    });
  }

  /* Kesan */
  function gelombang(slot, x, y, warna, jejari, ms) {
    satah.u.uGelWarna.value[slot].copy(vek(warna));
    return anim.main(ms, (t) => satah.u.uGel.value[slot].set(x, y, 0.2 + jejari * t, t >= 1 ? 0 : 1 - t * t), keluar).janji;
  }
  async function imbas(x, y, berjaya) {
    const misi = nomborMisi;
    wira.angkat(0.35);
    await gelombang(0, x, y, WARNA.teks, 2.4, 420);
    if (misi !== nomborMisi) return;
    wira.angkat(0);
    await gelombang(0, x, y, berjaya ? WARNA.matlamat : WARNA.silap, berjaya ? 3 : 1.1, 380);
  }
  function raikan(x, y) {
    percik.u.uPusat.value.set(x, 0, -y);
    tiangRaikan.position.set(x, 0, -y);
    gelombang(1, x, y, WARNA.matlamat, 7, 900);
    return anim.main(1100, (t) => {
      percik.u.uT.value = t; percik.p.visible = t < 1;
      tiangRaikan.material.opacity = Math.sin(t * Math.PI) * 0.75;
      wira.angkat(Math.min(1, Math.sin(t * Math.PI) * 1.6));
      wira.badan.position.y = Math.abs(Math.sin(t * Math.PI * 2)) * 0.22;
    }, linear).janji;
  }

  /* Objek misi */
  function tambahGanjaran(x, y, timbul) {
    const g = kilang.ganjaran(x, y);
    g.timbul = timbul; g.tinggi = tinggiGanjaran(g);
    ganjaran.push(g); scene.add(g.akar);
    return g;
  }
  // Terapung di atas kepala jika penjelajah berdiri di titik yang sama
  function tinggiGanjaran(g) { return Math.hypot(w.x - g.x, w.y - g.y) < 0.6 ? 2.1 : 0.46; }
  function buangGanjaran(g) {
    const i = ganjaran.indexOf(g);
    if (i < 0) return;
    ganjaran.splice(i, 1); scene.remove(g.akar); g.buang();
  }
  async function dedahObjek(x, y) {
    const g = tambahGanjaran(x, y, 0);
    await anim.main(850, (t) => { g.timbul = t; }, lantun).janji;
  }
  function kutip(x, y) {
    const g = ganjaran.find((o) => o.x === x && o.y === y && !o.pergi);
    if (!g) return;
    g.pergi = true;
    gelombang(1, x, y, WARNA.matlamat, 1.6, 420);
    anim.main(520, (t) => { g.timbul = 1 - t; g.naik = t * 1.6; if (t >= 1) buangGanjaran(g); });
  }
  function bukaGerbang(buka) {
    if (!gerbang) return;
    gerbangAnim?.tutup(false);
    const dari = gerbang.buka, ke = buka ? 1 : 0;
    if (dari === ke) return;
    gerbangAnim = anim.main(600, (t) => gerbang.setBuka(dari + (ke - dari) * t));
  }
  function suarLetak(id, x, y) {
    suarBuang(id);
    const s = kilang.suar(x, y);
    suar.set(id, s); scene.add(s.akar);
    gelombang(1, x, y, WARNA.matlamat, 1.8, 480);
    anim.main(420, (t) => s.akar.scale.setScalar(Math.max(0.01, t * 1.25)), lantun);
  }
  function suarBuang(id) {
    const s = suar.get(id);
    if (!s) return;
    suar.delete(id); scene.remove(s.akar); s.buang();
  }
  function suarBuangSemua() { for (const id of [...suar.keys()]) suarBuang(id); kotor = true; }

  function pasangMisi({ jenis, mula, halangan: senarai = [], destinasi = null, sasaranNampak = [] }) {
    nomborMisi++;
    anim.batalSemua();
    percik.p.visible = false; tiangRaikan.material.opacity = 0;
    for (const g of satah.u.uGel.value) g.w = 0;
    for (const m of halangan) { scene.remove(m); m.dispose(); }
    halangan = senarai.length ? kilang.halangan(senarai) : [];
    if (halangan.length) scene.add(...halangan);
    if (gerbang) { scene.remove(gerbang.akar); gerbang.buang(); gerbang = null; }
    if (destinasi) {
      gerbang = kilang.gerbang();
      gerbang.akar.position.set(destinasi.x, 0, -destinasi.y);
      gerbang.setBuka(sasaranNampak.length ? 0 : 1);
      scene.add(gerbang.akar);
    }
    for (const g of [...ganjaran]) buangGanjaran(g);
    suarBuangSemua();
    plot.kosong(); portal.buang();
    letakPenjelajah(mula.x, mula.y);
    diTepi = jenis === 'graf';
    for (const p of sasaranNampak) tambahGanjaran(p.x, p.y, 1);
    sorot(null);
    sorotan.alfa = 0;
    pusatkan();
  }

  function sorot(p, gaya = 'pilih') {
    kotor = true;
    if (!p) { sorotan.p = null; return; }
    const g = GAYA_SOROT[gaya];
    if (!sorotan.p || sorotan.alfa < 0.05) satah.u.uTumbuh.value = gerakMinimum ? 1 : 0;
    sorotan.p = { x: p.x, y: p.y };
    satah.u.uSorot.value.x = p.x; satah.u.uSorot.value.y = p.y; satah.u.uSorot.value.z = g.jejari;
    satah.u.uSorotWarna.value.copy(vek(g.warna)); satah.u.uPutus.value = g.putus;
    teks.tulis(p, g.warna);
  }

  function setTema(zon) {
    if (zon === tema) return;
    tema = zon;
    langit.u.uRona.value.set(...pulau.setTema(zon).langit);
    kotor = true;
  }

  /* Kemas kini setiap bingkai */
  function susunLabel(dt) {
    const elak = [], tapak = diTepi ? TEPI_BELAKANG(had) : w, s = kam.keSkrin(tapak.x, tapak.y), h = s.py - kam.keSkrin(tapak.x, tapak.y, 1.6).py;
    elak.push({ x: s.px, y: s.py - h / 2, w: kam.pxSeunit * 0.42, h: h / 2 + 4 });
    if (sorotan.p) {
      const p = kam.keSkrin(sorotan.p.x, sorotan.p.y), g = teks.terapung.material.uniforms.uGeser.value;
      elak.push({ x: p.px + g.x, y: p.py - g.y, w: teks.separuhPil, h: 16 });
    }
    label.susun({ kam, benda: plot.halangan(), nombor: teks.kotakNombor(kam), elak, dt });
  }
  function kemasSorot(dt) {
    const ke = sorotan.p ? 1 : 0, u = satah.u;
    sorotan.alfa += Math.max(-dt * 7, Math.min(dt * 9, ke - sorotan.alfa));
    if (ke) u.uTumbuh.value = Math.min(1, u.uTumbuh.value + dt * 4.5);
    u.uSorot.value.w = sorotan.alfa;
    const { x, y } = u.uSorot.value, tanda = teks.nombor.material.uniforms.uTanda.value;
    tanda.set(x, y, sorotan.alfa * u.uTumbuh.value);
    const L = teks.terapung, ul = L.material.uniforms;
    L.visible = sorotan.alfa > 0.02;
    if (!L.visible) return;
    // Label di atas titik; turun ke bawah jika HUD menutupnya, dan kekal dalam skrin
    const s = kam.keSkrin(x, y), adaWira = !diTepi && Math.hypot(w.x - x, w.y - y) < 0.6;
    const atas = 32 + (adaWira ? s.py - kam.keSkrin(x, y, 1.35).py : 0), separuh = teks.separuhPil + 6;
    const bawah = s.py - atas - 18 < kam.inset.top;
    L.position.set(x, 0, -y);
    ul.uGeser.value.set(Math.min(lebar - kam.inset.right - separuh, Math.max(kam.inset.left + separuh, s.px)) - s.px, bawah ? -36 : atas);
    ul.uAlfa.value = sorotan.alfa;
  }

  function kemas(dt) {
    masa += dt;
    anim.maju(dt);
    if (ikutKe) {
      const k = 1 - Math.exp(-dt * 7);
      kam.k.ox += (ikutKe.ox - kam.k.ox) * k; kam.k.oz += (ikutKe.oz - kam.k.oz) * k;
      if (Math.hypot(ikutKe.ox - kam.k.ox, ikutKe.oz - kam.k.oz) < 0.01) ikutKe = null;
      kam.terap();
    }
    const ambien = gerakMinimum ? 0 : masa;
    w.diam += dt;
    if (w.diam > 1.4 && !gerakMinimum) w.arah *= Math.exp(-dt * 5); // kembali menghadap pemain
    const tapak = diTepi ? TEPI_BELAKANG(had) : w;
    wira.akar.position.set(tapak.x, 0.03 + Math.sin(ambien * 2.2) * 0.02, -tapak.y);
    wira.badan.rotation.y = w.arah;
    satah.u.uPenjelajah.value.set(w.x, w.y, diTepi ? 0 : 1);
    satah.u.uMasa.value = ambien;
    for (const g of ganjaran) {
      g.tinggi += (tinggiGanjaran(g) - g.tinggi) * (1 - Math.exp(-dt * 6));
      const s = Math.max(0.01, g.timbul);
      g.model.position.y = g.tinggi * g.timbul + (g.naik || 0) + Math.sin(ambien * 1.8 + g.x) * 0.05;
      g.model.rotation.y = ambien * 0.9; g.model.scale.setScalar(s * 1.3);
      g.tiang.material.opacity = 0.38 * Math.min(1, s); g.sinar.material.opacity = 0.5 * Math.min(1, s);
    }
    for (const s of suar.values()) s.lampu.rotation.y = ambien;
    gerbang?.kemas(ambien);
    portal.kemas(ambien);
    pulau.kemas(ambien);
    langit.u.uMasa.value = ambien;
    langit.u.uGeser.value.set(kam.k.ox * 0.012 + (mod === 'menu' ? Math.sin(ambien * 0.12) * 0.03 : 0), -kam.k.oz * 0.012 - (kam.k.condong - 0.7) * 0.12);
    kemasSorot(dt);
    teks.setSkrin(lebar, tinggi, kam.pxSeunit);
    plot.kemas(lebar, tinggi, dpr, kam.pxSeunit);
    susunLabel(dt);
  }

  function renderSekali(dt = 0) {
    semakSaiz();
    kemas(dt);
    renderer.info.reset();
    renderer.render(scene, kam.kamera);
    kotor = false;
  }

  let rangka = 0, akhir = 0;
  function gelung(kini) {
    rangka = requestAnimationFrame(gelung);
    const dt = (kini - akhir) / 1000;
    if (dt < SELANG_TENANG && !kotor && !anim.aktif && !ikutKe && sorotan.alfa === (sorotan.p ? 1 : 0)) return;
    akhir = kini;
    renderSekali(Math.min(0.1, Math.max(0, dt)));
  }

  setTema('grid');
  setSaiz();

  return {
    skrinKeKoordinat(px, py) { semakSaiz(); return kam.keKoordinat(px, py); },
    koordinatKeSkrin(x, y) { semakSaiz(); return kam.keSkrin(x, y); },
    pasangMisi, letakPenjelajah, gerakPenjelajah, langgar, sorot, imbas, dedahObjek, kutip, bukaGerbang,
    suarLetak, suarBuangSemua, raikan, setTema, luncurPenjelajah, masukPortal,
    titikPlot: plot.titikPlot, garisPlot: plot.garisPlot, garisSementara: plot.garisSementara,
    isiBentuk: plot.isiBentuk, lukisGraf: plot.lukisGraf, lokasi: plot.lokasi, garisJarak: plot.garisJarak,
    portalSet: portal.pasang, portalTanda: portal.tanda,
    geser(dx, dy, px, py) { ikutKe = null; kam.geser(dx, dy, px, py); kotor = true; },
    zum(faktor, px, py) { ikutKe = null; kam.zum(faktor, px, py); kotor = true; },
    condong(delta) { condongAnim?.tutup(false); kam.setCondong(kam.k.condong + delta); kotor = true; },
    setPandangan(p) { pandangan = p; if (mod === 'main') condongKe(kam.condongBagi(mod, p)); },
    pusatkan,
    ikut(x, y) { ikutKe = kam.anjakanUntuk(x, y); },
    setInset(i) {
      Object.assign(kam.inset, i); kam.terap(); kotor = true;
      // Condong terbaik bergantung pada ruang bebas, yang baru diketahui selepas HUD misi disusun
      const sasar = kam.condongBagi(mod, pandangan);
      if (condongSasar !== null && Math.abs(sasar - condongSasar) > 0.001) condongKe(sasar);
    },
    setMod(m) { if (m !== mod) { mod = m; pusatkan(); } },
    setSaiz,
    mula() { if (!rangka) { akhir = performance.now(); rangka = requestAnimationFrame(gelung); } },
    henti() { cancelAnimationFrame(rangka); rangka = 0; },
    renderSekali,
    statistik: () => ({ draws: renderer.info.render.calls, tris: renderer.info.render.triangles }),
  };
}
