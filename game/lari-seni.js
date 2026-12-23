'use strict';
/* =================== LARI PECUT · SENI ===================
   Semua lukisan game ini: SVG yang dijana di sini, kemudian ditukar kepada tekstur Phaser (LR_SIAP).
   Setiap lukisan: [lebar, tinggi, isi svg]. Asas (tapak) objek sentiasa di tengah bawah. */
const LR_SENI = (() => {
  let benih = 7; const rnd = () => (benih = (benih * 16807) % 2147483647) / 2147483647, R = (a, b) => a + rnd() * (b - a), f = n => n.toFixed(1);
  const grad = (id, a, tegak = 1) => `<linearGradient id="${id}" x1="0" y1="0" x2="${tegak ? 0 : 1}" y2="${tegak ? 1 : 0}">${a.map(([o, c, op]) => `<stop offset="${o}" stop-color="${c}"${op != null ? ` stop-opacity="${op}"` : ''}/>`).join('')}</linearGradient>`;
  const S = {};

  /* ---------- pelari (dilihat dari belakang), berasingan supaya boleh bergerak ---------- */
  S.badan = [104, 104, `<defs>${grad('b', [[0, '#FFFFFF'], [.55, '#F3F6FB'], [1, '#C9D3E4']])}</defs>
    <path d="M22 12Q52 2 82 12Q96 16 98 34L93 44 84 40 86 96Q52 106 18 96L20 40 11 44 6 34Q8 16 22 12Z" fill="url(#b)"/>
    <path d="M38 7Q52 14 66 7L64 3Q52 7 40 3Z" fill="#DCE4F0"/><path d="M18 90Q52 100 86 90L86 98Q52 108 18 98Z" fill="#2B2A26"/>`];
  S.beg = [84, 92, `<defs>${grad('g', [[0, '#3B82F6'], [1, '#1E40AF']])}${grad('p', [[0, '#2563EB'], [1, '#1D3FA8']])}</defs>
    <path d="M30 8Q42-4 54 8" fill="none" stroke="#1E3A8A" stroke-width="6" stroke-linecap="round"/>
    <path d="M12 26Q12 6 42 6T72 26L77 76Q77 90 62 90H22Q7 90 7 76Z" fill="url(#g)"/>
    <path d="M15 24Q17 10 42 10Q30 12 24 26L20 60 12 62Z" fill="#93C5FD" opacity=".45"/>
    <path d="M11 36Q42 45 73 36" fill="none" stroke="#FBBF24" stroke-width="4"/>
    <rect x="17" y="50" width="50" height="33" rx="9" fill="url(#p)" stroke="#172E7C" stroke-width="2"/>
    <path d="M22 58H62" stroke="#FBBF24" stroke-width="3" stroke-linecap="round"/><path d="M42 58v7" stroke="#FDE68A" stroke-width="3" stroke-linecap="round"/>
    <path d="M9 58q-6 8 0 18M75 58q6 8 0 18" stroke="#1E3A8A" stroke-width="4" fill="none"/>`];
  S.kepala = [76, 82, `<defs>${grad('t', [[0, '#F87171'], [1, '#B91C1C']])}${grad('k', [[0, '#C98B5F'], [1, '#A86B43']])}</defs>
    <rect x="29" y="62" width="18" height="18" rx="6" fill="#A2663F"/>
    <ellipse cx="9" cy="47" rx="6" ry="9" fill="#B97A50"/><ellipse cx="67" cy="47" rx="6" ry="9" fill="#B97A50"/>
    <path d="M10 40Q10 10 38 10T66 40Q66 62 54 68Q38 75 22 68Q10 62 10 40Z" fill="url(#k)"/>
    <path d="M10 38H66Q67 54 58 60Q50 66 38 66T18 60Q9 54 10 38Z" fill="#241A17"/>
    <path d="M8 40Q7 6 38 6T68 40Q54 47 38 47T8 40Z" fill="url(#t)"/><path d="M38 6V47M22 10Q17 26 19 45M54 10Q59 26 57 45" stroke="#991B1B" stroke-width="2" fill="none" opacity=".7"/>
    <path d="M15 28Q18 13 33 10Q22 18 21 33Z" fill="#FFF" opacity=".28"/><circle cx="38" cy="7" r="4" fill="#FBBF24"/>
    <path d="M27 47Q38 34 49 47Z" fill="#241A17"/><path d="M26 46Q38 52 50 46" fill="none" stroke="#FBBF24" stroke-width="4" stroke-linecap="round"/>`];
  S.lengan = [34, 76, `<defs>${grad('l', [[0, '#CF9166'], [1, '#A86B43']])}</defs>
    <path d="M9 22Q7 44 10 58Q11 73 18 73T26 60Q29 42 27 22Z" fill="url(#l)"/><path d="M10 58q8 5 16 0" stroke="#8A5433" stroke-width="2" fill="none" opacity=".6"/>
    <rect x="9" y="50" width="17" height="5" rx="2" fill="#0F172A"/>
    <path d="M4 10Q6 0 17 0T31 11L31 31Q18 37 5 31Z" fill="#F1F5FB"/><path d="M5 27Q18 34 31 27V31Q18 38 5 31Z" fill="#C5D0E2"/>`];
  S.peha = [40, 58, `<defs>${grad('h', [[0, '#5B6B3A'], [1, '#46542C']])}</defs><path d="M4 4Q20-3 36 4L33 50Q20 60 7 50Z" fill="url(#h)"/><path d="M9 8Q8 30 11 48" stroke="#7B8C52" stroke-width="3" fill="none" opacity=".6"/>`];
  S.betis = [34, 58, `<defs>${grad('s', [[0, '#4C5A30'], [1, '#3C4825']])}</defs><path d="M4 5Q17-3 30 5L27 54Q17 59 7 54Z" fill="url(#s)"/><path d="M7 50Q17 55 27 50V55Q17 60 7 55Z" fill="#303B1D"/>`];
  S.tumit = [36, 26, `<path d="M6 8Q18-4 30 8L33 20Q33 25 28 25H8Q3 25 3 20Z" fill="#F8FAFC"/><path d="M3 19H33V22Q33 26 28 26H8Q3 26 3 22Z" fill="#94A3B8"/><path d="M14 5h8v12h-8Z" fill="#38BDF8"/>`];
  S.tapak = [36, 50, `<path d="M18 1Q33 1 32 20Q31 30 30 36Q30 49 18 49T6 36Q5 30 4 20Q3 1 18 1Z" fill="#E2E8F0" stroke="#94A3B8" stroke-width="2"/><path d="M9 13H27M9 20H27M10 27H26M12 38H24M12 43H24" stroke="#94A3B8" stroke-width="3" stroke-linecap="round"/>`];

  /* ---------- syiling, halangan ---------- */
  S.syiling = [72, 72, `<defs><radialGradient id="a" cx=".38" cy=".32"><stop offset="0" stop-color="#FFF3B0"/><stop offset=".5" stop-color="#FCC931"/><stop offset="1" stop-color="#E79A0B"/></radialGradient></defs>
    <circle cx="36" cy="37" r="34" fill="#A65F06"/><circle cx="36" cy="35" r="33" fill="url(#a)"/><circle cx="36" cy="35" r="25" fill="none" stroke="#C97F0A" stroke-width="3"/>
    <path d="M36 17l5.6 11.6 12.7 1.7-9.3 8.8 2.3 12.6L36 45.6l-11.3 6.1L27 39.1l-9.3-8.8 12.7-1.7Z" fill="#C97F0A"/><path d="M36 15l5.6 11.6 12.7 1.7-9.3 8.8 2.3 12.6L36 43.6l-11.3 6.1L27 37.1l-9.3-8.8 12.7-1.7Z" fill="#FFF1A8"/>`];
  S.palang = [176, 108, `<defs>${grad('d', [[0, '#FFFFFF'], [1, '#D7DDE8']])}<clipPath id="c"><rect x="6" y="26" width="164" height="38" rx="7"/></clipPath></defs>
    <path d="M30 30L18 104M30 30L42 104M146 30L134 104M146 30L158 104" stroke="#475569" stroke-width="8" stroke-linecap="round"/>
    <rect x="6" y="26" width="164" height="38" rx="7" fill="url(#d)"/><g clip-path="url(#c)" fill="#E23B3B"><path d="M8 66L38 24H62L32 66ZM56 66L86 24H110L80 66ZM104 66L134 24H158L128 66ZM152 66L182 24H206L176 66Z"/></g>
    <rect x="6" y="26" width="164" height="38" rx="7" fill="none" stroke="#7F1D1D" stroke-width="3"/><rect x="10" y="29" width="156" height="7" rx="3" fill="#FFF" opacity=".4"/>
    ${[30, 146].map(x => `<circle cx="${x}" cy="15" r="12" fill="#F59E0B" stroke="#92400E" stroke-width="3"/><circle cx="${x - 4}" cy="11" r="4" fill="#FEF3C7"/>`).join('')}`];
  S.tong = [104, 128, `<defs>${grad('t', [[0, '#1E3A8A'], [.25, '#3B82F6'], [.42, '#7DB3FF'], [.7, '#2563EB'], [1, '#172E7C']], 0)}</defs>
    <path d="M6 16V112Q52 138 98 112V16Z" fill="url(#t)"/><path d="M6 44Q52 66 98 44V58Q52 80 6 58ZM6 82Q52 104 98 82V94Q52 116 6 94Z" fill="#FDE68A"/><path d="M6 44Q52 66 98 44V58Q52 80 6 58ZM6 82Q52 104 98 82V94Q52 116 6 94Z" fill="url(#t)" opacity=".22"/>
    <ellipse cx="52" cy="17" rx="46" ry="15" fill="#1E40AF"/><ellipse cx="52" cy="16" rx="39" ry="11" fill="#5B9BFF"/><ellipse cx="66" cy="17" rx="8" ry="3.4" fill="#172E7C"/>`];
  const nanas = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0-22Q-16-40-20-34Q-10-28-6-20ZM0-22Q16-40 20-34Q10-28 6-20ZM0-20Q-8-46 0-52Q8-46 0-20Z" fill="#2F9E44"/><ellipse cy="2" rx="17" ry="23" fill="#F2A516"/><path d="M-14-9L10 20M-16 3L2 25M-6-19L16 8M14-9L-10 20M16 3L-2 25M6-19L-16 8" stroke="#B86A08" stroke-width="2.4"/></g>`;
  S.peti = [148, 128, `<defs>${grad('w', [[0, '#D99B55'], [1, '#A8682C']])}</defs>${nanas(36, 40, 1)}${nanas(112, 40, 1)}${nanas(74, 36, 1.1)}
    <rect x="8" y="50" width="132" height="76" rx="5" fill="#6B3E17"/>${[0, 1, 2].map(i => `<rect x="6" y="${52 + i * 25}" width="136" height="21" rx="4" fill="url(#w)"/><path d="M14 ${59 + i * 25}h${70 - i * 13}M${98 - i * 9} ${65 + i * 25}h34" stroke="#8A5320" stroke-width="2" stroke-linecap="round" opacity=".7"/>`).join('')}
    <rect x="6" y="50" width="15" height="77" rx="4" fill="#C4823F"/><rect x="127" y="50" width="15" height="77" rx="4" fill="#C4823F"/>${[60, 86, 112].map(y => `<circle cx="13.5" cy="${y}" r="2.6" fill="#5B3413"/><circle cx="134.5" cy="${y}" r="2.6" fill="#5B3413"/>`).join('')}`];
  S.lembu = [206, 168, `<defs>${grad('m', [[0, '#C98547'], [1, '#8F5225']])}</defs>
    <path d="M22 62Q6 78 12 118" stroke="#8F5225" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M12 112q-7 14 0 20q8-6 2-20Z" fill="#3B2213"/>
    <path d="M44 104L40 160H56L62 112M132 106L130 160H146L152 108" fill="#6F3E1B"/>
    <path d="M20 66Q22 46 56 46Q84 52 112 42Q136 32 152 46Q168 62 160 92Q154 116 124 118H54Q18 116 20 66Z" fill="url(#m)"/>
    <path d="M26 72L26 160H43L50 108M112 108L112 160H129L136 104" fill="#A8652F"/><path d="M26 151h17v9H26ZM112 151h17v9h-17ZM40 153h16v7H40ZM130 153h16v7h-16Z" fill="#2A1A10"/>
    <path d="M60 116Q90 126 118 116Q108 128 88 128T60 116Z" fill="#E3B387"/><path d="M34 58Q58 50 88 56" stroke="#E5AE78" stroke-width="6" fill="none" stroke-linecap="round" opacity=".55"/>
    <path d="M150 40Q146 22 156 14M182 38Q188 22 180 12" stroke="#EADFC9" stroke-width="7" fill="none" stroke-linecap="round"/>
    <path d="M148 46Q130 38 128 50Q138 58 150 54ZM184 46Q202 38 204 50Q194 58 184 54Z" fill="#8F5225"/>
    <path d="M146 44Q166 30 188 44Q192 66 182 90Q166 100 152 90Q142 66 146 44Z" fill="#B87238"/><path d="M151 78Q166 70 183 78Q186 98 167 100T151 78Z" fill="#EBC6A2"/>
    <circle cx="160" cy="87" r="3" fill="#5B3413"/><circle cx="174" cy="87" r="3" fill="#5B3413"/><circle cx="156" cy="62" r="5" fill="#1C120B"/><circle cx="178" cy="62" r="5" fill="#1C120B"/><circle cx="157.500" cy="60" r="1.700" fill="#FFF"/><circle cx="179.500" cy="60" r="1.700" fill="#FFF"/>
    <path d="M150 98Q166 108 182 97" stroke="#DC2626" stroke-width="5" fill="none"/><circle cx="166" cy="108" r="7" fill="#FBBF24" stroke="#A65F06" stroke-width="2"/>`];

  /* ---------- tumbuhan ---------- */
  const pelepah = (x, y, a, L, jatuh, c1, c2) => { // satu pelepah kelapa: tulang melengkung + helai daun
    let up = '', dn = ''; const P = t => { const d = L * t; return [x + Math.cos(a) * d, y + Math.sin(a) * d + jatuh * t * t]; };
    for (let i = 1; i <= 15; i++) { const t = i / 15, [px, py] = P(t), l = 34 * Math.sin(Math.PI * (.14 + t * .8)) + 6, arah = Math.cos(a) >= 0 ? 1 : -1;
      up += `M${f(px - 4 * arah)} ${f(py)}Q${f(px + l * .5 * arah)} ${f(py - l * .15)} ${f(px + l * .75 * arah)} ${f(py + l * .5)}Q${f(px + l * .25 * arah)} ${f(py + l * .2)} ${f(px + 4 * arah)} ${f(py + 2)}Z`;
      dn += `M${f(px - 4 * arah)} ${f(py)}Q${f(px + l * .05 * arah)} ${f(py + l * .5)} ${f(px + l * .3 * arah)} ${f(py + l * 1.15)}Q${f(px + l * .2 * arah)} ${f(py + l * .4)} ${f(px + 4 * arah)} ${f(py)}Z`; }
    const m = P(.5), e = P(1); return `<path d="${dn}" fill="${c2}"/><path d="${up}" fill="${c1}"/><path d="M${x} ${y}Q${f(2 * m[0] - (x + e[0]) / 2)} ${f(2 * m[1] - (y + e[1]) / 2)} ${f(e[0])} ${f(e[1])}" stroke="#A3B94A" stroke-width="3" fill="none" stroke-linecap="round"/>`; };
  S.kelapa = [340, 470, `<defs>${grad('b', [[0, '#7A5A3A'], [.45, '#C09A6B'], [1, '#6B4A2C']], 0)}</defs>
    <path d="M150 468Q176 300 158 128L176 126Q204 300 196 468Q172 474 150 468Z" fill="url(#b)"/>${Array.from({ length: 17 }, (_, i) => { const y = 148 + i * 19, k = (y - 128) / 340, x = 160 + 15 * Math.sin(k * 2.6); return `<path d="M${f(x - 1 - k * 3)} ${y}q${f(11 + k * 8)} 7 ${f(20 + k * 14)} 0" stroke="#5C3F24" stroke-width="2.600" fill="none" opacity=".55"/>`; }).join('')}
    ${[[-2.75, 120, 60], [-.4, 120, 60], [3.0, 128, 110], [.15, 128, 110]].map(([a, L, j]) => pelepah(167, 124, a, L, j, '#2F7D3B', '#1F5E2C')).join('')}
    ${[[148, 138], [172, 146], [188, 134], [160, 128]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="13" fill="#7C9A2E"/><circle cx="${x - 4}" cy="${y - 4}" r="4.500" fill="#C6DA74" opacity=".8"/>`).join('')}
    ${[[-2.2, 118, 50], [-.95, 118, 50], [-1.6, 106, 6], [-2.6, 140, 100], [-.55, 140, 100]].map(([a, L, j]) => pelepah(167, 122, a, L, j, '#4CAF50', '#2E8B40')).join('')}`];
  const daunP = (a, L, W, c1, c2) => `<g transform="translate(120 128) rotate(${a})"><path d="M0 0Q${-W} ${-L * .45} 0 ${-L}Q${W} ${-L * .45} 0 0Z" fill="${c1}"/><path d="M0 0Q${W} ${-L * .45} 0 ${-L}Z" fill="${c2}"/><path d="M0 0V${-L + 4}" stroke="#DDEBA0" stroke-width="3.500"/>${[.25, .4, .55, .7, .84].map(t => `<path d="M0 ${f(-L * t)}L${f(-W * .42)} ${f(-L * t - 10)}M0 ${f(-L * t)}L${f(W * .42)} ${f(-L * t - 10)}" stroke="${c1}" stroke-width="2" opacity=".6"/>`).join('')}</g>`;
  S.pisang = [240, 262, `<defs>${grad('b', [[0, '#8DA65A'], [.5, '#C5D48E'], [1, '#7A9148']], 0)}</defs><path d="M106 260Q112 190 111 120H129Q128 190 136 260Z" fill="url(#b)"/>
    ${[[-98, 104, 34, '#3E9142', '#2D7434'], [98, 104, 34, '#3E9142', '#2D7434'], [-66, 124, 40, '#4CAF50', '#37913F'], [66, 124, 40, '#4CAF50', '#37913F'], [-30, 122, 40, '#66C25B', '#46A348'], [32, 120, 40, '#66C25B', '#46A348'], [2, 124, 36, '#83D46B', '#59B552']].map(a => daunP(...a)).join('')}
    <path d="M128 128Q152 138 150 166" stroke="#7A9148" stroke-width="6" fill="none"/>${[0, 1, 2].map(i => `<path d="M136 ${150 + i * 13}q-6 14 6 16M164 ${150 + i * 13}q6 14-6 16M150 ${152 + i * 13}v15" stroke="#F4C430" stroke-width="8" fill="none" stroke-linecap="round"/>`).join('')}<path d="M150 192q-12 12 0 26q12-14 0-26Z" fill="#8E2F5C"/>`];
  const gumpal = (n, w, h, base, cs) => cs.map((c, k) => Array.from({ length: n }, (_, i) => { const x = w * .16 + (w * .68) * (i + .5) / n + R(-6, 6), t = 1 - Math.abs(x / w - .5) * 1.5; return `<circle cx="${f(x - k * 3)}" cy="${f(base - h * t * .52 * (1 + k * .22) + k * 2)}" r="${f(h * (.36 - k * .085) * (.8 + t * .25))}" fill="${c}"/>`; }).join('')).join('');
  S.semak = [190, 104, `<ellipse cx="95" cy="97" rx="84" ry="7" fill="#24452A" opacity=".35"/>${gumpal(7, 190, 92, 84, ['#2C7A3A', '#3F9B47', '#62BD58'])}<path d="M16 100Q95 84 174 100Z" fill="#2C7A3A"/>${Array.from({ length: 11 }, () => { const x = R(36, 154), y = R(34, 78); return `<circle cx="${f(x)}" cy="${f(y)}" r="6" fill="#F43F6E"/><circle cx="${f(x)}" cy="${f(y)}" r="2.300" fill="#FFE08A"/>`; }).join('')}`];
  S.rumput = [70, 34, `<path d="M6 34Q8 14 2 6Q14 16 16 34ZM18 34Q20 8 16 0Q28 14 28 34ZM30 34Q36 10 44 4Q38 18 42 34ZM44 34Q52 14 62 10Q54 20 55 34Z" fill="#4FA548"/><path d="M12 34Q16 18 12 12Q22 20 22 34ZM36 34Q42 18 52 16Q46 24 47 34Z" fill="#79C75F"/>`];

  /* ---------- bangunan ---------- */
  const tingkap = (x, y) => `<rect x="${x - 4}" y="${y - 4}" width="54" height="58" rx="3" fill="#F6EBD2"/><rect x="${x}" y="${y}" width="46" height="50" fill="#3A2A20"/><rect x="${x}" y="${y}" width="46" height="50" fill="#FFD98A" opacity=".5"/><path d="M${x} ${y}h15q-2 26-15 40ZM${x + 46} ${y}h-15q2 26 15 40Z" fill="#FFF7E6" opacity=".9"/>
    <path d="M${x - 5} ${y - 3}l-20 5v50l20 1ZM${x + 51} ${y - 3}l20 5v50l-20 1Z" fill="#2F8F83"/><path d="M${x - 9} ${y + 8}l-12 2M${x - 9} ${y + 18}l-12 2M${x - 9} ${y + 28}l-12 2M${x - 9} ${y + 38}l-12 2M${x + 55} ${y + 8}l12 2M${x + 55} ${y + 18}l12 2M${x + 55} ${y + 28}l12 2M${x + 55} ${y + 38}l12 2" stroke="#1F6B62" stroke-width="3"/>`;
  const rumah = (d1, d2, a1, a2, a3) => [470, 390, `<defs>${grad('d', [[0, d1], [1, d2]])}${grad('a', [[0, a1], [1, a2]])}</defs>
    <ellipse cx="235" cy="381" rx="215" ry="9" fill="#24452A" opacity=".35"/>
    ${[52, 138, 316, 402].map(x => `<rect x="${x}" y="300" width="16" height="76" fill="#6B4526"/><rect x="${x}" y="300" width="5" height="76" fill="#93663D"/><path d="M${x - 5} 382h26l-4-13h-18Z" fill="#B8B4AA"/>`).join('')}
    <rect x="40" y="296" width="390" height="16" rx="3" fill="#8A5B34"/><rect x="40" y="296" width="390" height="5" rx="2" fill="#B98552"/>
    <rect x="54" y="180" width="362" height="117" fill="url(#d)"/>${Array.from({ length: 20 }, (_, i) => `<path d="M${72 + i * 18} 180V297" stroke="#5B3413" stroke-width="1.600" opacity=".28"/>`).join('')}<rect x="54" y="180" width="362" height="24" fill="#2A1A10" opacity=".26"/>
    ${tingkap(90, 222)}${tingkap(334, 222)}
    <rect x="203" y="212" width="64" height="85" fill="#F6EBD2"/><rect x="209" y="218" width="52" height="79" fill="#3A2417"/><path d="M209 218h20v79h-20Z" fill="#2F8F83"/><path d="M213 224h12v30h-12ZM213 260h12v32h-12Z" fill="#1F6B62"/>
    <path d="M188 312L172 380H298L282 312Z" fill="#8A5B34"/>${[318, 331, 345, 360].map((y, i) => `<rect x="${187 - i * 4}" y="${y}" width="${96 + i * 8}" height="9" rx="2" fill="#C99560"/>`).join('')}
    <path d="M10 188L104 62H366L460 188Q235 204 10 188Z" fill="url(#a)"/>${Array.from({ length: 15 }, (_, i) => { const t = (i + 1) / 16; return `<path d="M${f(104 + 262 * t)} 62L${f(10 + 450 * t)} ${f(190 + 8 * Math.sin(Math.PI * t))}" stroke="${a3}" stroke-width="2.400" opacity=".55"/>`; }).join('')}
    <path d="M10 188Q235 204 460 188L456 198Q235 214 14 198Z" fill="#F6EBD2"/><path d="M22 199${Array.from({ length: 26 }, () => 'q8 13 16.400 0').join('')}" fill="#F6EBD2"/>
    <path d="M150 116L235 14L320 116Z" fill="url(#a)"/><path d="M178 112L235 42L292 112Z" fill="url(#d)"/><path d="M235 52V112M218 74V112M252 74V112M202 92V112M268 92V112" stroke="#5B3413" stroke-width="2" opacity=".45"/>
    <path d="M144 118L235 8L326 118L314 118L235 24L156 118Z" fill="#F6EBD2"/><path d="M235 24L226-2M235 24L244-2" stroke="#F6EBD2" stroke-width="6" stroke-linecap="round"/><rect x="100" y="56" width="66" height="9" rx="3" fill="#F6EBD2"/><rect x="304" y="56" width="66" height="9" rx="3" fill="#F6EBD2"/>`];
  S.rumahA = rumah('#D9A066', '#B0743C', '#C2553A', '#8E3524', '#6E2417');
  S.rumahB = rumah('#8FC1D9', '#5F97B5', '#5E6B7D', '#3F4A5A', '#2C3542');
  S.gerai = [300, 262, `<defs>${grad('k', [[0, '#C98A4C'], [1, '#8E5626']])}</defs><ellipse cx="150" cy="255" rx="140" ry="7" fill="#24452A" opacity=".35"/>
    <rect x="28" y="70" width="10" height="186" fill="#7A4E2A"/><rect x="262" y="70" width="10" height="186" fill="#7A4E2A"/><rect x="38" y="80" width="224" height="90" fill="#4A2F1C"/><rect x="38" y="80" width="224" height="90" fill="#FFC966" opacity=".3"/>
    <path d="M60 122H240" stroke="#8E5626" stroke-width="6"/>${[72, 96, 120, 180, 204, 228].map((x, i) => `<rect x="${x - 7}" y="98" width="14" height="21" rx="3" fill="${['#EF4444', '#22C55E', '#F59E0B', '#38BDF8', '#EF4444', '#A855F7'][i]}"/><rect x="${x - 4}" y="93" width="8" height="6" fill="#F8FAFC"/>`).join('')}
    ${[[66, 6], [90, 2], [112, 6]].map(([x, d]) => `<ellipse cx="${x}" cy="${158 - d}" rx="14" ry="11" fill="#84B53B"/><ellipse cx="${x - 4}" cy="${154 - d}" rx="4" ry="3" fill="#CDE58A"/>`).join('')}${[176, 200, 224].map(x => `<circle cx="${x}" cy="155" r="12" fill="#F28C28"/><circle cx="${x - 4}" cy="151" r="3.500" fill="#FFD29A"/>`).join('')}
    <rect x="22" y="166" width="256" height="86" rx="4" fill="url(#k)"/><rect x="16" y="160" width="268" height="13" rx="4" fill="#E0AC72"/><rect x="58" y="186" width="184" height="46" rx="6" fill="#FFF7E0" stroke="#7A4E2A" stroke-width="4"/><text x="150" y="218" font-family="Arial, sans-serif" font-size="25" font-weight="900" text-anchor="middle" fill="#B91C1C">AIR KELAPA</text>
    <path d="M30 16H270L296 78H4Z" fill="#FFF8EA"/>${[0, 2, 4].map(i => `<path d="M${30 + i * 40} 16h40L${f(4 + (i + 1) * 48.7 - 0)} 78h-48.700Z" fill="#E2453C"/>`).join('')}${Array.from({ length: 6 }, (_, i) => `<path d="M${f(4 + i * 48.7)} 77h48.700q0 24-24.300 24t-24.400-24Z" fill="${i % 2 ? '#FFF8EA' : '#E2453C'}"/>`).join('')}<path d="M30 16H270L274 26H26Z" fill="#FFF" opacity=".35"/>`];
  S.lampu = [130, 400, `<defs>${grad('b', [[0, '#64748B'], [.4, '#CBD5E1'], [1, '#475569']], 0)}</defs><rect x="22" y="40" width="11" height="358" fill="url(#b)"/><path d="M17 398l3-30h15l3 30Z" fill="#475569"/><path d="M27 44Q30 14 84 16" stroke="#94A3B8" stroke-width="8" fill="none"/><path d="M74 8H122Q128 20 116 24H80Z" fill="#475569"/><path d="M82 24H114Q98 34 82 24Z" fill="#FFF2B8"/>
    <path d="M33 96h52v54l-26-10-26 10Z" fill="#FBBF24"/><path d="M59 108l5 10 11 1-8 8 2 11-10-5-10 5 2-11-8-8 11-1Z" fill="#B45309"/>`];
  S.tanda = [120, 210, `<rect x="55" y="92" width="10" height="116" fill="#94A3B8"/><rect x="55" y="92" width="4" height="116" fill="#E2E8F0"/><g transform="translate(60 58) rotate(45)"><rect x="-39" y="-39" width="78" height="78" rx="9" fill="#111827"/><rect x="-35" y="-35" width="70" height="70" rx="7" fill="#FBBF24"/></g>
    <g fill="#111827"><path d="M34 50Q36 43 46 44H72L80 38 90 42 86 52 80 54V72H74V60H48V72H42V58Z"/><path d="M79 38l-3-7M86 39l4-7" stroke="#111827" stroke-width="3" stroke-linecap="round"/></g>`];

  /* ---------- langit & kejauhan ---------- */
  const awan = (w, h, ps) => [w, h, `<defs>${grad('w', [[0, '#FFFFFF'], [1, '#D9ECF7']])}</defs><g fill="url(#w)">${ps.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}<rect x="${ps[0][0] - ps[0][2]}" y="${h - 46}" width="${ps[ps.length - 1][0] + ps[ps.length - 1][2] - ps[0][0] + ps[0][2]}" height="42" rx="21"/></g>`];
  S.awanA = awan(300, 128, [[42, 92, 32], [98, 66, 44], [164, 54, 52], [222, 78, 36], [262, 98, 26]]);
  S.awanB = awan(210, 88, [[32, 62, 22], [76, 46, 32], [126, 42, 36], [174, 62, 22]]);
  const banjaran = (n, h0, h1, c1, c2, kasar) => { let d = `M0 220`; for (let i = 0; i <= n; i++) { const x = 1700 * i / n, y = 220 - (h0 + (h1 - h0) * (.5 + .5 * Math.sin(i * 1.7) * Math.cos(i * .63 + 1)) + R(-kasar, kasar)); d += i ? `S${f(x - 850 / n)} ${f(y - 4)} ${f(x)} ${f(y)}` : `L0 ${f(y)}`; } return [1700, 220, `<defs>${grad('g', [[0, c1], [1, c2]])}</defs><path d="${d}L1700 220Z" fill="url(#g)"/>`]; };
  S.gunungA = banjaran(15, 60, 190, '#7FA9C9', '#BFD9E2', 14);
  S.gunungB = banjaran(22, 30, 112, '#5F9A8D', '#A3CBB2', 10);
  S.hutan = [1700, 76, `<path d="M0 76V40H1700V76Z" fill="#3D8A4E"/>${Array.from({ length: 92 }, (_, i) => { const x = i * 18.7 + R(-6, 6), r = R(13, 25); return `<circle cx="${f(x)}" cy="${f(50 - r * .35)}" r="${f(r)}" fill="${['#3D8A4E', '#4B9A55', '#357C48'][i % 3]}"/>`; }).join('')}${Array.from({ length: 13 }, (_, i) => { const x = 60 + i * 130 + R(-40, 40), t = R(2, 10); return `<path d="M${f(x)} 60V${f(t + 10)}" stroke="#4A5A34" stroke-width="3"/>${[-2.9, -2.3, -1.6, -.8, -.2].map(a => `<path d="M${f(x)} ${f(t + 10)}q${f(9 * Math.cos(a))} ${f(9 * Math.sin(a) - 3)} ${f(17 * Math.cos(a))} ${f(11 * Math.sin(a) + 6)}" stroke="#2F7440" stroke-width="4" fill="none" stroke-linecap="round"/>`).join('')}`; }).join('')}`];
  return S;
})();

/* tukar semua lukisan kepada kanvas (2x supaya tajam di projektor) sebelum game bermula */
const LR_KANVAS = {};
const LR_SIAP = Promise.all(Object.entries(LR_SENI).map(([k, [w, h, isi]]) => new Promise((ok, no) => {
  const z = w > 1000 ? 1 : 2, im = new Image();
  im.onload = () => { const c = document.createElement('canvas'); c.width = w * z; c.height = h * z; c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); LR_KANVAS[k] = [c, z]; ok(); };
  im.onerror = () => no(k);
  im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w * z}" height="${h * z}" viewBox="0 0 ${w} ${h}">${isi}</svg>`);
})));
