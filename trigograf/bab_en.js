'use strict';
/* =================== GRAF TRIGO · KONFIGURASI BAB (ENGLISH / DLP) ===================
   Versi English bagi bab.js. Kunci storan (key, ajarKey) MESTI sama dengan bab.js. */
const BAB = {
  id: 'trigograf',
  nama: ['TRIGO', 'GRAPHS'],
  ting: 5, no: 6, tajuk: 'Ratios and Graphs of Trigonometric Functions',
  slogan: [['Rotate.', 'pu'], ['Measure.', 'am'], ['Wave!', 'tr']],
  logo: 'logo.svg',
  key: 'trigograf-v2',
  ajarKey: 'trigograf-ajar',
  en: true,
  g60: {
    soalan: 'There are <b>multiple-choice</b> questions on quadrants, the signs of sin, cos and tan, reference angles, values of special angles, and the amplitude, period and shape of graphs of trigonometric functions.',
    lepas: 'After answering, see the correct answer highlighted.'
  }
};

const SUBDESC = {
  '6.1': 'Unit circle, quadrants, reference angles, signs and values of sin θ, cos θ and tan θ for 0° ≤ θ ≤ 360°',
  '6.2': 'Graphs of y = sin x, y = cos x and y = tan x, and the effects of a, b and c in y = a sin bx + c'
};
const SHORT = { '6.1': 'Values of sin, cos, tan', '6.2': 'Trigo Function Graphs' };
const SUBSIM = { '6.1': 'bulatan-unit', '6.2': 'main-abc' };

const SIMLIST = [['bulatan-unit', 'Unit Circle', 'pu'], ['penjana-graf', 'Graph Generator', 'tr'], ['main-abc', 'Play a, b, c', 'am']];
