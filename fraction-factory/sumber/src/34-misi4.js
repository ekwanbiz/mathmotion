/* ---------- MISI 4: KAWALAN KUALITI ---------- */
Misi.daftar((() => {
  const DAKWAT = '#17293B';
  const JENIS = [{ k: 'botol', nama: 'botol jus', warna: ['#FF7A1A', '#E0452F', '#8A4FBF'] }, { k: 'tin', nama: 'tin cat', warna: ['#1F7AE0', '#2FA66A', '#E0452F'] }, { k: 'bateri', nama: 'bateri', warna: ['#2FA66A', '#FFC21A'] }];
  const adaDua = (ps, r) => ps.some(p => F.banding(p, r) < 0) && ps.some(p => F.banding(p, r) > 0);
  const kpk = (a, b) => F.gstk(a.d, b.d);
  const wajar = ds => ds.flatMap(d => Array.from({ length: d - 1 }, (_, i) => F.f(i + 1, d)).filter(p => F.fpb(p.n, d) === 1));
  const beza = (a, b) => { const t = F.tolak(a, b); return F.f(Math.abs(t.n), t.d); };
  /** pilih `bil` pecahan yang nilainya berlainan dan memenuhi syarat `ok` (cuba semula sehingga jadi) */
  const pilihSet = (rng, calon, bil, ok) => {
    for (let c = 0; c < 4000; c++) { const s = Acak.kocok(rng, calon).slice(0, bil); if (s.length === bil && s.every((p, i) => s.slice(i + 1).every(q => !F.sama(p, q))) && ok(s)) return s; }
    throw new Error('Set produk tidak ditemui');
  };
  const dekat = (s, had, lcm) => s.every((p, i) => s.slice(i + 1).every(q => kpk(p, q) <= lcm && F.banding(beza(p, q), had) <= 0));

  function janaPesanan(tahap, rng) {
    const hias = (o, i) => { const j = JENIS[(mulaJ + i) % 3]; return { ...o, jenis: j.k, nama: j.nama, warna: Acak.pilih(rng, j.warna), legap: tahap === 3 || (tahap === 2 && i >= 2) }; };
    const mulaJ = Acak.int(rng, 0, 2);
    let P;
    if (tahap === 1) {
      const d = Acak.pilih(rng, [6, 8, 9, 10]), r = F.f(Acak.int(rng, 2, d - 2), d);
      const a = Acak.int(rng, 1, 3), xs = [2, 3, 4, 5, 6, 8, 10, 12].filter(x => x > a), b = Acak.pilih(rng, xs.slice(1, -2)), d2 = Acak.pilih(rng, [7, 8, 9, 10].filter(x => x !== d)), a2 = Acak.pilih(rng, [1, 2, 3].filter(x => x !== a));
      P = [
        { mod: 'isih', rujukan: r, produk: pilihSet(rng, Array.from({ length: d - 1 }, (_, i) => F.f(i + 1, d)).filter(p => p.n !== r.n), 4, s => adaDua(s, r)) },
        { mod: 'isih', rujukan: F.f(a, b), produk: pilihSet(rng, xs.filter(x => x !== b).map(x => F.f(a, x)), 4, s => adaDua(s, F.f(a, b))) },
        { mod: 'banyak', produk: rng() < .5 ? pilihSet(rng, Array.from({ length: d2 - 1 }, (_, i) => F.f(i + 1, d2)), 4, () => true) : pilihSet(rng, [3, 4, 5, 6, 8, 10, 12].filter(x => x > a2).map(x => F.f(a2, x)), 4, () => true) },
      ];
    } else if (tahap === 2) {
      const calon = wajar([3, 4, 5, 6, 8, 10]);
      const isih = r => ({ mod: 'isih', rujukan: r, produk: pilihSet(rng, calon.filter(p => !F.sama(p, r) && kpk(p, r) <= 30), 5, s => s.filter(p => F.banding(p, r) < 0).length >= 2 && s.filter(p => F.banding(p, r) > 0).length >= 2 && new Set(s.map(p => p.d)).size >= 3) });
      const camp = () => pilihSet(rng, calon, 4, s => new Set(s.map(p => p.d)).size >= 3 && dekat(s, F.f(3, 5), 30));
      const s1 = camp(); let s2; do s2 = camp(); while (s2.every(p => s1.some(q => F.sama(p, q))));
      P = [isih(F.f(1, 2)), { mod: 'banyak', produk: s1 }, isih(F.f(2, 3)), { mod: 'sedikit', produk: s2 }];
    } else {
      const calon = wajar([2, 3, 4, 5, 6, 7, 8, 9, 10, 12]), rs = Acak.kocok(rng, [F.f(1, 2), F.f(2, 3), F.f(3, 4), F.f(3, 5), F.f(2, 5), F.f(1, 3)]);
      const isih = r => {
        const setara = Acak.kocok(rng, [2, 3, 4].filter(k => r.d * k <= 16)).slice(0, Acak.int(rng, 1, 2)).map(k => F.f(r.n * k, r.d * k));
        const lain = pilihSet(rng, calon.filter(p => !F.sama(p, r) && kpk(p, r) <= 40 && F.banding(beza(p, r), F.f(1, 6)) <= 0), 5 - setara.length, s => adaDua(s, r));
        return { mod: 'isih3', rujukan: r, produk: Acak.kocok(rng, [...lain, ...setara]) };
      };
      const rapat = had => pilihSet(rng, calon, 4, s => new Set(s.map(p => p.d)).size >= 3 && dekat(s, had, 40));
      const s1 = rapat(F.f(1, 3)), s2 = rapat(F.f(1, 4));
      P = [isih(rs[0]), { mod: 'susun', produk: s1 }, isih(rs[1]), { mod: rng() < .5 ? 'banyak' : 'sedikit', produk: s2 }];
    }
    return P.map(hias);
  }

  /* --- lukisan: ruang isi sentiasa segi empat y 18..68, jadi tinggi cecair berkadar tepat dengan pecahan --- */
  const lukis = (jenis, warna, p, legap) => {
    const t = 50 * F.nombor(p), y = 68 - t, g = `stroke="${DAKWAT}" stroke-width="2.600" stroke-linejoin="round" stroke-linecap="round"`;
    const badan = { botol: { x: 9, w: 36 }, tin: { x: 7, w: 40 }, bateri: { x: 10, w: 34 } }[jenis], tk = legap ? { x: 20, w: 14 } : { x: badan.x, w: badan.w };
    const atas = { botol: `<path d="M20 5h14v7l11 6H9l11-6z" fill="#DDF0FC" ${g}/><rect x="18" y="1.500" width="18" height="6" rx="1.500" fill="#FFC21A" ${g}/>`,
      tin: `<path d="M12 13C12-3 42-3 42 13" fill="none" ${g}/><rect x="5" y="10" width="44" height="8" rx="2" fill="#C3CFD8" ${g}/>`,
      bateri: `<rect x="20" y="3" width="14" height="9" fill="#C3CFD8" ${g}/><rect x="8" y="10" width="38" height="8" rx="2" fill="#FFC21A" ${g}/>` }[jenis];
    const kulit = { botol: '#8697A5', tin: '#C3CFD8', bateri: '#5F7181' }[jenis];
    return `<svg viewBox="0 0 54 72" aria-hidden="true">${atas}<rect x="${badan.x}" y="18" width="${badan.w}" height="50" fill="${legap ? kulit : '#fff'}"/>${legap ? `<rect x="${tk.x}" y="18" width="${tk.w}" height="50" fill="#fff"/>` : ''}<rect class="m4-isi" x="${tk.x}" y="${y}" width="${tk.w}" height="${t}" fill="${warna}"/><path d="M${tk.x} ${y}h${tk.w}" ${g} stroke-width="2"/>${legap ? `<rect x="${tk.x}" y="18" width="${tk.w}" height="50" fill="none" ${g} stroke-width="2"/>` : `<path d="M${badan.x + 6} 24v36" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"/>`}<rect x="${badan.x}" y="18" width="${badan.w}" height="51" rx="3" fill="none" ${g}/></svg>`;
  };
  const TEROWONG = '<div class="m4-tr-atas"></div><div class="m4-tirai"><i></i><i></i><i></i></div>';
  const tajukMod = { isih: 'Asingkan', isih3: 'Asingkan', banyak: 'Paling banyak', sedikit: 'Paling sedikit', susun: 'Susun' };

  function panduan(tahap) {
    const contoh = Vis.banding([{ nilai: F.f(1, 2) }, { nilai: F.f(3, 8) }]);
    return `<ol class="m4-panduan"><li>Seret produk dari tali sawat ke pelongsor. Tali berhenti semasa anda memegang produk.</li><li>Bandingkan isi produk dengan rujukan. Bar yang lebih panjang mempunyai isi lebih banyak.${contoh}</li><li>${tahap === 3 ? 'Produk berkulit legap hanya ada tingkap kecil. Tukar kepada penyebut sepunya untuk pastikan. Pecahan setara masuk ke <b>Sama nilai</b>.' : 'Tekan <b>Hantar kelompok</b> apabila siap. Produk yang terlepas akan berpusing semula.'}</li></ol>`;
  }

  function mula(ctx) {
    ctx.el.innerHTML = `<div class="m4-tapak" data-aras="${ctx.aras}">
      <section class="m4-atas"><div class="m4-contoh"></div><div class="m4-monitor" aria-live="polite"></div></section>
      <section class="m4-garis"><div class="m4-pengimbas" aria-hidden="true"><div class="m4-kepala"><i class="m4-lampu"></i>${[1, 2, 3].map(i => `<i class="m4-led${i <= ctx.aras ? ' nyala' : ''}"></i>`).join('')}</div><div class="m4-sinar"></div></div>
        <div class="m4-laluan"></div><div class="m4-tali" aria-hidden="true"></div><div class="m4-kakitali" aria-hidden="true"></div>
        <div class="m4-terowong" aria-hidden="true">${TEROWONG}</div><div class="m4-terowong kn" aria-hidden="true">${TEROWONG}</div></section>
      <section class="m4-bawah"></section>
      <div class="m4-panel"><span class="m4-baki" aria-live="polite"></span><button type="button" class="btn utama m4-hantar">Hantar kelompok</button></div></div>`;
    const q = s => $(s, ctx.el), laluan = q('.m4-laluan'), tali = q('.m4-tali'), bawah = q('.m4-bawah'), monitor = q('.m4-monitor'), bHantar = q('.m4-hantar'), tapak = q('.m4-tapak');
    let P, produk = [], lubang = [], sibuk = true, tekan = false, raf = 0, akhir = 0, jarak = 0, lihat = [];
    const statik = kurangGerak();

    /* --- tali sawat --- */
    const gerak = t => {
      raf = requestAnimationFrame(gerak);
      const dt = Math.min(.05, (t - akhir) / 1000 || 0); akhir = t;
      const henti = sibuk || tekan || UI.buka.size > 0 || !!$('.m4-produk.dipilih, .m4-produk.diseret, .m4-laluan .m4-produk:focus-visible', ctx.el);
      tapak.classList.toggle('henti', henti);
      const W = laluan.clientWidth, w = produk[0] ? produk[0].bawa.offsetWidth : 0; if (!W || !w) return;
      if (!henti) jarak += dt * W * (.065 + .012 * ctx.tahap);
      if (statik) {                                             // kurang gerak: semua produk berdiri sebaris, tidak berpusing
        const tw = q('.m4-terowong').offsetWidth - 4;
        produk.forEach((o, i) => { o.bawa.style.transform = `translateX(${tw + i * (W - 2 * tw - w) / (produk.length - 1)}px)`; });
        return;
      }
      const ruang = W - w, n = produk.length, sela = w * .22, L = Math.max(ruang + sela, n * (w + sela)), tr = w * .85;
      produk.forEach((o, i) => {
        const x = ((i * L / n + jarak + tr) % L + L) % L;
        const nampak = x <= ruang + .5, tepi = Math.min(x, ruang - x), s = Math.min(1, .72 + .28 * tepi / tr);
        o.bawa.hidden = !nampak; if (!nampak) return;
        o.bawa.style.transformOrigin = x < ruang / 2 ? '0 100%' : '100% 100%';
        o.bawa.style.transform = `translateX(${x.toFixed(2)}px)` + (s < 1 ? ` scale(${s.toFixed(3)})` : '');
      });
      tali.style.backgroundPositionX = jarak.toFixed(2) + 'px';
    };
    const lepas = () => { tekan = false; };
    addEventListener('pointerup', lepas); addEventListener('pointercancel', lepas);

    /* --- monitor: bar produk yang sedang dipegang --- */
    const barisMonitor = (nama, p, warna) => `<div class="m4-bm"><span>${nama}</span><b>${p ? F.html(p, { takWajar: true }) : ''}</b>${p && ctx.tahap < 3 ? Vis.bar(p, { tinggi: 18, warna }) : p ? '' : '<em>Pegang satu produk</em>'}</div>`;
    function paparMonitor() {
      const [a, b] = lihat, r = P.rujukan;
      monitor.innerHTML = (r ? barisMonitor('Rujukan', r, 'var(--biru)') + barisMonitor('Produk', a && a.p, P.warna) : barisMonitor('Dipegang', a && a.p, P.warna) + (b ? barisMonitor('Tadi', b.p, 'var(--besi)') : ''));
      monitor.classList.toggle('nombor', ctx.tahap === 3);
    }
    const tengok = o => { if (sibuk || lihat[0] === o) return; lihat = [o, lihat[0]].filter(Boolean); paparMonitor(); };

    /* --- pindah produk --- */
    function letak(o, k) {
      const asal = o.lok; if (asal === k) return;
      const had = k >= 0 && lubang[k].had, sedia = had ? produk.filter(x => x.lok === k) : [];
      if (sedia.length) set(sedia[0], asal);                    // tukar tempat
      set(o, k); papar();
    }
    const set = (o, k) => { o.lok = k; (k < 0 ? o.bawa : lubang[k].isi).append(o.el); };
    function papar() {
      const tinggal = produk.filter(o => o.lok < 0).length, satu = P.mod === 'banyak' || P.mod === 'sedikit';
      bHantar.disabled = sibuk || (satu ? tinggal === produk.length : tinggal > 0);
      q('.m4-baki').textContent = satu ? (tinggal === produk.length ? 'Pilih 1 produk' : '1 produk dipilih') : tinggal ? `${tinggal} lagi di tali` : 'Semua diasingkan';
      if (P.mod === 'susun' && !tinggal) q('.m4-baki').textContent = 'Rak penuh';
      lubang.forEach((l, k) => l.el.dataset.bil = produk.filter(o => o.lok === k).length);
    }

    /* --- semakan --- */
    const HUB = ['lebih kecil daripada', 'sama nilai dengan', 'lebih besar daripada'];
    const bandingHtml = (a, na, b, nb) => {
      const [x, y] = F.samaPenyebut(a, b), h = p => F.html(p, { takWajar: true });
      const sebab = a.d === b.d ? `Penyebut sudah sama, jadi bandingkan pengangka: ${a.n} dan ${b.n}.` : a.n === b.n && !F.sama(a, b) ? `Pengangka sama. Penyebut lebih besar bermakna setiap bahagian lebih kecil. Pada penyebut ${x.d}: ${h(x)} dan ${h(y)}.` : `Potong kedua-duanya kepada ${x.d} bahagian: ${[[a, x], [b, y]].map(([u, v]) => u.d === v.d ? `${h(u)} kekal` : `${h(u)} jadi ${h(v)}`).join(' dan ')}.`;
      return Vis.banding([{ label: `<small class="m4-kecil">${na}</small> ${h(a)}`, nilai: a }, { label: `<small class="m4-kecil">${nb}</small> ${h(b)}`, nilai: b }], { sekutu: true }) + `<p>${sebab}</p>`;
    };
    function semak() {
      const h = p => F.html(p, { takWajar: true });
      if (P.rujukan) {
        for (const o of produk) {
          const c = F.banding(o.p, P.rujukan); if (c === lubang[o.lok].c) continue;
          return { o, tajuk: 'Produk tersalah pelongsor', html: `<p>${h(o.p)} berada di pelongsor <b>${lubang[o.lok].nama}</b>, tetapi ${h(o.p)} ${HUB[c + 1]} rujukan ${h(P.rujukan)}.</p>${bandingHtml(o.p, 'Produk', P.rujukan, 'Rujukan')}<p>Seret produk itu ke pelongsor yang betul.</p>` };
        }
        return null;
      }
      if (P.mod === 'susun') {
        const urut = lubang.map((_, k) => produk.find(o => o.lok === k));
        for (let k = 0; k < urut.length - 1; k++) if (F.banding(urut[k].p, urut[k + 1].p) > 0)
          return { o: urut[k], tajuk: 'Susunan belum menaik', html: `<p>Petak ${k + 1} berisi ${h(urut[k].p)}, lebih banyak daripada petak ${k + 2} yang berisi ${h(urut[k + 1].p)}.</p>${bandingHtml(urut[k].p, 'Petak ' + (k + 1), urut[k + 1].p, 'Petak ' + (k + 2))}<p>Tukar tempat, kemudian semak jirannya juga.</p>` };
        return null;
      }
      const arah = P.mod === 'banyak' ? 1 : -1, o = produk.find(x => x.lok === 0), lebih = produk.filter(x => F.banding(x.p, o.p) === arah).sort((a, b) => arah * F.banding(a.p, b.p));
      if (!lebih.length) return null;
      const kata = arah > 0 ? 'lebih banyak' : 'lebih sedikit';
      return { o, tajuk: `Ada produk yang isinya ${kata}`, html: `<p>Anda memilih ${h(o.p)}, tetapi ${h(lebih[0].p)} di atas tali isinya ${kata}.</p>${bandingHtml(o.p, 'Pilihan', lebih[0].p, 'Di tali')}<p>${lebih.length > 1 ? 'Periksa juga produk lain sebelum memilih semula.' : 'Tukar produk dalam kotak.'}</p>` };
    }
    async function hantar() {
      if (sibuk || bHantar.disabled) return;
      Seret.batal(); sibuk = true; papar(); const s = semak();
      if (s) {
        s.o.el.classList.add('silap'); await ctx.salah(s); if (!ctx.hidup()) return;
        s.o.el.classList.remove('silap'); sibuk = false; papar(); return;
      }
      ctx.betul('Kelompok lulus pemeriksaan'); await tunggu(statik ? 20 : 200); if (!ctx.hidup()) return;
      tapak.classList.add('buka'); Bunyi.letak(); await tunggu(statik ? 40 : 520); if (!ctx.hidup()) return;
      const o = P.rujukan ? produk[0] : P.mod === 'susun' ? produk.find(x => x.lok === 3) : produk.find(x => x.lok === 0);
      ctx.siap(lukis(P.jenis, P.warna, o.p, P.legap));
    }
    bHantar.onclick = hantar;
    Seret.sasaran(q('.m4-garis'), { terima: d => !!d.m4 && d.lok >= 0, letak: d => letak(d, -1) }); q('.m4-garis').removeAttribute('tabindex');

    raf = requestAnimationFrame(gerak);
    return {
      pesanan(p) {
        P = p; jarak = 0; lihat = []; tekan = false; tapak.classList.remove('buka'); laluan.innerHTML = ''; bawah.innerHTML = ''; bawah.dataset.mod = p.mod;
        const besar = { nama: 'Lebih besar', c: 1, kelas: 'besar' }, kecil = { nama: 'Lebih kecil', c: -1, kelas: 'kecil' };
        lubang = { isih: [kecil, besar], isih3: [kecil, { nama: 'Sama nilai', c: 0, kelas: 'sama' }, besar], banyak: [{ nama: 'Isi paling banyak', kelas: 'kotak', had: 1 }], sedikit: [{ nama: 'Isi paling sedikit', kelas: 'kotak', had: 1 }],
          susun: [1, 2, 3, 4].map(i => ({ nama: i === 1 ? '1 Sedikit' : i === 4 ? '4 Banyak' : String(i), kelas: 'petak', had: 1 })) }[p.mod].map((l, k) => {
          const e = el(`<div class="m4-pelongsor ${l.kelas}" data-k="${k}"${l.c != null ? ` data-c="${l.c}"` : ''} role="group" aria-label="${l.kelas === 'petak' ? 'Petak ' + (k + 1) : 'Pelongsor ' + l.nama}"><div class="m4-tanda">${l.nama}</div><div class="m4-lubang"></div><div class="m4-pintu"><i></i><i></i></div></div>`);
          Seret.sasaran(e, { terima: d => !!d.m4 && d.lok !== k, letak: d => letak(d, k) }); bawah.append(e); return { ...l, el: e, isi: $('.m4-lubang', e) };
        });
        produk = p.produk.map((v, i) => {
          const o = { m4: true, id: i, p: v, lok: -1 };
          o.bawa = el('<div class="m4-bawa"></div>');
          o.el = el(`<div class="m4-produk" data-n="${v.n}" data-d="${v.d}" aria-label="${p.nama}, isi ${v.n} per ${v.d}">${lukis(p.jenis, p.warna, v, p.legap)}<span class="m4-lab">${F.html(v, { takWajar: true })}</span></div>`);
          o.el.addEventListener('pointerdown', () => { tekan = true; tengok(o); }); o.el.addEventListener('focus', () => tengok(o));
          Seret.sumber(o.el, { data: () => sibuk ? null : o }); o.bawa.append(o.el); laluan.append(o.bawa); return o;
        });
        const c = q('.m4-contoh'), r = p.rujukan;
        c.innerHTML = r ? `<div class="m4-sampel">${lukis(p.jenis, 'var(--biru)', r, false)}<span class="m4-lab">${F.html(r, { takWajar: true })}</span></div>` : `<svg class="m4-tugas" viewBox="0 0 54 60" aria-hidden="true" stroke="${DAKWAT}" stroke-width="3" stroke-linejoin="round">${(p.mod === 'sedikit' ? [40, 28, 14] : [14, 28, 40]).map((t, i) => `<rect x="${4 + i * 16}" y="${54 - t}" width="13" height="${t}" fill="${(p.mod === 'susun' || i === 2) ? '#FF7A1A' : '#fff'}"/>`).join('')}<path d="M2 56h50"/></svg>`;
        sibuk = false; paparMonitor(); papar();
        const teks = { isih: `Asingkan ${p.nama} ikut isi. Banding dengan rujukan.`, isih3: `Asingkan ${p.nama}. Awas, ada yang sama nilai.`, banyak: `Hantar satu ${p.nama} yang isinya paling banyak.`, sedikit: `Hantar satu ${p.nama} yang isinya paling sedikit.`, susun: `Susun ${p.nama} di rak daripada isi paling sedikit kepada paling banyak.` }[p.mod];
        ctx.tiket({ teks, sasaran: r ? F.html(r) : '' });
        tapak.setAttribute('aria-label', tajukMod[p.mod]);
      },
      musnah() { cancelAnimationFrame(raf); sibuk = true; removeEventListener('pointerup', lepas); removeEventListener('pointercancel', lepas); },
    };
  }
  return { id: 4, nama: 'Kawalan Kualiti', zon: 'Makmal kualiti', warna: '#B9C5CF', ringkas: 'Memeriksa isi produk di atas tali sawat lalu mengasingkannya mengikut pecahan rujukan.',
    tahap: [{ masa: 75, info: 'Penyebut atau pengangka sama' }, { masa: 130, info: 'Banding dengan rujukan, penyebut berlainan' }, { masa: 200, info: 'Pecahan hampir, setara dan susunan menaik' }], janaPesanan, panduan, mula };
})());
