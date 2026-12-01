'use strict';
/* =================== RUMUS · KONFIGURASI BAB (ENGLISH / DLP) ===================
   Versi English bagi bab.js. Kunci storan (key, ajarKey) MESTI sama dengan bab.js. */
const BAB = {
  pek: 'makmal',
  id: 'rumus',
  nama: ['FOR', 'MULA'],
  ting: 2, no: 3, tajuk: 'Algebraic Formulae',
  slogan: [['Write.', 'tr'], ['Change.', 'pu'], ['Substitute!', 'gr']],
  logo: 'logo.svg',
  key: 'rumus-v2',
  ajarKey: 'rumus-ajar',
  en: true,
  g60: {
    soalan: 'There are <b>multiple-choice</b> questions on writing formulae, changing the subject of formula and finding the value of a variable by substitution.',
    lepas: 'After answering, see the correct answer highlighted.'
  }
};
const SUBDESC = {
  '3.1.1': 'Variables, constants and forming formulae from situations or diagrams',
  '3.1.2': 'Inverse operations on both sides, including squares and square roots',
  '3.1.3': 'Substituting values, finding unknown variables and daily problems'
};
const SHORT = { '3.1.1': 'Writing Formulae', '3.1.2': 'Subject of Formula', '3.1.3': 'Solving Problems' };
const SUBSIM = { '3.1.1': 'kalkulator-rumus', '3.1.2': 'neraca-rumus', '3.1.3': 'kalkulator-rumus' };

const SIMLIST = [['neraca-rumus', 'Formula Balance', 'pu'], ['kalkulator-rumus', 'Formula Calculator', 'gr']];
