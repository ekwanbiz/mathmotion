'use strict';
/* =================== POLA · KONFIGURASI BAB (ENGLISH / DLP) ===================
   Versi English bagi bab.js. Kunci storan (key, ajarKey) MESTI sama dengan bab.js. */
const BAB = {
  pek: 'taman',
  id: 'pola',
  nama: ['PAT', 'TERNS'],
  ting: 2, no: 1, tajuk: 'Patterns and Sequences',
  slogan: [['Observe.', 'am'], ['Guess.', 'tr'], ['Prove!', 'gr']],
  logo: 'logo.svg',
  key: 'pola-v2',
  ajarKey: 'pola-ajar',
  en: true,
  g60: {
    soalan: 'There are <b>multiple-choice</b> questions on number patterns, Pascal\'s Triangle, Fibonacci Numbers, completing sequences and the nth term.',
    lepas: 'After answering, see the correct answer highlighted.'
  }
};
const SUBDESC = {
  '1.1': 'Number and object patterns, even and odd numbers, Pascal\'s Triangle and Fibonacci Numbers',
  '1.2': 'The meaning of sequence, completing sequences and describing patterns in words',
  '1.3': 'The nth term, the algebraic expression Tn, specific terms and solving problems'
};
const SHORT = { '1.1': 'Patterns', '1.2': 'Sequences', '1.3': 'nth Term' };
const SUBSIM = { '1.1': 'pola-titik', '1.2': 'lompat-katak', '1.3': 'pembina-pola' };
const SIMLIST = [['pola-titik', 'Dot Patterns', 'tr'], ['lompat-katak', 'Frog Jump', 'gr'], ['pembina-pola', 'Pattern Builder', 'am']];
