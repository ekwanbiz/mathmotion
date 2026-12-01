'use strict';
/* =================== MATRIKS · KONFIGURASI BAB (ENGLISH / DLP) ===================
   Versi English bagi bab.js. Kunci storan (key, ajarKey) MESTI sama dengan bab.js. */
const BAB = {
  id: 'matriks',
  nama: ['MATRI', 'CES'],
  ting: 5, no: 2, tajuk: 'Matrices',
  slogan: [['Rows.', 'tr'], ['Columns.', 'pk'], ['Inverse!', 'am']],
  logo: 'logo.svg',
  key: 'matriks-v2',
  ajarKey: 'matriks-ajar',
  en: true,
  g60: {
    soalan: 'There are <b>multiple-choice</b> questions on the order and elements of a matrix, addition, subtraction, multiplication of matrices, determinant, inverse matrix and simultaneous linear equations.',
    lepas: 'After answering, see the correct answer highlighted.'
  }
};

// KSSM: SK 2.1 Matrices (SP 2.1.1 – 2.1.3) · SK 2.2 Basic Operations on Matrices (SP 2.2.1 – 2.2.7)
const SUBDESC = {
  '2.1.1': 'Representing information with matrices, order of a matrix, element aᵢⱼ and equal matrices',
  '2.2.1': 'Adding and subtracting matrices, and multiplying a matrix by a number (scalar)',
  '2.2.3': 'Multiplying two matrices (row × column) and the identity matrix',
  '2.2.5': 'Determinant, inverse of a 2 × 2 matrix, simultaneous linear equations and problem solving'
};
const SHORT = { '2.1.1': 'Matrices', '2.2.1': 'Add, Subtract, Scalar', '2.2.3': 'Multiply & Identity', '2.2.5': 'Inverse & Simultaneous' };
const SUBSIM = { '2.1.1': 'pembina-matriks', '2.2.1': 'pembina-matriks', '2.2.3': 'darab-matriks', '2.2.5': 'songsang-serentak' };

const SIMLIST = [['pembina-matriks', 'Matrix Builder', 'tr'], ['darab-matriks', 'Row × Column', 'pk'], ['songsang-serentak', 'Inverse & Simultaneous', 'am']];

BAB.gabung = {"2.1.1": "2.1", "2.2.1": "2.2", "2.2.3": "2.2", "2.2.5": "2.2"};
BAB.gabungNama = {"2.1": "Matrices", "2.2": "Basic Operations on Matrices"};
Object.assign(SUBDESC, {"2.1": "Representing information with matrices, order of a matrix, element aᵢⱼ and equal matrices", "2.2": "Addition, subtraction, scalar multiplication, multiplication of two matrices, identity matrix, determinant, inverse matrix and simultaneous linear equations"})
Object.assign(SHORT, {"2.1": "Matrices", "2.2": "Basic Operations"});
Object.assign(SUBSIM, {"2.1": "pembina-matriks", "2.2": "darab-matriks"});
