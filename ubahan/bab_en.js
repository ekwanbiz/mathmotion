'use strict';
/* =================== UBAHAN · KONFIGURASI BAB (ENGLISH / DLP) ===================
   Versi English bagi bab.js. Kunci storan (key, ajarKey) MESTI sama dengan bab.js. */
const BAB = {
  id: 'ubahan',
  nama: ['VARIA', 'TION'],
  ting: 5, no: 1, tajuk: 'Variation',
  slogan: [['Direct.', 'tr'], ['Inverse.', 'pk'], ['Combined!', 'am']],
  logo: 'logo.svg',
  key: 'ubahan-v2',
  ajarKey: 'ubahan-ajar',
  en: true,
  g60: {
    soalan: 'There are <b>multiple-choice</b> questions on direct variation, inverse variation and combined variation: writing the relation, finding the constant <i>k</i> and finding the value of a variable.',
    lepas: 'After answering, see the correct answer highlighted.'
  }
};

// KSSM F5 Chapter 1: 1.1 Direct Variation · 1.2 Inverse Variation · 1.3 Combined Variation
const SUBDESC = {
  '1.1': 'y ∝ xⁿ (n = 1, 2, 3, ½, ⅓), constant k, graph of y against xⁿ and finding values',
  '1.2': 'y ∝ 1/xⁿ, the product xⁿy = k is always constant and finding values',
  '1.3': 'Joint variation and combined variation: y ∝ xz, y ∝ x/z, and problem solving'
};
const SHORT = { '1.1': 'Direct Variation', '1.2': 'Inverse Variation', '1.3': 'Combined Variation' };
const SUBSIM = { '1.1': 'langsung-graf', '1.2': 'songsang-segiempat', '1.3': 'bergabung-gelangsar' };
const SIMLIST = [['langsung-graf', 'Direct Variation', 'tr'], ['songsang-segiempat', 'Rectangle with Fixed Area', 'pk'], ['bergabung-gelangsar', 'Combined Variation', 'am']];
