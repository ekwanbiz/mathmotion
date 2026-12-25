/* ---------- PAPARAN UTAMA & PETA KILANG ----------
   Satu gelung rAF menggerakkan produk stok ke lori; berhenti sendiri apabila peta tersembunyi atau tiada stok. */
const Peta = (() => {
  const LALAI = {
    1: { nama: 'Sukatan Tepat', zon: 'Dewan cecair', warna: '#FF7A1A', ringkas: 'Mengisi bekas jus dengan sukatan pecahan yang tepat.' },
    2: { nama: 'Gabungkan Bahan', zon: 'Bilik adunan', warna: '#FFC21A', ringkas: 'Mencampur beberapa bahan sehingga cukup kuantitinya.' },
    3: { nama: 'Mesin Pemisah', zon: 'Bahagian pemisah', warna: '#7CC4F5', ringkas: 'Memotong bahan dan mengagihkannya ke dalam bekas.' },
    4: { nama: 'Kawalan Kualiti', zon: 'Makmal kualiti', warna: '#B9C5CF', ringkas: 'Mengimbas dan membandingkan kuantiti setiap produk.' },
    5: { nama: 'Formula Pengeluaran', zon: 'Pusat formula', warna: '#5FA8F0', ringkas: 'Mengira formula untuk menghasilkan produk akhir.' },
  };
  const ID = [1, 2, 3, 4, 5], D = '#17293B';
  const info = id => ({ ...LALAI[id], ...(Misi.semua[id] || {}) });
  const DINDING = { 1: '#FFE0C7', 2: '#FFEFB8', 3: '#D3EBFB', 4: '#E6ECF1', 5: '#CDE2FA' };
  const LIS = { 1: '#FFC79C', 2: '#FFDF7A', 3: '#A9D8F7', 4: '#C9D4DC', 5: '#9FC8F5' };

  /* ---- SUSUN ATUR ---- (y tempatan: surf = permukaan tali, bc = pusat tali; bilik: [x, baris, lebar]) */
  const TEGAK = {
    kelas: 'tegak', W: 390, R: 40, H: 218, tanah: 16, surf: 167, bc: 176, tali: 18, s: 1, sp: 1.05, alas: [187, 211],
    bilik: { 1: [12, 0, 181], 2: [197, 0, 181], 3: [197, 1, 181], 4: [12, 1, 181], 5: [12, 2, 181], dok: [197, 2, 185] },
    mx: { 1: 102, 2: 283, 3: 276, 4: 106, 5: 114 }, plat: { 3: 'kanan', 5: 'kiri' },
    lif: [[366, 0], [24, 1]], lori: { x: 238, s: 1.18, balik: false },
    laluan: (y, a = 16) => `M20 ${y(0)}H${366 - a}Q366 ${y(0)} 366 ${y(0) + a}V${y(1) - a}Q366 ${y(1)} ${366 - a} ${y(1)}H${24 + a}Q24 ${y(1)} 24 ${y(1) + a}V${y(2) - a}Q24 ${y(2)} ${24 + a} ${y(2)}H262`,
  };
  const LEBAR = {
    kelas: 'lebar', W: 1200, R: 44, H: 300, tanah: 18, surf: 234, bc: 246, tali: 24, s: 1.55, sp: 1.55, alas: [262, 291],
    bilik: { 1: [24, 0, 380], 2: [410, 0, 380], 3: [796, 0, 380], 4: [796, 1, 380], 5: [410, 1, 380], dok: [16, 1, 388] },
    mx: { 1: 222, 2: 608, 3: 975, 4: 972, 5: 608 }, plat: { 4: 'kanan' },
    lif: [[1156, 0]], lori: { x: 304, s: 2.15, balik: true },
    laluan: (y, a = 24) => `M44 ${y(0)}H${1156 - a}Q1156 ${y(0)} 1156 ${y(0) + a}V${y(1) - a}Q1156 ${y(1)} ${1156 - a} ${y(1)}H250`,
  };
  const mq = matchMedia('(min-width:900px), (min-width:640px) and (orientation:landscape)');
  let L = TEGAK;

  /* ---- BAHAGIAN MESIN ---- (0,0 = permukaan tali di tengah mesin; lebih kurang 160 x 112) */
  const paip = (d, w = 8, c = '#8697A5') => `<path d="${d}" stroke-width="${w + 5}" fill="none" stroke-linecap="butt"/><path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="butt"/>`;
  const lampu = (a, x, y) => [0, 1, 2].map(i => `<circle cx="${x + i * 9}" cy="${y}" r="3" stroke-width="1.8" fill="${i < a ? '#FFC21A' : '#5F7181'}"/>`).join('');
  const tolok = (x, y, r = 12) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/><path d="M${x - r * .6} ${y + 1}A${r * .6} ${r * .6} 0 0 1 ${x + r * .6} ${y + 1}" stroke="#FF7A1A" stroke-width="2.4" fill="none"/><g transform="translate(${x} ${y + 2})"><path class="p-jarum" d="M0 0V${-r * .62}" stroke-width="2.4"/></g>`;
  const beku = (x, y) => `<rect x="${x - 3}" y="${y}" width="6" height="6" fill="#5F7181"/><circle class="p-kelip" cx="${x}" cy="${y - 4}" r="5.5" fill="#FFC21A"/>`;
  const gergaji = (x, y, r) => { let d = ''; for (let i = 0; i < 24; i++) { const a = i * Math.PI / 12, q = i % 2 ? r : r * .8; d += (i ? 'L' : 'M') + (Math.cos(a) * q).toFixed(1) + ' ' + (Math.sin(a) * q).toFixed(1); } return `<g transform="translate(${x} ${y})"><g class="p-pusing laju"><path d="${d}z" fill="#EDF3F7" stroke-width="2.2"/><circle r="${r * .3}" fill="#FFC21A" stroke-width="2.2"/><path d="M0 ${-r * .55}V${-r * .4}" stroke-width="2"/></g></g>`; };
  const MESIN = {
    1: a => `
      ${a >= 1 ? paip('M40 -66H60', 7) + '<rect x="51" y="-92" width="24" height="52" rx="9" fill="#FFC21A"/><path d="M57 -80V-54" stroke="#FFE7A3" stroke-width="3"/>' + paip('M63 -40V8', 6) : ''}
      ${a >= 2 ? paip('M-56 -58V-108H-20', 7, '#7CC4F5') : ''}
      ${paip('M-33 -52V10M33 -52V10', 7)}
      <rect x="-43" y="-105" width="86" height="60" rx="17" fill="#F2FAFF"/>
      <g clip-path="url(#p-k1)"><path class="p-ombak" d="M-110 -80q11 -7 22 0t22 0t22 0t22 0t22 0t22 0t22 0t22 0V-40H-110z" fill="#FF7A1A" stroke-width="2.4"/><circle class="p-buih" cx="-18" cy="-52" r="3.4" fill="#FFB27A" stroke="none"/><circle class="p-buih b2" cx="12" cy="-52" r="2.6" fill="#FFB27A" stroke="none"/></g>
      <rect x="-43" y="-105" width="86" height="60" rx="17"/>
      <path d="M43 -90H32M43 -75H27M43 -60H32" stroke-width="2.4"/><path d="M-33 -90V-74" stroke="#fff" stroke-width="4"/>
      ${a >= 3 ? '<path d="M-24 -105a24 11 0 0 1 48 0z" fill="#1F7AE0"/>' + beku(0, -121) : '<rect x="-12" y="-111" width="24" height="7" rx="2" fill="#5F7181"/>'}
      <path d="M-21 -45H21L10 -34H-10z" fill="#8697A5"/>
      ${a >= 2 ? '<path d="M-26 -45V-30M26 -45V-30" stroke-width="9"/><path d="M-26 -44V-32M26 -44V-32" stroke="#FFC21A" stroke-width="4.5"/><path class="p-titis t2" d="M-26 -28c3 4 4 5 4 7a4 4 0 0 1-8 0c0-2 1-3 4-7z" fill="#FF7A1A" stroke-width="1.8"/><path class="p-titis t3" d="M26 -28c3 4 4 5 4 7a4 4 0 0 1-8 0c0-2 1-3 4-7z" fill="#FF7A1A" stroke-width="1.8"/>' : ''}
      <rect x="-7" y="-34" width="14" height="9" rx="2" fill="#FFC21A"/><path class="p-titis" d="M0 -25c4 5 5 7 5 9a5 5 0 0 1-10 0c0-2 1-4 5-9z" fill="#FF7A1A" stroke-width="1.8"/>
      ${paip('M-43 -64H-58', 5)}${tolok(-62, -64)}`,
    2: a => `
      ${paip('M-26 -40V10M26 -40V10', 7)}
      ${a >= 2 ? paip('M58 -86V-60H30', 8, '#FFC21A') + '<path d="M42 -108H74L65 -86H51z" fill="#7CC4F5"/>' : ''}
      ${paip('M-54 -56H-30', 8)}
      <rect x="-76" y="-70" width="28" height="28" rx="5" fill="#1F7AE0"/><path d="M-69 -63V-49M-62 -63V-49M-55 -63V-49" stroke-width="2.4"/>
      ${a >= 1 ? paip('M-62 -70V-84', 6) + '<rect x="-77" y="-104" width="30" height="21" rx="4" fill="#17293B"/><path d="M-72 -94h5l3 -5 4 9 3 -4h5" stroke="#FFC21A" stroke-width="2.4"/>' : ''}
      <path class="p-butir" d="M-7 -93v.1M4 -98v.1M9 -91v.1" stroke="#B34700" stroke-width="5"/>
      <path d="M-34 -111H34L15 -84H-15z" fill="#FFC21A"/><path d="M-24 -104H4" stroke="#FFE7A3" stroke-width="3"/>
      <circle cy="-54" r="34" fill="#FF7A1A"/><circle cy="-54" r="25" fill="#FFF7E0"/>
      <g clip-path="url(#p-k2)"><path class="p-ombak" d="M-60 -50q8 -5 16 0t16 0t16 0t16 0t16 0t16 0t16 0V-20H-60z" fill="#F0C987" stroke-width="2"/></g>
      <g transform="translate(0 -54)"><g class="p-pusing"><path d="M0 0L0 -19M0 0L16.500 9.500M0 0L-16.500 9.500" stroke-width="10"/><path d="M0 0L0 -19M0 0L16.500 9.500M0 0L-16.500 9.500" stroke="#C3CFD8" stroke-width="5"/></g></g>
      <circle cy="-54" r="5" fill="#17293B"/><circle cy="-54" r="25"/>
      ${a >= 3 ? '<g transform="translate(58 -34)"><g class="p-pusing"><circle r="13" fill="#8697A5" stroke-dasharray="4.200 4" stroke-width="7"/><circle r="12" fill="#8697A5"/><circle r="4" fill="#FFC21A"/></g></g>' + paip('M34 -40H46', 4) + beku(-22, -115) : ''}
      <path d="M-13 -21H13L8 -9H-8z" fill="#8697A5"/>`,
    3: a => `
      ${paip('M-54 -92V10M54 -92V10', 10, '#7CC4F5')}
      <path d="M-54 -30h.1M54 -30h.1M-54 -52h.1M54 -52h.1" stroke-width="4"/>
      ${a >= 1 ? gergaji(-33, -17, 14) : ''}${a >= 2 ? gergaji(33, -17, 14) : ''}
      <g class="p-potong"><rect x="-5" y="-98" width="10" height="46" fill="#EDF3F7"/><rect x="-${a ? 20 : 34}" y="-58" width="${a ? 40 : 68}" height="11" rx="3" fill="#FFC21A"/><path d="${a ? 'M-17 -47H17V-31L-17 -24z' : 'M-31 -47H31V-33L-31 -24z'}" fill="#EDF3F7"/><path d="M${a ? '-11 -41H4' : '-24 -41H6'}" stroke="#fff" stroke-width="3"/></g>
      <rect x="-13" y="-92" width="26" height="22" rx="3" fill="#8697A5"/>
      <rect x="-70" y="-110" width="140" height="22" rx="6" fill="#1F7AE0"/>
      <rect x="-32" y="-105" width="64" height="12" rx="2" fill="#fff" stroke-width="2.4"/><path d="M-31 -104H0V-94H-31z" fill="#FFC21A" stroke="none"/><path d="M-16 -105V-93M0 -105V-93M16 -105V-93" stroke-width="2"/>
      <path d="M-58 -99h.1M58 -99h.1" stroke-width="6"/>
      ${a >= 3 ? '<path d="M-60 -110v-7h34v7M26 -110v-7h34v7" fill="#FFC21A"/>' + paip('M-26 -114H26', 4, '#FF7A1A') + beku(0, -117) : ''}`,
    4: a => `
      ${a >= 3 ? '<path d="M-44 -90V-101" stroke-width="5"/><g class="p-radar"><path d="M-60 -112Q-44 -92 -28 -107z" fill="#FF7A1A"/></g>' : ''}
      <path d="M-7 -44L-38 0H38L7 -44z" fill="#7CC4F5" opacity=".55" stroke="none"/><path class="p-imbas" d="M0 -42L0 -1" stroke="#1F7AE0" stroke-width="3"/>
      ${paip('M-58 10V-66Q-58 -86 -38 -86H38Q58 -86 58 -66V10', 15, '#F4F7F9')}
      <path d="M-58 -46v14M58 -46v14" stroke="#FF7A1A" stroke-width="6"/>
      ${a >= 2 ? '<rect x="-49" y="-80" width="18" height="16" rx="4" fill="#1F7AE0"/><circle cx="-40" cy="-58" r="8" fill="#FFC21A"/><circle cx="-40" cy="-58" r="3" fill="#17293B"/><rect x="31" y="-80" width="18" height="16" rx="4" fill="#1F7AE0"/><circle cx="40" cy="-58" r="8" fill="#FFC21A"/><circle cx="40" cy="-58" r="3" fill="#17293B"/>' : ''}
      <rect x="-20" y="-94" width="40" height="28" rx="6" fill="#1F7AE0"/><circle cy="-58" r="17" fill="#7CC4F5"/><circle cy="-58" r="8" fill="#17293B" class="p-kanta"/><path d="M-9 -64q3 -5 8 -5" stroke="#fff" stroke-width="3"/>
      <rect x="28" y="-109" width="50" height="32" rx="5" fill="#17293B"/><g stroke="none"><rect class="p-bar" x="35" y="-102" width="36" height="7" fill="#FF7A1A"/><rect class="p-bar b2" x="35" y="-91" width="36" height="7" fill="#FFC21A"/></g>
      ${a >= 1 ? '<path d="M-72 -22V8" stroke-width="5"/><rect x="-79" y="-54" width="14" height="33" rx="3" fill="#5F7181"/><g stroke-width="1.6"><circle class="p-kelip" cx="-72" cy="-47" r="4" fill="#E0452F"/><circle cx="-72" cy="-37.500" r="4" fill="#FFC21A"/><circle class="p-kelip b2" cx="-72" cy="-28" r="4" fill="#2FA66A"/></g>' : ''}`,
    5: a => `
      ${a >= 1 ? '<rect x="-79" y="-60" width="24" height="56" rx="10" fill="#7CC4F5"/><path d="M-72 -48V-24" stroke="#DDF0FC" stroke-width="3"/>' + paip('M-67 -60V-82H-28', 7) : ''}
      ${a >= 2 ? paip('M66 -4V-104H20', 8, '#7CC4F5') + '<rect x="58" y="-54" width="16" height="8" fill="#5F7181"/>' : ''}
      ${paip('M-26 -40H-46V10', 9, '#FF7A1A')}${paip('M26 -66H48V10', 9, '#FFC21A')}
      <rect x="-53" y="-22" width="15" height="7" rx="1" fill="#5F7181"/><rect x="41" y="-22" width="15" height="7" rx="1" fill="#5F7181"/>
      <rect x="-32" y="-108" width="64" height="92" rx="31" fill="#1F7AE0"/><path d="M-22 -84V-66" stroke="#8CC0F7" stroke-width="4"/>
      <path d="M-32 -34H32" stroke-width="2.4"/><circle cy="-64" r="20" fill="#EAF6FE"/>
      <g clip-path="url(#p-k5)"><path class="p-ombak" d="M-60 -64q8 -5 16 0t16 0t16 0t16 0t16 0t16 0t16 0V-40H-60z" fill="#2FA66A" stroke-width="2"/><circle class="p-buih" cx="-7" cy="-50" r="3.400" fill="#A8E0C2" stroke="none"/><circle class="p-buih b2" cx="7" cy="-50" r="2.600" fill="#A8E0C2" stroke="none"/></g><circle cy="-64" r="20"/>
      <path d="M-13 -96h.1M0 -100h.1M13 -96h.1" stroke-width="4"/>
      ${a >= 3 ? '<path d="M-20 -106a20 10 0 0 1 40 0z" fill="#FFC21A"/>' + beku(0, -120) + '<rect x="-38" y="-46" width="76" height="8" rx="3" fill="#FFC21A"/>' : ''}
      <g transform="translate(48 -44)"><g class="p-pusing"><circle r="11" fill="none" stroke-width="7"/><circle r="11" stroke="#E0452F" stroke-width="3"/><path d="M-10 0H10M0 -10V10" stroke-width="3"/></g></g>
      ${tolok(-46, -58, 12)}
      <path d="M-14 -16H14L8 -6H-8z" fill="#8697A5"/>`,
  };
  const mesinSvg = (id, a, s = 1) => `<g stroke="${D}" stroke-width="${s > 1 ? 2.2 : 2.6}" stroke-linejoin="round" stroke-linecap="round" fill="none">${MESIN[id](a)}<g transform="translate(-9 ${{ 1: -39.5, 2: -15, 3: -80, 4: -88, 5: -26 }[id]})">${lampu(a, 0, 0)}</g></g>`;
  /* produk ±11 */
  const PRODUK = {
    1: '<path d="M-3 -12h6v5q5 2 5 7v12h-16v-12q0 -5 5 -7z" fill="#FF7A1A"/><path d="M-8 2h16v6h-16z" fill="#fff"/><path d="M-3 -12h6" stroke-width="4"/>',
    2: '<path d="M-9 12q-2 -12 3 -17h12q5 5 3 17z" fill="#FFF3CF"/><path d="M-6 -5l-2 -6h16l-2 6z" fill="#FFC21A"/><circle cy="4" r="3.500" fill="#FF7A1A"/>',
    3: '<rect x="-11" y="-8" width="22" height="20" rx="2" fill="#7CC4F5"/><path d="M0 -8V12M-11 2H11"/>',
    4: '<path d="M-11 -7h22v19h-22z" fill="#C99458"/><path d="M-6 2l4 4 8 -8" stroke="#fff" stroke-width="3.500"/>',
    5: '<path d="M-4 -12h8v7l7 14q0 3 -3 3h-16q-3 0 -3 -3l7 -14z" fill="#EAF6FE"/><path d="M-7.500 3h15l3.500 6q0 3 -3 3h-16q-3 0 -3 -3z" fill="#2FA66A"/>',
  };
  const produkSvg = id => `<g stroke="${D}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round" fill="none">${PRODUK[id]}</g>`;

  /* ---- LATAR BILIK ---- */
  const tong = (x, y, c) => `<g transform="translate(${x} ${y})"><rect x="-15" y="-42" width="30" height="42" rx="4" fill="${c}"/><path d="M-15 -29H15M-15 -13H15" stroke-width="2.400"/></g>`;
  const peti = (x, y) => `<g transform="translate(${x} ${y})"><rect x="-19" y="-34" width="38" height="34" rx="2" fill="#D9A469"/><path d="M-19 -23H19M-19 -11H19" stroke-width="2"/></g>`;
  const guni = (x, y) => `<path transform="translate(${x} ${y})" d="M-18 0q-6 -20 5 -34l-3 -8h32l-3 8q11 14 5 34z" fill="#FFF3CF"/>`;
  const konsol = (x, y) => `<g transform="translate(${x} ${y})"><path d="M-17 0V-34L-12 -48H20V0z" fill="#8697A5"/><path d="M-11 -31L-8 -42H15V-31z" fill="#17293B"/><path d="M-7 -36H4" stroke="#7CC4F5" stroke-width="3"/><path d="M-9 -20h.1M1 -20h.1M11 -20h.1" stroke="#FFC21A" stroke-width="6"/></g>`;
  const robot = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})" stroke="${D}" stroke-width="${2.8 / s ** .5}" stroke-linejoin="round" stroke-linecap="round" fill="none"><path d="M-8 -8V-2M8 -8V-2" stroke-width="7"/><path d="M-14 0h11M3 0h11" stroke-width="5"/><g class="p-robot"><path class="p-lambai" d="M15 -28L26 -42" stroke-width="5"/><path d="M-15 -26L-23 -14" stroke-width="5"/><rect x="-15" y="-34" width="30" height="26" rx="6" fill="#FFC21A"/><rect x="-7" y="-26" width="14" height="9" rx="2" fill="#fff" stroke-width="2"/><path d="M0 -58V-66" /><circle cy="-68" r="3.500" fill="#FF7A1A"/><rect x="-19" y="-59" width="38" height="24" rx="9" fill="#F4F7F9"/><path class="p-mata" d="M-7 -49v3M7 -49v3" stroke-width="4"/><path d="M-4 -41q4 3 8 0" stroke-width="2.200"/></g></g>`;
  const hiasan = (id, x, w, y) => {
    if (L === TEGAK) return `<rect x="${x + 10}" y="${y + 56}" width="${w - 20}" height="58" fill="${LIS[id]}" opacity=".45"/>`;
    const b = y + L.surf, kn = x + w, tk = id === 4;
    const tingkap = kn - 84;
    const tj = { 1: tong(x + 34, b, '#FF7A1A') + tong(x + 66, b, '#FFC21A') + peti(kn - 32, b), 2: guni(x + 34, b) + guni(kn - 78, b) + guni(kn - 34, b), 3: peti(x + 32, b) + `<g transform="translate(4 -34)">${peti(x + 32, b)}</g>` + konsol(x + 82, b), 4: tong(x + 32, b, '#8697A5') + peti(kn - 76, b), 5: konsol(x + 40, b) + tong(kn - 66, b, '#7CC4F5') + tong(kn - 32, b, '#2FA66A') }[id];
    return `<g stroke="${D}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" fill="none">${tk ? "" : `<rect x="${tingkap}" y="${y + 60}" width="66" height="62" rx="4" fill="#A9DAF8"/><path d="M${tingkap + 6} ${y + 110}q10 -14 20 -4q8 -10 18 0q8 -4 14 4" fill="#fff" stroke="none"/><path d="M${tingkap + 33} ${y + 60}v62M${tingkap} ${y + 91}h66"/>`}${tj}</g>`;
  };
  const pintu = (id, x, y, w) => {
    const t = L.surf + 2, n = L === TEGAK ? 12 : 17; let g = '';
    for (let i = n; i < t; i += n) g += `<path d="M${x} ${y + i}h${w}" stroke="#6F818F" stroke-width="2"/><path d="M${x} ${y + i + 2}h${w}" stroke="#C6D1DA" stroke-width="2"/>`;
    const cx = x + w / 2 + ({ kanan: -13, kiri: 13 }[L.plat[id]] || 0), z = L === TEGAK ? 76 : 150, hb = L === TEGAK ? 12 : 16;
    return `<g clip-path="url(#p-b${id})"><g class="p-pintu" data-pintu="${id}"><rect x="${x}" y="${y - 6}" width="${w}" height="${t + 6}" fill="#A5B4C0"/>${g}<text x="${cx}" y="${y + (L === TEGAK ? 108 : 176)}" text-anchor="middle" font-family="Saira Stencil One" font-size="${z}" fill="${info(id).warna}" stroke="${D}" stroke-width="3" paint-order="stroke">${id}</text><rect x="${x}" y="${y + t - hb}" width="${w}" height="${hb}" fill="url(#p-jalur)" stroke="${D}" stroke-width="3"/></g></g>`;
  };
  const awan = (x, y, s) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 0q-14 0 -14 -11t13 -11q4 -15 20 -15t20 13q3 -2 8 -2t10 13t-13 13z" fill="#fff"/>`;

  /* ---- LUKIS KILANG ---- */
  function lukis() {
    const { W, R, H, tanah } = L, tinggi = R + H * (L === TEGAK ? 3 : 2) + tanah, bar = i => R + i * H, y = i => bar(i) + L.bc;
    const baris = L === TEGAK ? 3 : 2, d = L.laluan(y), tk = L.tali, kiri = L === TEGAK ? 6 : 16, kanan = L === TEGAK ? 384 : 1184;
    const dk = L.bilik.dok, ybaw = bar(baris - 1), lo = L.lori, yLori = ybaw + L.alas[1] + 3 - 69 * lo.s;
    const g = (isi, sw = 3) => `<g stroke="${D}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round" fill="none">${isi}</g>`;
    let klip = '', bilik = '', mesin = '', daun = '';
    for (const id of ID) {
      const [x, b, w] = L.bilik[id], yb = bar(b), buka = Simpanan.s.dibuka[id];
      klip += `<clipPath id="p-b${id}"><rect x="${x}" y="${yb}" width="${w}" height="${L.surf + 3}"/></clipPath>`;
      bilik += `<rect x="${x}" y="${yb}" width="${w}" height="${H}" fill="${DINDING[id]}"/><rect x="${x}" y="${yb + L.surf - (L === TEGAK ? 34 : 52)}" width="${w}" height="${L === TEGAK ? 50 : 80}" fill="${LIS[id]}"/>${hiasan(id, x, w, yb)}<rect x="${x}" y="${yb + L.surf + 2}" width="${w}" height="${L.alas[1] - L.surf}" fill="#26394B"/>`;
      mesin += `<g class="p-mesin" data-mesin="${id}" transform="translate(${L.mx[id]} ${yb + L.surf}) scale(${L.s})">${mesinSvg(id, Simpanan.s.aras[id], L.s)}</g>`;
      if (!buka) daun += pintu(id, x, yb, w);
    }
    const bumbung = L === TEGAK
      ? `<path d="M58 40V14h20v26" fill="#8697A5"/><path d="M54 14h28" stroke-width="7"/><path d="M92 40V22h16v18" fill="#FF7A1A"/><path d="M88 22h24" stroke-width="6"/><path d="M150 40l14 -18h44l-14 18zM206 40l14 -18h44l-14 18z" fill="#1F7AE0"/><path d="M172 40l14 -18M228 40l14 -18" stroke-width="2"/><path d="M296 40a26 24 0 0 1 52 0z" fill="#7CC4F5"/><path d="M322 16V4" /><circle cx="322" cy="4" r="3.500" fill="#FF7A1A"/>`
      : `<path d="M96 44V6h28v38" fill="#8697A5"/><path d="M90 6h40" stroke-width="8"/><path d="M142 44V18h24v26" fill="#FF7A1A"/><path d="M137 18h34" stroke-width="7"/><path d="M430 44l22 -28h70l-22 28zM514 44l22 -28h70l-22 28zM598 44l22 -28h70l-22 28z" fill="#1F7AE0"/><path d="M465 44l22 -28M549 44l22 -28M633 44l22 -28" stroke-width="2.400"/><path d="M930 44a46 38 0 0 1 92 0z" fill="#7CC4F5"/><path d="M948 38q4 -20 20 -24" stroke="#fff" stroke-width="4"/><path d="M976 6V-8"/><rect x="1080" y="24" width="50" height="20" rx="3" fill="#FFC21A"/><path d="M1090 34h30" stroke-width="2.400"/>`;
    const asap = (L === TEGAK ? [[68, 6], [100, 12]] : [[110, -4], [154, 8]]).map(([x, yy], i) => `<circle class="p-asap${i ? ' b2' : ''}" cx="${x}" cy="${yy}" r="${L === TEGAK ? 7 : 11}" fill="#fff"/>`).join('');
    // tapak: dinding luar, lantai, alas
    const slab = Array.from({ length: baris }, (_, i) => `<rect x="${kiri}" y="${bar(i) + L.alas[1]}" width="${kanan - kiri}" height="${H - L.alas[1]}" fill="#5F7181"/>`).join('');
    const alas = ID.concat('dok').map(id => { const [x, b, w] = L.bilik[id]; return id === 'dok' ? '' : `<rect x="${x}" y="${bar(b) + L.alas[0] - 4}" width="${w}" height="${L.alas[1] - L.alas[0] + 4}" fill="#26394B" stroke="none"/>`; }).join('');
    const xs = L === TEGAK ? [[195, 0, 3]] : [[407, 0, 2], [793, 0, 2]];
    const tiang = xs.map(([x, a, b]) => `<path d="M${x} ${bar(a)}V${bar(b) - 8}" stroke-width="10"/><path d="M${x} ${bar(a)}V${bar(b) - 8}" stroke="#8697A5" stroke-width="4"/>`).join('');
    const lif = L.lif.map(([x, b]) => `<rect x="${x - tk / 2 - 4}" y="${y(b) + tk}" width="${tk + 8}" height="${H - tk * 2}" fill="#DDF0FC" stroke-width="2.400"/>`).join('');
    const dinding = L === TEGAK
      ? `<path d="M${kiri + 3} ${R}V${bar(3) - 8}M${kanan - 3} ${R}V${bar(2)}" stroke-width="10"/><path d="M${kiri + 3} ${R}V${bar(3) - 8}M${kanan - 3} ${R}V${bar(2)}" stroke="#8697A5" stroke-width="4"/>`
      : `<path d="M${kiri + 5} ${R}V${bar(1)}M${kanan - 5} ${R}V${bar(2) - 10}" stroke-width="14"/><path d="M${kiri + 5} ${R}V${bar(1)}M${kanan - 5} ${R}V${bar(2) - 10}" stroke="#8697A5" stroke-width="7"/>`;
    const dx = dk[0], dw = dk[2], dt = L === TEGAK ? 0 : 60;
    const dok = `<rect x="${dx - (L === TEGAK ? 0 : 16)}" y="${ybaw}" width="${dw + 16}" height="${H}" fill="#9BD4F8"/>${awan(dx + dw * .62, ybaw + (L === TEGAK ? 92 : 112), L === TEGAK ? .8 : 1.300)}<path d="M${dx - 20} ${ybaw + L.alas[0] + 4}q${dw * .25} -60 ${dw * .5} -22q${dw * .25} -70 ${dw * .5 + 40} 22z" fill="#8CCB8F"/><rect x="-3000" y="${ybaw + L.alas[0] + 2}" width="7000" height="${H}" fill="#5F7181"/>`;
    const lori = SVG_LORI.replace('<svg ', '<svg width="120" height="74" ').replace('stroke-width="3"', `stroke-width="${(3 / lo.s ** .8).toFixed(2)}"`);
    return `<svg class="p-svg" viewBox="0 0 ${W} ${tinggi}" aria-hidden="true" focusable="false"><defs>
      <pattern id="p-jalur" width="20" height="20" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="20" height="20" fill="#FFC21A"/><rect width="10" height="20" fill="#17293B"/></pattern>${klip}</defs>
      ${asap}${g(bumbung)}
      ${dok}${bilik}${g(lif)}${mesin}<g class="p-daun">${daun}</g>
      ${alas}${g(tiang + dinding + slab + `<rect x="${kiri - 4}" y="${R - 9}" width="${kanan - kiri + 8}" height="11" rx="3" fill="#FF7A1A"/>`)}
      ${g(`<path d="${d}" stroke-width="${tk + 5}"/><path d="${d}" stroke="#5F7181" stroke-width="${tk}"/><path class="p-tapak" d="${d}" stroke="#3C5063" stroke-width="${tk}" stroke-dasharray="10 10" stroke-linecap="butt"/><path d="${d}" stroke="${D}" stroke-width="${tk * .55}"/><path d="${d}" stroke="#C3CFD8" stroke-width="${tk * .34}" stroke-dasharray="0 ${tk}"/>`)}
      <path class="p-laluan" d="${d}" fill="none" stroke="none"/>
      <g class="p-produk"></g>
      ${L === TEGAK ? '' : robot(346, ybaw + L.alas[1] + 1, 1.250)}
      <g transform="translate(${lo.x} ${yLori}) scale(${lo.balik ? -lo.s : lo.s} ${lo.s})"><g class="p-lori">${lori}</g></g>
      ${g(`<path d="M${L === TEGAK ? `${dx + 2} ${ybaw}h${dw}l-8 14h-${dw - 8}z` : `${dx - 8} ${ybaw}h${dw + 4}v18h-${dw + 14}z`}" fill="#FF7A1A"/>`)}
      <g class="p-naik"></g></svg>`;
  }

  /* ---- PLAT & BUTANG ZON (HTML supaya teks kekal terbaca) ---- */
  const kotakZon = id => {
    const [x, b, w] = L.bilik[id], T = L.R + L.H * (L === TEGAK ? 3 : 2) + L.tanah;
    return `left:${x / L.W * 100}%;top:${(L.R + b * L.H) / T * 100}%;width:${w / L.W * 100}%;height:${L.alas[1] / T * 100}%;--al:${(L.alas[1] - L.alas[0]) / L.alas[1] * 100}%`;
  };
  const zonHtml = id => {
    const m = info(id);
    return `<button type="button" class="p-zon ${L.plat[id] ? 'p-' + L.plat[id] : ''}" data-zon="${id}" style="${kotakZon(id)};--z:${m.warna}"><span class="p-plat"><i>${id}</i><span><b>${m.nama}</b><small></small></span></span><span class="p-harga"></span><span class="p-alas"></span></button>`;
  };
  const jumBintang = id => [1, 2, 3].reduce((a, t) => a + Simpanan.bintang(id, t), 0);

  function kemasZon(id) {
    const b = $(`#kilang [data-zon="${id}"]`); if (!b) return;
    const s = Simpanan.s, m = info(id), buka = !!s.dibuka[id], stok = s.stok[id], bt = jumBintang(id), h = Simpanan.halanganBuka(id);
    b.classList.toggle('p-tutup', !buka); b.classList.toggle('p-boleh', !buka && !h);
    const tulis = (q, html) => { const e = $(q, b); if (e._h !== html) e.innerHTML = e._h = html; };
    tulis('.p-plat small', buka ? `${ikonBintang(true)}${bt} daripada 9` : m.zon);
    tulis('.p-harga', buka ? '' : `${ikon('kunci')}${ikonSyiling}<b>${HARGA_BUKA[id]}</b>`);
    tulis('.p-alas', buka ? (stok ? `${ikon('kotak')}<b>${stok}</b> stok untuk dijual` : 'Stok habis, jalankan syif') : (h ? (h.startsWith('Perlu') ? h : `Siapkan mesin ${id - 1} dahulu`) : 'Boleh dibuka sekarang'));
    b.setAttribute('aria-label', buka ? `Mesin ${id}: ${m.nama}, ${m.zon}. ${bt} daripada 9 bintang. Aras ${s.aras[id]}. ${stok ? `Stok ${stok}` : 'Stok habis, jalankan syif'}.` : `Mesin ${id}: ${m.nama}, ${m.zon}. Berkunci, harga ${HARGA_BUKA[id]} syiling. ${h || 'Boleh dibuka sekarang'}.`);
    const g = $(`#kilang [data-mesin="${id}"]`); g.classList.toggle('p-rehat', !stok); g.classList.toggle('p-mati', !buka);
  }

  /* ---- SYIF DISYORKAN ---- */
  function syor() {
    const buka = ID.filter(i => Simpanan.s.dibuka[i]);
    for (const id of buka) for (const t of [1, 2, 3]) if (Simpanan.tahapTerbuka(id, t) && !Simpanan.bintang(id, t)) return { id, t };
    const kunci = ID.find(i => !Simpanan.s.dibuka[i]); if (kunci) return { id: kunci, kunci: true };
    let min = null; for (const id of buka) for (const t of [1, 2, 3]) if (!min || Simpanan.bintang(id, t) < Simpanan.bintang(min.id, min.t)) min = { id, t };
    return min;
  }
  const mula = (id, t) => { if (Misi.semua[id]) { Bunyi.klik(); App.mulaMisi(id, t); } else bukaPanel(id); };

  /* ---- PAPAN STATUS ---- */
  let lama = null;
  const rekod = () => { const s = Simpanan.s; return { buka: { ...s.dibuka }, aras: { ...s.aras } }; };
  function kemas() {
    const k = $('#kilang'); if (!k || k.hidden || !$('.p-peta', k)) return;
    const s = Simpanan.s, jb = Simpanan.jumlahBintang(), th = Simpanan.tahapKilang(), isi = th >= 10 ? 5 : jb % 5, y = syor(), m = info(y.id);
    const tulis = (q, h) => { const e = $(q, k); if (e._h !== h) e.innerHTML = e._h = h; };
    tulis('#p-syiling', String(s.syiling)); tulis('#p-tahap', String(th)); tulis('#p-gelaran', Simpanan.gelaran()); tulis('#p-misi', String(Simpanan.misiSelesai()));
    tulis('#p-bintang', `<span class="brs-bintang" aria-hidden="true">${[0, 1, 2, 3, 4].map(i => ikonBintang(i < isi)).join('')}</span><span>${th >= 10 ? 'Tahap tertinggi' : `ke tahap ${th + 1}`}</span>`);
    tulis('#p-syor', y.kunci ? `Buka ${m.zon.toLowerCase()} (${HARGA_BUKA[y.id]} syiling)` : `${m.nama}, tahap ${NAMA_TAHAP[y.t - 1].toLowerCase()}`);
    tulis('#p-hantar', `${s.pesanan} pesanan dihantar`);
    for (const id of ID) {
      if (lama && lama.aras[id] !== s.aras[id]) { const g = $(`[data-mesin="${id}"]`, k); g.innerHTML = mesinSvg(id, s.aras[id], L.s); }
      if (lama && !lama.buka[id] && s.dibuka[id]) angkatPintu(id);
      kemasZon(id);
    }
    lama = rekod();
    if (panel) kemasPanel();
    hidupkan();
  }
  function angkatPintu(id) {
    const p = $(`#kilang [data-pintu="${id}"]`); if (!p) return;
    const a = p.animate([{ transform: 'none' }, { transform: 'translateY(6px)', offset: .12 }, { transform: `translateY(${-L.surf - 20}px)` }], { duration: kurangGerak() ? 1 : 1500, delay: 250, easing: 'cubic-bezier(.5,0,.3,1)', fill: 'both' });
    a.finished.then(() => p.parentNode && p.parentNode.remove()).catch(() => {});
  }

  /* ---- SIMULASI STOK ---- */
  let raf = 0, dulu = 0, jalan = [], jeda = {}, garis = null, panjang = 0, mulaDi = {};
  const nampak = () => !$('#kilang').hidden && !document.hidden;
  const bilJalan = id => jalan.reduce((a, p) => a + (p.id === id), 0);
  const berhenti = () => { cancelAnimationFrame(raf); raf = 0; };
  const kosongkan = () => { berhenti(); jalan.forEach(p => p.g.remove()); jalan = []; };
  const adaKerja = () => jalan.length > 0 || ID.some(id => Simpanan.s.dibuka[id] && Simpanan.s.stok[id] > 0);
  function hidupkan() { if (!raf && garis && nampak() && adaKerja()) { dulu = 0; raf = requestAnimationFrame(langkah); } }
  function ukurLaluan() {
    garis = $('#kilang .p-laluan'); panjang = garis.getTotalLength();
    for (const id of ID) {
      const yy = L.R + L.bilik[id][1] * L.H + L.bc; let baik = 0, jr = Infinity;
      for (let i = 0; i <= panjang; i += 3) { const q = garis.getPointAtLength(i), j = Math.hypot(q.x - L.mx[id], q.y - yy); if (j < jr) { jr = j; baik = i; } }
      mulaDi[id] = baik; jeda[id] = .5 + Math.random();
    }
  }
  const ns = t => document.createElementNS('http://www.w3.org/2000/svg', t);
  function letak(p) {
    const q = garis.getPointAtLength(p.d), r = garis.getPointAtLength(Math.min(panjang, p.d + 2)), v = Math.hypot(r.x - q.x, r.y - q.y) || 1, rata = p.d + 2 >= panjang ? 1 : Math.abs(r.x - q.x) / v;
    const besar = L.sp * Math.min(1, .35 + p.umur * 3);
    p.g.setAttribute('transform', `translate(${q.x.toFixed(1)} ${(q.y - rata * (L.tali / 2 + 12 * besar)).toFixed(1)}) scale(${besar.toFixed(2)})`);
  }
  function keluarkan(id) {
    const g = ns('g'); g.innerHTML = produkSvg(id); g.dataset.unit = id; $('#kilang .p-produk').append(g);
    const p = { id, g, d: kurangGerak() ? panjang - 40 : mulaDi[id], umur: 0 }; jalan.push(p); letak(p);
    const m = $(`#kilang [data-mesin="${id}"] > g`); if (m && !kurangGerak()) m.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.05,.93)' }, { transform: 'scale(1)' }], { duration: 260 });
  }
  function langkah(t) {
    raf = 0; if (!nampak()) return;
    const dt = dulu ? Math.min(.1, (t - dulu) / 1000) : 0; dulu = t;
    for (const id of ID) {
      if (!Simpanan.s.dibuka[id] || Simpanan.s.stok[id] - bilJalan(id) <= 0) continue;
      jeda[id] -= dt; if (jeda[id] <= 0) { jeda[id] = 1.5 + Math.random(); keluarkan(id); }
    }
    const laju = panjang / 10, sampai = [];
    for (const p of jalan) { p.d += laju * dt; p.umur += dt; if (p.d >= panjang - 4) sampai.push(p); else letak(p); }
    if (sampai.length) { jalan = jalan.filter(p => !sampai.includes(p)); for (const p of sampai) { p.g.remove(); const u = Simpanan.jualStok(p.id); if (u) terjual(u); } }
    if (!raf && adaKerja()) raf = requestAnimationFrame(langkah);
  }
  function terjual(u) {
    const [x, b, w] = L.bilik.dok, e = ns('text'), lo = L.lori, k = L === TEGAK ? 1 : 1.6;
    e.setAttribute('x', lo.balik ? lo.x - 60 : x + w * .5); e.setAttribute('y', L.R + b * L.H + L.surf - (L === TEGAK ? 58 : 118)); e.setAttribute('font-size', 26 * k); e.textContent = '+' + u;
    $('#kilang .p-naik').append(e);
    const a = e.animate([{ transform: 'translateY(14px)', opacity: 0 }, { opacity: 1, offset: .25 }, { opacity: 1, offset: .7 }, { transform: 'translateY(-16px)', opacity: 0 }], { duration: 1100 });
    a.finished.then(() => e.remove()).catch(() => e.remove());
    if (!kurangGerak()) { $('#kilang .p-lori').animate([{ transform: 'none' }, { transform: 'translateY(-3px)' }, { transform: 'none' }], { duration: 220 }); $('#kilang .p-duit').animate([{ transform: 'none' }, { transform: 'scale(1.08)' }, { transform: 'none' }], { duration: 220 }); }
  }

  /* ---- PANEL MESIN ---- */
  let panel = null;
  const kesan = a => a ? `Upah +${a * 20}%, masa +${a * 15}%, ${1 + a} syiling setiap stok` : 'Upah biasa, masa biasa, 1 syiling setiap stok';
  function isiPanel(id) {
    const m = info(id), s = Simpanan.s, a = s.aras[id], buka = s.dibuka[id], y = syor();
    const kepala = `<div class="p-kep" style="--z:${m.warna};--d:${DINDING[id]}"><svg viewBox="-88 -126 176 138" aria-hidden="true" class="${buka ? '' : 'p-mati'}"><rect x="-88" y="0" width="176" height="14" fill="#26394B"/>${mesinSvg(id, a)}</svg><div><h2 tabindex="-1">${m.nama}</h2><p>${m.zon}</p></div><button type="button" class="btn-ik" data-aksi="tutup" aria-label="Tutup panel">${ikon('silang')}</button></div>`;
    if (!buka) return `${kepala}<div class="p-isi"><p>${m.ringkas}</p><div class="p-kunci"><span class="p-besar">${ikonSyiling}<b>${HARGA_BUKA[id]}</b></span><p data-sebab></p></div><button type="button" class="btn utama" data-aksi="buka">${ikon('kunci')}Buka kawasan</button></div>`;
    const syif = [1, 2, 3].map(t => {
      const tb = Simpanan.tahapTerbuka(id, t), ada = !!Misi.semua[id], b = Simpanan.bintang(id, t), i = m.tahap && m.tahap[t - 1];
      return `<li class="${tb ? '' : 'p-tak'}"><div><b>${NAMA_TAHAP[t - 1]}</b>${tb ? bintangHtml(b) : ''}<span>${!tb ? `Siapkan tahap ${NAMA_TAHAP[t - 2]} dahulu` : i ? i.info : 'Mesin ini sedang dipasang'}</span></div><button type="button" class="btn ${tb && y.id === id && y.t === t ? 'utama' : ''}" data-aksi="mula-${t}" ${tb && ada ? '' : 'disabled'} aria-label="${tb ? 'Mula' : 'Berkunci:'} syif ${NAMA_TAHAP[t - 1]}">${tb ? (b ? 'Ulang' : 'Mula') : ikon('kunci')}</button></li>`;
    }).join('');
    const h = Simpanan.hargaAras(id);
    return `${kepala}<div class="p-isi"><p>${m.ringkas}</p><p class="p-stok">${ikon('kotak')}<span data-stok></span></p><h3>Pilih syif</h3><ol class="p-syif">${syif}</ol>
      <h3>Naik taraf mesin</h3><div class="p-aras" role="img" aria-label="Aras ${a} daripada 3">${[1, 2, 3].map(i => `<i class="${i <= a ? 'ada' : ''}"></i>`).join('')}<b>Aras ${a}</b></div>
      <dl class="p-kesan"><dt>Sekarang</dt><dd>${kesan(a)}</dd>${h === null ? '' : `<dt>Aras ${a + 1}</dt><dd>${kesan(a + 1)}</dd>`}</dl>
      ${h === null ? '<p class="p-penuh">Mesin ini sudah di aras tertinggi.</p>' : `<button type="button" class="btn" data-aksi="naik">${ikon('naik')}Naik taraf ${ikonSyiling}${h}</button><p data-kurang></p>`}</div>`;
  }
  function kemasPanel(paksa) {
    const { d, id } = panel, s = Simpanan.s, tanda = `${!!s.dibuka[id]}|${s.aras[id]}`, badan = $('.dlg-badan', d);
    if (paksa || panel.tanda !== tanda) {
      const f = d.contains(document.activeElement) && document.activeElement.dataset.aksi; panel.tanda = tanda; badan.innerHTML = isiPanel(id);
      if (!paksa) { const e = f && $(`[data-aksi="${f}"]`, d); (e && !e.disabled ? e : $('h2', d)).focus(); $('.p-kep svg', d).classList.add('p-lantun'); }
    }
    // Bahagian yang berubah semasa stok dijual: kemas teks sahaja supaya ketikan tidak terputus.
    const isi = (q, t) => { const e = $(q, d); if (e && e.textContent !== t) e.textContent = t; }, off = (q, v) => { const e = $(q, d); if (e && e.disabled !== v) e.disabled = v; };
    const hb = Simpanan.halanganBuka(id), h = Simpanan.hargaAras(id);
    isi('[data-sebab]', hb || `Anda ada ${s.syiling} syiling. Kawasan ini sedia dibuka.`); off('[data-aksi="buka"]', !!hb);
    isi('[data-stok]', s.stok[id] ? `${s.stok[id]} stok sedang dijual, ${1 + s.aras[id]} syiling seunit` : 'Stok habis. Jalankan syif untuk menghasilkan stok.');
    if (h !== null) { off('[data-aksi="naik"]', s.syiling < h); isi('[data-kurang]', s.syiling < h ? `Perlu ${h - s.syiling} syiling lagi` : `Anda ada ${s.syiling} syiling`); }
  }
  function bukaPanel(id) {
    Bunyi.klik(); if (panel) panel.d._tutup();
    const janji = UI.dialog({ kelas: 'p-panel', html: '', butang: [], bolehTutup: true }), d = $$('.p-panel').pop(), ini = panel = { d, id };
    d.removeAttribute('aria-labelledby'); d.setAttribute('aria-label', `Panel mesin ${info(id).nama}`);
    kemasPanel(true); $('h2', d).focus();
    janji.then(() => { if (panel === ini) panel = null; });
    d.addEventListener('click', e => {
      if (e.target === d) return d._tutup();
      const b = e.target.closest('[data-aksi]'); if (!b || b.disabled) return; const a = b.dataset.aksi;
      if (a === 'tutup') { Bunyi.klik(); d._tutup(); }
      else if (a === 'buka') {
        if (Simpanan.halanganBuka(id)) return;
        d._tutup(); panel = null; $(`#kilang [data-zon="${id}"]`).scrollIntoView({ block: 'center', behavior: kurangGerak() ? 'auto' : 'smooth' });
        if (Simpanan.buka(id)) { Bunyi.mesin(); UI.toast(`${info(id).zon} dibuka`); }
      }
      else if (a === 'naik') { if (Simpanan.naikAras(id)) { Bunyi.menang(); UI.toast(`${info(id).nama} kini aras ${Simpanan.s.aras[id]}`); } }
      else if (a.startsWith('mula-')) mula(id, +a.slice(5));
    });
  }

  /* ---- KAKI HALAMAN PEMILIK ---- */
  const kaki = () => `<footer class="p-milik"><div class="p-mk">
    <a class="p-tgk" href="https://t.me/cgikhwann" target="_blank" rel="noopener" aria-label="Komuniti Telegram Cg. Ikhwan" title="Sertai Komuniti Cg. Ikhwan di Telegram"><svg viewBox="0 0 240 240" aria-hidden="true"><defs><linearGradient id="p-tgg" x1=".5" y1="0" x2=".5" y2="1"><stop offset="0" stop-color="#2AABEE"/><stop offset="1" stop-color="#229ED9"/></linearGradient></defs><circle cx="120" cy="120" r="120" fill="url(#p-tgg)"/><path fill="#fff" d="M54.3 118.8c35-15.2 58.3-25.3 70-30.2 33.3-13.9 40.3-16.3 44.8-16.4 1 0 3.2.2 4.7 1.4 1.2 1 1.5 2.3 1.7 3.3.2 1 .4 3.1.2 4.7-1.8 19-9.6 65.1-13.6 86.3-1.7 9-5 12-8.2 12.3-7 .6-12.3-4.6-19-9-10.6-6.9-16.5-11.2-26.8-18-11.9-7.8-4.2-12.1 2.6-19.1 1.8-1.8 32.5-29.8 33.1-32.3.1-.3.1-1.5-.6-2.1-.7-.6-1.7-.4-2.5-.2-1.1.2-17.9 11.4-50.6 33.5-4.8 3.3-9.1 4.9-13 4.8-4.3-.1-12.5-2.4-18.7-4.4-7.5-2.4-13.5-3.7-13-7.9.3-2.2 3.3-4.4 8.9-6.7z"/></svg></a>
    <div><b class="p-mn">Fraction <span>Factory</span></b><span class="p-mp">Cikgu Ikhwan</span><a class="p-tgt" href="https://t.me/cgikhwann" target="_blank" rel="noopener">Sertai komuniti di Telegram →</a></div></div>
    <p class="p-mc">© 2026 Fraction Factory · <span>Hak cipta terpelihara</span></p><p class="p-mc p-mj">Percuma untuk guru dan murid · Dilarang dijual</p>
    <button type="button" class="p-padam" id="p-padam">Padam kemajuan</button></footer>`;

  /* ---- PAPAR ---- */
  function papar() {
    const k = $('#kilang'); kosongkan(); L = mq.matches ? LEBAR : TEGAK; lama = null;
    const T = L.R + L.H * (L === TEGAK ? 3 : 2) + L.tanah;
    const [dx, db, dw] = L.bilik.dok;
    k.innerHTML = `<div class="p-dunia p-${L.kelas}"><svg class="p-langit" viewBox="0 0 800 260" preserveAspectRatio="xMidYMin slice" aria-hidden="true">${awan(60, 96, 1.1)}${awan(330, 60, .8)}${awan(600, 110, 1.300)}${awan(470, 190, .9)}</svg>
      <header class="p-atas">
        <h1 class="p-logo" aria-label="Fraction Factory"><span aria-hidden="true">Fraction</span><i aria-hidden="true"></i><span aria-hidden="true">Factory</span></h1>
        <p class="p-tag">Kilang Pecahan</p>
        <div class="p-kanan-atas"><div class="p-duit">${ikonSyiling}<b id="p-syiling"></b><span>syiling</span></div><button type="button" class="btn-ik" id="p-bunyi"></button></div>
        <div class="p-status"><div class="p-th"><b id="p-tahap"></b><div><span class="p-kecil">Tahap kilang</span><strong id="p-gelaran"></strong><div id="p-bintang"></div></div></div><div class="p-ms"><b id="p-misi"></b><span>daripada 15<br>misi selesai</span></div></div>
        <button type="button" class="btn utama p-main" id="p-main">${ikon('main')}<span>Mula bermain<small id="p-syor"></small></span></button>
      </header>
      <main class="p-peta" aria-label="Peta kawasan kilang" style="aspect-ratio:${L.W}/${T};--nis:${L.W / T}">${lukis()}${ID.map(zonHtml).join('')}
        <div class="p-zon p-dok" style="left:${dx / L.W * 100}%;top:${(L.R + db * L.H) / T * 100}%;width:${dw / L.W * 100}%"><span class="p-plat"><span><b>Dok lori</b><small id="p-hantar"></small></span></span></div></main></div>${kaki()}
      <svg width="0" height="0" class="p-defs" aria-hidden="true"><defs><clipPath id="p-k1"><rect x="-42" y="-104" width="84" height="58" rx="16"/></clipPath><clipPath id="p-k2"><circle cy="-54" r="24"/></clipPath><clipPath id="p-k5"><circle cy="-64" r="19"/></clipPath></defs></svg>`;
    App.bunyiBtn($('#p-bunyi'));
    $$('[data-zon]', k).forEach(b => b.onclick = () => bukaPanel(+b.dataset.zon));
    $('#p-main').onclick = () => { const y = syor(); y.kunci ? bukaPanel(y.id) : mula(y.id, y.t); };
    $('#p-padam').onclick = async () => {
      Bunyi.klik();
      const v = await UI.dialog({ tajuk: 'Padam semua kemajuan?', html: '<p>Syiling, bintang, stok dan mesin yang sudah dibuka akan hilang. Kilang bermula semula dari bengkel kecil.</p>', butang: [{ teks: 'Simpan kemajuan', nilai: 'tidak', kelas: 'utama' }, { teks: 'Padam semua', nilai: 'ya' }], bolehTutup: true });
      if (v === 'ya') { Simpanan.padam(); papar(); scrollTo(0, 0); UI.toast('Kemajuan dipadam', 'info'); }
    };
    if (!k.hidden) { ukurLaluan(); kemas(); }
  }
  document.addEventListener('kilang:ubah', kemas);
  document.addEventListener('visibilitychange', () => document.hidden ? berhenti() : hidupkan());
  mq.addEventListener('change', () => { if (!$('#kilang').hidden) papar(); });
  return { papar };
})();
