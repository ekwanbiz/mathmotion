'use strict';
/* =================== OPERASI SET · KONFIGURASI BAB (ENGLISH / DLP) ===================
   Versi English bagi bab.js. Kunci storan (key, ajarKey) MESTI sama dengan bab.js. */
const BAB = {
  id: 'operasiset',
  nama: ['SET', 'OPS'],
  ting: 4, no: 4, tajuk: 'Operations on Sets',
  slogan: [['Intersect.', 'gr'], ['Unite.', 'pa'], ['Shade!', 'pu']],
  logo: 'logo.svg',
  key: 'operasiset-v2',
  ajarKey: 'operasiset-ajar',
  en: true,
  g60: {
    soalan: 'There are <b>multiple-choice</b> questions on intersection, union, complement, shaded regions in Venn diagrams and the number of elements of sets.',
    lepas: 'After answering, see the correct answer highlighted.'
  }
};
const SUBDESC = {
  '4.1': 'A ∩ B, intersection of three sets, complement (A ∩ B)′ and problem solving',
  '4.2': 'A ∪ B, union of three sets, complement (A ∪ B)′ and n(A ∪ B)',
  '4.3': 'Combined ∩, ∪ and ′, shading and naming regions, three-set problems'
};
const SHORT = { '4.1': 'Intersection', '4.2': 'Union', '4.3': 'Combined Operations' };
const SUBSIM = { '4.1': 'venn-berlorek', '4.2': 'seret-unsur', '4.3': 'cabaran-lorek' };
const SIMLIST = [['venn-berlorek', 'Shaded Venn', 'gr'], ['seret-unsur', 'Drag the Elements', 'pa'], ['cabaran-lorek', 'Shading Challenge', 'pu']];
