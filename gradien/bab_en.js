'use strict';
/* =================== GRADIEN · KONFIGURASI BAB (ENGLISH / DLP) ===================
   Versi English bagi bab.js. Kunci storan (key, ajarKey) MESTI sama dengan bab.js. */
const BAB = {
  pek: 'gunung',
  id: 'gradien',
  nama: ['GRAD', 'IEN'],
  ting: 2, no: 10, tajuk: 'Gradient of a Straight Line',
  slogan: [['Incline.', 'am'], ['Calculate.', 'tr'], ['Compare!', 'gr']],
  logo: 'logo.svg',
  key: 'gradien-v2',
  ajarKey: 'gradien-ajar',
  en: true,
  g60: {
    soalan: 'There are <b>multiple-choice</b> questions on vertical and horizontal distances, the two-point formula, direction of inclination and intercepts.',
    lepas: 'After answering, see the correct answer highlighted.'
  }
};
const SUBDESC = {
  '10.1.1': 'Vertical distance ÷ horizontal distance, slopes in daily life and steepness',
  '10.1.2': 'The formula m = (y₂ − y₁) ÷ (x₂ − x₁) on the Cartesian plane',
  '10.1.3': 'Positive, negative, zero and undefined gradients, and intercepts'
};
const SHORT = { '10.1.1': 'Gradient & Distance', '10.1.2': 'Two-Point Formula', '10.1.3': 'Direction & Intercepts' };
const SUBSIM = { '10.1.1': 'cerun-harian', '10.1.2': 'dua-titik', '10.1.3': 'arah-kecondongan' };

const SIMLIST = [['cerun-harian', 'Everyday Slopes', 'am'], ['dua-titik', 'Two Points', 'tr'], ['arah-kecondongan', 'Direction of Inclination', 'gr']];
