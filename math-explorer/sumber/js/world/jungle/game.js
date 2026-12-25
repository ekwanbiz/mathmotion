// Peraturan Mystery Jungle: menyambung fizik, objek dunia, teka-teki dan kemajuan pemain.
import * as THREE from 'three';
import * as L from './layout.js';
import { P, createColliders, createBody, stepBody, supportAt, findClimb, startClimb } from '../../core/physics.js';
import { createEnvironment } from './environment.js';
import { createFlora } from './flora.js';
import { createStructures } from './structures.js';
import { createInteractables } from './interactables.js';
import { makeJungle } from '../../math/questions.js';

const JOURNAL_TEXT = ['Jurnal: "Jambatan putus malam tadi. Papannya bernombor, dan nombor itu ada pola."', 'Jurnal: "Di sebalik jurang, kuil masih menyimpan Mata Rimba. Pintunya hanya mendengar jawapan yang tepat."'];
const near = (b, x, z, r) => Math.hypot(b.x - x, b.z - z) < r;

export async function createJungleGame({ scene, quality, explorer, ui, challenges, audio, progress, rig, input, step = async () => {} }) {
  await step('Membentuk tanah dan sungai', 0.15); const env = createEnvironment(scene, { quality });
  await step('Menanam hutan', 0.4); const flora = createFlora(scene, { quality });
  await step('Membina jambatan dan kuil', 0.7); const build = createStructures(scene);
  await step('Menyembunyikan harta', 0.88); const it = createInteractables(scene);
  const colliders = createColliders(); for (const m of [flora, build, it]) colliders.add(m.colliders);
  const world = { heightAt: L.heightAt, colliders, waterY: L.WATER_Y, bound: L.BOUND }, body = createBody(L.SPAWN, world);
  const tileOf = new Map(it.tiles.colliders.map((c, i) => [c, [Math.floor(i / 5), i % 5]]));
  const wood = new Set(build.bridgeSlotColliders);

  let j, math, carrying = null, tried = new Set(), safe, busy = false, t = 0, stepAcc = 0, distAcc = 0, slow = 0, saveT = 0, lines = [], lineT = 0, prompt = null, promptKey = '', chestUp = false, streak = 0, streakT = 0, sunk = new Set(), endT = 0, hinted = new Set(), climbWait = 0, target = null;
  const tmp = new THREE.Vector3();

  const say = (text, sec = 5.5) => { if (!lines.some((l) => l[0] === text)) lines.push([text, sec]); }; // gagal berkali-kali tidak menimbunkan pesan yang sama
  const once = (k, text, sec) => { if (!hinted.has(k)) { hinted.add(k); say(text, sec); } };
  function award(type, data) {
    const out = progress.track(type, data); if (!out.length) return out;
    for (const r of out) {
      if (r.kind === 'mission') { audio.play('mission'); if (r.main) ui.banner(r.title, 'Misi selesai'); }
      else if (r.kind === 'level') { audio.play('levelup'); ui.banner(r.title, r.text); explorer.play('cheer'); it.burst(body.x, body.y + 1, body.z, 0xffc83d, 26); }
      else if (r.kind === 'badge') audio.play('badge');
      ui.toast(r);
    }
    ui.refresh(); return out;
  }

  // Pulihkan dunia daripada simpanan. Dipanggil sekali; mula semula memuat semula dunia melalui main.js.
  function load() {
    j = progress.state.worlds.jungle; math = makeJungle(j.seed);
    it.bridgeSigns.setup(bridgeLabels());
    it.planks.setup(math.bridge.planks.map((p) => ({ id: p.id, label: p.value })));
    L.BRIDGE.missing.forEach((i) => build.setBridgePlank(i, j.planks.includes(i)));
    for (const p of math.bridge.planks) if (p.slot != null && j.planks.includes(p.slot)) it.planks.place(p.id, p.slot, true);
    it.tiles.setup(math.tiles.labels); it.sign.setText(math.tiles.clue);
    if (j.tiles) math.tiles.path.forEach((c, r) => it.tiles.setState(r, c, 'safe'));
    if (j.journal) it.journal.setTaken(true, true);
    for (const k of ['coins', 'crystals', 'fragments']) j[k].forEach((id) => it.setCollected(k, id, true));
    if (j.door) it.door.setOpen(true, true);
    chestUp = j.chest; if (j.chest) it.chest.setState('open', true);
    if (j.artifact) it.artifact.setTaken(true, true);
    const p = j.pos && Number.isFinite(j.pos.x) ? j.pos : L.SPAWN; place(p.x, p.z, p.y, p.yaw ?? L.SPAWN.yaw); safe = { x: body.x, y: body.y, z: body.z };
  }
  function place(x, z, y, yaw) {
    Object.assign(body, { x, z, vx: 0, vy: 0, vz: 0, climb: null, climbT: 0, grounded: true, on: null, yaw }); body.y = supportAt(world, x, z, y ?? L.heightAt(x, z)).h; rig.snap(body, yaw);
  }

  // ---------- Papan jambatan ----------
  const bridgeLabels = () => math.bridge.labels.map((l, i) => (j.planks.includes(i) ? String(math.bridge.planks.find((p) => p.slot === i).value) : l));
  const planksLeft = () => math.bridge.planks.filter((p) => !(p.slot != null && j.planks.includes(p.slot)));
  const nextSlot = () => { let best = null, d = 1e9; for (const i of L.BRIDGE.missing) if (!j.planks.includes(i)) { const q = Math.abs(body.z - L.BRIDGE.slots[i]); if (q < d) { d = q; best = i; } } return best; };
  function lift(p) { carrying = p; it.planks.attach(p.id, explorer.carryAnchor); explorer.play('pickup'); audio.play('pickup'); ui.setCarry(`Papan ${p.value}`); once('carry', 'Bawa papan ini ke jambatan dan pasang di celah yang kosong.'); }
  function dropAt(x, z) { const p = carrying; carrying = null; it.planks.drop(p.id, x, supportAt(world, x, z, L.heightAt(x, z)).h, z, body.yaw); ui.setCarry(null); audio.play('place'); }
  function drop() {
    if (!carrying || busy) return;
    const x = body.x + Math.sin(body.yaw) * 1.2, z = body.z + Math.cos(body.yaw) * 1.2, h = L.heightAt(x, z);
    const ok = h > -0.2 && Math.abs(h - body.y) < 1.2 && supportAt(world, x, z, 99).h < h + P.step; // jangan hilang dalam sungai, batu atau pokok
    if (ok) dropAt(x, z); else dropAt(safe.x, safe.z);
  }
  function fit(slot) {
    const p = carrying;
    if (p.slot === slot) {
      carrying = null; ui.setCarry(null); it.planks.place(p.id, slot); build.setBridgePlank(slot, true); audio.play('place'); rig.shake(0.08); explorer.play('interact');
      award('plank', { slot }); it.bridgeSigns.setup(bridgeLabels());
      say(j.planks.length === 3 ? 'Jambatan sudah kukuh. Ikut denai ke utara.' : 'Papan itu melekat kemas. Teruskan pola nombornya.');
    } else {
      tried.add(p.id + slot); award('wrong', { where: 'bridge' }); audio.play('wrong'); rig.shake(0.12);
      dropAt([-5.2, -3.4, 3.4, 5.2, 7][+p.id[1]], 14.6); say(`Papan ${p.value} tidak sepadan dan tergelincir ke tebing. ${math.bridge.hint || 'Lihat beza antara nombor yang berjiran.'}`, 7);
    }
  }

  // ---------- Pintu dan peti ----------
  function openPuzzle(kind) {
    busy = true; input.setEnabled(false); ui.setPrompt(null); audio.play('open'); let solved = false;
    const done = () => { busy = false; input.setEnabled(true); promptKey = null; if (solved) after(); };
    const after = kind === 'door'
      ? () => { it.door.setOpen(true); audio.play('stone'); rig.shake(0.18); award('door'); say('Pintu purba bergerak semula selepas beratus tahun.'); }
      : () => { it.chest.setState('open'); audio.play('chest'); explorer.play('cheer'); award('chest'); say('Kompas Suria! Jarumnya masih menunjuk ke arah dunia yang belum diteroka.'); };
    const o = { question: math[kind](), onSolved: () => { solved = true; }, onWrong: () => award('wrong', { where: kind }), onClose: done };
    if (kind === 'door') challenges.openDoor(o); else challenges.openChest(o);
  }

  // Pilih satu tindakan yang paling dekat dengan pemain.
  function findAction() {
    const b = body; if (b.climb || busy) return null; const out = [];
    const add = (k, x, z, r, label, icon, run, y) => { const d = Math.hypot(b.x - x, b.z - z); if (d < r && (y === undefined || Math.abs(b.y - y) < 2.2)) out.push({ k, d, label, icon, run }); };
    if (carrying) {
      const s = nextSlot(); if (s != null && Math.abs(b.x) < 2.2 && Math.abs(b.z - L.BRIDGE.slots[s]) < 3.6 && b.y > -0.3) return { k: 'fit' + s, label: 'Pasang papan', icon: 'plank', run: () => fit(s) };
      return { k: 'drop', label: 'Letak papan', icon: 'plank', run: drop };
    }
    if (!j.journal) add('journal', L.JOURNAL.x, L.JOURNAL.z, 2.1, 'Ambil jurnal', 'journal', () => { it.journal.setTaken(true); explorer.play('pickup'); audio.play('pickup'); JOURNAL_TEXT.forEach((x) => say(x, 6.5)); award('journal'); });
    if (j.planks.length < 3) for (const p of planksLeft()) { const q = it.planks.pos(p.id); if (q) add('p' + p.id, q.x, q.z, 2, `Angkat papan ${p.value}`, 'plank', () => lift(p), q.y); }
    if (j.planks.length < 3) add('bridge', 0, 11.6, 2.6, 'Periksa jambatan', 'eye', () => { award('area', { id: 'bridge' }); say(`Papan jambatan: ${bridgeLabels().join(', ')}. Cari papan untuk ${['', 'satu', 'dua', 'tiga'][3 - j.planks.length]} celah yang kosong.`, 7); });
    add('sign', L.TILES.signX, L.TILES.signZ + 1, 2.4, 'Baca papan tanda', 'eye', () => say(`Tertulis: ${math.tiles.clue} Sambung pola ini, satu batu pada setiap baris.`, 7));
    if (!j.door) add('door', 0, L.TEMPLE.z1 + 1, 3, 'Periksa pintu batu', 'door', () => openPuzzle('door'));
    if (chestUp && !j.chest) add('chest', L.CHEST.x, L.CHEST.z, 2.5, 'Buka peti', 'chest', () => openPuzzle('chest'));
    if (j.door && !j.artifact) add('artifact', L.ARTIFACT.x, L.ARTIFACT.z, 2.8, 'Ambil Mata Rimba', 'artifact', takeArtifact);
    const c = findClimb(b, L.CLIMBS); if (c && b.grounded) out.push({ k: 'climb' + c.end, d: 1.2, label: c.end === 'top' ? 'Turun' : 'Panjat', icon: 'climb', run: () => climb(c) });
    return out.sort((a, q) => a.d - q.d)[0] || null;
  }
  function climb(c) { startClimb(body, c); climbWait = 0.4; audio.play('climb'); award('climb'); if (input.isTouch) once('climb', 'Tolak joystick ke atas untuk memanjat, ke bawah untuk turun.'); else once('climb', 'Tekan W untuk memanjat, S untuk turun.'); }
  function takeArtifact() { it.artifact.setTaken(true); audio.play('artifact'); explorer.play('cheer'); rig.shake(0.1); award('artifact'); say('Mata Rimba kini selamat bersama anda. Seluruh hutan seakan menarik nafas.'); endT = 5; }

  function recover(kind) { // jatuh ke jurang atau dihanyutkan sungai
    if (busy) return; busy = true; input.setEnabled(false); audio.play(kind === 'river' ? 'splash' : 'sink'); if (kind === 'river') it.burst(body.x, L.WATER_Y, body.z, 0xd8fbff, 24);
    ui.fade(() => { place(safe.x, safe.z, safe.y, body.yaw); if (carrying) dropAt(safe.x, safe.z); it.guide.say(false); }).then(() => {
      busy = false; input.setEnabled(true); if (kind === 'river') once('river', 'Arus terlalu deras untuk diredah. Cari jalan melalui jambatan.'); else say(math.tiles.hint || 'Lihat semula pola pada papan tanda.', 6);
    });
  }

  function collect() {
    const b = body, hit = (o, r) => !o.taken && Math.abs(o.y - (b.y + 0.9)) < 1.7 && Math.hypot(b.x - o.x, b.z - o.z) < r;
    for (const c of it.coins) if (hit(c, 1.05)) { it.setCollected('coins', c.id); streak = streakT > 0 ? streak + 1 : 0; streakT = 1.6; audio.play('coin', { streak }); award('coin', { id: c.id }); }
    for (const c of it.crystals) if (hit(c, 1.2)) { it.setCollected('crystals', c.id); audio.play('crystal'); award('crystal', { id: c.id }); }
    for (const c of it.fragments) if (hit(c, 1.3)) {
      it.setCollected('fragments', c.id); audio.play('pickup'); explorer.play('pickup'); award('fragment', { id: c.id });
      say(j.fragments.length === 3 ? 'Peta lengkap! Tanda X menunjuk ke Lembah Batu Bulat di barat.' : 'Cebisan peta. Dua lagi pasti ada di tempat tinggi.'.replace('Dua', j.fragments.length === 1 ? 'Dua' : 'Satu'));
    }
  }
  function tiles() {
    const rc = body.on && tileOf.get(body.on); if (!rc || j.tiles) return; const [r, c] = rc, key = r * 5 + c;
    if (math.tiles.path[r] === c) { if (!hinted.has('t' + key)) { hinted.add('t' + key); audio.play('place'); } it.tiles.setState(r, c, 'safe'); }
    else if (!sunk.has(key)) { sunk.add(key); it.tiles.setState(r, c, 'sink'); audio.play('sink'); award('wrong', { where: 'tiles' }); rig.shake(0.1); setTimeout(() => sunk.delete(key), 3000); }
    if (sunk.has(key)) { body.vx = body.vz = body.coyote = 0; body.slip = true; } // kaki terperangkap: batu salah tidak boleh dijadikan batu loncatan
  }

  function objective() { // ke mana burung enggang dan penanda emas menunjuk
    const m = progress.current('jungle'); if (!m) return null;
    if (m.id === 'bridge') {
      if (carrying || !j.areas.includes('bridge')) return { x: 0, z: 11.6 };
      const s = nextSlot(), c = planksLeft().filter((p) => !tried.has(p.id + s)).map((p) => it.planks.pos(p.id).clone()).sort((a, b) => Math.hypot(a.x - body.x, a.z - body.z) - Math.hypot(b.x - body.x, b.z - body.z))[0]; return c ? { x: c.x, z: c.z } : null;
    }
    if (m.id === 'gully') return body.z > -20 ? { x: 0, z: -20.8 } : { x: 0, z: -40 };
    if (m.id === 'crystals' || m.id === 'areas') return null; // penerokaan bebas: tiada petunjuk tepat
    if (m.id === 'door') return { x: L.TEMPLE.doorX, z: L.TEMPLE.z1 + 1.6 }; // penanda di hadapan pintu, bukan di dalam batu
    return m.target;
  }

  function update(dt, inp, active) {
    t += dt; const b = body; streakT -= dt;
    if (active) {
      const cy = rig.state.yaw, fx = Math.sin(cy), fz = Math.cos(cy), mv = busy ? { x: 0, y: 0 } : inp.move, wet = b.grounded && b.y < L.WATER_Y - 0.15;
      const jump = inp.consumeJump() && !busy && !wet; climbWait -= dt;
      stepBody(b, { x: fx * mv.y - fz * mv.x, z: fz * mv.y + fx * mv.x, run: inp.run && !(carrying && false), jump, jumpHeld: inp.jumpHeld, climbDir: b.climb && climbWait < 0 ? inp.climbDir : 0 }, world, dt);
      if (b.jumped) { audio.play('jump'); progress.track('jump'); } if (b.landed > 5) audio.play('land');
      distAcc += b.grounded ? b.speed * dt : 0; stepAcc += b.climb ? b.speed * dt * 1.4 : b.grounded ? b.speed * dt : 0;
      if (stepAcc > (b.state === 'run' ? 1.75 : 1.05)) { stepAcc = 0; audio.play(b.climb ? 'climb' : 'step', { surface: b.y < L.WATER_Y ? 'water' : wood.has(b.on) ? 'wood' : b.on || b.z < -47 || (b.x > 53 && b.y < 3) ? 'stone' : 'grass' }); }
      collect(); tiles();
      // Jalan terus ke dinding akar untuk mula memanjat tanpa butang.
      if (!b.climb && !carrying && !busy && b.grounded && mv.y ** 2 + mv.x ** 2 > 0.3) { const c = findClimb(b, L.CLIMBS); if (c?.end === 'base') { const wx = fx * mv.y - fz * mv.x, wz = fz * mv.y + fx * mv.x, c0 = c.climb, out = (b.x - c0.base[0]) * c0.nx + (b.z - c0.base[2]) * c0.nz; if (out < 0.35 && -(wx * c0.nx + wz * c0.nz) > 0.6) climb(c); } }
      if (!busy) { if (b.y < L.WATER_Y - 0.85 && L.riverDist(b.x, b.z) < 10) recover('river'); else if (b.y < -3 && Math.abs(b.z - L.gullyZ(b.x)) < 12) recover('gully'); }

      const act = findAction(), k = act ? act.k + act.label : ''; if (k !== promptKey) { promptKey = k; prompt = act; ui.setPrompt(act); inp.setInteractVisible(!!act, act?.label, act?.icon); } else prompt = act;
      if (inp.consumeInteract() && prompt && !busy) { const a = prompt; if (!['drop', 'climb'].some((q) => a.k.startsWith(q))) explorer.play('interact'); a.run(); promptKey = null; }

      slow -= dt; if (slow <= 0) {
        slow = 0.2; if (distAcc > 5) { award('dist', { m: distAcc }); distAcc = 0; }
        if (b.grounded && !b.on && b.y > -0.2 && L.slopeAt(b.x, b.z) < 0.9 && !(b.x < 53 && Math.abs(b.z - L.gullyZ(b.x)) < 9)) safe = { x: b.x, y: b.y, z: b.z };
        for (const a of L.AREAS) if (!j.areas.includes(a.id) && near(b, a.x, a.z, a.r) && b.y >= (a.minY ?? -9) && b.y <= (a.maxY ?? 99)) { award('area', { id: a.id }); if (a.secret) ui.banner(a.name, 'Kawasan rahsia'); }
        if (!j.tiles && b.grounded && !b.on && b.z < -38.3 && b.z > -46 && b.y > -0.6 && b.x < 45) { award('tiles'); math.tiles.path.forEach((c, r) => it.tiles.setState(r, c, 'safe')); say('Batu yang betul kini kekal kukuh. Kuil sudah kelihatan di hadapan.'); }
        if (!chestUp && j.fragments.length === 3 && near(b, L.CHEST.x, L.CHEST.z, 9)) { chestUp = true; it.chest.setState('raised'); audio.play('stone'); rig.shake(0.2); say('Tanah bergegar. Sesuatu naik dari bawah.'); }
        if (near(b, 0, -20, 5) && !j.tiles) once('gully', 'Jurang ini terlalu lebar. Baca papan tanda sebelum melompat ke batu bernombor.');
        if (near(b, 0, 12, 4) && !j.planks.length) once('bridge', 'Tiga papan jambatan sudah hilang. Nombor di tiang mungkin petunjuk.');
        target = objective(); const ty = target ? target.y ?? L.heightAt(target.x, target.z) : 0;
        if (target) { it.guide.setTarget(tmp.set(target.x, ty, target.z)); if (near(b, target.x, target.z, 3)) it.marker.hide(); else it.marker.set(target.x, ty + 2.6, target.z); } else { it.guide.setTarget(null); it.marker.hide(); }
        const inCave = b.x > 53 && b.y < 4 && Math.abs(b.z - 7.2) < 5; audio.setAmbience({ river: Math.max(0, 1 - Math.max(0, L.riverDist(b.x, b.z) - 6) / 22) * (b.x > 40 ? 1 : 0.6), cave: inCave ? 1 : 0, height: b.y > 6 ? 1 : 0 });
        ui.updateMap({ target, planks: j.planks.length < 3 ? planksLeft().map((p) => it.planks.pos(p.id)).map((p) => ({ x: p.x, z: p.z })) : [], chestVisible: j.fragments.length === 3 && !j.chest });
      }
      saveT += dt; if (saveT > 4) { saveT = 0; savePos(); }
      if (endT > 0 && (endT -= dt) <= 0) ui.showEnding({ coins: progress.state.coins });
      lineT -= dt; if (lineT <= 0) { if (lines.length) { const [x, s] = lines.shift(); lineT = s; ui.subtitle(x, s); it.guide.say(true); if (Math.random() < 0.6) audio.play('hornbill'); } else it.guide.say(false); }
      else if (lines.length && lineT > 2.6 && !lines[0][0].startsWith('Jurnal')) lineT = Math.min(lineT, 2.6);
      ui.updateMap({ x: b.x, z: b.z, yaw: b.yaw, camYaw: rig.state.yaw });
    }
    env.update(dt, t, b); flora.update(dt, t, b); build.update(dt, t); it.update(dt, t, b);
    explorer.object.position.set(b.x, b.y, b.z); explorer.object.rotation.y = b.yaw; explorer.object.visible = !active || rig.state.dist > 0.6; // kamera terhimpit ke dinding: jangan pandang dari dalam topi
    explorer.update(dt, { state: b.state, speed: b.speed, vy: b.vy, landed: b.landed, carrying: !!carrying });
  }
  function savePos() { j.pos = { x: +safe.x.toFixed(2), y: +safe.y.toFixed(2), z: +safe.z.toFixed(2), yaw: +body.yaw.toFixed(2) }; progress.save(); }

  load();
  return {
    update, body, world, drop, savePos, place, say, layout: L,
    get math() { return math; }, get carrying() { return carrying; }, get prompt() { return prompt; }, get busy() { return busy; }, get target() { return target; }, items: it,
    setQuality(q) { env.setQuality(q); flora.setQuality(q); },
    intro() { ui.banner('Mystery Jungle', 'Dunia 1'); if (!j.journal) say('Selamat datang ke Lost World. Ikut burung enggang ini. Ia tahu jalannya.', 5); },
  };
}
