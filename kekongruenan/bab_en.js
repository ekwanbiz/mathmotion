'use strict';
/* =================== KEKONGRUENAN · KONFIGURASI BAB (ENGLISH / DLP) ===================
   Versi English bagi bab.js. Kunci storan (key, ajarKey) MESTI sama dengan bab.js. */
const BAB = {
  id: 'kekongruenan',
  nama: ['TRANS', 'FORMATION'],
  ting: 5, no: 5, tajuk: 'Congruency, Enlargement and Combined Transformations',
  slogan: [['Match.', 'tr'], ['Enlarge.', 'pk'], ['Combine!', 'gr']],
  logo: 'logo.svg',
  key: 'kekongruenan-v2',
  ajarKey: 'kekongruenan-ajar',
  en: true,
  g60: {
    soalan: 'There are <b>multiple-choice</b> questions on congruency conditions, scale factor and area of image, combined transformations and tessellation.',
    lepas: 'After answering, see the correct answer highlighted.'
  }
};
const SUBDESC = {
  '5.1': 'Congruent shapes and congruency conditions of triangles: SSS, SAS, ASA, AAS',
  '5.2': 'Centre and scale factor k (positive, negative, fraction); area of image = k² × area of object',
  '5.3': 'Combination of two transformations, AB and BA, equivalent transformations',
  '5.4': 'Tessellation and regular polygons that can tessellate'
};
const SHORT = { '5.1': 'Congruency', '5.2': 'Enlargement', '5.3': 'Combined', '5.4': 'Tessellation' };
const SUBSIM = { '5.1': 'pembesaran', '5.2': 'pembesaran', '5.3': 'gabungan', '5.4': 'teselasi' };
const SIMLIST = [['pembesaran', 'Enlargement', 'pk'], ['gabungan', 'Combined AB & BA', 'gr'], ['teselasi', 'Tessellation', 'am']];
