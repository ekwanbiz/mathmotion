'use strict';
/* =================== KUADRATIK · KONFIGURASI BAB (ENGLISH / DLP) ===================
   Versi English bagi bab.js. Kunci storan (key, ajarKey) MESTI sama dengan bab.js. */
const BAB = {
  id: 'kuadratik',
  nama: ['QUADRA', 'TIC'],
  ting: 4, no: 1, tajuk: 'Quadratic Functions and Equations in One Variable',
  slogan: [['Curve.', 'tr'], ['Factorise.', 'pk'], ['Roots!', 'am']],
  logo: 'logo.svg',
  key: 'kuadratik-v2',
  ajarKey: 'kuadratik-ajar',
  en: true,
  g60: {
    soalan: 'There are <b>multiple-choice</b> questions on the shape of graphs, axis of symmetry, maximum or minimum points, the effects of <i>a</i>, <i>b</i> and <i>c</i>, and the roots of quadratic equations.',
    lepas: 'After answering, see the correct answer highlighted.'
  }
};
// KSSM: SK 1.1 Quadratic Functions and Equations (SP 1.1.1 – 1.1.8)
const SUBDESC = {
  '1.1.1': 'Quadratic expressions, many-to-one functions, shape of graphs, axis of symmetry and maximum or minimum points',
  '1.1.3': 'Effects of changing the values of a, b and c on the shape and position of the graph of f(x) = ax² + bx + c',
  '1.1.4': 'Forming quadratic functions from situations, quadratic equations and the meaning of roots',
  '1.1.6': 'Solving equations by factorisation, sketching graphs and solving problems'
};
const SHORT = { '1.1.1': 'Quadratic Functions', '1.1.3': 'Effects of a, b, c', '1.1.4': 'Equations & Roots', '1.1.6': 'Factorisation & Problems' };
const SUBSIM = { '1.1.1': 'main-abc', '1.1.3': 'main-abc', '1.1.4': 'punca-pintasan', '1.1.6': 'masalah-harian' };
const SIMLIST = [['main-abc', 'Play a, b, c', 'tr'], ['punca-pintasan', 'Roots & x-intercepts', 'pk'], ['masalah-harian', 'Daily Maximum Values', 'am']];
BAB.gabung = {"1.1.1": "1.1", "1.1.3": "1.1", "1.1.4": "1.1", "1.1.6": "1.1"};
BAB.gabungNama = {"1.1": "Quadratic Functions and Equations"};
Object.assign(SUBDESC, {"1.1": "Quadratic functions, effects of a, b and c, quadratic equations, roots, factorisation and problem solving"});
Object.assign(SHORT, {"1.1": "Functions & Equations"});
Object.assign(SUBSIM, {"1.1": "main-abc"});
