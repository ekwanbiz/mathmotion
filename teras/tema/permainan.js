/* Pek Tema Bab: PERMAINAN (dadu, kad, guli, roda putar, congkak). Contoh: T2 Bab 13 Kebarangkalian Mudah.
   Dimuat sebelum asas.js. Gambar dilukis sendiri. */
(function () {
  const pip = (x, y) => `<circle cx="${x}" cy="${y}" r="6.5" fill="#1E1B4B"/>`;
  const DADU = `<svg viewBox="0 0 200 150" aria-hidden="true">
    <g transform="rotate(-14 62 80)"><rect x="12" y="30" width="100" height="100" rx="20" fill="#FFFFFF"/><rect x="12" y="30" width="100" height="100" rx="20" fill="none" stroke="#C7D2FE" stroke-width="4"/>
      ${pip(37, 55)}${pip(87, 55)}${pip(62, 80)}${pip(37, 105)}${pip(87, 105)}</g>
    <g transform="rotate(12 146 66)"><rect x="104" y="20" width="84" height="84" rx="17" fill="#F43F5E"/><rect x="104" y="20" width="84" height="84" rx="17" fill="none" stroke="#FDA4AF" stroke-width="4"/>
      <circle cx="126" cy="42" r="6" fill="#fff"/><circle cx="146" cy="62" r="6" fill="#fff"/><circle cx="166" cy="82" r="6" fill="#fff"/></g></svg>`;
  const kad = (x, rot, col, sym, num) => `<g transform="rotate(${rot} ${x + 40} 150)"><rect x="${x}" y="20" width="80" height="112" rx="10" fill="#FFFDF7" stroke="#E2E8F0" stroke-width="2"/>
      <text x="${x + 11}" y="44" font-family="Inter,Arial,sans-serif" font-size="20" font-weight="900" fill="${col}">${num}</text>
      <text x="${x + 40}" y="92" text-anchor="middle" font-size="36" fill="${col}">${sym}</text></g>`;
  const KAD = `<svg viewBox="0 0 220 160" aria-hidden="true">${kad(30, -18, '#1E293B', '♠', 'A')}${kad(70, -2, '#E11D48', '♥', '7')}${kad(110, 14, '#E11D48', '♦', 'K')}</svg>`;
  const guli = (cx, cy, r, a, b) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#pmG${a})"/><path d="M${cx - r * .55} ${cy + r * .1}q${r * .5} ${-r * .7} ${r * 1.1} ${-r * .2}" stroke="${b}" stroke-width="${r * .28}" fill="none" stroke-linecap="round" opacity=".85"/><circle cx="${cx - r * .35}" cy="${cy - r * .4}" r="${r * .22}" fill="#fff" opacity=".8"/>`;
  const GULI = `<svg viewBox="0 0 200 90" aria-hidden="true"><defs>
    <radialGradient id="pmG1" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="#93C5FD"/><stop offset="1" stop-color="#1D4ED8"/></radialGradient>
    <radialGradient id="pmG2" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="#FCA5A5"/><stop offset="1" stop-color="#B91C1C"/></radialGradient>
    <radialGradient id="pmG3" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="#FDE68A"/><stop offset="1" stop-color="#D97706"/></radialGradient>
    <radialGradient id="pmG4" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="#A7F3D0"/><stop offset="1" stop-color="#047857"/></radialGradient></defs>
    ${guli(32, 56, 24, 1, '#E0F2FE')}${guli(84, 62, 20, 2, '#FEE2E2')}${guli(128, 50, 26, 3, '#FFFBEB')}${guli(176, 64, 17, 4, '#ECFDF5')}</svg>`;
  const sect = (i, col) => { const a0 = (i * 60 - 90) * Math.PI / 180, a1 = ((i + 1) * 60 - 90) * Math.PI / 180;
    return `<path d="M60 60L${(60 + 54 * Math.cos(a0)).toFixed(1)} ${(60 + 54 * Math.sin(a0)).toFixed(1)}A54 54 0 0 1 ${(60 + 54 * Math.cos(a1)).toFixed(1)} ${(60 + 54 * Math.sin(a1)).toFixed(1)}Z" fill="${col}"/>`; };
  const RODA = `<svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="58" fill="#1E1B4B"/>
    ${['#F43F5E', '#F59E0B', '#22C55E', '#38BDF8', '#A78BFA', '#FB923C'].map((c, i) => sect(i, c)).join('')}
    <circle cx="60" cy="60" r="10" fill="#fff"/><circle cx="60" cy="60" r="4" fill="#1E1B4B"/></svg>`;
  const SYILING = `<svg viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="34" fill="#F59E0B"/><circle cx="40" cy="40" r="26" fill="none" stroke="#FDE68A" stroke-width="4" stroke-dasharray="4 5"/>
    <text x="40" y="49" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="26" font-weight="900" fill="#FFFBEB">?</text></svg>`;
  const lubang = (x, y, n, c) => `<ellipse cx="${x}" cy="${y}" rx="15" ry="11" fill="#5B3416"/>${Array.from({ length: n }, (_, k) => `<circle cx="${x - 7 + (k % 3) * 7}" cy="${y - 3 + Math.floor(k / 3) * 6}" r="3" fill="${c}"/>`).join('')}`;
  const CONGKAK = `<svg viewBox="0 0 280 90" aria-hidden="true"><rect x="6" y="14" width="268" height="64" rx="32" fill="#B45309"/><rect x="6" y="14" width="268" height="64" rx="32" fill="none" stroke="#FCD34D" stroke-width="3" opacity=".6"/>
    <ellipse cx="34" cy="46" rx="20" ry="24" fill="#5B3416"/><ellipse cx="246" cy="46" rx="20" ry="24" fill="#5B3416"/>
    ${[0, 1, 2, 3, 4].map(i => lubang(76 + i * 32, 32, (i % 3) + 2, '#F8FAFC') + lubang(76 + i * 32, 60, ((i + 1) % 3) + 2, '#FDE68A')).join('')}</svg>`;

  (window.TM_PEK = window.TM_PEK || []).push({
    id: 'permainan', ms: 'Permainan', en: 'Games', b: 'l',
    bg: 'linear-gradient(45deg,#F6E7CC 25%,transparent 25%,transparent 75%,#F6E7CC 75%) 0 0/36px 36px,linear-gradient(45deg,#F6E7CC 25%,transparent 25%,transparent 75%,#F6E7CC 75%) 18px 18px/36px 36px,#FFF8EC',
    p: { bg: '#FFF8EC', surf: '#FFFFFF', nav: '#FFFDF8', bd: '#EADBC1', tx: '#2B2118', mu: '#6F5E4C', grid: '#F4E8D4', dim: '#E3D2B6', mu2: '#8A7864', mu3: '#4A3D30' },
    latar: 'radial-gradient(700px 420px at 92% 0%,rgba(251,191,36,.18) 0%,transparent 65%),radial-gradient(640px 400px at 0% 100%,rgba(244,63,94,.10) 0%,transparent 70%),repeating-conic-gradient(#FBF0DC 0% 25%,#FFF8EC 0% 50%) 0 0/64px 64px',
    lapis: '<div class="pmkonf"></div>',
    css: `.pmkonf{position:absolute;inset:0;opacity:.55;background-image:radial-gradient(3px 3px at 30px 40px,#F43F5E 50%,transparent 55%),radial-gradient(3px 3px at 150px 90px,#FBBF24 50%,transparent 55%),radial-gradient(2.5px 2.5px at 250px 30px,#38BDF8 50%,transparent 55%),radial-gradient(3px 3px at 90px 170px,#22C55E 50%,transparent 55%),radial-gradient(2.5px 2.5px at 210px 200px,#A78BFA 50%,transparent 55%);background-size:300px 240px;opacity:.35}
& .stage .sl-kick{color:#D97706}
& .tbart>svg{filter:drop-shadow(0 6px 10px rgba(120,80,30,.18))}
& .stage .sl-text>*{animation:pmMasuk .45s cubic-bezier(.2,.9,.3,1.25) both}
& .stage .sl-fig{animation:pmMasuk .6s cubic-bezier(.2,.9,.3,1.25) .12s both}
@keyframes pmMasuk{from{opacity:0;transform:translateY(10px) scale(.98)}to{opacity:1;transform:none}}`,
    art: [
      { svg: DADU, gaya: 'right:26px;top:18px;width:132px', anim: 'goyang' },
      { svg: KAD, gaya: 'right:-6px;bottom:10px;width:178px', anim: 'apung' },
      { svg: GULI, gaya: 'left:92px;bottom:8px;width:150px', hp: false },
      { svg: RODA, gaya: 'right:24%;bottom:-34px;width:120px;opacity:.85', anim: 'putar', hp: false },
      { svg: SYILING, gaya: 'right:22px;top:46%;width:58px', anim: 'apung', hp: false },
      { svg: CONGKAK, gaya: 'left:30%;bottom:-22px;width:230px;opacity:.6', hp: false }
    ]
  });
})();
