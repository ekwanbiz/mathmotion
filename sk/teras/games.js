'use strict';
/* =================== TerokaMath SK · ENJIN GAMES ===================
   Empat game yang sama dengan bab SMK: Cabaran 60 Saat, Pertandingan Kumpulan, Siapa Nak Jawab?, Roda Nama.
   Soalan diambil daripada bank Latihan bab itu (latihan.js), dijadikan soalan pilihan. Bab tidak perlu fail tambahan. */
(() => {
  const { R, kocok, bank, buatS, jenis, templat, ruang, nb, teks, bersihkan, muat } = latihanAlat;
  const KUNCI = 'terokamath-sk-game', bab = location.pathname.split('/').filter(Boolean).pop() || 'bab';
  const simpan = () => { try { localStorage.setItem(KUNCI, JSON.stringify(S)); } catch (e) {} };
  let S = {}; try { S = JSON.parse(localStorage.getItem(KUNCI)) || {}; } catch (e) {}
  S = { rekod: {}, n: 4, soalan: 10, masa: 30, siapa: 10, ...S };
  const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const KPL = [['Merah', '#E0384C'], ['Biru', '#1F7FD6'], ['Hijau', '#2E9B45'], ['Kuning', '#C98A00'], ['Ungu', '#7C3AED'], ['Oren', '#E8590C']];
  const GAME = [['60', '60', 'MURID MAIN SENDIRI', 'Cabaran 60 Saat', 'Jawab seberapa banyak soalan dalam 60 saat. 3 nyawa, combo dan rekod terbaik.', '#0284C7'],
    ['kumpulan', 'K', 'KUMPULAN', 'Pertandingan Kumpulan', '2 hingga 6 kumpulan berlawan. Cikgu beri markah kepada kumpulan yang betul.', '#C2410C'],
    ['siapa', '?', 'SELURUH KELAS', 'Siapa Nak Jawab?', 'Murid angkat tangan, cikgu pilih siapa jawab, kemudian tunjuk jawapan.', '#7C3AED'],
    ['roda', '◎', 'PILIH RAWAK', 'Roda Nama', 'Taip nama murid ke dalam roda. Putar untuk pilih seorang secara rawak.', '#BE185D']];

  /* ---------- soalan ---------- */
  // Pengganggu bagi jawapan nombor: ubah angka yang bermakna sahaja (40 000 jadi 30 000, bukan 39 999)
  function sesat(a) {
    const s = bersihkan(a), dp = (s.split('.')[1] || '').length, z = Number(s) ? s.replace('.', '').match(/0*$/)[0].length : 0, m = Number(s.replace('.', '').replace(/0+$/, '')) || 0, w = String(m).length;
    const tulis = n => { const t = String(n * 10 ** z).padStart(/^0\d/.test(s) && !dp ? s.length : dp + 1, '0'); return dp ? t.slice(0, -dp) + '.' + t.slice(-dp) : t; };
    const h = [m + 1, m - 1]; if (w === 1) h.push(m + 2, m - 2, m + 3); else { h.push(m + 10, m - 10, m + 2, Number(String(m).split('').reverse().join('')), m - 2); if (w > 2) h.push(m + 100, m - 100); }
    const o = [...new Set(h)].filter(n => n > 0 && n !== m).map(tulis); return [...kocok(o.slice(0, 4)).slice(0, 2), ...kocok(o.slice(2))].filter((x, i, u) => u.indexOf(x) === i).slice(0, 3);
  }
  function tukar(x) {
    const j = jenis(x);
    if (j === 'pilih') { const o = x.tetap ? x.tetap : kocok([x.a, ...x.p]); return { q: x.q, g: x.g, lebar: x.lebar, w: x.w, o, b: o.indexOf(x.a) }; }
    if (j !== 'isi') return null;
    const A = [].concat(x.a).map(String);
    if (A.length > 1) { // beberapa petak: setiap pilihan ialah jawapan penuh, satu petak diubah
      const t = v => templat(x, i => ruang(v[i])); if (A.length > 3 || teks(t(A)).length > 44) return null;
      const h = kocok(A.flatMap((a, i) => sesat(a).filter(n => !(i && +a < 60 && +n > 59 && /minit|saat|:/.test(x.f)) && !(!i && +a < 25 && +n > 24 && /:/.test(x.f))).map(n => A.map((b, k) => k === i ? n : b)))), [p, s] = A.map(Number).sort((a, b) => a - b);
      if (A.length === 2 && A[0] !== A[1] && !/[a-z]{3}/i.test(teks(x.f)) && (/^\(/.test(x.f.trim()) || p * 4 >= s)) h.unshift([A[1], A[0]]); // terbalik: silap biasa bagi koordinat, nisbah, pecahan
      const o = [...new Set([t(A), ...h.map(t)])].slice(0, 4), u = kocok(o); return o.length < 4 ? null : { q: x.q, g: x.g, lebar: x.lebar, w: x.w, o: u, b: u.indexOf(o[0]), penuh: true };
    }
    const a = String([].concat(x.a)[0]), o = kocok([a, ...sesat(a)]); if (o.length < 4) return null;
    return { q: x.q, sb: x.f && x.f.trim() !== '{0}' ? templat(x, () => '<span class="lt-kt kini">?</span>') : '', g: x.g, lebar: x.lebar, w: x.w, o: o.map(ruang), b: o.indexOf(a) };
  }
  const guna = {}; let akhir = '';
  function ambilSoalan(aras, subs) {
    const T = []; subs.forEach(i => bank()[i][aras].forEach((t, k) => T.push([`${i}${aras}${k}`, t])));
    const u = kocok(T).sort((a, b) => (guna[a[0]] || 0) - (guna[b[0]] || 0));
    for (const [id, t] of u) { const s = tukar(buatS(t)); if (!s) { guna[id] = 1e9; continue; } if (id === akhir && u.length > 1) continue; guna[id] = (guna[id] || 0) + 1; akhir = id; return { ...s, aras, id }; }
    return ambilSoalan(aras === 'k' ? 's' : 'm', subs); // aras ini tiada soalan yang sesuai
  }
  const aras = (i, n) => i < n * .35 ? 'm' : i < n * .7 ? 's' : 'k';

  /* ---------- keadaan ---------- */
  let G = null; const topik = {}; // topik[game]: subtopik dipilih
  const tpk = g => topik[g] || SUB.map((_, i) => i);
  const hidup = g => G === g && mkMod === g.mod;
  function tamatJam() { if (G && G.jam) clearInterval(G.jam); }
  addEventListener('resize', () => { if (G) muat(); });

  /* ---------- halaman tetapan (rupa sama dengan tab) ---------- */
  mkISI.games = () => `<div class="mk-grid gm-pl">${GAME.map(([, ic, tag, nm, d, c]) => `<button type="button" class="mk-kad" style="--c:${c}"><span class="mk-no">${ic}</span><span class="gm-tag">${tag}</span><b class="mk-nm">${nm}</b><span class="gm-d">${d}</span><span class="gm-go">Pilih</span></button>`).join('')}</div>`;
  function laman(k, isi) {
    tamatJam(); G = null; menu('games'); const [, , tag, nm, , c] = GAME.find(g => g[0] === k), I = mkM.querySelector('.mk-isi');
    I.style.setProperty('--c', c); I.innerHTML = `<div><button type="button" class="gm-b" id="gm-blk">${mkIkon('<path d="M15 5l-7 7 7 7"/>', 20)}Pilih game</button></div><p class="mk-eb gm-w">${tag}</p><div class="gm-tj"><h1>${nm}</h1>${k === 'roda' ? '' : '<button type="button" class="gm-b u" id="gm-mula">Mula</button>'}</div>${isi}`;
    I.querySelector('#gm-blk').onclick = () => { tamatJam(); G = null; menu('games'); }; return I;
  }
  const pilihan = (nm, kunci, nilai) => `<h2>${nm}</h2><div class="gm-op">${nilai.map(([v, t]) => `<button type="button" data-k="${kunci}" data-v="${v}" aria-pressed="${S[kunci] === v}">${t}</button>`).join('')}</div>`;
  const senaraiTopik = g => `<h2>Subtopik</h2><div class="gm-tp">${SUB.map((s, i) => `<label><input type="checkbox" data-t="${i}"${tpk(g).includes(i) ? ' checked' : ''}><span>${i + 1}. ${s.nama}</span></label>`).join('')}</div>`;
  function ikat(I, g, semula, mula) {
    I.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { S[b.dataset.k] = +b.dataset.v; simpan(); if (b.dataset.k === 'n') semula(); else I.querySelectorAll(`[data-k="${b.dataset.k}"]`).forEach(e => e.setAttribute('aria-pressed', e === b)); });
    const go = I.querySelector('#gm-mula');
    I.querySelectorAll('[data-t]').forEach(c => c.onchange = () => { topik[g] = [...I.querySelectorAll('[data-t]')].filter(e => e.checked).map(e => +e.dataset.t); if (go) go.disabled = !topik[g].length; });
    if (go) { go.disabled = !tpk(g).length; go.onclick = mula; }
  }
  const tetapan = {
    60: () => ikat(laman('60', `<div class="gm-kt"><section><ul class="gm-at"><li>Masa <b>60 saat</b>. Pilih jawapan yang betul.</li><li>Ada <b>3 nyawa</b>. Jawapan salah menolak satu nyawa.</li><li>Betul berturut-turut untuk <b>combo</b>: markah berganda hingga ×5.</li><li>Rekod bab ini: <b>${S.rekod[bab] || 0}</b></li></ul></section><section>${senaraiTopik('60')}</section></div>`), '60', null, main60),
    kumpulan: () => { const I = laman('kumpulan', `<div class="gm-kt"><section>${pilihan('Bilangan kumpulan', 'n', [2, 3, 4, 5, 6].map(v => [v, v]))}<h2>Nama kumpulan</h2><div class="gm-nm">${KPL.slice(0, S.n).map(([n, c], i) => `<label style="--k:${c}"><i></i><input type="text" data-n="${i}" maxlength="16" value="${esc((S.nama || [])[i] || n)}" aria-label="Nama kumpulan ${i + 1}"></label>`).join('')}</div></section><section>${pilihan('Bilangan soalan', 'soalan', [5, 10, 15, 20].map(v => [v, v]))}${pilihan('Masa setiap soalan', 'masa', [[15, '15 s'], [30, '30 s'], [60, '60 s'], [0, 'Tanpa']])}${senaraiTopik('kumpulan')}</section></div>`);
      I.querySelectorAll('[data-n]').forEach(e => e.oninput = () => { S.nama = S.nama || []; S.nama[e.dataset.n] = e.value.trim(); simpan(); }); ikat(I, 'kumpulan', tetapan.kumpulan, mainKumpulan); },
    siapa: () => ikat(laman('siapa', `<div class="gm-kt"><section>${pilihan('Bilangan soalan', 'siapa', [5, 10, 15, 20].map(v => [v, v]))}<p>Soalan disusun dari mudah ke sukar. Tiada had masa.</p></section><section>${senaraiTopik('siapa')}</section></div>`), 'siapa', null, mainSiapa),
    roda: () => laman2()
  };
  mkMula.games = i => tetapan[GAME[i][0]]();

  /* ---------- pentas soalan ---------- */
  function mula(g) { tamatJam(); G = g; g.mod = mkMod = { depan: () => g.depan && g.depan(), balik: () => g.balik && g.balik(), ulang() {}, rumah: () => g.keluar() }; }
  function butang(b, t, bMati, tMati) { const B = $('#blk'), T = $('#trs'); B.textContent = b || ''; B.hidden = !b; B.disabled = !!bMati; T.textContent = t || ''; T.hidden = !t; T.disabled = !!tMati; T.classList.remove('lagi'); }
  function kepala(sp, bar) { $('#nm').textContent = G.tajuk; $('#sp').textContent = sp; $('.laluan i').style.width = bar * 100 + '%'; $('#rumah').setAttribute('aria-label', 'Tamat'); }
  function pentas(html, w) { const m = mkMod; bersih(w); mkMod = m; document.body.classList.remove('menu'); document.body.classList.add('gm'); P.innerHTML = html; }
  function lukis(x, hud, boleh) {
    pentas(`<div class="lt gm-s${x.g ? x.lebar ? ' lbr' : ' dgn' : ''}"><div class="lt-kpl">${hud}</div>${x.g ? `<div class="lt-g">${x.g}</div>` : ''}<div class="lt-kn"><div class="lt-q">${nb(x.q)}</div>${x.sb ? `<div class="lt-is">${x.sb}</div>` : ''}<div class="lt-j"></div></div></div>`, SUB[+x.id.match(/^\d+/)[0]].w);
    const pj = Math.max(...x.o.map(t => teks(t).length)), J = P.querySelector('.lt-j'), e = boleh ? 'button type="button"' : 'div';
    J.innerHTML = `<div class="lt-pl${pj > 16 ? ' pj' : ''}${x.penuh ? ' ph' : ''}">${x.o.map((t, i) => `<${e} class="kad${pj > 7 ? ' kata' : ''}" data-i="${i}"${i === x.b ? ' data-ok="1"' : ''}><i class="gm-h">${'ABCDEF'[i]}</i><span>${nb(t)}</span></${e.split(' ')[0]}>`).join('')}</div>`; muat();
  }
  function tunjuk(x, kerja = true) {
    P.querySelectorAll('.lt-pl .kad').forEach((b, i) => { b.classList.add(i === x.b ? 'ok' : 'gm-m'); if (b.tagName === 'BUTTON') b.disabled = true; });
    const s = P.querySelector('.lt-is'); if (s) s.innerHTML = s.innerHTML.replace(/<span class="lt-kt kini">\?<\/span>/, `<b class="gm-jw">${nb(x.o[x.b])}</b>`);
    if (kerja && x.w) P.querySelector('.lt-j').insertAdjacentHTML('beforeend', `<div class="lt-lk">${[].concat(x.w).map(w => `<div>${nb(w)}</div>`).join('')}</div>`);
    muat(); const l = P.querySelector('.lt'); if (l.dataset.z < .72 && P.querySelector('.lt-lk')) { P.querySelector('.lt-lk').remove(); muat(); } // terlalu padat: jawapan sahaja
  }
  const keTetapan = k => () => { tetapan[k](); };
  const tamatHTML = (atas, isi) => `<p class="tj">${atas}</p>${isi}<div class="baris"><button type="button" class="bt u" id="gm-lagi">Main lagi</button><button type="button" class="bt" id="gm-set">Tukar tetapan</button><button type="button" class="bt" id="gm-lain">Game lain</button></div>`;
  function ikatTamat(k, lagi) { $('#gm-lagi').onclick = lagi; $('#gm-set').onclick = keTetapan(k); $('#gm-lain').onclick = () => { G = null; menu('games'); }; }

  /* ---------- Cabaran 60 Saat ---------- */
  const HATI = p => `<svg width="38" height="38" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21S3 14.5 3 8.6A4.8 4.8 0 0 1 12 6a4.8 4.8 0 0 1 9 2.6C21 14.5 12 21 12 21z" fill="${p ? '#E0384C' : '#ffffff80'}" stroke="${p ? '#A81F31' : '#23304A66'}" stroke-width="1.6"/></svg>`;
  function main60() {
    const g = { tajuk: 'Cabaran 60 Saat', baki: 60000, nyawa: 3, combo: 0, betul: 0, skor: 0, rehat: false, keluar: () => tamat(true) };
    const hud = () => `<span class="gm-ny" role="img" aria-label="${g.nyawa} nyawa">${[0, 1, 2].map(i => HATI(i < g.nyawa)).join('')}</span>${g.combo > 1 ? `<b class="gm-cb">Combo ×${Math.min(g.combo, 5)}</b>` : ''}<b class="gm-sk">Skor ${g.skor}</b>`;
    const jam = () => { const s = Math.ceil(g.baki / 1000); kepala(`${s} saat`, g.baki / 60000); $('.laluan i').style.background = s <= 10 ? '#E0384C' : ''; };
    const soalan = () => { g.x = ambilSoalan(g.skor < 100 ? 'm' : g.skor < 250 ? 's' : 'k', tpk('60')); g.rehat = false; lukis(g.x, hud(), true); jam(); butang('Langkau', ''); cakap('Pilih jawapan.');
      P.querySelectorAll('.lt-pl .kad').forEach((b, i) => b.onclick = () => { if (!g.rehat) jawab(b, i === g.x.b); }); };
    const jawab = (b, ok) => { g.rehat = true; $('#blk').disabled = true;
      if (ok) { g.combo++; g.betul++; const m = 10 * Math.min(g.combo, 5); g.skor += m; betul(`Betul! +${m}`); } else { g.combo = 0; g.nyawa--; silap('Lihat jawapan betul.'); b.classList.add('salah'); }
      tunjuk(g.x, false); P.querySelector('.lt-kpl').innerHTML = hud(); setTimeout(() => { if (!hidup(g)) return; g.nyawa <= 0 || g.baki <= 0 ? tamat() : soalan(); }, ok ? 700 : 1800); };
    const tamat = henti => { clearInterval(g.jam); const lama = S.rekod[bab] || 0, baru = g.skor > lama; if (baru) { S.rekod[bab] = g.skor; simpan(); }
      g.keluar = () => { G = null; menu('games'); }; g.balik = null; pentas(tamatHTML(henti === true ? 'Selesai' : g.nyawa <= 0 ? 'Nyawa habis' : 'Masa tamat', `<div class="gm-mk"><b>${g.skor}</b><span>markah · ${g.betul} jawapan betul</span><span class="gm-rk">${baru ? 'Rekod baharu!' : 'Rekod: ' + lama}</span></div>`), '#8FD8F7');
      kepala('Selesai', 1); $('.laluan i').style.background = ''; butang(); ikatTamat('60', main60); ton(523, 659, 784); if (baru) { gaya('suka'); hujan(16); } cakap(baru ? 'Hebat! Rekod baharu.' : 'Cuba lagi untuk rekod baharu.'); };
    mula(g); g.balik = () => { if (!g.rehat) { g.combo = 0; ton(440); soalan(); } }; soalan(); let t = Date.now();
    g.jam = setInterval(() => { const n = Date.now(), d = n - t; t = n; if (!hidup(g)) return clearInterval(g.jam); if (g.rehat) return; g.baki -= Math.min(d, 1000); if (g.baki <= 0) return tamat(); jam(); }, 200);
  }

  /* ---------- Pertandingan Kumpulan ---------- */
  function mainKumpulan() {
    const g = { tajuk: 'Pertandingan Kumpulan', p: KPL.slice(0, S.n).map(([n, c], i) => ({ n: (S.nama || [])[i] || n, c, m: 0 })), i: 0, dapat: new Set(), bonusLama: -9 }, J = S.soalan;
    const papan = () => { let e = $('#gm-pp'); if (!e) { $('footer').insertAdjacentHTML('afterbegin', '<div id="gm-pp"></div>'); e = $('#gm-pp'); }
      e.innerHTML = g.p.map((k, i) => `<button type="button" style="--k:${k.c}" aria-pressed="${g.dapat.has(i)}"${g.buka ? '' : ' disabled'}><span>${esc(k.n)}</span><b>${k.m + (g.dapat.has(i) ? nilai() : 0)}</b></button>`).join('');
      e.querySelectorAll('button').forEach((b, i) => b.onclick = () => { g.dapat.has(i) ? g.dapat.delete(i) : (g.dapat.add(i), ton(660, 880)); papan(); }); };
    const nilai = () => g.bonus ? 20 : 10, kira = () => { g.dapat.forEach(i => { g.p[i].m += nilai(); }); g.dapat.clear(); };
    const hud = () => `<b>Soalan ${g.i + 1}</b><span class="lt-ar ${g.x.aras}">${{ m: 'Mudah', s: 'Sederhana', k: 'Sukar' }[g.x.aras]}</span>${g.bonus ? '<b class="gm-cb">Bonus ×2</b>' : ''}<span class="gm-ay" id="gm-ay"></span>`;
    const jam = () => { const s = Math.ceil(g.baki / 1000); kepala(S.masa ? `Soalan ${g.i + 1}/${J} · ${s} saat` : `Soalan ${g.i + 1}/${J}`, S.masa ? g.baki / S.masa / 1000 : (g.i + 1) / J); $('.laluan i').style.background = S.masa && s <= 5 ? '#E0384C' : ''; };
    const soalan = () => { document.body.classList.add('gm-k'); g.x = ambilSoalan(aras(g.i, J), tpk('kumpulan')); g.buka = false; g.bonus = g.i >= 2 && g.i - g.bonusLama > 2 && Math.random() < .22; if (g.bonus) g.bonusLama = g.i; g.baki = S.masa * 1000; papan(); lukis(g.x, hud()); jam(); butang('Langkau', 'Tunjuk jawapan'); };
    const buka = () => { g.buka = true; tunjuk(g.x); papan(); $('#gm-ay').textContent = 'Tekan kumpulan yang betul'; butang('', g.i + 1 < J ? 'Seterusnya' : 'Keputusan'); ton(523, 659, 784); };
    const lagi = () => { kira(); if (++g.i >= J) return tamat(); soalan(); };
    const tamat = habis => { clearInterval(g.jam); g.jam = 0; $('#gm-pp')?.remove(); document.body.classList.remove('gm-k'); const u = g.p.map(k => ({ ...k, r: 1 + g.p.filter(o => o.m > k.m).length })).sort((a, b) => a.r - b.r), pod = u.filter(k => k.r < 4), t = pod.length > 2 ? [pod[1], pod[0], ...pod.slice(2)] : pod;
      g.depan = g.balik = null; g.keluar = () => { G = null; menu('games'); };
      pentas(tamatHTML('Tahniah semua kumpulan!', `<div class="gm-pod">${t.map(k => `<div class="r${k.r}" style="--k:${k.c}"><b>${esc(k.n)}</b><div><strong>${k.m}</strong><span>${['', 'Johan', 'Naib johan', 'Ketiga'][k.r]}</span></div></div>`).join('')}</div>${u.length > pod.length ? `<div class="baris gm-lb">${u.slice(pod.length).map(k => `<span>${k.r}. ${esc(k.n)} <b>${k.m}</b></span>`).join('')}</div>` : ''}`), '#FFE08A');
      kepala('Keputusan', 1); $('.laluan i').style.background = ''; butang(); ikatTamat('kumpulan', mainKumpulan); hujan(16); ton(523, 659, 784); gaya('suka'); cakap('Tepuk untuk semua!');
      if (habis === false) { P.lastElementChild.insertAdjacentHTML('afterbegin', '<button type="button" class="bt" id="gm-smb">Sambung</button>'); $('#gm-smb').onclick = () => { ikatan(); soalan(); detik(); }; } };
    const ikatan = () => { g.depan = () => g.buka ? lagi() : buka(); g.balik = () => { if (g.buka) return; ton(440); g.dapat.clear(); if (++g.i >= J) return tamat(); soalan(); }; g.keluar = () => { kira(); if (g.buka) g.i++; tamat(g.i < J ? false : undefined); }; };
    const detik = () => { if (!S.masa) return; let t = Date.now(); g.jam = setInterval(() => { const n = Date.now(), d = n - t; t = n; if (!hidup(g)) return clearInterval(g.jam); if (g.buka) return; g.baki -= Math.min(d, 1000); if (g.baki <= 0) { g.baki = 0; jam(); return buka(); } jam(); }, 200); };
    mula(g); ikatan(); soalan(); detik();
  }

  /* ---------- Siapa Nak Jawab? ---------- */
  function mainSiapa() {
    const g = { tajuk: 'Siapa Nak Jawab?', n: 0, betul: 0 }, J = S.siapa;
    const soalan = () => { g.x = ambilSoalan(aras(g.n, J), tpk('siapa')); g.buka = false; lukis(g.x, `<b>Soalan ${g.n + 1}</b><span class="lt-ar ${g.x.aras}">${{ m: 'Mudah', s: 'Sederhana', k: 'Sukar' }[g.x.aras]}</span><b class="gm-sk">Kelas betul: ${g.betul}</b>`); kepala(`Soalan ${g.n + 1}/${J}`, (g.n + 1) / J); butang('Langkau', 'Tunjuk jawapan'); cakap('Angkat tangan jika tahu!'); };
    const tanda = ok => { g.n++; if (ok) { g.betul++; ton(523, 659, 784); } else ton(220, 196); g.n >= J ? tamat() : soalan(); };
    const tamat = () => { g.depan = g.balik = null; g.keluar = () => { G = null; menu('games'); }; pentas(tamatHTML('Selesai!', `<div class="gm-mk"><b>${g.betul}<small> / ${g.n}</small></b><span>soalan dijawab betul oleh kelas</span></div>`), '#E3CCFF'); kepala('Selesai', 1); butang(); ikatTamat('siapa', mainSiapa); hujan(16); ton(523, 659, 784); gaya('suka'); cakap('Syabas, kelas!'); };
    mula(g); g.depan = () => { if (g.buka) return tanda(true); g.buka = true; tunjuk(g.x); butang('Salah', 'Betul'); cakap('Kelas jawab betul?'); ton(600); };
    g.balik = () => { if (g.buka) return tanda(false); ton(440); soalan(); }; g.keluar = () => g.n ? tamat() : (G = null, menu('games')); soalan();
  }

  /* ---------- Roda Nama (senarai nama dikongsi dengan bab SMK) ---------- */
  const RK = 'terokamath-roda', WR = ['#6CB8FF', '#FFB25C', '#C9A2FF', '#7FD88A', '#FFD54A', '#FF9FC4', '#FF9A8F']; let D = null; const sudah = {}, Q = { sudut: 0 };
  function muatRoda() { try { D = JSON.parse(localStorage.getItem(RK)); } catch (e) {} if (!D || !Array.isArray(D.lists) || !D.lists.length) D = { cur: 'r1', rm: true, autoQ: false, lists: [{ id: 'r1', name: 'Senarai 1', text: '' }] }; if (!D.lists.some(l => l.id === D.cur)) D.cur = D.lists[0].id; }
  const simpanRoda = () => { try { localStorage.setItem(RK, JSON.stringify(D)); } catch (e) {} }, senarai = () => D.lists.find(l => l.id === D.cur), nama = () => String(senarai().text || '').split('\n').map(s => s.trim()).filter(Boolean).slice(0, 60);
  function tinggal() { const n = nama(); if (!D.rm) return n; const u = [...(sudah[D.cur] || [])]; return n.filter(x => { const k = u.indexOf(x); if (k < 0) return true; u.splice(k, 1); return false; }); }
  function roda(N) {
    const n = N.length, T = (a, r) => [250 + r * Math.cos(a), 250 + r * Math.sin(a)].map(v => v.toFixed(1)), rad = d => (d - 90) * Math.PI / 180, sg = 360 / n, fs = n > 30 ? 13 : n > 20 ? 16 : n > 12 ? 20 : 25;
    const isi = !n ? '<circle cx="250" cy="250" r="236" fill="#fff" stroke="#C9D6E6" stroke-width="5" stroke-dasharray="12 9"/>' : N.map((x, i) => { let c = i % 7; if (n > 1 && i === n - 1 && !c) c = 2; const m = (i + .5) * sg - 90, [tx, ty] = n === 1 ? [250, 130] : T(m * Math.PI / 180, 145);
      return (n === 1 ? `<circle cx="250" cy="250" r="236" fill="${WR[0]}"/>` : `<path d="M250 250L${T(rad(i * sg), 236)}A236 236 0 ${sg > 180 ? 1 : 0} 1 ${T(rad((i + 1) * sg), 236)}Z" fill="${WR[c]}" stroke="#fff" stroke-width="3"/>`) + `<text x="${tx}" y="${ty}"${n > 1 ? ` transform="rotate(${m.toFixed(1)} ${tx} ${ty})"` : ''} text-anchor="middle" dominant-baseline="middle" font-size="${fs}">${esc(x.length > 13 ? x.slice(0, 12) + '…' : x)}</text>`; }).join('');
    return `<svg viewBox="0 0 500 540" role="img" aria-label="Roda ${n} nama"><g transform="translate(0 40)"><g id="gm-g" transform="rotate(${Q.sudut} 250 250)">${isi}</g><circle cx="250" cy="250" r="52" fill="#23304A"/><text x="250" y="251" text-anchor="middle" dominant-baseline="middle" font-size="23" style="fill:#fff">${n ? 'PUTAR' : 'NAMA?'}</text></g><path d="M228 4h44l-22 50z" fill="#23304A" stroke="#fff" stroke-width="3"/></svg>`;
  }
  function laman2() {
    muatRoda(); const d = D, I = laman('roda', `<div class="gm-rd"><section><div class="gm-sr"><select id="gm-sn" aria-label="Pilih senarai nama">${d.lists.map(l => `<option value="${l.id}"${l.id === d.cur ? ' selected' : ''}>${esc(l.name)}</option>`).join('')}</select><button type="button" class="gm-b" id="gm-br">Baharu</button><button type="button" class="gm-b" id="gm-pd">Padam</button></div>
<label class="gm-f">Nama senarai<input type="text" id="gm-ns" maxlength="40" value="${esc(senarai().name)}"></label><label class="gm-f">Nama murid (satu baris satu nama)<textarea id="gm-tx" rows="7" placeholder="Aisyah&#10;Daniel&#10;Mei Ling">${esc(senarai().text || '')}</textarea></label><p id="gm-bl"></p>
<div class="gm-tp"><label><input type="checkbox" id="gm-rm"${d.rm ? ' checked' : ''}><span>Buang nama selepas dipilih</span></label><label><input type="checkbox" id="gm-au"${d.autoQ ? ' checked' : ''}><span>Beri soalan selepas roda berhenti</span></label></div><button type="button" class="gm-b" id="gm-sm">Masukkan semula semua nama</button><details><summary>Subtopik soalan</summary>${senaraiTopik('roda')}</details></section>
<button type="button" class="gm-r" id="gm-r" aria-label="Putar roda"></button><aside><div class="gm-tr"><span>Terpilih</span><b id="gm-nt">–</b></div><button type="button" class="gm-b u" id="gm-pt">Putar</button><button type="button" class="gm-b" id="gm-qs">Beri soalan</button></aside></div>`);
    const e = q => I.querySelector(q), segar = () => { const n = nama(), t = tinggal(); e('#gm-r').innerHTML = roda(Q.lukis || t); e('#gm-bl').textContent = `${n.length} nama${D.rm ? ` · ${t.length} lagi dalam roda` : ''}`; e('#gm-nt').textContent = Q.nama || '–'; e('#gm-pt').disabled = e('#gm-r').disabled = !n.length || !!Q.putar; e('#gm-qs').hidden = !Q.nama || !!Q.putar; e('#gm-sm').hidden = !(D.rm && (sudah[D.cur] || []).length) || !!Q.putar; ['#gm-tx', '#gm-sn', '#gm-ns', '#gm-br', '#gm-pd', '#gm-rm'].forEach(q => { e(q).disabled = !!Q.putar; }); };
    const buang = () => { Q.nama = Q.lukis = null; };
    e('#gm-sn').onchange = v => { D.cur = v.target.value; buang(); simpanRoda(); laman2(); };
    e('#gm-br').onclick = () => { const l = { id: 'r' + Date.now(), name: 'Senarai ' + (D.lists.length + 1), text: '' }; D.lists.push(l); D.cur = l.id; buang(); simpanRoda(); laman2(); };
    e('#gm-pd').onclick = b => { if (b.target.dataset.y !== '1') { b.target.dataset.y = '1'; b.target.textContent = 'Pasti?'; return; } D.lists = D.lists.filter(l => l.id !== D.cur); if (!D.lists.length) D.lists.push({ id: 'r' + Date.now(), name: 'Senarai 1', text: '' }); D.cur = D.lists[0].id; buang(); simpanRoda(); laman2(); };
    e('#gm-ns').onchange = v => { senarai().name = v.target.value.trim() || 'Senarai'; simpanRoda(); e('#gm-sn').selectedOptions[0].textContent = senarai().name; };
    e('#gm-tx').oninput = v => { senarai().text = v.target.value; simpanRoda(); buang(); segar(); };
    e('#gm-rm').onchange = v => { D.rm = v.target.checked; sudah[D.cur] = []; buang(); simpanRoda(); segar(); }; e('#gm-au').onchange = v => { D.autoQ = v.target.checked; simpanRoda(); };
    e('#gm-sm').onclick = () => { sudah[D.cur] = []; buang(); segar(); }; e('#gm-qs').onclick = soalanRoda; ikat(I, 'roda');
    const putar = () => { if (Q.putar) return; let N = tinggal(); if (!N.length) { sudah[D.cur] = []; N = tinggal(); } if (!N.length) return;
      Q.putar = {}; const ini = Q.putar; Q.nama = null; Q.lukis = N; Q.sudut %= 360; segar(); const sg = 360 / N.length, w = R(0, N.length - 1), a = Q.sudut, t = a + 2160 + ((360 - (((w + .5) * sg + a) % 360)) % 360) + (Math.random() - .5) * sg * .7, T = matchMedia('(prefers-reduced-motion: reduce)').matches ? 300 : 4000, m = performance.now(); let k0 = -1;
      const gerak = n => { const k = Math.min(1, (n - m) / T), x = a + (t - a) * (1 - (1 - k) ** 3), g = I.querySelector('#gm-g'); if (!g || !g.isConnected) { Q.putar = null; Q.lukis = null; return; } Q.sudut = x; g.setAttribute('transform', `rotate(${x.toFixed(2)} 250 250)`); const s = Math.floor(x / sg); if (s !== k0) { k0 = s; ton(620); }
        if (k < 1) return requestAnimationFrame(gerak); if (Q.putar !== ini) return; Q.putar = null; Q.nama = N[w]; if (D.rm) (sudah[D.cur] = sudah[D.cur] || []).push(N[w]); segar(); ton(523, 659, 784); hujan(16); if (D.autoQ) setTimeout(() => { if (I.isConnected && Q.nama === N[w] && I.querySelector('#gm-g')) soalanRoda(); }, 900); };
      requestAnimationFrame(gerak); };
    e('#gm-r').onclick = e('#gm-pt').onclick = putar; segar();
  }
  function soalanRoda() {
    const g = { tajuk: 'Roda Nama', keluar: () => laman2() }, subs = () => tpk('roda').length ? tpk('roda') : SUB.map((_, i) => i);
    const soalan = () => { g.x = ambilSoalan(Math.random() < .5 ? 'm' : 's', subs()); g.buka = false; lukis(g.x, `<b>${esc(Q.nama)}</b><span class="lt-ar ${g.x.aras}">${g.x.aras === 'm' ? 'Mudah' : 'Sederhana'}</span>`); kepala('Soalan', 1); butang('Soalan lain', 'Tunjuk jawapan'); cakap(`Giliran ${esc(Q.nama)}!`); };
    mula(g); g.balik = () => { ton(440); soalan(); }; g.depan = () => { if (g.buka) return laman2(); g.buka = true; tunjuk(g.x); butang('Soalan lain', 'Kembali ke roda'); ton(523, 659, 784); }; soalan();
  }

  /* ---------- kemas semula apabila keluar ke tab atau slaid lain ---------- */
  new MutationObserver(() => { if (document.body.classList.contains('menu') || !G || mkMod !== G.mod) { if (G && mkMod !== G.mod) { tamatJam(); G = null; } if (document.body.classList.contains('gm')) { document.body.classList.remove('gm', 'gm-k'); $('#gm-pp')?.remove(); $('#blk').hidden = $('#trs').hidden = false; $('#trs').disabled = false; $('.laluan i').style.background = ''; } } }).observe(document.body, { attributes: true, attributeFilter: ['class'] });

  // Semakan ujian: tukar setiap templat n kali
  window.gamesSemak = (n = 60) => { const er = new Set(), bil = []; bank().forEach((B, i) => { const c = {}; for (const a of 'msk') { c[a] = 0; B[a].forEach((t, k) => { let ada = false; for (let r = 0; r < n; r++) { const x = tukar(buatS(t)); if (!x) continue; ada = true; const id = `${i + 1}${a}${k + 1}`; if (x.b < 0 || new Set(x.o.map(String)).size !== x.o.length || x.o.length < 2) er.add(`${id}: pilihan ${x.o.map(teks)}`); if (/undefined|NaN/.test(JSON.stringify(x))) er.add(`${id}: undefined`); if (x.sb && !x.sb.includes('>?<')) er.add(`${id}: petak`); } if (ada) c[a]++; }); if (!c[a]) er.add(`${i + 1}${a}: tiada soalan`); } bil.push(c); }); return { er: [...er].slice(0, 40), bil }; };
  window.gamesPapar = (i, a, k) => { const x = tukar(buatS(bank()[i][a][k])); if (!x) return null; const g = { tajuk: 'Ujian', keluar: () => menu('games') }; mula(g); g.x = { ...x, aras: a, id: `${i}${a}${k}` }; lukis(g.x, '<b>Soalan 1</b>', true); butang('Langkau', 'Tunjuk jawapan'); return [teks(x.q), x.sb ? teks(x.sb) : '', x.o.map(teks), x.b]; };
  window.gamesTunjuk = () => tunjuk(G.x);
  if (location.hash === '#games') menu('games');
})();
