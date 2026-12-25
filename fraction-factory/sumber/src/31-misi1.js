/* ---------- MISI 1: SUKATAN TEPAT ---------- */
Misi.daftar((() => {
  const f = F.f, D = '#17293B';
  const JUS = [
    { nama: 'jus oren', w: '#FF9A2E', buah: 'bulat' }, { nama: 'jus mangga', w: '#FFC93C', buah: 'lonjong' }, { nama: 'sirap bandung', w: '#F58BB0', buah: 'bunga' },
    { nama: 'jus tembikai', w: '#F0525A', buah: 'hiris' }, { nama: 'jus jambu batu', w: '#F9A58C', buah: 'bulat' }, { nama: 'jus asam boi', w: '#C5D64E', buah: 'bulat' }, { nama: 'jus anggur', w: '#9A6BC2', buah: 'gugus' },
  ];
  const LAPAN = [f(1, 8), f(1, 4), f(3, 8), f(1, 2), f(3, 4), f(1)], ENAM = [f(1, 6), f(1, 3), f(1, 2), f(2, 3), f(5, 6), f(1)];
  const unit = (p, g) => p.n * g / p.d;
  /** Bilangan tuangan paling sedikit untuk mencapai `perlu`; Infinity jika mustahil. */
  const minTuang = (perlu, sukat) => {
    const g = [perlu, ...sukat].reduce((m, p) => F.gstk(m, p.d), 1), N = unit(perlu, g), dp = [0];
    for (let i = 1; i <= N; i++) dp[i] = Math.min(Infinity, ...sukat.map(s => unit(s, g)).filter(u => u <= i).map(u => dp[i - u] + 1));
    return dp[N];
  };
  const susun = a => a.sort(F.banding);

  function janaPesanan(tahap, rng) {
    const jus = Acak.kocok(rng, JUS), hasil = [];
    if (tahap === 1) {
      const semua = [f(1, 4), f(1, 2), f(3, 4), f(1)], mula = Acak.pilih(rng, semua);
      const lain = Acak.kocok(rng, semua.filter(p => !F.sama(p, mula) && !F.sama(p, f(1, 4))));
      return [mula, lain[0], lain[1]].map((s, i) => {
        const sukat = i ? semua.filter(p => !F.sama(p, s)) : semua;       // pesanan pertama: semua sukatan ada
        return { jus: jus[i], sasar: i && F.sama(s, f(1, 2)) && rng() < .6 ? f(2, 4) : s, awal: f(0), kap: f(1), g: 4, sukat, min: minTuang(s, sukat) };
      });
    }
    while (hasil.length < 4) {
      const g = tahap === 2 ? 8 : Acak.pilih(rng, [6, 8]), kolam = g === 8 ? LAPAN : ENAM;
      const sasar = F.ringkas(f(tahap === 2 ? Acak.int(rng, 3, 12) : Acak.int(rng, g + 1, 2 * g - 1), g));
      if (sasar.d === 1 || hasil.some(h => F.sama(h.sasar, sasar))) continue;
      const awal = tahap === 2 ? f(0) : F.ringkas(f(Acak.int(rng, 1, g - 1), g)), perlu = F.tolak(sasar, awal);
      const sukat = susun(Acak.kocok(rng, kolam.filter(p => !F.sama(p, perlu) && !F.sama(p, sasar))).slice(0, tahap === 2 ? 4 : 5));
      const min = minTuang(perlu, sukat);
      if (min < 2 || min > 3) continue;
      hasil.push({ jus: jus[hasil.length], sasar, awal, kap: tahap === 3 ? f(2) : F.banding(sasar, f(1)) > 0 ? f(3, 2) : f(1), g, sukat, min });
    }
    return hasil;
  }

  /** Jag 1 liter dibahagi kepada d bahagian, n diisi. */
  const jag = (p, w) => {
    const t = 50, isi = t * p.n / p.d; let g = '';
    for (let i = 1; i < p.d; i++) g += `<path d="M11 ${(63 - t * i / p.d).toFixed(1)}h${i * 2 === p.d ? 16 : 10}" stroke-width="2"/>`;
    return `<svg viewBox="0 0 64 70" aria-hidden="true" stroke="${D}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" fill="none"><path d="M46 20h7q6 0 6 6v18q0 6-6 6h-7" stroke-width="8"/><path d="M46 20h7q6 0 6 6v18q0 6-6 6h-7" stroke="#C3CFD8" stroke-width="3"/><path d="M10 63V13L4 6h42v57q0 3-3 3H13q-3 0-3-3z" fill="#F5FAFD"/><path d="M11.500 ${(63 - isi).toFixed(1)}h33V63q0 1.500-1.500 1.500H13q-1.500 0-1.500-1.500z" fill="${w}" stroke="none"/><path d="M11.500 ${(63 - isi).toFixed(1)}h33" stroke-width="2"/>${g}<path d="M40 16v36" stroke="#fff" stroke-width="3" opacity=".8"/><path d="M10 63V13L4 6h42v57q0 3-3 3H13q-3 0-3-3z"/></svg>`;
  };
  const buah = (j) => ({
    bulat: `<circle r="13" fill="${j.w}"/><path d="M0-13q2-7 9-7-1 7-9 7z" fill="#2FA66A"/>`,
    lonjong: `<path d="M-13 3C-13-8 0-14 9-9s6 20-6 21-16-4-16-9z" fill="${j.w}"/><path d="M6-10q2-7 9-7-1 7-9 7z" fill="#2FA66A"/>`,
    bunga: `<g fill="${j.w}">${[0, 72, 144, 216, 288].map(a => `<circle r="6.500" cx="0" cy="-8" transform="rotate(${a})"/>`).join('')}</g><circle r="4.500" fill="#FFC21A"/>`,
    hiris: `<path d="M-16-6h32a16 16 0 0 1-32 0z" fill="#2FA66A"/><path d="M-11-6h22a11 11 0 0 1-22 0z" fill="${j.w}" stroke-width="1.500"/><path d="M-4-2v2M4-2v2M0 1v1"/>`,
    gugus: `<g fill="${j.w}"><circle cx="-7" cy="-5" r="5.500"/><circle cx="7" cy="-5" r="5.500"/><circle cy="-6" r="5.500"/><circle cx="-4" cy="3" r="5.500"/><circle cx="4" cy="3" r="5.500"/><circle cy="10" r="5.500"/></g><path d="M0-11v-6"/>`,
  }[j.buah]);
  const botol = w => `<svg viewBox="0 0 46 50" stroke="${D}" stroke-width="2.500" stroke-linejoin="round"><rect x="17" y="2" width="12" height="7" rx="1.500" fill="#1F7AE0"/><path d="M18 9h10v5l7 6v24q0 4-4 4H15q-4 0-4-4V20l7-6z" fill="${w}"/><rect x="11" y="25" width="24" height="13" fill="#fff"/><circle cx="23" cy="31.500" r="3.500" fill="${w}" stroke-width="2"/></svg>`;

  const panduan = t => `<ol class="m1-langkah"><li>${jag(f(1, 4), '#FF9A2E')}<span>Seret sukatan ke bekas kaca. Isinya dituang dan paras naik.</span></li><li>${jag(f(3, 4), '#FF9A2E')}<span>${t === 3 ? 'Bekas sudah berisi sedikit. Tambah bakinya sahaja.' : `Jag ini ada 4 bahagian, 3 diisi: ${F.html(f(3, 4))} liter.`}</span></li><li>${ikon('naik', 'm1-bawah')}<span>Terlebih? Injap buang mengeluarkan tuangan. Tekan Hantar apabila tepat.</span></li></ol>`;

  function mula(ctx) {
    ctx.el.innerHTML = `<div class="m1-tata"><div class="m1-mesin" aria-label="Bekas bersukatan di bawah muncung"><svg class="m1-blk" aria-hidden="true"></svg><div class="m1-bekas"><div class="m1-kaca"></div><svg class="m1-dpn" aria-hidden="true"></svg><div class="m1-lbl"></div></div><svg class="m1-hdpn" aria-hidden="true"></svg></div>
      <div class="m1-tolok" aria-live="polite"></div><div class="m1-rak"></div>
      <div class="m1-kawal"><button type="button" class="btn m1-akhir">Buang akhir</button><button type="button" class="btn m1-semua">Buang semua</button><button type="button" class="btn utama m1-hantar">Hantar pesanan</button></div></div>`;
    const q = s => $(s, ctx.el), mesin = q('.m1-mesin'), kaca = q('.m1-kaca'), bekas = q('.m1-bekas');
    const btn = [q('.m1-akhir'), q('.m1-semua'), q('.m1-hantar')];
    let p = null, tuang = [], kunci = true, geo = null, pusing = 0, lampu = '#FFC21A';
    const isi = () => F.jumlah([p.awal, ...tuang.map(t => t.p)]);
    const pct = x => F.nombor(x) / F.nombor(p.kap) * 100;
    const laju = 1 - ctx.aras * .12;

    function lukis() {
      if (!p) return;
      const W = mesin.clientWidth, H = mesin.clientHeight; if (!W || !H) return;
      const s = Math.max(.7, Math.min(W / 350, H / 200, 1.8)), w = W / s, h = H / s, bw = Math.min(150, w * .42), cx = w / 2, x = cx - bw / 2, a = 56, b = h - 20, penuh = b - a - 9;
      geo = { s, w, h, cx, x, bw, a, b, penuh };
      const kb = 62, kn = w - 8 - kb, tinggiK = h - 14 - 26;                       // kabinet kiri/kanan
      let bg = ''; for (let i = 0; i < w; i += 58) bg += `<path d="M${i} 0V${h}"/>`;
      const g = c => `<circle cx="${c}" r="3.200" fill="#C3CFD8" stroke-width="2"/>`;
      const omboh = Array.from({ length: ctx.aras }, (_, i) => `<g transform="translate(${kn + 11 + i * 16} 0)"><rect y="44" width="8" height="15" fill="#5F7181" stroke-width="2"/><rect class="m1-omboh" y="36" width="8" height="10" rx="2" fill="#FFC21A" stroke-width="2" style="animation-delay:${i * -.4}s"/></g>`).join('');
      q('.m1-blk').setAttribute('viewBox', `0 0 ${w} ${h}`);
      q('.m1-blk').innerHTML = `<g stroke="#C3CFD8" stroke-width="2">${bg}<path d="M0 ${h * .5}H${w}"/></g><rect y="${h - 12}" width="${w}" height="14" fill="#8697A5"/><path d="M0 ${h - 12}H${w}" stroke="${D}" stroke-width="3"/>
        <g stroke="${D}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
        <path d="M${cx + 40} ${b + 3}H${kn + 8}" stroke-width="12" fill="none"/><path d="M${cx + 40} ${b + 3}H${kn + 8}" stroke="#7CC4F5" stroke-width="6" fill="none"/>
        <rect x="30" y="16" width="${w - 60}" height="17" fill="#8697A5"/><path d="M34 21H${w - 34}" stroke="#C3CFD8"/>${[84, w - 84].map(X => `<circle cx="${X}" cy="25" r="2" fill="${D}" stroke="none"/>`).join('')}
        <g><rect x="8" y="26" width="${kb}" height="${tinggiK}" rx="5" fill="#FF7A1A"/><path d="M14 ${h - 24}H${2 + kb}" stroke="#B9500A"/>
          <circle cx="${8 + kb / 2}" cy="62" r="24" fill="#fff"/>${[-120, -60, 0, 60, 120].map(d => `<path d="M0-20v4" transform="translate(${8 + kb / 2} 62) rotate(${d})" stroke-width="2.500"/>`).join('')}<g transform="translate(${8 + kb / 2} 62)"><g class="m1-jarum"><path d="M0 4V-14" stroke="#E0452F" stroke-width="3.500"/></g><circle r="3.500" fill="${D}"/></g>
          ${h > 190 ? `<g transform="translate(${8 + kb / 2} ${Math.min(h - 50, 122 + (h - 200) * .25)})"><circle r="22" fill="#fff"/><g stroke-width="2.500">${buah(p.jus)}</g></g>` : ''}</g>
        ${omboh}<g><rect x="${kn}" y="58" width="${kb}" height="${tinggiK - 32}" rx="5" fill="#1F7AE0"/><circle cx="${kn + kb / 2}" cy="80" r="11" fill="${lampu}" class="m1-lampu"/><path d="M${kn + kb / 2 - 5} 77q2-4 6-4" stroke="#fff" fill="none"/><path d="M${kn + 12} 100h${kb - 24}M${kn + 12} 107h${kb - 24}" stroke="#0F4E97"/>
          <g transform="translate(${kn + kb / 2} ${h - 46})"><g class="m1-roda" style="transform:rotate(${pusing}deg)"><circle r="18" fill="none" stroke-width="9"/><circle r="18" fill="none" stroke="#FFC21A" stroke-width="4"/><path d="M-17 0H17M0-17V17" stroke-width="5"/></g>${g(0)}</g></g>
        <path d="M${cx - 34} 4h68L${cx + 11} 32h-22z" fill="#FFC21A"/><path d="M${cx - 24} 9h26" stroke="#fff"/><rect x="${cx - 12}" y="32" width="24" height="9" fill="#5F7181"/><path d="M${cx - 8} 41h16l-3 8h-10z" fill="${ctx.aras > 1 ? '#FFC21A' : '#C3CFD8'}"/>
        <rect x="${cx - bw / 2 - 12}" y="${b}" width="${bw + 24}" height="8" rx="2" fill="#5F7181"/></g>
        <rect class="m1-arus" x="${cx - 4}" y="48" width="8" height="${b - 50}" fill="${p.jus.w}"/>`;
      // bekas kaca, senggatan
      let gar = ''; const N = unit(p.kap, p.g), jarak = penuh * s / N, langkah = [1, 2, 3, 4, 6, 8].find(k => p.g % k === 0 && jarak * k >= 26) || p.g, lbl = [];
      for (let i = 1; i <= N; i++) {
        const y = b - penuh * i / N, besar = i % langkah === 0;
        gar += `<path d="M${x + bw} ${y}h${besar ? -22 : -11}${besar ? `M${x} ${y}h14` : ''}" stroke-width="${besar ? 2.600 : 1.800}"/>`;
        if (besar) { const v = f(i, p.g), r = F.ringkas(v); lbl.push(`<span class="kn" style="left:${(x + bw + 5) * s}px;top:${y * s}px">${F.html(v, { takWajar: i === p.g })}</span>`); if (r.d !== p.g) lbl.push(`<span class="kr" style="right:${(w - x + 5) * s}px;top:${y * s}px">${F.html(r)}</span>`); }
      }
      Object.assign(kaca.style, { left: x * s + 'px', width: bw * s + 'px', top: (b - penuh) * s + 'px', height: penuh * s + 'px' });
      q('.m1-dpn').setAttribute('viewBox', `0 0 ${w} ${h}`);
      q('.m1-dpn').innerHTML = `<g stroke="${D}" stroke-linecap="round" stroke-linejoin="round" fill="none">${gar}<path d="M${x + 12} ${a + 12}V${b - 14}" stroke="#fff" stroke-width="5" opacity=".75"/><path d="M${x - 5} ${a}h5V${b - 4}q0 4 4 4H${x + bw - 4}q4 0 4-4V${a}h5" stroke-width="3.500"/><g class="m1-tutup"><rect x="${x - 7}" y="${a - 6}" width="${bw + 14}" height="9" rx="3" fill="#1F7AE0" stroke-width="3"/><rect x="${cx - 14}" y="${a - 12}" width="28" height="6" rx="2" fill="#FFC21A" stroke-width="3"/></g></g>`;
      q('.m1-lbl').innerHTML = lbl.join('');
      jarum();
    }
    const jarum = () => { const j = q('.m1-jarum'); if (j) j.style.transform = `rotate(${-120 + 2.4 * pct(isi())}deg)`; };
    const nyala = w => { lampu = w; const l = q('.m1-lampu'); if (l) l.setAttribute('fill', w); };
    const roda = () => { pusing -= 180; q('.m1-roda').style.transform = `rotate(${pusing}deg)`; };

    function lapis(v, kelas = '') { const e = el(`<i class="m1-lapis ${kelas}" style="background:${p.jus.w};height:0%"></i>`); e.v = v; kaca.append(e); void e.offsetHeight; return e; }
    function susunLapis() { let y = F.f(0); const L = $$('.m1-lapis:not(.keluar)', kaca); L.forEach((e, i) => { e.style.bottom = pct(y) + '%'; e.style.height = pct(e.v) + '%'; e.classList.toggle('atas', i === L.length - 1); y = F.tambah(y, e.v); }); }
    function buangLapis(e) { e.classList.add('keluar'); e.style.height = '0%'; setTimeout(() => e.remove(), 420); }

    function papar() {
      const t = isi(), k = tuang.length; let h;
      if (!k) h = p.awal.n ? `<span class="m1-kata">Isi asal bekas</span>${F.html(p.awal)}<small>liter</small>` : '<span class="m1-kata">Bekas masih kosong</span>';
      else {
        const lalu = F.tolak(t, tuang[k - 1].p), b = tuang[k - 1].p;
        if (!lalu.n) h = `${F.html(b)}<small>liter</small>`;
        else {
          const [A, B] = F.samaPenyebut(lalu, b), J = f(A.n + B.n, A.d), r = F.ringkas(J);
          h = `${F.html(lalu)}<i>+</i>${F.html(b)}<i>=</i>` + (lalu.d !== A.d || b.d !== A.d ? A.d === 1 ? '' : `${F.html(A)}<i>+</i>${F.html(B)}<i>=</i>` : '') + (J.d > 1 && J.n % J.d === 0 ? F.html(J, { takWajar: true }) : F.html(J)) + (J.d !== r.d ? `<i>=</i><mark>${F.html(r)}</mark>` : '') + '<small>liter</small>';
        }
      }
      q('.m1-tolok').innerHTML = `<div class="m1-ung">${h}</div>${ctx.tahap === 3 ? `<div class="m1-cekap${k > p.min ? ' lebih' : ''}">Tuangan <b>${k}</b><br>cekap: ${p.min}</div>` : ''}`;
      Object.assign(mesin.dataset, { isiN: t.n, isiD: t.d }); jarum();
      btn[0].disabled = btn[1].disabled = kunci || !k; btn[2].disabled = kunci;
    }

    function animTuang(v) {
      if (kurangGerak() || !geo) return;
      const { s, cx } = geo, j = el(`<div class="m1-tuangjag" style="left:${(cx + 2) * s}px;top:${-8 * s}px;width:${46 * s}px">${jag(v, p.jus.w)}</div>`);
      mesin.append(j);
      j.animate([{ transform: 'translate(20px,-10px)', opacity: 0 }, { transform: 'none', opacity: 1, offset: .2 }, { transform: 'rotate(-80deg)', offset: .5 }, { transform: 'rotate(-95deg)', opacity: 1, offset: .85 }, { transform: 'rotate(-95deg)', opacity: 0 }], { duration: 800 * laju, easing: 'ease-in-out' }).finished.catch(() => {}).then(() => j.remove());
      q('.m1-arus').animate([{ transform: 'scaleY(0)', opacity: 1 }, { transform: 'scaleY(1)', opacity: 1, offset: .25 }, { transform: 'scaleY(1)', opacity: 1, offset: .8 }, { transform: 'scaleY(1) scaleX(0)', opacity: 1 }], { duration: 620 * laju, delay: 250 * laju });
    }
    async function letak(i) {
      if (kunci) return; const v = p.sukat[i], jadi = F.tambah(isi(), v);
      if (F.banding(jadi, p.kap) > 0) {
        const ruang = F.tolak(p.kap, isi()); bekas.classList.remove('m1-goncang'); void bekas.offsetWidth; bekas.classList.add('m1-goncang');
        await ctx.info({ tajuk: 'Bekas akan melimpah', html: `<p>${ruang.n ? `Ruang kosong tinggal ${F.html(ruang)} liter, tetapi sukatan ini ${F.html(v)} liter.` : 'Bekas sudah penuh hingga ke bibir.'} Mesin menahan tuangan itu.</p>${Vis.banding([{ label: 'Ruang', nilai: ruang, warna: 'var(--langit)' }, { label: 'Sukatan', nilai: v, warna: p.jus.w }], { sekutu: true })}<p>Pilih sukatan lebih kecil, atau buka injap buang dahulu.</p>` });
        return;
      }
      Bunyi.tuang(); const t = { p: v }; tuang.push(t); animTuang(v); t.e = lapis(v);
      setTimeout(() => { if (ctx.hidup()) susunLapis(); }, kurangGerak() ? 0 : 280 * laju); papar();
    }
    const buang = n => { if (kunci || !tuang.length) return; Bunyi.klik(); Bunyi.tuang(); roda(); tuang.splice(-n).forEach(t => buangLapis(t.e)); susunLapis(); papar(); };
    btn[0].onclick = () => buang(1); btn[1].onclick = () => buang(tuang.length);

    async function hantar() {
      if (kunci) return; const t = isi();
      if (!tuang.length) { Bunyi.klik(); ctx.info({ tajuk: 'Belum ada tuangan', html: `<p>Seret sukatan dari rak ke bekas kaca hingga jumlahnya ${F.html(p.sasar)} liter.</p>` }); return; }
      kunci = true; Seret.batal(); papar(); Bunyi.mesin(); mesin.classList.add('tutup');
      await tunggu(kurangGerak() ? 60 : 650); if (!ctx.hidup()) return;
      const c = F.banding(t, p.sasar);
      if (c) {
        nyala('#E0452F'); const beza = F.ringkas(f(Math.abs(F.tolak(t, p.sasar).n), F.tolak(t, p.sasar).d));
        await ctx.salah({ tajuk: c > 0 ? 'Bekas terlebih isi' : 'Bekas belum cukup', html: `<p>Bekas ada ${F.html(t)} liter, ${c > 0 ? 'lebih' : 'kurang'} ${F.html(beza)} liter daripada pesanan.</p>${Vis.banding([{ label: 'Pesanan', nilai: p.sasar, warna: 'var(--biru)' }, { label: 'Bekas', nilai: t, warna: p.jus.w }], { sekutu: true })}<p>${c > 0 ? 'Buang tuangan terakhir, kemudian cari sukatan yang lebih kecil.' : 'Cari sukatan yang sama panjang dengan bahagian kosong pada bar bekas.'}</p>` });
        if (!ctx.hidup()) return; nyala('#FFC21A'); mesin.classList.remove('tutup'); kunci = false; papar(); return;
      }
      nyala('#2FA66A'); ctx.betul(ctx.tahap === 3 && tuang.length <= p.min ? `Tepat dan cekap: ${tuang.length} tuangan sahaja` : `Tepat ${F.html(p.sasar)} liter`);
      await tunggu(kurangGerak() ? 60 : 450); if (!ctx.hidup()) return;
      mesin.classList.add('keluar'); await tunggu(kurangGerak() ? 30 : 420); if (!ctx.hidup()) return;
      ctx.siap(botol(p.jus.w));
    }
    btn[2].onclick = hantar;
    Seret.sasaran(mesin, { terima: d => !kunci && d && d.m1 != null, letak: d => letak(d.m1) });
    const ro = new ResizeObserver(lukis); ro.observe(mesin);

    return {
      pesanan(x) {
        p = x; tuang = []; kunci = false; lampu = '#FFC21A'; kaca.innerHTML = '';
        ctx.tiket({ teks: p.awal.n ? `Sudah ada ${F.html(p.awal)} liter ${p.jus.nama}. Jadikan ${F.html(p.sasar)} liter.` : `Tolong isi ${F.html(p.sasar)} liter ${p.jus.nama}.`, sasaran: F.html(p.sasar) });
        Object.assign(mesin.dataset, { sasarN: p.sasar.n, sasarD: p.sasar.d });
        const rak = q('.m1-rak'); rak.innerHTML = ''; rak.style.setProperty('--n', p.sukat.length);
        p.sukat.forEach((v, i) => { const b = el(`<button type="button" class="m1-sukat" data-n="${v.n}" data-d="${v.d}" aria-label="Sukatan ${F.sebut(v)} liter">${jag(v, p.jus.w)}${F.html(v)}</button>`); Seret.sumber(b, { data: () => kunci ? null : { m1: i } }); rak.append(b); });
        mesin.classList.remove('tutup', 'keluar'); lukis();
        if (p.awal.n) { lapis(p.awal, 'asal'); susunLapis(); }
        papar();
        if (!kurangGerak()) bekas.animate([{ transform: 'translateX(60%)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 350, easing: 'ease-out' });
      },
      musnah() { ro.disconnect(); kunci = true; },
    };
  }
  return { id: 1, nama: 'Sukatan Tepat', zon: 'Dewan cecair', warna: '#FF7A1A', ringkas: 'Tuang sukatan pecahan ke bekas hingga jus tepat seperti pesanan.', tahap: [{ masa: 90, info: 'Per dua dan per empat' }, { masa: 150, info: 'Per lapan, sukatan tidak lengkap' }, { masa: 180, info: 'Tambah baki, nombor bercampur' }], janaPesanan, panduan, mula };
})());
