'use strict';
/* =================== ISOMOVE · KONFIGURASI BAB (ENGLISH / DLP) ===================
   Versi English bagi bab.js. Kunci storan (key, ajarKey) MESTI sama dengan bab.js. */
const BAB = {
  pek: 'seni',
  id: 'isomove',
  nama: ['ISO', 'MOVE'],
  ting: 2, no: 11, tajuk: 'Isometric Transformations',
  slogan: [['Move.', 'tr'], ['Reflect.', 'pa'], ['Rotate!', 'pu']],
  logo: 'logo.svg',
  key: 'isomove-v2',
  ajarKey: 'isomove-ajar',
  en: true,
  g60: {
    soalan: 'All <b>multiple-choice</b> questions from this chapter\'s question bank.',
    lepas: 'After answering, the correct answer is shown.'
  }
};

const SUBDESC = {
  '11.1': 'Object & image, congruence, meaning of isometry',
  '11.2': 'Translation vectors, finding the image and the object',
  '11.3': 'Axis of reflection, properties, reflection in the axes',
  '11.4': 'Centre, angle & direction of rotation, finding the centre',
  '11.5': 'Comparing the properties of the three transformations',
  '11.6': 'Order of rotational symmetry of shapes'
};
const SHORT = { '11.1': 'Transformations', '11.2': 'Translation', '11.3': 'Reflection', '11.4': 'Rotation', '11.5': 'Isometry', '11.6': 'Rotational Symmetry' };
const SUBSIM = { '11.2': 'translasi', '11.3': 'pantulan', '11.4': 'putaran' };

const SIMLIST = [['translasi', 'Translation', 'tr'], ['pantulan', 'Reflection', 'pa'], ['putaran', 'Rotation', 'pu']];

