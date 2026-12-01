'use strict';
/* =================== PEMFAKTORAN · KONFIGURASI BAB (ENGLISH / DLP) ===================
   Versi English bagi bab.js. Kunci storan (key, ajarKey) MESTI sama dengan bab.js. */
const BAB = {
  pek: 'pembinaan',
  id: 'pemfaktoran',
  nama: ['FAC', 'TOR'],
  ting: 2, no: 2, tajuk: 'Factorisation and Algebraic Fractions',
  slogan: [['Expand.', 'tr'], ['Factorise.', 'gr'], ['Simplify!', 'pu']],
  logo: 'logo.svg',
  key: 'pemfaktoran-v2',
  ajarKey: 'pemfaktoran-ajar',
  en: true,
  g60: {
    soalan: 'There are <b>multiple-choice</b> questions on expansion, factorisation (HCF, difference of two squares, trinomials, grouping terms) and algebraic fractions.',
    lepas: 'After answering, see the correct answer highlighted.'
  }
};

const SUBDESC = {
  '2.1': 'Expansion of one and two algebraic expressions, (a ± b)², and simplifying expressions',
  '2.2': 'Highest common factor, difference of two squares, trinomials and grouping terms',
  '2.3': 'Addition, subtraction, multiplication and division of algebraic fractions in the simplest form'
};
const SHORT = { '2.1': 'Expansion', '2.2': 'Factorisation', '2.3': 'Algebraic Fractions' };
const SUBSIM = { '2.1': 'kotak-luas', '2.2': 'kotak-luas' };

const SIMLIST = [['kotak-luas', 'Area Box', 'tr']];
