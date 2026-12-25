// Setiap misi mesti boleh diselesaikan: jawapan contoh (solution) dimain semula melalui peraturan tulen modul.
const t = require('node:test'), A = require('node:assert/strict'), fs = require('fs'), path = require('path');
require('../src/geo.js'); const ids = new Set();
for (const m of ['translation', 'mirror', 'rotation', 'puzzle', 'portal']) {
  const f = path.join(__dirname, `../src/mod-${m}.js`); if (!fs.existsSync(f)) continue; require(f); const M = TR.modules[m];
  t(m + ': bentuk modul', () => { A.ok(M.name && M.about && M.missions.length >= 6 && typeof M.simulate === 'function' && typeof M.start === 'function'); });
  M.missions.forEach((q, i) => t(`${m} ${i + 1}: ${q.title}`, () => {
    A.ok(!ids.has(q.id)); ids.add(q.id); A.ok(q.id.startsWith(m) && q.brief && q.hint && q.par >= 1);
    const r = M.simulate(q, q.solution); A.ok(r.ok, 'penyelesaian gagal: ' + (r.why || '')); A.equal(r.used, q.par, 'par mesti sama dengan penyelesaian terbaik'); A.ok(!M.simulate(q, []).ok, 'misi tidak boleh menang tanpa tindakan');
  }));
}
