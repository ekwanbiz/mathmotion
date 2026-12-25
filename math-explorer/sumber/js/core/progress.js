// Kemajuan pemain: misi, XP, lencana dan simpanan. Tulen: tiada DOM, storan disuntik dari luar.
import { JOURNAL, BRIDGE, TILES, TEMPLE, ARTIFACT, CHEST, WATERFALL, FRAGMENTS, CRYSTALS, COINS, AREAS } from '../world/jungle/layout.js';

export const SAVE_KEY = 'math-explorer-v1';
export const VERSION = 1;

const COIN_GOAL = 30;
const XP = { coin: 2, crystal: 20, fragment: 20, plank: 15, area: 10 };
const IDS = {
  coins: COINS.map((c) => c.id), crystals: CRYSTALS.map((c) => c.id), fragments: FRAGMENTS.map((f) => f.id),
  planks: BRIDGE.missing, areas: AREAS.map((a) => a.id),
};
const FLAGS = ['journal', 'tiles', 'door', 'chest', 'artifact'];
const STATS = ['jumps', 'climbs', 'dist', 'wrong', 'wrongBridge', 'wrongTiles', 'wrongDoor', 'wrongChest', 'cleanTiles'];
const WRONG = { bridge: 'wrongBridge', plank: 'wrongBridge', tiles: 'wrongTiles', gully: 'wrongTiles', door: 'wrongDoor', chest: 'wrongChest' };
const WRONG_DONE = { wrongBridge: (j) => bridged(j), wrongTiles: (j) => j.tiles, wrongDoor: (j) => j.door, wrongChest: (j) => j.chest };

const TITLES = ['Pengembara Baharu', 'Perintis Denai', 'Penjejak Rimba', 'Pembaca Pola', 'Penjelajah Ulung', 'Penjaga Rimba', 'Pemburu Artifak', 'Pentafsir Purba', 'Legenda Dunia Hilang'];

const bridged = (j) => j.planks.length === BRIDGE.missing.length;
const spot = (o) => (o ? (o.y === undefined ? { x: o.x, z: o.z } : { x: o.x, y: o.y, z: o.z }) : null);
const firstLeft = (list, got) => spot(list.find((o) => !got.includes(o.id)));

// n = kemajuan semasa, done dikira daripada n >= goal.
const MISSIONS = [
  { id: 'journal', kind: 'main', title: 'Jurnal yang Tertinggal', detail: 'Ambil jurnal di atas tunggul berhampiran unggun api kem.', goal: 1, reward: { xp: 40, coins: 5 }, n: (j) => +j.journal, target: () => spot(JOURNAL) },
  { id: 'bridge', kind: 'main', title: 'Baiki Jambatan Kayu', detail: 'Cari papan bernombor di hutan dan pasang tiga yang melengkapkan pola jambatan.', goal: BRIDGE.missing.length, reward: { xp: 80, coins: 10 }, n: (j) => j.planks.length, target: () => ({ x: BRIDGE.x, y: BRIDGE.deckY, z: BRIDGE.z0 }) },
  { id: 'gully', kind: 'main', title: 'Seberangi Jurang Nombor', detail: 'Baca papan tanda, kemudian lompat hanya pada batu yang mengikut pola.', goal: 1, reward: { xp: 100, coins: 15 }, n: (j) => +j.tiles, target: () => ({ x: 0, y: TILES.y, z: TILES.rows[0] }) },
  { id: 'door', kind: 'main', title: 'Buka Pintu Runtuhan Rimba', detail: 'Putar dail batu pada pintu kuil sehingga jawapannya tepat, lalu tarik tuas.', goal: 1, reward: { xp: 100, coins: 15 }, n: (j) => +j.door, target: () => ({ x: TEMPLE.doorX, z: TEMPLE.z1 }) },
  { id: 'artifact', kind: 'main', title: 'Ambil Mata Rimba', detail: 'Masuk ke Kamar Artifak dan ambil patung ambar di atas alas batu.', goal: 1, reward: { xp: 150, coins: 30 }, n: (j) => +j.artifact, target: () => spot(ARTIFACT) },
  { id: 'treasure', kind: 'side', title: 'Peta Harta Karun', detail: 'Cantumkan tiga cebisan peta, kemudian buka peti yang tertanam di Lembah Batu Bulat.', goal: FRAGMENTS.length + 1, reward: { xp: 90, coins: 25 }, n: (j) => (j.chest ? FRAGMENTS.length + 1 : j.fragments.length), target: (j) => firstLeft(FRAGMENTS, j.fragments) || spot(CHEST) },
  { id: 'crystals', kind: 'side', title: 'Cahaya di Dalam Rimba', detail: 'Kumpul lima kristal tenaga. Lihat di tempat tinggi, tepi hutan dan di dalam gua.', goal: CRYSTALS.length, reward: { xp: 60, coins: 15 }, n: (j) => j.crystals.length, target: (j) => firstLeft(CRYSTALS, j.crystals) },
  { id: 'coins', kind: 'side', title: 'Jejak Syiling Emas', detail: `Ikut jejak syiling di sepanjang denai dan kutip ${COIN_GOAL} keping.`, goal: COIN_GOAL, reward: { xp: 60, coins: 10 }, n: (j) => j.coins.length, target: () => null },
  { id: 'cave', kind: 'side', title: 'Rahsia Air Terjun', detail: 'Ikut denai ke kolam timur dan lihat apa yang ada di sebalik tirai air.', goal: 1, reward: { xp: 50, coins: 10 }, n: (j) => +j.areas.includes('cave'), target: () => ({ x: WATERFALL.x, z: WATERFALL.z }) },
  { id: 'areas', kind: 'side', title: 'Lengkapkan Peta Rimba', detail: `Jejaki semua ${AREAS.length} kawasan, termasuk puncak tebing dan satu tempat tersembunyi.`, goal: AREAS.length, reward: { xp: 60, coins: 15 }, n: (j) => j.areas.length, target: (j) => firstLeft(AREAS.filter((a) => !a.secret), j.areas) },
];
const complete = (m, j) => m.n(j) >= m.goal;

const BADGES = [
  { id: 'langkah-pertama', name: 'Langkah Pertama', desc: 'Baca jurnal pengembara di kem.', ok: (j) => j.journal },
  { id: 'tukang-jambatan', name: 'Tukang Jambatan', desc: 'Pasang semua papan jambatan yang hilang.', ok: bridged },
  { id: 'langkah-tepat', name: 'Langkah Tepat', desc: 'Seberangi Jurang Nombor tanpa jatuh.', ok: (j, s) => j.tiles && s.cleanTiles > 0 },
  { id: 'jari-juruukir', name: 'Jari Juruukir', desc: 'Buka pintu kuil dengan jawapan pertama.', ok: (j, s) => j.door && !s.wrongDoor },
  { id: 'pewaris-rimba', name: 'Pewaris Mata Rimba', desc: 'Bawa pulang artifak Mystery Jungle.', ok: (j) => j.artifact },
  { id: 'kaki-cicak', name: 'Kaki Cicak', desc: 'Panjat sulur buat kali pertama.', ok: (j, s) => s.climbs > 0 },
  { id: 'raja-cendawan', name: 'Raja Cendawan', desc: 'Lompat sampai ke puncak cendawan gergasi dan ambil cebisan peta.', ok: (j) => j.fragments.includes('f2') },
  { id: 'mata-helang', name: 'Mata Helang', desc: 'Lihat seluruh rimba dari Puncak Tebing.', ok: (j) => j.areas.includes('lookout') },
  { id: 'sebalik-tirai', name: 'Di Sebalik Tirai Air', desc: 'Temui gua rahsia di belakang air terjun.', ok: (j) => j.areas.includes('cave') },
  { id: 'pembuka-harta', name: 'Pembuka Harta', desc: 'Buka tiga kunci loyang pada peti harta.', ok: (j) => j.chest },
  { id: 'penjaga-cahaya', name: 'Penjaga Cahaya', desc: 'Kumpul semua kristal tenaga.', ok: (j) => j.crystals.length === CRYSTALS.length },
  { id: 'mata-emas', name: 'Mata Emas', desc: `Kutip kesemua ${COINS.length} syiling di Mystery Jungle.`, ok: (j) => j.coins.length === COINS.length },
  { id: 'kaki-jauh', name: 'Kaki Jauh', desc: 'Berjalan sejauh 2 kilometer.', ok: (j, s) => s.dist >= 2000 },
  { id: 'penakluk-rimba', name: 'Rimba Tiada Rahsia', desc: 'Siapkan setiap misi di Mystery Jungle.', ok: (j) => MISSIONS.every((m) => complete(m, j)) },
];

const WORLDS = [
  { id: 'jungle', name: 'Mystery Jungle', desc: 'Hutan tropika dengan sungai, jurang nombor dan kuil yang terkunci.', available: true },
  { id: 'cave', name: 'Crystal Cave', desc: 'Terowong gelap yang diterangi kristal dan bentuk geometri.', available: false },
  { id: 'temple', name: 'Ancient Temple', desc: 'Kuil purba dengan pintu batu, perangkap dan bilik rahsia.', available: false },
  { id: 'islands', name: 'Floating Islands', desc: 'Pulau terapung yang dihubungkan oleh jambatan gantung dan koordinat.', available: false },
  { id: 'kingdom', name: 'Lost Kingdom', desc: 'Kerajaan yang hilang dan artifak terakhir.', available: false },
];

// ---------- Bentuk simpanan ----------
const obj = (v) => (v && typeof v === 'object' && !Array.isArray(v) ? v : {});
const num = (v, max = 1e9) => (typeof v === 'number' && Number.isFinite(v) && v > 0 ? Math.min(v, max) : 0);
const pick = (v, allowed) => (Array.isArray(v) ? allowed.filter((id) => v.includes(id)) : []);

function sanitize(raw, seed) {
  const r = obj(raw), j = obj(obj(r.worlds).jungle), st = obj(r.stats), set = obj(r.settings), p = obj(j.pos);
  const world = { seed: Number.isInteger(j.seed) && j.seed >= 0 ? j.seed : seed };
  for (const f of FLAGS) world[f] = j[f] === true;
  for (const k in IDS) world[k] = pick(j[k], IDS[k]);
  world.missions = pick(j.missions, MISSIONS.map((m) => m.id));
  world.pos = Number.isFinite(p.x) && Number.isFinite(p.z) ? { x: p.x, z: p.z, ...(Number.isFinite(p.y) && { y: p.y }), ...(Number.isFinite(p.yaw) && { yaw: p.yaw }) } : null;
  const stats = {};
  for (const k of STATS) stats[k] = num(st[k]);
  return {
    v: VERSION, savedAt: num(r.savedAt, 1e15), coins: Math.floor(num(r.coins)), xp: Math.floor(num(r.xp)), stats,
    badges: pick(r.badges, BADGES.map((b) => b.id)),
    settings: { ...set, muted: set.muted === true, music: set.music !== false, quality: ['low', 'high'].includes(set.quality) ? set.quality : 'auto' },
    worlds: { ...obj(r.worlds), jungle: world },
  };
}

// Terima data mentah versi lama dan pulangkan bentuk semasa. Tidak pernah melontar ralat.
export function migrate(raw, seed = 1) {
  const r = { ...obj(raw) }, old = !(r.v >= 1);
  if (old && !r.worlds && r.jungle) r.worlds = { jungle: r.jungle }; // v0: dunia disimpan terus di akar
  const s = sanitize(r, seed);
  if (old) { // v0 tiada rekod ganjaran: tanda yang sudah siap supaya tidak dibayar dua kali
    const j = s.worlds.jungle;
    j.missions = MISSIONS.filter((m) => complete(m, j)).map((m) => m.id);
    s.badges = BADGES.filter((b) => b.ok(j, s.stats)).map((b) => b.id);
  }
  return s;
}

export function levelOf(xp) {
  let level = 1, base = 0, need = 100;
  while (xp >= base + need) { base += need; level++; need = 50 + level * 50; }
  return { level, xp, into: xp - base, need, title: TITLES[Math.min(level, TITLES.length) - 1] };
}

export function createProgress(storage, now = Date.now) {
  const newSeed = () => (Math.imul(Math.floor(now()) % 4294967296 | 0, 2654435761) >>> 0) || 1;
  let raw = null;
  try { raw = JSON.parse(storage.getItem(SAVE_KEY)); } catch { /* tiada storan atau data rosak: mula baharu */ }
  const state = migrate(raw, newSeed());
  const jungle = () => state.worlds.jungle;

  function save() {
    state.savedAt = now();
    try { storage.setItem(SAVE_KEY, JSON.stringify(state)); return true; } catch { return false; }
  }
  function reset() { // tetapan bunyi dan grafik dikekalkan; rujukan `state` tidak berubah
    const { settings } = state;
    Object.assign(state, sanitize(null, newSeed()), { settings });
    try { storage.removeItem?.(SAVE_KEY); } catch { /* storan disekat */ } // storan penuh: simpanan lama tetap mesti hilang
    save();
  }
  const hasSave = () => state.xp > 0 || state.stats.dist > 0 || jungle().pos !== null;

  function track(type, data) {
    const d = obj(data), j = jungle(), s = state.stats, out = [], before = levelOf(state.xp).level;
    let xp = 0, coins = 0;
    const add = (list, id, allowed) => allowed.includes(id) && !list.includes(id) && !!list.push(id);
    const flag = (k) => !j[k] && (j[k] = true);

    switch (type) {
      case 'journal':
        if (!flag('journal')) return out;
        out.push({ kind: 'item', id: 'journal', title: 'Jurnal Pengembara', text: 'Disimpan dalam Backpack.' }); break;
      case 'coin':
        if (!add(j.coins, d.id, IDS.coins)) return out;
        coins += 1; xp += XP.coin; break;
      case 'crystal':
        if (!add(j.crystals, d.id, IDS.crystals)) return out;
        xp += XP.crystal; out.push({ kind: 'item', id: 'crystal', title: 'Kristal Tenaga', text: `${j.crystals.length} daripada ${CRYSTALS.length} ditemui.` }); break;
      case 'fragment':
        if (!add(j.fragments, d.id, IDS.fragments)) return out;
        xp += XP.fragment;
        out.push({ kind: 'item', id: 'fragment', title: 'Cebisan Peta', text: j.fragments.length === FRAGMENTS.length ? 'Peta lengkap. Harta ada di Lembah Batu Bulat.' : `${j.fragments.length} daripada ${FRAGMENTS.length} ditemui.` }); break;
      case 'plank':
        if (!add(j.planks, d.slot, IDS.planks)) return out;
        xp += XP.plank; break;
      case 'tiles':
        // `clean:true` membolehkan pemain mengulang lintasan tanpa jatuh selepas misi selesai.
        if ((!j.tiles && !s.wrongTiles) || d.clean === true) s.cleanTiles = 1;
        flag('tiles'); break;
      case 'door': if (!flag('door')) return out; break;
      case 'chest':
        if (!flag('chest')) return out;
        out.push({ kind: 'item', id: 'compass', title: 'Kompas Suria', text: 'Jarumnya menunjuk ke dunia yang belum diteroka.' }); break;
      case 'artifact':
        if (!flag('artifact')) return out;
        out.push({ kind: 'item', id: 'mata-rimba', title: 'Mata Rimba', text: 'Artifak pertama kini milik anda.' }); break;
      case 'area': {
        if (!add(j.areas, d.id, IDS.areas)) return out;
        const a = AREAS.find((o) => o.id === d.id);
        xp += XP.area; out.push({ kind: 'area', id: a.id, title: a.name, text: a.secret ? 'Kawasan rahsia ditemui' : 'Kawasan baharu ditemui' }); break;
      }
      case 'wrong': {
        const k = Object.hasOwn(WRONG, d.where) ? WRONG[d.where] : null;
        if (k && WRONG_DONE[k](j)) return out;
        s.wrong++; if (k) s[k]++; break;
      }
      case 'jump': s.jumps++; break;
      case 'climb': s.climbs++; break;
      case 'dist': s.dist += num(d.m, 1e4); break;
      default: return out;
    }

    for (const m of MISSIONS) if (!j.missions.includes(m.id) && complete(m, j)) {
      j.missions.push(m.id); xp += m.reward.xp; coins += m.reward.coins;
      out.push({ kind: 'mission', id: m.id, main: m.kind === 'main', title: m.title, text: `Misi selesai. +${m.reward.xp} XP, +${m.reward.coins} syiling` });
    }
    state.xp += xp; state.coins += coins;
    if (coins) out.push({ kind: 'coins', amount: coins, title: `+${coins} syiling`, text: `Jumlah ${state.coins}` });
    if (xp) out.push({ kind: 'xp', amount: xp, title: `+${xp} XP`, text: '' });
    const lv = levelOf(state.xp);
    if (lv.level > before) out.push({ kind: 'level', level: lv.level, title: `Level ${lv.level}`, text: lv.title });
    for (const b of BADGES) if (!state.badges.includes(b.id) && b.ok(j, s)) {
      state.badges.push(b.id); out.push({ kind: 'badge', id: b.id, title: b.name, text: b.desc });
    }
    // Lompat dan jarak kerap berlaku: tidak perlu tulis ke storan setiap kali.
    if (out.length || !['jump', 'dist', 'climb'].includes(type)) save();
    return out;
  }

  function missions(world = 'jungle') {
    if (world !== 'jungle') return [];
    const j = jungle();
    return MISSIONS.map((m) => {
      const done = complete(m, j);
      return { id: m.id, kind: m.kind, title: m.title, detail: m.detail, progress: Math.min(m.n(j), m.goal), goal: m.goal, done, reward: { ...m.reward }, target: done ? null : m.target(j) };
    });
  }
  const current = (world = 'jungle') => missions(world).find((m) => !m.done) || null; // utama dahulu, kemudian sampingan

  function percent() { // misi utama bernilai dua kali misi sampingan
    let got = 0, all = 0, done = true;
    for (const m of missions()) { const w = m.kind === 'main' ? 2 : 1; got += w * m.progress / m.goal; all += w; done &&= m.done; }
    return done ? 100 : Math.min(99, Math.floor(got / all * 100));
  }

  function items() {
    const j = jungle();
    const it = (id, name, desc, kind, count, world = 'jungle') => ({ id, name, desc, kind, count, owned: count > 0, world });
    return [
      it('mata-rimba', 'Mata Rimba', 'Patung ambar bermata harimau yang menjaga Mystery Jungle.', 'artifact', +j.artifact),
      ...WORLDS.slice(1).map((w) => ({ ...it('artifact-' + w.id, 'Artifak Belum Dikenali', `Tersembunyi di ${w.name}.`, 'artifact', 0, w.id), unknown: true })),
      it('journal', 'Jurnal Pengembara', 'Catatan penjelajah terdahulu tentang jambatan, jurang dan kuil.', 'journal', +j.journal),
      it('crystal', 'Kristal Tenaga', 'Kristal hangat yang berdenyut perlahan.', 'crystal', j.crystals.length),
      it('fragment', 'Cebisan Peta', 'Tiga cebisan membentuk peta ke Lembah Batu Bulat.', 'fragment', j.fragments.length),
      it('compass', 'Kompas Suria', 'Kompas loyang dari peti harta. Jarumnya berkilat walaupun dalam gelap.', 'treasure', +j.chest),
    ];
  }

  return {
    state, settings: state.settings, hasSave, reset, save, track, missions, current, items,
    level: () => levelOf(state.xp),
    badges: () => BADGES.map(({ id, name, desc }) => ({ id, name, desc, done: state.badges.includes(id) })),
    worlds: () => WORLDS.map((w, i) => ({
      ...w, n: i + 1, unlocked: i === 0 || (i === 1 && jungle().artifact),
      percent: i ? 0 : percent(), areasFound: i ? 0 : jungle().areas.length, areasTotal: i ? 0 : AREAS.length,
    })),
  };
}
