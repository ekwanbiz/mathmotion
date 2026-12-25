// Semua antara muka DOM: menu utama, HUD, panel, peta. Tidak menyentuh Three.js.
import { createBus, clamp } from '../core/util.js';
import '../core/input.js'; // menetapkan kelas in-touch pada <html>
import { icon, logo, plank, landmark, telegram } from './icons.js';

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const isTouch = () => document.documentElement.classList.contains('in-touch');
const pct = (a, b) => clamp(b ? (a / b) * 100 : 0, 0, 100);
const TG = 'href="https://t.me/cgikhwann" target="_blank" rel="noopener"';

export function createUI(root, { progress, layout: L }) {
  const bus = createBus(), ui = document.createElement('div'); ui.className = 'ui-root'; root.append(ui);
  const jungle = () => progress.state.worlds?.jungle || {};
  let screen = 'none', stack = [], lastFocus = null, emitting = false, map = null, muted = !!(progress.settings?.muted ?? progress.state?.settings?.muted), quality = progress.settings?.quality ?? progress.state?.settings?.quality ?? 'auto';

  ui.innerHTML = `
  <main class="ui-menu" hidden></main>
  <div class="ui-hud" hidden>
    <div class="ui-left">
      <div class="ui-id"><span class="ui-lv">${icon('level', 44)}<b></b></span><div><strong>Math Explorer</strong><div class="ui-xp" role="img"><i></i><span></span></div></div><em class="ui-gain"></em></div>
      <div class="ui-loot"><span class="ui-n-coin" title="Syiling">${icon('coin', 26)}<b>0</b></span><span class="ui-n-cry" title="Kristal tenaga">${icon('crystal', 26)}<b>0</b></span></div>
      <button type="button" class="ui-quest" data-a="missions" hidden>${icon('flag', 24)}<span><b></b><small></small></span></button>
      <div class="ui-carry" hidden>${icon('plank', 26)}<b></b><button type="button" data-a="drop">Letak<kbd>Q</kbd></button></div>
      <div class="ui-toasts" role="status" aria-live="polite"></div>
    </div>
    <div class="ui-right">
      <button type="button" class="ui-mini" data-a="map" aria-label="Buka peta"><canvas></canvas><i class="ui-north">U</i></button>
      <div class="ui-tools">
        <button type="button" data-a="pause" aria-label="Pause">${icon('pause', 26)}<kbd>Esc</kbd></button>
        <button type="button" data-a="backpack" aria-label="Backpack">${icon('backpack', 28)}<kbd>B</kbd></button>
        <button type="button" data-a="missions" aria-label="Mission Log">${icon('missions', 28)}<kbd>M</kbd></button>
      </div>
      <output class="ui-fps" hidden></output>
    </div>
    <div class="ui-banner" role="status"></div>
    <div class="ui-low"><div class="ui-prompt" hidden></div><p class="ui-sub" aria-live="polite" hidden></p></div>
  </div>
  <div class="ui-panels"></div><div class="ui-fade"></div>`;
  const $ = (s, r = ui) => r.querySelector(s), menu = $('.ui-menu'), hud = $('.ui-hud'), host = $('.ui-panels');

  // ================= Peta: rupa bumi dilukis sekali daripada GRID =================
  const PX = 3, HALF = L.SIZE / 2;
  function terrain(pal) {
    const n = L.SIZE * PX, cv = document.createElement('canvas'); cv.width = cv.height = n;
    const g = cv.getContext('2d'), im = g.createImageData(n, n), d = im.data;
    for (let j = 0, o = 0; j < n; j++) for (let i = 0; i < n; i++, o += 4) {
      const x = (i + .5) / PX - HALF, z = (j + .5) / PX - HALF, h = L.heightAt(x, z), sl = (L.heightAt(x + .7, z + .7) - L.heightAt(x - .7, z - .7));
      let c = h < -.4 && Math.abs(z - L.gullyZ(x)) < 11 ? pal.gully : h < L.WATER_Y - 1.2 ? pal.deep : h < L.WATER_Y ? pal.water : h < -.3 ? pal.shore : h > 11.5 ? pal.mount : Math.abs(sl) > 1.7 ? pal.cliff : h > 7 ? pal.high : L.pathDist(x, z) < 1.7 ? pal.path : pal.grass;
      const k = 1 + clamp(-sl * .16, -.2, .2); d[o] = c[0] * k; d[o + 1] = c[1] * k; d[o + 2] = c[2] * k; d[o + 3] = 255;
    }
    g.putImageData(im, 0, 0); g.setTransform(PX, 0, 0, PX, HALF * PX, HALF * PX); g.lineJoin = 'round';
    const T = L.TEMPLE, B = L.BRIDGE, box = (x, z, w, h, f) => { g.fillStyle = f; g.strokeStyle = pal.ink; g.lineWidth = .7; g.fillRect(x, z, w, h); g.strokeRect(x, z, w, h); };
    box(T.x0, T.z0, T.x1 - T.x0, T.z1 - T.z0, pal.stone); box(L.TOWER.x - 2.6, L.TOWER.z - 2.6, 5.2, 5.2, pal.stone);
    g.beginPath(); g.arc(L.STUMP.x, L.STUMP.z, L.STUMP.r + .6, 0, 7); g.fillStyle = pal.stump; g.fill(); g.stroke();
    const tn = L.CAMP.tent; g.beginPath(); g.moveTo(tn.x, tn.z - 2.6); g.lineTo(tn.x + 2.7, tn.z + 2); g.lineTo(tn.x - 2.7, tn.z + 2); g.closePath(); g.fillStyle = pal.stump; g.fill(); g.stroke();
    g.fillStyle = pal.tile; for (const z of L.TILES.rows) for (const x of L.TILES.cols) g.fillRect(x - .9, z - .9, 1.8, 1.8);
    cv.bridge = (ctx, placed) => B.slots.forEach((z, i) => { if (B.missing.includes(i) && !placed.includes(i)) return; ctx.fillStyle = pal.wood; ctx.strokeStyle = pal.ink; ctx.lineWidth = .5; ctx.fillRect(B.x - 1.6, z - 1.4, 3.2, 2.8); ctx.strokeRect(B.x - 1.6, z - 1.4, 3.2, 2.8); });
    return cv;
  }
  const GREEN = { gully: [38, 52, 48], deep: [23, 134, 152], water: [43, 179, 192], shore: [214, 190, 130], mount: [30, 84, 58], cliff: [122, 130, 118], high: [128, 186, 82], path: [222, 188, 122], grass: [88, 160, 72], ink: '#14231f', stone: '#cdbd94', stump: '#f0603f', tile: '#cdbd94', wood: '#b0713a' };
  const PAPER = { gully: [150, 118, 78], deep: [120, 176, 168], water: [146, 196, 184], shore: [222, 200, 148], mount: [168, 158, 104], cliff: [176, 146, 100], high: [226, 210, 150], path: [255, 243, 214], grass: [214, 206, 142], ink: '#4a3520', stone: '#e9d3a0', stump: '#d9805f', tile: '#e9d3a0', wood: '#a5713f' };
  let green, paper, mapT = 0;
  const mini = $('.ui-mini canvas'), mc = mini.getContext('2d');

  function arrow(g, s) { g.beginPath(); g.moveTo(0, -s); g.lineTo(s * .72, s * .8); g.lineTo(0, s * .42); g.lineTo(-s * .72, s * .8); g.closePath(); g.fillStyle = '#f0603f'; g.strokeStyle = '#14231f'; g.lineWidth = s * .3; g.lineJoin = 'round'; g.stroke(); g.fill(); }
  const listP = (p) => (Array.isArray(p) ? p : p ? Object.values(p) : []).filter((q) => q && Number.isFinite(q.x) && Number.isFinite(q.z));
  function drawMini() {
    if (!map || hud.hidden) return;
    green ||= terrain(GREEN);
    const css = mini.clientWidth; if (!css) return;
    const dpr = Math.min(devicePixelRatio || 1, 2), n = Math.round(css * dpr); if (mini.width !== n) mini.width = mini.height = n;
    const g = mc, r = n / 2, s = r / 27, a = (map.camYaw ?? map.yaw) - Math.PI, ca = Math.cos(a), sa = Math.sin(a); // 27 m ke tepi, arah kamera di atas
    g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#1e543a'; g.fillRect(0, 0, n, n);
    g.translate(r, r); g.rotate(a); g.scale(s, s); g.translate(-map.x, -map.z);
    g.drawImage(green, -HALF, -HALF, L.SIZE, L.SIZE); green.bridge(g, jungle().planks || []);
    const at = (x, z, edge, fn) => { let dx = (x - map.x) * s, dy = (z - map.z) * s, X = dx * ca - dy * sa, Y = dx * sa + dy * ca; const d = Math.hypot(X, Y), m = r - 11 * dpr; if (d > m) { if (!edge) return; X *= m / d; Y *= m / d; } g.setTransform(dpr, 0, 0, dpr, r + X, r + Y); fn(d > m, Math.atan2(Y, X)); };
    const seen = jungle().areas || [];
    g.textAlign = 'center'; g.textBaseline = 'middle';
    for (const A of L.AREAS) if (!A.secret && !seen.includes(A.id)) at(A.x, A.z, false, () => { g.font = '15px "Bowlby One",sans-serif'; g.lineWidth = 4; g.strokeStyle = '#14231f'; g.strokeText('?', 0, 0); g.fillStyle = '#fff1d0'; g.fillText('?', 0, 0); });
    for (const p of listP(map.planks)) at(p.x, p.z, false, () => { g.fillStyle = '#14231f'; g.fillRect(-6, -4.5, 12, 9); g.fillStyle = '#d39a55'; g.fillRect(-4, -2.5, 8, 5); });
    if (map.chestVisible) at(L.CHEST.x, L.CHEST.z, false, () => { g.strokeStyle = '#14231f'; g.lineWidth = 6; g.lineCap = 'round'; const X = () => { g.beginPath(); g.moveTo(-5, -5); g.lineTo(5, 5); g.moveTo(5, -5); g.lineTo(-5, 5); g.stroke(); }; X(); g.strokeStyle = '#f0603f'; g.lineWidth = 3; X(); });
    if (map.target) at(map.target.x, map.target.z, true, (off, th) => {
      g.fillStyle = '#ffc83d'; g.strokeStyle = '#14231f'; g.lineWidth = 2.5; g.beginPath();
      if (off) { g.rotate(th + Math.PI / 2); g.moveTo(0, -8); g.lineTo(7, 5); g.lineTo(-7, 5); } else { g.moveTo(0, -7); g.lineTo(6, 0); g.lineTo(0, 7); g.lineTo(-6, 0); } g.closePath(); g.stroke(); g.fill();
    });
    g.setTransform(dpr, 0, 0, dpr, r, r); g.rotate((map.camYaw ?? map.yaw) - map.yaw); arrow(g, 9);
    const R0 = css / 2 - 1; $('.ui-north').style.transform = `translate(${(Math.sin(a) * R0).toFixed(1)}px,${(-Math.cos(a) * R0).toFixed(1)}px)`;
  }

  // ================= Menu utama =================
  function renderMenu() {
    const has = progress.hasSave(), play = ['play', 'Play Adventure', 'play'], cont = ['continue', 'Continue', 'compass'];
    const list = [...(has ? [cont, play] : [play, cont]), ['worlds', 'World Selection', 'map'], ['collection', 'Collection', 'backpack'], ['howto', 'How to Play', 'help']];
    const dirs = ['r', 'l', 'r', 'l', 'r'];
    menu.innerHTML = `<div class="ui-hero"><h1>${logo()}</h1><p>Cari Mata Rimba, artifak yang hilang di dalam hutan.</p></div>
    <nav class="ui-signs" aria-label="Menu utama"><i class="ui-post"></i>${list.map(([a, t, ic], i) => `<button type="button" class="ui-sign ${i ? '' : 'ui-gold'}" data-a="${a}" ${a === 'continue' && !has ? 'disabled title="Belum ada pengembaraan disimpan"' : ''}>${plank(dirs[i])}${icon(ic, 28)}<span>${t}</span></button>`).join('')}</nav>
    <button type="button" class="ui-snd" data-a="mute"></button>
    <footer class="ui-own"><div class="ui-own-a"><a class="ui-tg" ${TG} aria-label="Komuniti Telegram Cikgu Ikhwan">${telegram}</a><div><b>Math Explorer</b><span>Cikgu Ikhwan</span><a ${TG}>Sertai komuniti di Telegram →</a></div></div>
    <div class="ui-own-b"><p>© 2026 Math Explorer · Hak cipta terpelihara</p><p><strong>Percuma untuk guru dan murid · Dilarang dijual</strong></p></div></footer>`;
    syncToggles();
  }
  function syncToggles() {
    ui.querySelectorAll('[data-a="mute"]').forEach((b) => { b.innerHTML = icon(muted ? 'mute' : 'sound', 26) + (b.classList.contains('ui-snd') ? '' : `<span>Bunyi: ${muted ? 'tutup' : 'buka'}</span>`); b.setAttribute('aria-label', muted ? 'Buka bunyi' : 'Tutup bunyi'); b.setAttribute('aria-pressed', String(!muted)); });
    ui.querySelectorAll('[data-a="quality"]').forEach((b) => { b.innerHTML = icon('quality', 26) + `<span>Grafik: ${{ auto: 'automatik', high: 'tinggi', low: 'jimat' }[quality]}</span>`; });
  }

  // ================= Panel =================
  const bar = (v, n) => `<span class="ui-bar"><i style="width:${pct(v, n)}%"></i></span>`;
  const itemIcon = (o) => { const s = `${o.id} ${o.kind}`.toLowerCase(); for (const [re, ic] of [[/compass|kompas/, 'compass'], [/coin|syiling/, 'coin'], [/crystal|kristal/, 'crystal'], [/fragment|cebis|map|peta/, 'fragment'], [/journal|jurnal/, 'journal'], [/artif|mata|rimba|idol/, 'artifact'], [/plank|papan/, 'plank'], [/chest|harta|treasure|peti/, 'chest']]) if (re.test(s)) return ic; return 'star'; };
  function mission(m, cur) {
    const goal = m.goal || 1, st = m.done ? 'done' : m.id === cur?.id ? 'now' : '', r = m.reward || {};
    return `<li class="ui-mis ${st}"><span class="ui-tick">${m.done ? icon('check', 22) : m.id === cur?.id ? icon('flag', 22) : ''}</span><div><h4>${esc(m.title)}</h4>${m.done ? '' : `<p>${esc(m.detail)}</p>`}${!m.done && goal > 1 ? `<div class="ui-prog">${bar(m.progress, goal)}<b>${m.progress}/${goal}</b></div>` : ''}</div>
    <span class="ui-rew">${r.xp ? `<b>${r.xp} XP</b>` : ''}${r.coins ? `<b>${icon('coin', 18)}${r.coins}</b>` : ''}</span></li>`;
  }
  const tabs = (list, on) => `<div class="ui-tabs" role="tablist">${list.map(([k, t]) => `<button type="button" role="tab" id="ui-t-${k}" aria-selected="${k === on}" tabindex="${k === on ? 0 : -1}" data-tab="${k}">${t}</button>`).join('')}</div>`;
  let bagTab = 'items';
  const PANELS = {
    worlds: { title: 'World Selection', ic: 'map', draw(b) {
      const ws = progress.worlds();
      b.innerHTML = `<p class="ui-lead">Laluan ekspedisi ke Lost World. Dunia lain dibuka sebaik sahaja siap dibina.</p>
      <div class="ui-route"><svg class="ui-rt-w" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M10 58C16 90 24 6 30 32S43 88 50 58 63 2 70 32 84 92 90 58"/></svg><svg class="ui-rt-t" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M50 8C90 14 80 26 50 30S10 44 50 51 90 66 50 72 20 86 50 93"/></svg>
      <ol>${ws.map((w, i) => { const t = w.available ? 'button' : 'div', full = (w.areasFound ?? 0) >= (w.areasTotal || 1);
        return `<li style="--i:${i}"><${t} class="ui-stop" ${w.available ? `type="button" data-world="${esc(w.id)}"` : 'aria-disabled="true"'}><span class="ui-isle">${landmark(i)}</span><span class="ui-stx"><b><i>${w.n ?? i + 1}</i>${esc(w.name)}</b><small>${esc(w.desc)}</small>${w.available ? `<em class="ui-go">${icon(full ? 'check' : 'play', 18)}Masuk<u>${Math.round(w.percent || 0)}% siap</u></em>` : `<em class="ui-wip">${icon('tools', 18)}Sedang dibina</em>`}</span></${t}></li>`; }).join('')}</ol></div>`;
    } },
    backpack: { title: 'Backpack', ic: 'backpack', draw(b) {
      const it = progress.items(), bd = progress.badges(), seen = jungle().areas || [];
      const cell = (ic, name, desc, on, n) => `<li class="${on ? '' : 'off'}"><span class="ui-slot">${icon(ic, 46)}${n > 1 ? `<b>${n}</b>` : ''}</span><div><h4>${esc(name)}</h4><p>${esc(desc)}</p></div></li>`;
      const got = it.filter((o) => o.owned), body = {
        items: () => (got.length ? '' : '<p class="ui-lead">Backpack masih kosong. Kutip apa yang berkilat di sepanjang denai.</p>') + `<ul class="ui-grid">${[...got, ...it.filter((o) => !o.owned)].map((o) => cell(itemIcon(o), o.name, o.owned || o.unknown ? o.desc : 'Belum ditemui.', o.owned, o.count)).join('')}</ul>`,
        badges: () => `<ul class="ui-grid">${bd.map((o) => cell(o.done ? 'medal' : 'lock', o.name, o.desc, o.done)).join('')}</ul>`,
        areas: () => `<p class="ui-lead">Mystery Jungle: ${seen.length} daripada ${L.AREAS.length} kawasan ditemui.</p><ul class="ui-grid ui-slim">${L.AREAS.map((a) => { const f = seen.includes(a.id); return cell(f ? 'area' : 'lock', f ? a.name : a.secret ? 'Kawasan rahsia' : 'Belum ditemui', f ? (a.secret ? 'Kawasan rahsia ditemui.' : 'Sudah diteroka.') : 'Terus meneroka untuk menandakannya.', f); }).join('')}</ul>`,
      };
      b.innerHTML = tabs([['items', `Barang ${got.length}/${it.length}`], ['badges', `Badge ${bd.filter((o) => o.done).length}/${bd.length}`], ['areas', 'Kawasan']], bagTab) + `<div role="tabpanel" aria-labelledby="ui-t-${bagTab}">${body[bagTab]()}</div>`;
    } },
    missions: { title: 'Mission Log', ic: 'missions', draw(b) {
      const ms = progress.missions('jungle'), cur = progress.current('jungle'), of = (k) => ms.filter((m) => m.kind === k), sec = (t, l) => `<section><h3>${t}<small>${l.filter((m) => m.done).length}/${l.length} selesai</small></h3><ol>${l.map((m) => mission(m, cur)).join('')}</ol></section>`;
      b.innerHTML = `<div class="ui-log">${sec('Misi utama', of('main'))}${sec('Misi sampingan', of('side'))}</div>`;
    } },
    howto: { title: 'How to Play', ic: 'help', draw(b) {
      const K = (...k) => k.map((x) => `<kbd>${x}</kbd>`).join(''), row = (a, t) => `<div><dt>${a}</dt><dd>${t}</dd></div>`;
      const desk = [[K('W', 'A', 'S', 'D'), 'Berjalan'], [K('Shift'), 'Tahan untuk berlari'], [K('Space'), 'Lompat'], [K('E'), 'Ambil, baca dan buka'], ['Seret tetikus', 'Pusingkan kamera'], [K('Q'), 'Letak papan yang dibawa'], [K('B') + K('M') + K('L'), 'Backpack, Mission Log, peta'], [K('Esc'), 'Pause']];
      const tch = [['<i class="ui-h-stick"></i>', 'Letak ibu jari di sebelah kiri dan tolak untuk berjalan. Tolak sampai tepi untuk berlari.'], ['<i class="ui-h-look"></i>', 'Seret di sebelah kanan untuk memusingkan kamera.'], [icon('jump', 38), 'Lompat'], [icon('hand', 38), 'Muncul apabila ada sesuatu untuk diambil, dibaca atau dibuka.']];
      b.innerHTML = `<div class="ui-how"><section><h3>Kawalan</h3><dl class="${isTouch() ? 'ui-ht' : ''}">${(isTouch() ? tch : desk).map((r) => row(...r)).join('')}</dl></section>
      <section><h3>Meneroka hutan</h3><ul class="ui-tips"><li>${icon('coin', 30)}<p>Ikut jejak syiling. Jejak itu selalu menuju ke tempat menarik.</p></li><li>${icon('tiles', 30)}<p>Nombor pada papan, batu dan pintu ialah petunjuk. Cari polanya sebelum melangkah.</p></li><li>${icon('climb', 30)}<p>Sulur di dinding boleh dipanjat. Hadap sulur dan terus bergerak ke depan.</p></li><li>${icon('restart', 30)}<p>Tersilap? Cuba semula seberapa banyak kali. Tiada nyawa yang hilang.</p></li><li>${icon('journal', 30)}<p>Kemajuan disimpan sendiri dalam peranti ini.</p></li></ul></section></div>`;
    } },
    pause: { title: 'Pause', ic: 'pause', draw(b) {
      const w = (a, t, ic, c = '') => `<button type="button" class="ui-row ${c}" data-a="${a}">${icon(ic, 26)}<span>${t}</span></button>`;
      b.innerHTML = `<div class="ui-pause">${w('close', 'Sambung meneroka', 'play', 'ui-gold')}${w('missions', 'Mission Log', 'missions')}${w('backpack', 'Backpack', 'backpack')}${w('map', 'Peta', 'map')}${w('howto', 'How to Play', 'help')}${w('mute', '', 'sound')}${w('quality', '', 'quality')}${w('askRestart', 'Mula semula', 'restart')}${w('menu', 'Menu utama', 'home')}</div>`;
      syncToggles();
    } },
    map: { title: 'Peta hutan', ic: 'map', draw(b) {
      paper ||= terrain(PAPER);
      const V = 78, seen = jungle().areas || [], P = (v) => ((v + V) / (2 * V) * 100).toFixed(1) + '%', at = (x, z) => `left:${P(x)};top:${P(z)}`;
      const pos = map && { x: clamp(map.x, -V, V), z: clamp(map.z, -V, V) };
      b.innerHTML = `<div class="ui-map"><div class="ui-chart"><canvas width="${V * 6}" height="${V * 6}" role="img" aria-label="Peta hutan"></canvas>
      ${L.AREAS.map((a) => { const f = seen.includes(a.id); return !f && a.secret ? '' : `<span class="ui-pin ${f ? '' : 'q'} ${a.x > 40 ? 'e' : a.x < -30 ? 'w' : ''} ${a.id === 'sanctum' || a.id === 'gully' ? 'up' : ''} ${a.id === 'gully' || a.id === 'temple' ? 'wd' : ''}" style="${at(a.x, a.z)}">${f ? `<i></i><b>${esc(a.name)}</b>` : '?'}</span>`; }).join('')}
      ${map?.chestVisible ? `<span class="ui-x" style="${at(L.CHEST.x, L.CHEST.z)}">${icon('close', 30)}</span>` : ''}${map?.target ? `<span class="ui-tgt" style="${at(clamp(map.target.x, -V, V), clamp(map.target.z, -V, V))}">${icon('flag', 28)}</span>` : ''}
      ${pos ? `<span class="ui-you" style="${at(pos.x, pos.z)}"><svg width="30" height="30" viewBox="-15 -15 30 30" style="transform:rotate(${(Math.PI - map.yaw).toFixed(2)}rad)"><path d="M0-11 8 9 0 5-8 9z" fill="#f0603f" stroke="#14231f" stroke-width="3" stroke-linejoin="round"/></svg></span>` : ''}</div>
      <div class="ui-key"><p><svg width="24" height="24" viewBox="-15 -15 30 30"><path d="M0-11 8 9 0 5-8 9z" fill="#f0603f" stroke="#14231f" stroke-width="3"/></svg>Anda di sini</p><p>${icon('flag', 24)}Misi semasa</p><p><b class="ui-q">?</b>Belum diteroka</p>${map?.chestVisible ? `<p>${icon('close', 24, 'ui-red')}Harta tertanam</p>` : ''}<p class="ui-cnt"><strong>${seen.length}/${L.AREAS.length}</strong> kawasan ditemui</p></div></div>`;
      const cv = $('canvas', b), g = cv.getContext('2d'); g.setTransform(3, 0, 0, 3, V * 3, V * 3); g.drawImage(paper, -HALF, -HALF, L.SIZE, L.SIZE); paper.bridge(g, jungle().planks || []);
      // kabut kertas di kawasan yang belum dijumpai
      for (const a of L.AREAS) if (!a.secret && !seen.includes(a.id)) { const q = g.createRadialGradient(a.x, a.z, a.r * .5, a.x, a.z, a.r * 1.7); q.addColorStop(0, 'rgba(243,220,171,1)'); q.addColorStop(1, 'rgba(243,220,171,0)'); g.fillStyle = q; g.fillRect(a.x - 20, a.z - 20, 40, 40); }
      for (const p of listP(map?.planks)) { g.fillStyle = '#4a3520'; g.fillRect(p.x - 2.4, p.z - 1.6, 4.8, 3.2); g.fillStyle = '#d39a55'; g.fillRect(p.x - 1.7, p.z - .9, 3.4, 1.8); }
    } },
    ending: { title: 'Mata Rimba ditemui', ic: 'artifact', draw(b, s = {}) {
      const j = jungle(), ms = progress.missions('jungle'), side = ms.filter((m) => m.kind === 'side'), t = s.time ?? s.seconds;
      const rows = Array.isArray(s) ? s : s.rows || [['coin', 'Syiling', s.coins ?? progress.state.coins], ['crystal', 'Kristal tenaga', `${(j.crystals || []).length}/${L.CRYSTALS.length}`], ['area', 'Kawasan', `${(j.areas || []).length}/${L.AREAS.length}`], ['missions', 'Misi sampingan', `${side.filter((m) => m.done).length}/${side.length}`], ...(Number.isFinite(t) ? [['compass', 'Masa', `${Math.floor(t / 60)} min ${Math.floor(t % 60)} s`]] : [])];
      const left = side.filter((m) => !m.done);
      b.innerHTML = `<div class="ui-end"><div class="ui-idol">${icon('artifact', 132)}</div><div><p class="ui-lead">Artifak pertama Lost World kini di dalam backpack anda. ${left.length ? `Hutan ini masih menyimpan ${left.length} misi sampingan.` : 'Semua rahsia hutan ini sudah terbongkar.'}</p>
      <dl>${rows.map((r) => { const [ic, l, v] = Array.isArray(r) ? r : [r.icon || 'star', r.label, r.value]; return `<div>${icon(ic, 28)}<dt>${esc(l)}</dt><dd>${esc(v)}</dd></div>`; }).join('')}</dl>
      <div class="ui-acts"><button type="button" class="ui-row ui-gold" data-a="close">${icon('compass', 26)}<span>Terus meneroka</span></button><button type="button" class="ui-row" data-a="worlds">${icon('map', 26)}<span>World Selection</span></button><button type="button" class="ui-row" data-a="menu">${icon('home', 26)}<span>Menu utama</span></button></div></div></div>`;
    } },
    confirm: { title: 'Mula semula?', ic: 'restart', draw(b) {
      b.innerHTML = `<p class="ui-lead">Pengembaraan yang disimpan akan dipadam: syiling, kristal, badge dan semua misi. Tindakan ini tidak boleh dibatalkan.</p><div class="ui-acts"><button type="button" class="ui-row" data-a="close" data-focus>${icon('back', 26)}<span>Kekalkan yang lama</span></button><button type="button" class="ui-row ui-danger" data-a="restart">${icon('restart', 26)}<span>Padam dan mula semula</span></button></div>`;
    } },
  };
  PANELS.collection = { ...PANELS.backpack, title: 'Collection' };

  function emitFlow(ev, d) { emitting = true; try { bus.emit(ev, d); } finally { emitting = false; } }
  function paint(focus = true) {
    const top = stack[stack.length - 1], y = focus ? 0 : $('.ui-body', host)?.scrollTop || 0; host.innerHTML = '';
    menu.inert = hud.inert = !!top; ui.classList.toggle('ui-has-panel', !!top); syncLayer();
    if (!top) return;
    const d = PANELS[top.name], v = document.createElement('div'); v.className = 'ui-veil';
    v.innerHTML = `<section class="ui-panel ui-p-${top.name}${focus ? '' : ' ui-still'}" role="dialog" aria-modal="true" aria-labelledby="ui-pt"><header>${plank('')}${icon(d.ic, 30)}<h2 id="ui-pt" tabindex="-1">${d.title}</h2><button type="button" class="ui-x-btn" data-a="close" aria-label="${stack.length > 1 ? 'Kembali' : 'Tutup'}">${icon(stack.length > 1 ? 'back' : 'close', 24)}</button></header><div class="ui-body"></div></section>`;
    host.append(v); d.draw($('.ui-body', v), top.data); if (y) $('.ui-body', v).scrollTop = y;
    v.addEventListener('pointerdown', (e) => { if (e.target === v) v.downHere = true; });
    v.addEventListener('click', (e) => { if (e.target === v && v.downHere && top.name !== 'ending') closePanel(); v.downHere = false; });
    if (focus) ($('[data-focus]', v) || $('#ui-pt', v)).focus({ preventScroll: true });
  }
  const syncLayer = () => document.documentElement.classList.toggle('ui-off', screen !== 'hud' || !!stack.length); // sorok joystick di luar permainan
  function openPanel(name, data) {
    if (!PANELS[name] || emitting) return; // panggilan balik daripada 'pause' tidak mengganti panel yang baru dibuka
    const first = !stack.length, i = stack.findIndex((s) => s.name === name);
    if (first) lastFocus = document.activeElement;
    if (i >= 0) stack.length = i;
    stack.push({ name, data }); paint();
    if (first && screen === 'hud') emitFlow('pause', { panel: name });
  }
  function closeAll(silent) { const had = stack.length; stack = []; paint(); if (had) { if (lastFocus?.isConnected && screen === 'menu') lastFocus.focus({ preventScroll: true }); else document.activeElement?.blur?.(); if (!silent && screen === 'hud') bus.emit('resume'); } }
  function closePanel() { if (stack.length > 1) { stack.pop(); paint(); } else closeAll(); }

  // ================= Klik dan papan kekunci =================
  function act(a) {
    switch (a) {
      case 'play': return progress.hasSave() ? openPanel('confirm') : bus.emit('play');
      case 'continue': return bus.emit('continue');
      case 'askRestart': return openPanel('confirm');
      case 'restart': closeAll(true); return bus.emit('restart');
      case 'menu': closeAll(true); return bus.emit('menu');
      case 'close': return closePanel();
      case 'mute': muted = !muted; syncToggles(); return bus.emit('mute', { muted });
      case 'quality': quality = { auto: 'high', high: 'low', low: 'auto' }[quality] || 'auto'; syncToggles(); return bus.emit('quality', { quality });
      case 'drop': return bus.emit('drop');
      default: return openPanel(a);
    }
  }
  // Pelayar tidak menghantar 'click' untuk jari kedua: butang HUD mesti tetap berfungsi semasa joystick ditahan.
  let tap2 = null, tapAt = -1e9;
  hud.addEventListener('pointerdown', (e) => { if (e.pointerType === 'touch' && !e.isPrimary) tap2 = { id: e.pointerId, b: e.target.closest('[data-a]') }; });
  hud.addEventListener('pointerup', (e) => { if (tap2?.id !== e.pointerId) return; const { b } = tap2; tap2 = null; if (b?.contains(document.elementFromPoint(e.clientX, e.clientY))) { tapAt = performance.now(); act(b.dataset.a); } });
  ui.addEventListener('click', (e) => {
    const b = e.target.closest('[data-a],[data-world],[data-tab]'); if (!b || b.disabled || (e.detail && performance.now() - tapAt < 350)) return;
    if (hud.contains(b)) b.blur(); // supaya Space terus menjadi lompat
    if (b.dataset.tab) { bagTab = b.dataset.tab; paint(false); $(`#ui-t-${bagTab}`)?.focus(); } else if (b.dataset.world) { closeAll(true); bus.emit('world', { id: b.dataset.world }); } else act(b.dataset.a);
  });
  const HOT = { KeyB: ['backpack', 'collection'], KeyM: ['missions'], KeyL: ['map'], KeyP: ['pause'] };
  addEventListener('keydown', (e) => { // fasa tangkap: berjalan sebelum input.js
    const top = stack[stack.length - 1]; if (!top) return;
    if (e.code === 'Escape' || HOT[e.code]?.includes(top.name)) { e.preventDefault(); e.stopImmediatePropagation(); closePanel(); return; }
    if (e.key === 'Tab') {
      const f = [...host.querySelectorAll('button:not([disabled]):not([tabindex="-1"]),a[href]')], i = f.indexOf(document.activeElement);
      e.preventDefault(); if (f.length) f[(i < 0 ? (e.shiftKey ? f.length - 1 : 0) : i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
    } else if (/^Arrow(Left|Right)$/.test(e.code) && document.activeElement?.dataset.tab) {
      const t = [...host.querySelectorAll('[data-tab]')]; e.preventDefault(); t[(t.indexOf(document.activeElement) + (e.code === 'ArrowRight' ? 1 : -1) + t.length) % t.length].click();
    } else if (/^Arrow(Up|Down)$/.test(e.code)) { e.preventDefault(); $('.ui-body', host)?.scrollBy({ top: e.code === 'ArrowDown' ? 80 : -80 }); }
  }, true);
  menu.addEventListener('keydown', (e) => { if (!/^Arrow(Up|Down)$/.test(e.code)) return; const f = [...menu.querySelectorAll('.ui-sign:not([disabled])')], i = f.indexOf(document.activeElement); e.preventDefault(); f[(i + (e.code === 'ArrowDown' ? 1 : -1) + f.length) % f.length].focus(); });

  // ================= HUD =================
  let shown = {}, gain = 0, gainT, subT, banT, bq = [], fadeN = 0;
  const later = (f, ms) => { let t = performance.now(); const id = setInterval(() => { const n = performance.now(); if (!stack.length) ms -= Math.min(n - t, 500); t = n; if (ms <= 0) { clearInterval(id); f(); } }, 100); return id; }; // masa membaca berhenti semasa panel terbuka
  const pop = (el) => { el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop'); };
  const setN = (sel, key, v) => { const el = $(sel); if (shown[key] === v) return; $('b', el).textContent = v; if (shown[key] !== undefined) pop(el); shown[key] = v; };
  function setMission(m) {
    const q = $('.ui-quest'); q.hidden = !m; if (!m) { shown.mis = null; return; }
    const goal = m.goal || 1; $('b', q).textContent = m.title; $('small', q).textContent = goal > 1 ? `${m.progress} daripada ${goal}` : ''; q.setAttribute('aria-label', `Misi semasa: ${m.title}. Buka Mission Log`);
    if (shown.mis !== undefined && shown.mis !== m.id) pop(q); shown.mis = m.id;
  }
  function refresh() {
    const l = progress.level(); $('.ui-lv b').textContent = l.level; $('.ui-xp i').style.width = pct(l.into, l.need) + '%'; $('.ui-xp span').textContent = `${l.into}/${l.need} XP`; $('.ui-xp').setAttribute('aria-label', `Level ${l.level}, ${l.title || ''}. ${l.into} daripada ${l.need} XP`);
    setN('.ui-n-coin', 'coin', progress.state.coins || 0); setN('.ui-n-cry', 'cry', `${(jungle().crystals || []).length}/${L.CRYSTALS.length}`);
    setMission(progress.current('jungle'));
    if (screen === 'menu' && !stack.length) renderMenu();
    if (stack.length) paint(false);
  }
  const KIND = { level: ['level', 'Naik level'], mission: ['flag', 'Misi selesai'], badge: ['medal', 'Badge baharu'], area: ['area', 'Kawasan ditemui'], item: ['star', 'Barang baharu'] };
  function toast(r) {
    if (!r) return; if (Array.isArray(r)) return r.forEach(toast);
    if (r.kind === 'xp') { const n = r.amount ?? r.xp ?? r.n ?? parseInt(String(r.title || r.text || '').replace(/[^\d]/g, ''), 10); if (!n) return; gain += n; const g = $('.ui-gain'); g.textContent = `+${gain} XP`; pop(g); clearTimeout(gainT); gainT = setTimeout(() => { gain = 0; g.classList.remove('pop'); }, 1800); return; }
    if (r.kind === 'coins') return refreshCoins();
    const [ic, head] = KIND[r.kind] || ['star', ''], box = $('.ui-toasts'), t = document.createElement('div'); t.className = `ui-toast k-${esc(r.kind || 'info')}`;
    t.innerHTML = `${icon(r.icon || (r.kind === 'item' ? itemIcon({ id: r.id || r.title, kind: '' }) : ic), 32)}<div><b>${esc(r.title || head)}</b>${r.text ? `<small>${esc(r.text)}</small>` : r.title && head ? `<small>${head}</small>` : ''}</div>`;
    box.append(t); const max = innerWidth < 700 ? ($('.ui-carry').hidden ? 2 : 1) : innerHeight < 480 ? 2 : 3; while (box.children.length > max) box.firstChild.remove();
    later(() => { t.classList.add('out'); setTimeout(() => t.remove(), 260); }, 4200);
  }
  const refreshCoins = () => setN('.ui-n-coin', 'coin', progress.state.coins || 0);
  function nextBanner() { const b = $('.ui-banner'); if (banT || !bq.length) return; const [t, s] = bq.shift(); b.innerHTML = `<b>${esc(t)}</b>${s ? `<span>${esc(s)}</span>` : ''}`; b.classList.add('on'); banT = later(() => { b.classList.remove('on'); banT = setTimeout(() => { banT = 0; nextBanner(); }, 350); }, 2900); }

  const api = {
    get screen() { return screen; }, get panelOpen() { return stack[stack.length - 1]?.name || null; },
    on: bus.on,
    showMenu() { screen = 'menu'; stack = []; paint(); hud.hidden = true; renderMenu(); menu.hidden = false; },
    hideMenu() { menu.hidden = true; if (screen === 'menu') { screen = 'none'; stack = []; paint(); } },
    showHUD(b) { hud.hidden = !b; if (b) { menu.hidden = true; screen = 'hud'; shown = {}; refresh(); drawMini(); } else if (screen === 'hud') screen = 'none'; syncLayer(); },
    setPrompt(p) { const e = $('.ui-prompt'), k = p ? `${p.icon}|${p.label}` : ''; if (e.dataset.k === k) return; e.dataset.k = k; e.hidden = !p; if (p) e.innerHTML = `<kbd>E</kbd>${icon(p.icon || 'hand', 28)}<span>${esc(p.label)}</span>`; },
    toast,
    banner(t, s) { bq.push([t, s]); if (bq.length > 3) bq.shift(); nextBanner(); },
    subtitle(t, sec = 5) { const s = $('.ui-sub'); clearTimeout(subT); s.hidden = !t; s.textContent = t || ''; if (t) { pop(s); subT = later(() => { s.hidden = true; }, sec * 1000); } },
    setMission, refresh,
    updateMap(m) { map = map ? Object.assign(map, m) : { x: 0, z: 0, yaw: Math.PI, ...m }; const n = performance.now(); if (n - mapT < 45) return; mapT = n; drawMini(); },
    setCarry(l) { const c = $('.ui-carry'); c.hidden = !l; $('b', c).textContent = l || ''; },
    setFps(n) { const f = $('.ui-fps'); f.hidden = n == null; if (n != null) f.textContent = `${Math.round(n)} fps`; },
    fade(cb) { const f = $('.ui-fade'), id = ++fadeN; f.classList.add('on'); return new Promise((ok) => setTimeout(async () => { try { await cb?.(); } finally { setTimeout(() => { if (id === fadeN) f.classList.remove('on'); ok(); }, 80); } }, 340)); },
    openPanel, closePanel,
    showEnding(s) { stack = []; openPanel('ending', s); },
  };
  return api;
}
