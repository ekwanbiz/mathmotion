/* ---------- MISI 2: GABUNGKAN BAHAN ---------- */
Misi.daftar((() => {
  const f = F.f, D = '#17293B', G = `stroke="${D}" stroke-width="2.500" stroke-linejoin="round" stroke-linecap="round"`;
  const RAIL = 328, SELA = 8, MINI = 44;            // lebar landasan pada telefon 360px
  const BAHAN = { Tepung: '#F6E3B8', Gula: '#FFFFFF', Pisang: '#FFD84D', Koko: '#C08A5E', Santan: '#EAF3F7', Ikan: '#A9CADB', Sagu: '#E9C9A6', Garam: '#D6E4EE', Soda: '#BFE3F0', Minyak: '#FFB347', Pandan: '#9CD28A', Mentega: '#FFE79A', Telur: '#FFC98A', Bunga: '#F3B7CF' };
  const RESIPI = [
    { nama: 'kek pisang', b: ['Tepung', 'Pisang', 'Gula', 'Telur'], w: '#E9B45C', s: '<path d="M4 44V24q0-12 12-12h14q12 0 12 12v20z" fill="#E9B45C"/><path d="M4 26q0-14 12-14h14q12 0 12 14-5 5-9 0-5 6-10 0-5 6-10 0-4 5-9 0z" fill="#A9622B"/><circle cx="16" cy="19" r="3" fill="#FFE79A"/><circle cx="29" cy="18" r="3" fill="#FFE79A"/>' },
    { nama: 'keropok ikan', b: ['Ikan', 'Sagu', 'Garam', 'Telur'], w: '#D9B79A', s: '<path d="M7 8l4-3 4 3 4-3 4 3 4-3 4 3 4-3 4 3v34l-4 3-4-3-4 3-4-3-4 3-4-3-4 3-4-3z" fill="#1F7AE0"/><ellipse cx="23" cy="26" rx="12" ry="9" fill="#F3D3A8"/><path d="M15 24q8 6 16 0"/>' },
    { nama: 'sabun pandan', b: ['Minyak', 'Soda', 'Pandan', 'Garam'], w: '#9CD28A', s: '<rect x="3" y="18" width="40" height="26" rx="8" fill="#9CD28A"/><rect x="10" y="25" width="26" height="12" rx="5" fill="#C9EBBD"/><circle cx="13" cy="10" r="5" fill="#fff"/><circle cx="25" cy="7" r="3" fill="#fff"/>' },
    { nama: 'dodol', b: ['Santan', 'Gula', 'Pandan', 'Tepung'], w: '#9A5B33', s: '<path d="M12 16h22v24H12z" fill="#9A5B33"/><path d="M12 18L3 11v14zM34 18l9-7v14z" fill="#FFC21A"/><path d="M17 16v24M29 16v24"/>' },
    { nama: 'biskut koko', b: ['Koko', 'Tepung', 'Mentega', 'Gula'], w: '#B47B4C', s: '<circle cx="23" cy="26" r="19" fill="#D9A066"/><g fill="#6B3E22"><circle cx="16" cy="20" r="3.500"/><circle cx="29" cy="18" r="3.500"/><circle cx="24" cy="29" r="3.500"/><circle cx="14" cy="33" r="3"/><circle cx="33" cy="33" r="3"/></g>' },
    { nama: 'sabun bunga', b: ['Minyak', 'Bunga', 'Soda', 'Garam'], w: '#F3B7CF', s: '<rect x="3" y="16" width="40" height="28" rx="8" fill="#F3B7CF"/><g fill="#fff"><circle cx="23" cy="24" r="4"/><circle cx="29" cy="30" r="4"/><circle cx="23" cy="36" r="4"/><circle cx="17" cy="30" r="4"/></g><circle cx="23" cy="30" r="3" fill="#FFC21A"/>' },
    { nama: 'roti mentega', b: ['Tepung', 'Mentega', 'Telur', 'Garam'], w: '#EBC078', s: '<path d="M6 44V26q-4-14 9-14h16q13 0 9 14v18z" fill="#EBC078"/><path d="M16 26q-2-7 3-7M27 26q-2-7 3-7"/>' },
  ];
  const produk = r => `<svg viewBox="0 0 46 50" ${G}>${r.s}</svg>`;
  const keluarga = s => s.split(' ').map(x => { const [n, d] = x.split('/'); return f(+n, +d); });
  const TAHAP = [
    { L: f(3, 2), min: f(1, 2), maks: f(5, 4), n: 4, kolam: ['1/4 1/2 3/4 1/4'] },
    { L: f(3, 2), min: f(1, 2), maks: f(5, 4), n: 5, kolam: ['1/2 1/3 2/3 1/6 5/6', '1/2 1/4 3/4 1/8 3/8 5/8', '1/2 1/3 2/3 1/6 1/4 3/4'] },
    { L: f(2), min: f(7, 12), maks: f(7, 4), n: 6, kolam: ['1/2 1/3 2/3 1/4 3/4 1/6 5/12 7/12', '1/2 1/5 2/5 3/5 3/10 7/10', '1/2 1/4 3/4 1/8 3/8 5/8'] },
  ];
  /** Susun peti ke dalam dua baris rak (muat pertama). null jika tidak muat. */
  const susunRak = (peti, L) => {
    const baris = [[], []], guna = [0, 0];
    for (const p of [...peti].sort((a, b) => F.banding(b.p, a.p))) {
      const w = Math.max(MINI, Math.ceil(F.nombor(p.p) / F.nombor(L) * RAIL)), i = guna.findIndex(g => g + w + (g ? SELA : 0) <= RAIL);
      if (i < 0) return null; guna[i] += w + (guna[i] ? SELA : 0); baris[i].push(p);
    }
    return baris;
  };
  /** Semua gabungan yang sah: jumlah tepat DAN syarat resipi dipenuhi. */
  const penyelesaian = o => {
    const h = [];
    for (let m = 1; m < 1 << o.peti.length; m++) { const s = o.peti.filter((_, i) => m >> i & 1); if (F.sama(F.jumlah(s.map(x => x.p)), o.sasar) && !langgar(o, s)) h.push(s); }
    return h;
  };
  const langgar = (o, s) => !o.syarat ? null : o.syarat.jenis === 'bilangan' ? s.length !== o.syarat.k && 'bilangan' : o.syarat.bahan.some(b => !s.some(x => x.bahan === b)) && 'bahan';

  function janaPesanan(tahap, rng) {
    const T = TAHAP[tahap - 1], N = tahap === 1 ? 3 : 4, resipi = Acak.kocok(rng, RESIPI), hasil = [];
    while (hasil.length < N) {
      const kolam = keluarga(Acak.pilih(rng, T.kolam)), r = resipi[hasil.length], syarat = tahap < 3 ? null : hasil.length % 2 ? { jenis: 'campur' } : { jenis: 'bilangan', k: 3 };
      const k = syarat && syarat.k || Acak.int(rng, 2, 3), jawab = Array.from({ length: k }, () => Acak.pilih(rng, kolam)), sasar = F.jumlah(jawab);
      if (F.banding(sasar, T.min) < 0 || F.banding(sasar, T.maks) > 0 || hasil.some(h => F.sama(h.sasar, sasar))) continue;
      if (tahap > 1 && new Set(jawab.map(p => p.d)).size < 2) continue;
      const lain = Array.from({ length: T.n - k }, () => Acak.pilih(rng, kolam)), semua = [...jawab, ...lain];
      if (semua.some(p => F.sama(p, sasar)) || semua.some(p => semua.filter(q => F.sama(p, q)).length > 2)) continue;
      const nama = Acak.kocok(rng, r.b), bahan = semua.map((_, i) => i < k ? nama[i] : Acak.pilih(rng, r.b));
      if (syarat && syarat.jenis === 'campur') syarat.bahan = [bahan[0], bahan[1]];
      const o = { resipi: r, sasar, L: T.L, syarat, peti: semua.map((p, i) => ({ id: i, p, bahan: bahan[i] })) };
      if (!susunRak(o.peti, o.L) || !penyelesaian(o).length) continue;
      hasil.push(o);
    }
    return hasil;
  }

  const contoh = (n, d, w, l) => `<span class="m2-cth" style="width:${l}px;background:${w}">${F.html(f(n, d))}</span>`;
  const panduan = t => `<ol class="m2-langkah"><li><div>${contoh(1, 2, '#F6E3B8', 96)}${contoh(1, 4, '#FFD84D', 48)}</div><span>Seret peti ke landasan. Panjang blok sama dengan pecahannya.</span></li><li><div class="m2-cthj"><i></i>${contoh(2, 4, '#F6E3B8', 96)}${contoh(1, 4, '#FFD84D', 48)}</div><span>Garis putus memotong blok kepada bahagian sama besar supaya mudah dikira.</span></li><li><span class="m2-penuh">Capai bendera sasaran, kemudian jalankan pengadun. Ketik blok di landasan untuk mengambilnya semula.${t === 3 ? ' Resipi kali ini ada syarat, baca tiket.' : ''}</span></li></ol>`;

  function mula(ctx) {
    ctx.el.innerHTML = `<div class="m2-tata"><div class="m2-mesin" aria-label="Landasan suapan pengadun"><svg class="m2-blk" aria-hidden="true"></svg><div class="m2-plat"></div><div class="m2-jisim"></div><svg class="m2-bilah" aria-hidden="true"></svg><div class="m2-rel"></div><svg class="m2-pintu" aria-hidden="true"></svg><div class="m2-bendera"></div></div>
      <div class="m2-papan" aria-live="polite"></div><div class="m2-stor" aria-label="Rak peti bahan"></div>
      <div class="m2-kawal"><button type="button" class="btn m2-undur">Ambil semula</button><button type="button" class="btn utama m2-jalan">Jalankan pengadun</button></div></div>`;
    const q = s => $(s, ctx.el), mesin = q('.m2-mesin'), rel = q('.m2-rel'), stor = q('.m2-stor'), jisim = q('.m2-jisim');
    let p = null, atas = [], kunci = true, geo = null, dedah = false, kekunci = false;
    const jum = () => F.jumlah(atas.map(x => x.p));
    const sekutu = () => atas.reduce((m, x) => F.gstk(m, x.p.d), 1);
    const px = v => F.nombor(v) / F.nombor(p.L) * geo.rw;
    const lama = 1 - ctx.aras * .13;

    function lukis() {
      if (!p) return; const W = mesin.clientWidth, H = mesin.clientHeight; if (!W || !H) return;
      const rx = 16, rw = W - 32, bh = Math.max(36, Math.min(92, H * .22)), th = Math.max(54, Math.min(190, H * .32)), pt = 14, by = H - 10, ty = by - th, ry = ty - pt - bh, fh = 36, hh = ry - fh;
      geo = { W, H, rx, rw, bh, th, ty, ry, by, jatuh: by - 6 - bh - ry };
      const g = Math.max(.8, Math.min(hh / 42, W / 330, 2.6)), hy = Math.max(0, hh - 42 * g), t = px(p.sasar) + rx;
      let bg = ''; for (let x = 30; x < W; x += 70) bg += `<path d="M${x} 0V${H}"/>`;
      if (hy > 34) for (let x = 24; x + 60 < W; x += 104) bg += `<rect x="${x}" y="8" width="72" height="${hy - 18}" rx="3" fill="#7CC4F5" stroke="#8697A5" stroke-width="3"/><path d="M${x + 36} 8v${hy - 18}" stroke="#8697A5"/>`;
      const gear = (x, y, r, w, k) => `<g transform="translate(${x} ${y})"><g class="m2-gear${k ? ' balik' : ''}"><circle r="${r}" fill="none" stroke-width="7" stroke-dasharray="${(r * 6.283 / 16).toFixed(2)}"/><circle r="${r - 1}" fill="${w}"/><path d="M${-r + 5} 0h${2 * r - 10}M0 ${-r + 5}v${2 * r - 10}" stroke-width="2.500"/></g></g>`;
      let gears = gear(78, 24, 13, '#FFC21A', 0); for (let i = 1; i <= ctx.aras; i++) gears += gear(78 + i * 25, i % 2 ? 29 : 24, 10, ['#7CC4F5', '#FF7A1A', '#FFC21A'][i - 1], i % 2);
      const blk = q('.m2-blk'); blk.setAttribute('viewBox', `0 0 ${W} ${H}`);
      blk.innerHTML = `<g stroke="#C3CFD8" stroke-width="2">${bg}</g><rect y="${H - 8}" width="${W}" height="8" fill="#8697A5"/>
        <g stroke="${D}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" fill="none">
        <g transform="translate(6 ${hy}) scale(${g})"><rect x="2" y="37" width="${(W - 12) / g - 4}" height="6" fill="#5F7181" stroke-width="2.500"/><rect x="6" y="9" width="48" height="28" rx="4" fill="#1F7AE0"/><path d="M16 15v16M24 15v16M32 15v16" stroke="#0F4E97"/><rect x="42" y="13" width="12" height="20" fill="#7CC4F5" stroke-width="2.500"/><path d="M54 23h12" stroke-width="6"/><path d="M12 9V4h14v5" fill="#C3CFD8"/>${gears}
          <g transform="translate(${(W - 12) / g - 20} 34)"><g class="m2-tuil"><path d="M0 0L-7-22" stroke-width="5"/><circle cx="-7" cy="-24" r="6" fill="#E0452F"/></g><path d="M-10 3a10 10 0 0 1 20 0z" fill="#FFC21A"/></g></g>
        <path d="M7 ${hh}V${H - 8}M${W - 7} ${hh}V${H - 8}" stroke-width="12"/><path d="M7 ${hh}V${H - 8}M${W - 7} ${hh}V${H - 8}" stroke="#FFC21A" stroke-width="6"/>
        <rect x="${rx - 2}" y="${ry - 4}" width="${rw + 4}" height="${bh + 4}" fill="#C3CFD8"/><path d="M${rx} ${ry + bh / 2}h${rw}" stroke="#8697A5" stroke-dasharray="1 9"/>
        <path d="M${rx - 2} ${ty}h${rw + 4}v${th - 14}q0 14-14 14H${rx + 12}q-14 0-14-14z" fill="#F4F8FA"/><path d="M${rx + 14} ${ty + 8}h${rw * .3}" stroke="#fff" stroke-width="5"/></g>`;
      // aci & bilah
      const n = Math.round(rw / Math.max(44, th * .8)) + ctx.aras, ym = ty + th * .4, r = th * .34; let bl = '';
      for (let i = 0; i < n; i++) { const x = rx + rw * (i + .5) / n; bl += `<g transform="translate(${x} ${ym})"><g class="m2-dayung" style="animation-delay:${-i * .13}s"><path d="M0 0V${r}" stroke-width="5"/><path d="M-9 ${r - 5}h18l-3 9h-12z" fill="#FF7A1A" stroke-width="2.500"/></g></g>`; }
      q('.m2-bilah').setAttribute('viewBox', `0 0 ${W} ${H}`);
      q('.m2-bilah').innerHTML = `<g stroke="${D}" stroke-linejoin="round" stroke-linecap="round">${bl}<path d="M${rx} ${ym}h${rw}" stroke-width="9"/><path d="M${rx} ${ym}h${rw}" stroke="#C3CFD8" stroke-width="4"/></g><path d="M${t} ${ty}V${by}" stroke="#1F7AE0" stroke-width="3" stroke-dasharray="6 6"/>`;
      Object.assign(rel.style, { left: rx + 'px', top: ry + 'px', width: rw + 'px', height: bh + 'px' });
      Object.assign(jisim.style, { left: rx + 'px', bottom: H - by + 2 + 'px', height: th * .6 + 'px' });
      const satu = f(1), dekat = Math.abs(px(satu) + rx - t) < 40;
      q('.m2-bendera').innerHTML = `<div class="m2-tiang" style="left:${t}px;top:${ry - fh + 2}px;height:${fh + bh + pt - 2}px"><span class="${t > W - 60 ? 'kiri' : ''}">${F.html(p.sasar)}</span></div>${dekat ? '' : `<div class="m2-unit" style="left:${px(satu) + rx}px;top:${ry - 25}px">${F.html(satu)}</div>`}`;
      papar();
    }
    /** Pembaris di bawah landasan dipotong ikut penyebut sepunya. */
    function pembaris() {
      const { W, H, rx, rw, ty } = geo, d = atas.length ? sekutu() : 1, n = Math.floor(p.L.n * d / p.L.d), t = px(p.sasar) + rx, s = q('.m2-pintu'); let g = '';
      for (let i = 0; i <= n; i++) { const x = rx + rw * i * p.L.d / (d * p.L.n); g += `<path d="M${x} ${ty - 13}v${i % d ? 7 : 12}" stroke-width="${i % d ? 2 : 3.500}"/>`; }
      s.setAttribute('viewBox', `0 0 ${W} ${H}`); let j = ''; for (let x = t - 8; x < rx + rw + 8; x += 14) j += `<path d="M${x} ${ty - 1}l12-13" stroke="${D}" stroke-width="5"/>`;
      s.innerHTML = `<defs><clipPath id="m2-klip"><rect x="${t}" y="${ty - 14}" width="${Math.max(0, rx + rw - t)}" height="13"/></clipPath></defs><g class="m2-daun"><rect x="${rx}" y="${ty - 14}" width="${rw}" height="13" fill="#fff"/><rect x="${t}" y="${ty - 14}" width="${Math.max(0, rx + rw - t)}" height="13" fill="#FFC21A"/><g clip-path="url(#m2-klip)">${j}</g><g stroke="${D}">${g}</g><rect x="${rx - 2}" y="${ty - 14}" width="${rw + 4}" height="13" fill="none" stroke="${D}" stroke-width="3"/></g>`;
    }
    const belah = (v, d) => { const n = v.n * d / v.d; let h = ''; for (let i = 1; i < n; i++) h += `<i class="${i * v.d % d ? 'halus' : ''}" style="left:${i / n * 100}%"></i>`; return h; };

    function papar() {
      if (!geo) return; const d = sekutu(), t = jum();
      let x = f(0);
      for (const b of atas) {
        b.e.style.left = px(x) + 'px'; b.e.style.width = px(b.p) + 'px'; const hj = F.tambah(x, b.p), lebih = F.banding(hj, p.sasar) > 0 ? Math.min(px(b.p), px(hj) - px(p.sasar)) : 0;
        b.e.innerHTML = belah(b.p, d) + (lebih ? `<u style="width:${lebih}px"></u>` : '') + F.html(b.p); x = hj;
      }
      pembaris();
      let h = '<span class="m2-kata">Landasan kosong. Susun peti dari kiri.</span>';
      if (atas.length === 1) h = F.html(atas[0].p) + '<small>unit</small>';
      else if (atas.length) {
        const S = F.samaPenyebut(...atas.map(b => b.p)), J = f(S.reduce((a, b) => a + b.n, 0), d), r = F.ringkas(t), beza = atas.some(b => b.p.d !== d), tm = '<b>+</b>', sm = '<b>=</b>';
        const tunjuk = ctx.tahap < 3 || dedah, hasil = tunjuk ? F.html(J, { takWajar: true }) + (J.d !== r.d || r.n > r.d ? `${sm}<mark>${F.html(r)}</mark>` : '') : `<span class="pc" role="img" aria-label="berapa per ${d}"><span class="pc-t"><span>?</span><span>${d}</span></span></span>`;
        h = (beza && atas.length > 3 ? '' : atas.map(b => F.html(b.p)).join(tm) + sm) + (beza ? S.map(b => F.html(b, { takWajar: true })).join(tm) + sm : '') + hasil;
      }
      q('.m2-papan').innerHTML = `<div class="m2-ung${atas.length > 2 ? ' padat' : ''}">${h}</div>`;
      Object.assign(mesin.dataset, { jumN: t.n, jumD: t.d, bil: atas.length });
      q('.m2-undur').disabled = kunci || !atas.length; q('.m2-jalan').disabled = kunci;
      for (const b of p.peti) { const e = b.stor; if (e) { const g = atas.includes(b); e.disabled = g; e.classList.toggle('kosong', g); } }
    }
    function letak(id) {
      const b = p.peti[id]; if (kunci || atas.includes(b)) return;
      const jadi = F.tambah(jum(), b.p);
      if (F.banding(jadi, p.L) > 0) { ctx.info({ tajuk: 'Landasan tidak muat', html: `<p>Landasan hanya sepanjang ${F.html(p.L)} unit. Dengan peti ini jumlahnya menjadi ${F.html(jadi)} unit.</p><p>Ketik blok di landasan untuk mengambilnya semula, kemudian cuba peti lain.</p>` }); return; }
      dedah = false; atas.push(b);
      b.e = el(`<button type="button" class="m2-blok" data-id="${id}" style="background:${BAHAN[b.bahan]}" aria-label="${b.bahan} ${F.sebut(b.p)} unit di landasan. Tekan untuk ambil semula"></button>`);
      // ketik = ambil semula (kecuali peti lain sedang dipilih untuk diletak)
      b.e.addEventListener('click', e => { if ($('.m2-peti.dipilih')) return; e.stopImmediatePropagation(); if (b.e._baruSeret && performance.now() - b.e._baruSeret < 350) return; ambil(id); });
      Seret.sumber(b.e, { data: () => kunci ? null : { m2: id, rel: true } });
      rel.append(b.e); papar(); if (kekunci) b.e.focus({ preventScroll: true });
      if (!kurangGerak()) b.e.animate([{ transform: 'translateY(-26px)' }, { transform: 'none' }], { duration: 220, easing: 'cubic-bezier(.3,1.6,.6,1)' });
    }
    function ambil(id) { const b = p.peti[id]; if (kunci || !atas.includes(b)) return; Bunyi.angkat(); dedah = false; atas = atas.filter(x => x !== b); b.e.remove(); papar(); if (kekunci) b.stor.focus({ preventScroll: true }); }
    q('.m2-undur').onclick = () => atas.length && ambil(atas[atas.length - 1].id);

    async function jalan() {
      if (kunci) return; const t = jum(), kg = kurangGerak();
      if (!atas.length) { Bunyi.klik(); ctx.info({ tajuk: 'Pengadun masih kosong', html: `<p>Susun peti di landasan hingga hujungnya sampai ke bendera ${F.html(p.sasar)}.</p>` }); return; }
      kunci = true; Seret.batal(); papar(); Bunyi.mesin(); mesin.classList.add('buka');
      for (const b of atas) b.e.style.transform = `translateY(${geo.jatuh}px)`;
      await tunggu(kg ? 40 : 480); if (!ctx.hidup()) return;
      mesin.classList.add('adun'); Bunyi.mesin(); const d = sekutu(), J = f(t.n * d / t.d, d);
      jisim.style.width = px(t) + 'px'; jisim.style.background = p.resipi.w; jisim.innerHTML = belah(J, d) + `<span>${F.html(t)}</span>`; jisim.style.opacity = 1;
      for (const b of atas) b.e.style.opacity = 0;
      await tunggu(kg ? 60 : 1100 * lama); if (!ctx.hidup()) return;
      mesin.classList.remove('adun'); dedah = true; papar();
      const c = F.banding(t, p.sasar), l = !c && langgar(p, atas);
      if (c || l) {
        const a = F.tolak(t, p.sasar), beza = f(Math.abs(a.n), a.d), V = Vis.banding([{ label: 'Resipi', nilai: p.sasar, warna: 'var(--biru)' }, { label: 'Adunan', nilai: t, warna: p.resipi.w }], { sekutu: true });
        const m = c > 0 ? { tajuk: 'Adunan terlebih', html: `<p>Bahan berjumlah ${F.html(t)} unit, lebih ${F.html(beza)} unit daripada resipi.</p>${V}<p>Tukar satu peti dengan yang lebih pendek. Lihat berapa bahagian yang melepasi bendera.</p>` }
          : c < 0 ? { tajuk: 'Adunan tidak cukup', html: `<p>Bahan berjumlah ${F.html(t)} unit, kurang ${F.html(beza)} unit daripada resipi.</p>${V}<p>Isi ruang sebelum bendera. Potong kedua-dua bar kepada bahagian sama besar untuk membandingkannya.</p>` }
          : l === 'bilangan' ? { tajuk: 'Jumlah tepat, bilangan peti tidak', html: `<p>Jumlah ${F.html(t)} sudah betul, tetapi resipi minta tepat ${p.syarat.k} peti. Anda guna ${atas.length} peti.</p>${V}<p>Cari pecahan lain yang jumlahnya sama. ${atas.length < p.syarat.k ? 'Satu blok boleh diganti dengan dua blok yang sama panjang.' : 'Dua blok boleh diganti dengan satu blok yang sama panjang.'}</p>` }
          : { tajuk: 'Jumlah tepat, bahan tidak lengkap', html: `<p>Resipi mesti ada ${p.syarat.bahan.join(' dan ').toLowerCase()}. Adunan ini tiada ${p.syarat.bahan.filter(b => !atas.some(x => x.bahan === b)).join(' dan ').toLowerCase()}.</p>${V}<p>Masukkan bahan itu, kemudian laraskan peti lain supaya jumlahnya kekal ${F.html(p.sasar)}.</p>` };
        await ctx.salah(m); if (!ctx.hidup()) return;
        jisim.style.opacity = 0; mesin.classList.remove('buka'); for (const b of atas) { b.e.style.transform = ''; b.e.style.opacity = ''; }
        kunci = false; papar(); return;
      }
      ctx.betul(`${F.html(t)} unit, adunan ${p.resipi.nama} siap`);
      await tunggu(kg ? 60 : 650); if (!ctx.hidup()) return;
      jisim.classList.add('keluar'); await tunggu(kg ? 30 : 400); if (!ctx.hidup()) return;
      ctx.siap(produk(p.resipi));
    }
    ctx.el.firstElementChild.addEventListener('keydown', () => kekunci = true, true); ctx.el.firstElementChild.addEventListener('pointerdown', () => kekunci = false, true);
    q('.m2-jalan').onclick = jalan;
    Seret.sasaran(mesin, { terima: d => !kunci && d && d.m2 != null && !d.rel, letak: d => letak(d.m2) });
    Seret.sasaran(stor, { terima: d => !kunci && d && !!d.rel, letak: d => ambil(d.m2) });
    const ro = new ResizeObserver(lukis); ro.observe(mesin);

    return {
      pesanan(o) {
        p = o; atas = []; kunci = false; dedah = false; rel.innerHTML = ''; jisim.className = 'm2-jisim'; jisim.style.opacity = 0; mesin.classList.remove('buka', 'adun');
        const s = p.syarat, sy = !s ? '' : s.jenis === 'bilangan' ? `Guna tepat ${s.k} peti.` : `Mesti ada ${s.bahan.join(' dan ').toLowerCase()}.`;
        ctx.tiket({ teks: `${p.resipi.nama[0].toUpperCase() + p.resipi.nama.slice(1)}: ${F.html(p.sasar)} unit bahan. ${sy ? `<b>${sy}</b>` : ''}`, sasaran: F.html(p.sasar) });
        q('.m2-plat').innerHTML = `${produk(p.resipi)}<span>${p.resipi.nama[0].toUpperCase() + p.resipi.nama.slice(1)}</span>`;
        Object.assign(mesin.dataset, { sasarN: p.sasar.n, sasarD: p.sasar.d, syarat: s ? s.k || s.bahan.join() : '' });
        stor.innerHTML = ''; stor.style.setProperty('--L', F.nombor(p.L));
        for (const brs of susunRak(p.peti, p.L)) {
          const r = el('<div class="m2-baris"></div>');
          for (const b of brs) {
            b.stor = el(`<button type="button" class="m2-peti" data-id="${b.id}" data-n="${b.p.n}" data-d="${b.p.d}" data-bahan="${b.bahan}" style="--p:${F.nombor(b.p)}" aria-label="Peti ${b.bahan} ${F.sebut(b.p)} unit"><span class="m2-badan" style="background:${BAHAN[b.bahan]}">${belah(b.p, b.p.d)}${F.html(b.p)}</span><small>${b.bahan}</small></button>`);
            Seret.sumber(b.stor, { data: () => kunci || atas.includes(b) ? null : { m2: b.id } }); r.append(b.stor);
          }
          stor.append(r);
        }
        lukis(); papar();
      },
      musnah() { ro.disconnect(); kunci = true; },
    };
  }
  return { id: 2, nama: 'Gabungkan Bahan', zon: 'Bilik adunan', warna: '#FFC21A', ringkas: 'Susun blok bahan hujung ke hujung hingga cukup, kemudian jalankan pengadun.', tahap: [{ masa: 100, info: 'Per dua dan per empat' }, { masa: 170, info: 'Penyebut berbeza, ada peti pengalih' }, { masa: 240, info: 'Resipi bersyarat, jumlah lebih 1' }], janaPesanan, panduan, mula, penyelesaian };
})());
