'use strict';
/* =================== PROBALYT · KONFIGURASI BAB (ENGLISH / DLP) ===================
   Versi English bagi bab.js. Kunci storan (key, ajarKey) MESTI sama dengan bab.js. */
const BAB = {
  pek: 'permainan',
  id: 'probalyt',
  nama: ['PROBA', 'LYT'],
  ting: 2, no: 13, tajuk: 'Simple Probability',
  slogan: [['Toss.', 'pu'], ['Draw.', 'gr'], ['Predict!', 'am']],
  logo: 'logo.svg',
  key: 'probalyt-v2',
  ajarKey: 'probalyt-ajar',
  en: true,
  g60: {
    soalan: 'There are <b>multiple-choice</b> questions on experimental probability, sample spaces, P(A) = n(A) ÷ n(S) and the complement of an event.',
    lepas: 'After answering, see the correct answer highlighted.'
  }
};

const SUBDESC = {
  '13.1': 'Experiments, outcomes, sample spaces and experimental probability',
  '13.2': 'Equally likely outcomes, P(A) = n(A) ÷ n(S), the range 0 to 1 and predictions',
  '13.3': 'The complement of an event A′ and P(A′) = 1 − P(A)',
  '13.4': 'Daily problems: dice, coins, cards, marbles and lucky draws'
};
const SHORT = { '13.1': 'Experiments', '13.2': 'Theoretical Probability', '13.3': 'Complement', '13.4': 'Problem Solving' };
const SUBSIM = { '13.1': 'lambung-gulung', '13.2': 'beg-guli', '13.3': 'pelengkap', '13.4': 'beg-guli' };

const SIMLIST = [['lambung-gulung', 'Toss & Spin', 'pu'], ['beg-guli', 'Bag of Marbles', 'gr'], ['pelengkap', 'Complement of an Event', 'pk']];
