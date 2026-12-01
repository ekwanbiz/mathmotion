'use strict';
/* =================== ASAS NOMBOR · KONFIGURASI BAB (ENGLISH / DLP) ===================
   Versi English bagi bab.js. Kunci storan (key, ajarKey) MESTI sama dengan bab.js. */
const BAB = {
  id: 'asasnombor',
  nama: ['NUMBER', 'BASES'],
  ting: 4, no: 2, tajuk: 'Number Bases',
  slogan: [['Group.', 'tr'], ['Convert.', 'pa'], ['Calculate!', 'gr']],
  logo: 'logo.svg',
  key: 'asasnombor-v2',
  ajarKey: 'asasnombor-ajar',
  en: true,
  g60: {
    soalan: 'There are <b>multiple-choice</b> questions on place values, digit values, converting numbers between bases, addition and subtraction in the same base, and finding unknown digits or bases.',
    lepas: 'After answering, see the correct answer highlighted.'
  }
};
const SUBDESC = {
  '2.1.1': 'Bases two to ten, the concept of grouping, place value, digit value and number value',
  '2.1.2': 'Converting base n to base ten and vice versa, converting between two bases, base two and base eight',
  '2.1.3': 'Addition with "carrying" and subtraction with "borrowing" in the same base',
  '2.1.4': 'Comparing and arranging numbers, finding unknown digits or bases, daily problems'
};
const SHORT = { '2.1.1': 'Place Value', '2.1.2': 'Conversion', '2.1.3': 'Addition & Subtraction', '2.1.4': 'Problems' };
const SUBSIM = { '2.1.1': 'kotak-nilai-tempat', '2.1.2': 'penukar-asas', '2.1.3': 'tambah-tolak-asas', '2.1.4': 'penukar-asas' };
const SIMLIST = [['kotak-nilai-tempat', 'Place Value Box', 'tr'], ['penukar-asas', 'Base Converter', 'pa'], ['tambah-tolak-asas', 'Addition & Subtraction in Bases', 'gr']];
