'use strict';
/* =================== LOGIK · KONFIGURASI BAB (ENGLISH / DLP) ===================
   Versi English bagi bab.js. Kunci storan (key, ajarKey) MESTI sama dengan bab.js. */
const BAB = {
  id: 'logik',
  nama: ['LOGIC', 'AL'],
  ting: 4, no: 3, tajuk: 'Logical Reasoning',
  slogan: [['State.', 'tr'], ['Connect.', 'pu'], ['Conclude!', 'gr']],
  logo: 'logo.svg',
  key: 'logik-v2',
  ajarKey: 'logik-ajar',
  en: true,
  g60: {
    soalan: 'There are <b>multiple-choice</b> questions on statements, negation, truth values of "and" and "or", implications, converse, inverse, contrapositive, forms of deductive arguments and general conclusions by induction.',
    lepas: 'After answering, see the correct answer highlighted.'
  }
};
const SUBDESC = {
  '3.1.1': 'Meaning of statement, truth value, "all" and "some", negation ~p',
  '3.1.3': 'Truth values of compound statements with "and" and "or"',
  '3.1.4': 'If p, then q; if and only if; converse, inverse, contrapositive and counter-examples',
  '3.2.1': 'Premises and conclusion, Forms I, II, III, valid and sound arguments',
  '3.2.4': 'Strong, weak and cogent arguments, general conclusions from patterns and problem solving'
};
const SHORT = { '3.1.1': 'Statements', '3.1.3': 'Compound', '3.1.4': 'Implication', '3.2.1': 'Deductive', '3.2.4': 'Inductive' };
const SUBSIM = { '3.1.1': 'jadual-kebenaran', '3.1.3': 'jadual-kebenaran', '3.1.4': 'pembina-implikasi', '3.2.1': 'pengesah-hujah', '3.2.4': 'pengesah-hujah' };
const SIMLIST = [['jadual-kebenaran', 'Truth Table', 'pa'], ['pembina-implikasi', 'Implication Builder', 'pu'], ['pengesah-hujah', 'Argument Checker', 'gr']];
BAB.gabung = {"3.1.1": "3.1", "3.1.3": "3.1", "3.1.4": "3.1", "3.2.1": "3.2", "3.2.4": "3.2"};
BAB.gabungNama = {"3.1": "Statements", "3.2": "Arguments"};
Object.assign(SUBDESC, {"3.1": "Statements, truth values, negation, compound statements, implications, converse, inverse and contrapositive", "3.2": "Deductive arguments (Forms I, II, III) and inductive arguments, valid, sound and cogent"});
Object.assign(SHORT, {"3.1": "Statements", "3.2": "Arguments"});
Object.assign(SUBSIM, {"3.1": "jadual-kebenaran", "3.2": "pengesah-hujah"});
