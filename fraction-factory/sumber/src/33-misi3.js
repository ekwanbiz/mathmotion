/* ---------- MISI 3: MESIN PEMISAH ---------- */
Misi.daftar((() => {
  const DAKWAT = '#17293B', MAKS = 12, HURUF = ['A', 'B', 'C', 'D'];
  const BAHAN = [
    { k: 'dodol', nama: 'dodol' }, { k: 'lapis', nama: 'kek lapis' }, { k: 'getah', nama: 'getah' },
    { k: 'coklat', nama: 'coklat' }, { k: 'sabun', nama: 'sabun' }, { k: 'kayu', nama: 'papan kayu' },
  ];
  const SET = [{ k: 'krayon', nama: 'krayon', warna: ['#E0452F', '#FFC21A', '#1F7AE0', '#2FA66A'] }, { k: 'pensel', nama: 'pensel', warna: ['#FFC21A', '#FF7A1A'] }];
  const kpk = ps => ps.reduce((m, p) => F.gstk(m, p.d), 1);
  const pecahan = ds => ds.flatMap(d => Array.from({ length: d - 1 }, (_, i) => F.f(i + 1, d)).filter(p => F.fpb(p.n, p.d) === 1));
  const kunci = ps => ps.map(p => p.n + '/' + p.d).sort().join(' ');

  /* Semua gabungan sah dikira sekali: label tersusun, bilangan bahagian terkecil (kpk) sentiasa <= 12. */
  const gabung = (ds, bil, jumlahSatu) => {
    const ps = pecahan(ds), hasil = [];
    const cari = (mula, senarai) => {
      if (senarai.length === bil) {
        const b = F.banding(F.jumlah(senarai), F.f(1));
        if (kpk(senarai) <= MAKS && new Set(senarai.map(p => p.d)).size > 1 && (jumlahSatu ? b === 0 : b < 0)) hasil.push(senarai);
        return;
      }
      for (let i = mula; i < ps.length; i++) if (F.banding(F.jumlah([...senarai, ps[i]]), F.f(1)) <= 0) cari(i, [...senarai, ps[i]]);
    };
    cari(0, []); return hasil;
  };
  const T2 = gabung([2, 3, 4, 6, 8], 3, true);
  const BAKI2 = gabung([2, 3, 4, 5, 6, 8, 9, 10, 12], 2, false).filter(g => kpk(g) >= 8);
  const BAKI3 = gabung([2, 3, 4, 5, 6, 10, 12], 3, false).filter(g => kpk(g) >= 10);

  function janaPesanan(tahap, rng) {
    const bahan = Acak.kocok(rng, BAHAN), guna = new Set();
    const ambil = senarai => { let g; do g = Acak.pilih(rng, senarai); while (guna.has(kunci(g))); guna.add(kunci(g)); return Acak.kocok(rng, g); };
    if (tahap === 1) return Acak.kocok(rng, [3, 4, 5, 6, 7, 8, 10]).slice(0, 3).sort((a, b) => a - b).map((d, i) => {
      let a = Acak.int(rng, 1, d - 1); if (a * 2 === d) a++;
      return { bahan: bahan[i].k, nama: bahan[i].nama, label: [F.f(a, d), F.f(d - a, d)], baki: false, set: 0 };
    });
    if (tahap === 2) return [0, 1, 2, 3].map(i => ({ bahan: bahan[i].k, nama: bahan[i].nama, label: ambil(T2), baki: false, set: 0 }));
    const biji = Acak.kocok(rng, SET);
    const set = i => {
      const label = ambil(BAKI2), L = kpk(label), N = Acak.pilih(rng, [12, 16, 18, 20, 24].filter(x => x % L === 0));
      return { bahan: biji[i].k, nama: biji[i].nama, label, baki: true, set: N };
    };
    return [{ bahan: bahan[0].k, nama: bahan[0].nama, label: ambil(BAKI2), baki: true, set: 0 }, set(0), { bahan: bahan[1].k, nama: bahan[1].nama, label: ambil(BAKI3), baki: true, set: 0 }, set(1)];
  }

  /* --- lukisan --- */
  const batang = (jenis, bil, mula) => {
    const s = SET.find(x => x.k === jenis); let h = '';
    for (let i = 0; i < bil; i++) {
      const w = s.warna[(mula + i) % s.warna.length], x = i * 14;
      h += `<g transform="translate(${x} 0)"><path d="M2.500 18L7 4l4.500 14v38a2 2 0 0 1-2 2h-5a2 2 0 0 1-2-2z" fill="${jenis === 'pensel' ? '#F3D9B1' : w}"/><path d="M2.500 18h9v38a2 2 0 0 1-2 2h-5a2 2 0 0 1-2-2z" fill="${w}"/>${jenis === 'pensel' ? '<path d="M2.500 49h9" /><path d="M7 18v31" stroke-width="1"/>' : '<path d="M2.500 24h9M2.500 50h9"/>'}</g>`;
    }
    return `<svg class="m3-batang" viewBox="0 0 ${bil * 14} 62" preserveAspectRatio="none" aria-hidden="true" stroke="${DAKWAT}" stroke-width="1.6" stroke-linejoin="round">${h}</svg>`;
  };
  const MOTOR = `<svg class="m3-motor" viewBox="0 0 84 52" aria-hidden="true" stroke="${DAKWAT}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><path d="M4 14h12v24H4z" fill="#5F7181"/><rect x="14" y="5" width="52" height="42" rx="6" fill="#1F7AE0"/><path d="M24 14v24M33 14v24" stroke-width="2.500"/><g class="m3-kipas"><circle cx="51" cy="26" r="11" fill="#C3CFD8"/><path d="M51 17v18M42 26h18"/></g><path d="M66 18h12v16H66z" fill="#5F7181"/></svg>`;
  const TOLOK = `<svg class="m3-tolok" viewBox="0 0 48 48" aria-hidden="true" stroke="${DAKWAT}" stroke-width="3" stroke-linecap="round"><circle cx="24" cy="24" r="20" fill="#fff"/><path d="M11 30a14 14 0 1 1 26 0" fill="none" stroke="#7CC4F5" stroke-width="5"/><path class="m3-jarum" d="M24 26L14 18"/><circle cx="24" cy="26" r="3" fill="${DAKWAT}"/></svg>`;
  const BILAH = `<svg viewBox="0 0 16 40" preserveAspectRatio="none" aria-hidden="true" stroke="${DAKWAT}" stroke-width="2" stroke-linejoin="round"><path d="M3 1h10v12H3z" fill="#5F7181"/><path d="M4 13h8v18l-4 7-4-7z" fill="#EAF1F5"/><path d="M8 13v23" stroke-width="1.200"/></svg>`;
  const KITAR = `<svg class="m3-kitar" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l3-4 4.500 7M13.500 8.500l3 .5.8-3M19 12l3 5h-8M16.500 14.500L14 17l2.500 2.500M9.500 17H2l4.500-7.500M4 10.500l2.600-1 .9 2.800"/></svg>`;
  const sudut = n => -135 + (n - 2) * 27;
  const DAIL = `<svg viewBox="0 0 100 100" aria-hidden="true" stroke="${DAKWAT}" stroke-linecap="round"><circle cx="50" cy="50" r="46" fill="#fff" stroke-width="3.500"/>${Array.from({ length: 11 }, (_, i) => `<path data-t="${i + 2}" d="M50 8v8" stroke-width="4" transform="rotate(${sudut(i + 2)} 50 50)"/>`).join('')}<g class="m3-tombol"><circle cx="50" cy="50" r="29" fill="#FFC21A" stroke-width="3.500"/><path d="M50 14l6 10H44z" fill="#E0452F" stroke-width="2.500" stroke-linejoin="round"/></g></svg>`;
  const produk = p => {
    const w = { dodol: '#8A4B2A', lapis: '#F29BB0', getah: '#F4E3B2', coklat: '#6B3A22', sabun: '#7FCFA0', kayu: '#D9A05B', krayon: '#E0452F', pensel: '#FFC21A' }[p.bahan];
    return `<svg viewBox="0 0 46 50" stroke="${DAKWAT}" stroke-width="2.500" stroke-linejoin="round"><path d="M8 20V8h9v12M18.500 20V4h9v16M29 20V10h9v10" fill="${w}"/><path d="M3 20h40l-3 27H6z" fill="#7CC4F5"/><path d="M4 28h38" /><rect x="15" y="32" width="16" height="9" fill="#fff"/></svg>`;
  };

  function panduan(tahap) {
    const b = Vis.bar(F.f(3, 8), { tinggi: 26 });
    return `<ol class="m3-panduan"><li>Putar dail untuk menetapkan bilangan bahagian sama besar, kemudian tekan <b>Potong</b>.</li><li>Seret keping ke dalam bekas, atau tekan bekas untuk menambah satu keping.${b}<span>Tiga keping daripada lapan ialah ${F.html(F.f(3, 8))}</span></li><li>${tahap === 3 ? 'Masukkan semua baki ke bekas kitar semula, kemudian tekan <b>Hantar</b>.' : 'Apabila isi setiap bekas sama dengan labelnya, tekan <b>Hantar</b>.'}</li></ol><p>Tersalah potong? Tekan <b>Cantum semula</b>. Tiada penalti.</p>`;
  }

  function mula(ctx) {
    ctx.el.innerHTML = `<div class="m3-tapak" data-aras="${ctx.aras}">
      <section class="m3-mesin" aria-label="Mesin pemotong">
        <div class="m3-tiang"></div><div class="m3-tiang kn"></div>
        <div class="m3-ruang"><div class="m3-kepala"><i class="m3-omboh"></i><i class="m3-omboh kn"></i><div class="m3-palang"></div>${`<div class="m3-bilah">${BILAH}</div>`.repeat(MAKS - 1)}</div>
          <div class="m3-bahan" aria-label="Meja potong"></div></div>
        <div class="m3-roda" aria-hidden="true"></div>
        <div class="m3-rasuk">${MOTOR}<div class="m3-skrin"><span>Setiap keping</span><b></b></div><div class="m3-lampu">${[1, 2, 3].map(i => `<i class="${i <= ctx.aras ? 'nyala' : ''}"></i>`).join('')}</div>${TOLOK}</div>
      </section>
      <section class="m3-baris"></section>
      <section class="m3-panel" aria-label="Meja kawalan">
        <div class="m3-tala"><button type="button" class="m3-pm" data-d="-1" aria-label="Kurangkan bahagian">−</button>
        <div class="m3-dail" role="slider" tabindex="0" aria-label="Bilangan bahagian sama besar" aria-valuemin="2" aria-valuemax="12">${DAIL}<b></b></div>
        <button type="button" class="m3-pm" data-d="1" aria-label="Tambah bahagian">+</button></div>
        <div class="m3-tuas"><button type="button" class="btn m3-potong"></button><button type="button" class="btn m3-hantar">Hantar</button></div>
      </section></div>`;
    const q = s => $(s, ctx.el), dail = q('.m3-dail'), bahan = q('.m3-bahan'), kepala = q('.m3-kepala'), baris = q('.m3-baris'), bPotong = q('.m3-potong'), bHantar = q('.m3-hantar'), bilah = $$('.m3-bilah', ctx.el);
    let P, n = 2, potong = false, sibuk = false, lokasi = [], tanda = new Set(), bekas = [], keping = [];

    const di = k => lokasi.flatMap((l, i) => l === k ? [i] : []);
    const nilai = k => F.f(di(k).length, n);
    const nyata = teks => UI.toast(teks, 'info');

    function paparDail() {
      dail.style.setProperty('--sudut', sudut(n) + 'deg'); $('b', dail).textContent = n;
      dail.setAttribute('aria-valuenow', n); dail.setAttribute('aria-valuetext', n + ' bahagian');
      q('.m3-skrin b').innerHTML = F.html(F.f(1, n));
      bilah.forEach((b, i) => { const ada = i < n - 1; b.style.left = (ada ? (i + 1) / n * 100 : 100) + '%'; b.classList.toggle('simpan', !ada); });
      $$('.m3-laser', bahan).forEach((b, i) => { const ada = i < n - 1; b.style.left = (ada ? (i + 1) / n * 100 : 100) + '%'; b.style.opacity = ada ? 1 : 0; });
    }
    function tala(baru) {
      if (sibuk) return; baru = Math.max(2, Math.min(MAKS, baru)); if (baru === n) return;
      if (potong) { nyata('Cantum semula bahan sebelum menukar dail'); return; }
      n = baru; Bunyi.klik(); paparDail();
    }
    const tekstur = (i, bil) => P.set ? batang(P.bahan, P.set / bil, i * P.set / bil) : '';

    function utuh() {
      potong = false; lokasi = []; tanda.clear(); keping = [];
      bahan.innerHTML = `<div class="m3-keping utuh bhn-${P.bahan}">${tekstur(0, 1)}</div>` + '<i class="m3-laser"></i>'.repeat(MAKS - 1);
      paparDail(); papar();
    }
    function belah() {
      potong = true; lokasi = Array(n).fill(-1); tanda.clear(); bahan.innerHTML = '';
      keping = lokasi.map((_, i) => {
        const slot = el(`<div class="m3-slot" style="left:${i / n * 100}%;width:${100 / n}%"><div class="m3-keping bhn-${P.bahan}" aria-label="Keping ${i + 1}, ${F.sebut(F.f(1, n))}">${tekstur(i, n)}</div></div>`), kp = slot.firstElementChild;
        kp.addEventListener('click', e => {              // tekan = tanda beberapa keping sekali gus
          e.stopImmediatePropagation(); if (sibuk || baruSeret(kp)) return;
          tanda.has(i) ? tanda.delete(i) : tanda.add(i); Bunyi.angkat(); papar();
        });
        Seret.sumber(kp, {
          data: () => sibuk ? null : { m3: tanda.has(i) ? [...tanda] : [i], dari: -1 },
          mula: d => { const h = $('.hantu'); if (h && d.m3.length > 1) { h.style.width = Math.min(220, parseFloat(h.style.width) * d.m3.length) + 'px'; h.append(el(`<b class="m3-bil">${d.m3.length} keping</b>`)); } },
        });
        bahan.append(slot); return kp;
      });
      papar();
    }
    const baruSeret = e => e._baruSeret && performance.now() - e._baruSeret < 350;

    function pindah(ids, k) { ids.forEach(i => { lokasi[i] = k; }); tanda.clear(); papar(); }
    function tambah(k) {
      if (sibuk) return;
      if (!potong) { nyata('Potong bahan dahulu'); return; }
      const ids = tanda.size ? [...tanda] : di(-1).slice(0, 1);
      if (!ids.length) { nyata('Tiada keping lagi di atas meja'); return; }
      Bunyi.letak(); pindah(ids, k);
    }

    function papar() {
      keping.forEach((e, i) => { e.hidden = lokasi[i] !== -1; e.classList.toggle('ditanda', tanda.has(i)); e.setAttribute('aria-pressed', tanda.has(i)); });
      bekas.forEach((b, k) => {
        const isi = potong ? di(k) : [], v = potong ? nilai(k) : F.f(0);
        b.dataset.bil = isi.length;
        $('.m3-timbun', b).innerHTML = isi.map(() => `<i class="bhn-${P.bahan}" style="height:${100 / n}%"></i>`).join('');
        const r = F.ringkas(v), sebutan = isi.length ? F.html(v, { takWajar: true }) + (ctx.tahap < 3 && r.d !== v.d ? `<span class="m3-sama">=</span>${F.html(r)}` : '') : '<span class="m3-kosong">Kosong</span>';
        $('.m3-baca', b).innerHTML = sebutan;
        const kira = $('.m3-kira', b); if (kira) kira.textContent = isi.length ? `${isi.length * P.set / n} batang` : '';
        $('.m3-keluar', b).disabled = !isi.length || sibuk;
        b.classList.toggle('sedia', tanda.size > 0);
      });
      bPotong.textContent = potong ? 'Cantum semula' : 'Potong'; bPotong.classList.toggle('utama', !potong); bPotong.disabled = sibuk;
      bHantar.disabled = sibuk || !potong || lokasi.every(l => l === -1); bHantar.classList.toggle('utama', potong);
      dail.classList.toggle('kunci', potong || sibuk); $$('.m3-pm', ctx.el).forEach(b => b.classList.toggle('kunci', potong || sibuk));
    }

    async function jalanPotong() {
      if (sibuk) return;
      if (potong) { Bunyi.letak(); bahan.classList.add('cantum'); utuh(); setTimeout(() => bahan.classList.remove('cantum'), 300); return; }
      if (P.set && P.set % n) {
        ctx.info({ tajuk: 'Sensor menahan bilah', html: `<p>${P.set} ${P.nama} tidak boleh dibahagi kepada ${n} kumpulan sama banyak. Akan ada ${P.set % n} batang berlebihan dan bilah akan terkena batang itu.</p><p>Pilih bilangan kumpulan yang membahagi ${P.set} dengan tepat.</p>` });
        return;
      }
      sibuk = true; papar(); Bunyi.mesin(); q('.m3-tapak').classList.add('jalan'); kepala.classList.add('turun');
      await tunggu(kurangGerak() ? 60 : 420 - ctx.aras * 50); if (!ctx.hidup()) return;
      belah(); bahan.classList.add('hentak');
      await tunggu(kurangGerak() ? 30 : 160); if (!ctx.hidup()) return;
      kepala.classList.remove('turun'); await tunggu(kurangGerak() ? 30 : 260); if (!ctx.hidup()) return;
      bahan.classList.remove('hentak'); q('.m3-tapak').classList.remove('jalan'); sibuk = false; papar();
    }

    /** null jika semua betul; jika tidak, penerangan khusus */
    function semak() {
      for (let k = 0; k < P.label.length; k++) {
        const mahu = P.label[k], ada = nilai(k), c = F.banding(ada, mahu); if (!c) continue;
        const beza = c > 0 ? F.tolak(ada, mahu) : F.tolak(mahu, ada), muat = n % F.ringkas(mahu).d === 0;
        const isi = di(k).length ? `Bekas ${HURUF[k]} ada ${F.html(ada, { takWajar: true })}` : `Bekas ${HURUF[k]} masih kosong`;
        const petunjuk = muat
          ? `Setiap keping ialah ${F.html(F.f(1, n))}. ${c > 0 ? 'Keluarkan' : 'Tambah'} keping sehingga dua bar ini sama panjang.`
          : `Setiap keping ialah ${F.html(F.f(1, n))}, jadi keping ini tidak dapat membentuk ${F.html(mahu)} dengan tepat. Cantum semula, kemudian cari bilangan bahagian yang boleh dibahagi dengan setiap penyebut pada label.`;
        return { k, tajuk: c > 0 ? `Bekas ${HURUF[k]} terlebih isi` : `Bekas ${HURUF[k]} belum cukup`, html: `<p>${isi}, ${c > 0 ? 'lebih' : 'kurang'} ${F.html(beza)} daripada label ${F.html(mahu)}.</p>${Vis.banding([{ label: 'Label ' + F.html(mahu), nilai: mahu }, { label: 'Isi ' + F.html(ada), nilai: ada }])}<p>${petunjuk}</p>` };
      }
      const tinggal = di(-1).length;
      if (tinggal) {
        const t = F.f(tinggal, n);
        return { k: P.label.length, tajuk: 'Meja belum kosong', html: `<p>Masih ada ${F.html(t, { takWajar: true })} bahan di atas meja. Bekas berlabel sudah tepat, jadi bahan ini ialah baki.</p>${Vis.bar(t)}<p>Masukkan baki ke bekas kitar semula supaya meja boleh digunakan untuk pesanan seterusnya.</p>` };
      }
      return null;
    }
    async function hantar() {
      if (sibuk || !potong) return;
      sibuk = true; papar(); const s = semak();
      if (s) {
        const b = bekas[s.k]; b && b.classList.add('silap'); await ctx.salah(s); if (!ctx.hidup()) return;
        b && b.classList.remove('silap'); sibuk = false; papar(); return;
      }
      ctx.betul('Semua bekas tepat ikut label'); q('.m3-tapak').classList.add('jalan');
      for (const b of bekas) { b.classList.add('tutup'); await tunggu(kurangGerak() ? 20 : 170); if (!ctx.hidup()) return; }
      await tunggu(kurangGerak() ? 20 : 260); if (!ctx.hidup()) return;
      baris.classList.add('keluar'); await tunggu(kurangGerak() ? 20 : 300); if (!ctx.hidup()) return;
      q('.m3-tapak').classList.remove('jalan'); ctx.siap(produk(P));
    }

    bPotong.onclick = jalanPotong; bHantar.onclick = hantar;
    $$('.m3-pm', ctx.el).forEach(b => b.onclick = () => tala(n + +b.dataset.d));
    /* dail boleh diputar dengan jari; melompat dari hujung ke hujung dihalang */
    let putar = null;
    const kira = e => { const r = dail.getBoundingClientRect(); let a = Math.atan2(e.clientX - r.left - r.width / 2, r.top + r.height / 2 - e.clientY) * 180 / Math.PI; return Math.round((Math.max(-135, Math.min(135, a)) + 135) / 27) + 2; };
    dail.addEventListener('pointerdown', e => { if (sibuk) return; if (potong) { nyata('Cantum semula bahan sebelum menukar dail'); return; } putar = e.pointerId; dail.setPointerCapture(e.pointerId); tala(kira(e)); });
    dail.addEventListener('pointermove', e => { if (putar === e.pointerId) { const v = kira(e); if (Math.abs(v - n) <= 5) tala(v); } });
    const habis = e => { if (putar === e.pointerId) putar = null; };
    dail.addEventListener('pointerup', habis); dail.addEventListener('pointercancel', habis);
    dail.addEventListener('keydown', e => { const d = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); tala(n + d); } });
    Seret.sasaran(bahan, { terima: d => !!d.m3 && d.dari >= 0, letak: d => pindah(d.m3, -1) }); bahan.removeAttribute('tabindex');

    return {
      pesanan(p) {
        P = p; n = 2; sibuk = false; potong = false; baris.classList.remove('keluar'); baris.innerHTML = '';
        const senarai = [...p.label, ...(p.baki ? [null] : [])];
        baris.style.setProperty('--bil', senarai.length); q('.m3-tapak').dataset.bil = senarai.length;
        bekas = senarai.map((l, k) => {
          const b = el(`<div class="m3-bekas${l ? '' : ' baki'}" tabindex="0" role="group" aria-label="${l ? `Bekas ${HURUF[k]}, perlu ${F.sebut(l)}` : 'Bekas kitar semula untuk baki'}. Tekan untuk menambah keping" ${l ? `data-n="${l.n}" data-d="${l.d}"` : 'data-baki="1"'}>
            <div class="m3-label">${l ? `<span>${HURUF[k]}</span>${F.html(l)}` : `${KITAR}<span>Baki</span>`}</div>
            <div class="m3-kaca"><div class="m3-timbun"></div>${l && ctx.tahap === 1 ? `<i class="m3-aras" style="bottom:${F.nombor(l) * 100}%"></i>` : ''}${p.set ? '<span class="m3-kira"></span>' : ''}</div>
            <div class="m3-kaki"><div class="m3-baca"></div><button type="button" class="m3-keluar" aria-label="Keluarkan satu keping">${ikon('naik')}</button></div><div class="m3-tudung"></div></div>`);
          const t = $('.m3-timbun', b);
          t.addEventListener('click', e => { e.stopImmediatePropagation(); if (!baruSeret(t)) tambah(k); });
          Seret.sumber(t, { data: () => { const i = di(k); return sibuk || !i.length ? null : { m3: [i[i.length - 1]], dari: k }; }, mula: () => { const h = $('.hantu'); if (h) { h.innerHTML = ''; h.className = `m3-keping hantu bhn-${P.bahan}`; const r = parseFloat(h.style.height); h.style.height = '44px'; h.style.top = parseFloat(h.style.top) + r / 2 - 22 + 'px'; } } });
          t.removeAttribute('tabindex'); t.removeAttribute('role');
          $('.m3-keluar', b).onclick = e => { e.stopPropagation(); const i = di(k); if (sibuk || !i.length) return; Bunyi.angkat(); pindah([i[i.length - 1]], -1); if ($('.m3-keluar', b).disabled) b.focus({ preventScroll: true }); };
          Seret.sasaran(b, { terima: d => !!d.m3 && d.dari !== k, letak: d => pindah(d.m3, k) });
          b.addEventListener('click', () => tambah(k));
          b.addEventListener('keydown', e => { if (e.target === b && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); tambah(k); } });
          baris.append(b); return b;
        });
        utuh();
        const apa = p.set ? `${p.set} batang ${p.nama}` : `satu kepingan ${p.nama}`;
        ctx.tiket({ teks: `Bahagikan ${apa} ikut label bekas.${p.baki ? ' Baki dikitar semula.' : ''}`, sasaran: p.set ? `<span class="m3-set">${p.set}</span>` : '' });
      },
      musnah() { sibuk = true; putar = null; },
    };
  }
  return { id: 3, nama: 'Mesin Pemisah', zon: 'Bahagian pemisah', warna: '#7CC4F5', ringkas: 'Memotong bahan kepada bahagian sama besar lalu mengisi bekas ikut pecahan pada label.',
    tahap: [{ masa: 90, info: '2 bekas, penyebut sama' }, { masa: 180, info: '3 bekas, penyebut berlainan' }, { masa: 270, info: 'Ada baki dan pecahan daripada satu set' }], janaPesanan, panduan, mula };
})());
