// Semua nombor imbangan permainan duduk di sini.
export const PEMAIN = {
  hp: 100, energy: 100, energyPulih: 6,      // pulih sesaat
  jalan: 5.2, lari: 8.6, lompat: 10.5, graviti: 27,
  dashLaju: 21, dashMasa: 0.22, dashSejuk: 1.0, dashKos: 0, kebal: 0.45,
  jejari: 0.7, tinggi: 2.3,
};
export const SERANGAN = {
  biasa: { kos: 9, rosak: 3, sela: 0.32, jarak: 22 },   // butang serang: laser ringan
  kuat: { kos: 14, rosak: 26 },                         // jawapan betul: laser matematik
  lemah: 0.6,                                           // pengganda laser kuat bila tenaga tak cukup
};
export const JARAK_SOALAN = 11;    // musuh lebih dekat daripada ini: soalan keluar
export const JARAK_LEPAS = 14.5;   // lebih jauh daripada ini: soalan hilang
export const MUSUH = {
  mini:    { nama: 'Mini Bot',    hp: 50,  rosak: 7,  laju: 3.4, jarakSerang: 7,   sela: 3.6, mata: 100, syiling: 6,  jejari: 0.65, tinggi: 1.5 },
  warrior: { nama: 'Warrior Bot', hp: 95,  rosak: 11, laju: 3.0, jarakSerang: 2.6, sela: 3.2, mata: 200, syiling: 11, jejari: 0.9,  tinggi: 2.4 },
  heavy:   { nama: 'Heavy Bot',   hp: 170, rosak: 15, laju: 1.8, jarakSerang: 10,  sela: 4.4, mata: 350, syiling: 18, jejari: 1.3,  tinggi: 3.0 },
  titan:   { nama: 'MEGA TITAN',  hp: 560, rosak: 18, laju: 1.6, jarakSerang: 14,  sela: 4.2, mata: 2000, syiling: 120, jejari: 2.4, tinggi: 6.5, bos: true },
};
export const ARENA = [
  { id: 'latihan', nama: 'Training Arena',   ringkas: 'Kenal kawalan dan laser matematik.',        hp: 1,    rosak: 0.7, hadiah: 40,
    gelombang: [['mini'], ['mini', 'mini'], ['warrior']] },
  { id: 'neon',    nama: 'Neon City',        ringkas: 'Jalan malam yang penuh Mini Bot.',          hp: 1.1,  rosak: 0.7, hadiah: 60,
    gelombang: [['mini', 'mini'], ['warrior', 'mini'], ['warrior', 'mini', 'mini']] },
  { id: 'kilang',  nama: 'Robot Factory',    ringkas: 'Heavy Bot keluar terus dari barisan kilang.', hp: 1.2, rosak: 0.75, hadiah: 80,
    gelombang: [['warrior', 'mini'], ['heavy'], ['heavy', 'warrior']] },
  { id: 'kubu',    nama: 'Cyber Fortress',   ringkas: 'Kubu terkawal, tiga gelombang padat.',      hp: 1.3, rosak: 0.85, hadiah: 110,
    gelombang: [['warrior', 'mini'], ['heavy', 'mini'], ['heavy', 'warrior']] },
  { id: 'titan',   nama: 'Mega Titan Arena', ringkas: 'Satu lawan satu dengan MEGA TITAN.',        hp: 1,    rosak: 0.75, hadiah: 200,
    gelombang: [['mini', 'mini'], ['titan']] },
];
export const TAHAP_MAKS = 5;
export const NAIK_TARAF = {
  laser:  { nama: 'Laser Power',     kesan: '+5 kuasa laser',       kos: [30, 60, 100, 160, 240] },
  armor:  { nama: 'Armor',           kesan: '-8% kerosakan',        kos: [30, 60, 100, 160, 240] },
  tenaga: { nama: 'Energy Capacity', kesan: '+20 Energy',           kos: [25, 50, 90, 140, 210] },
  laju:   { nama: 'Movement Speed',  kesan: '+6% kelajuan',         kos: [25, 50, 90, 140, 210] },
};
export const WARNA = {
  biru: 0x1f6bff, putih: 0xf4f7fb, cyan: 0x4fe3ff, merah: 0xe3172a, hitam: 0x17181d, kuning: 0xffc928,
};
