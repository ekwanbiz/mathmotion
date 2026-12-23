/* =================== MAKLUMAT BENTUK (istilah ikut buku teks Matematik KSSM Tingkatan 2, Bab 6) =================== */
export const DUNIA_BENTUK = [
  { id: 'kubus', nama: 'Kubus', bentuk: ['kubus'] }, { id: 'kuboid', nama: 'Kuboid', bentuk: ['kuboid'] },
  { id: 'prisma', nama: 'Prisma', bentuk: ['prisma3', 'prisma6'], pilih: ['Tapak segi tiga', 'Tapak heksagon'] }, { id: 'piramid', nama: 'Piramid', bentuk: ['piramid4', 'piramid3'], pilih: ['Tapak segi empat sama', 'Tapak segi tiga'] },
  { id: 'silinder', nama: 'Silinder', bentuk: ['silinder'] }, { id: 'kon', nama: 'Kon', bentuk: ['kon'] }, { id: 'sfera', nama: 'Sfera', bentuk: ['sfera'] }];
export const duniaBagi = id => DUNIA_BENTUK.find(d => d.bentuk.includes(id));
export const MAKLUMAT = {
  kubus: { kira: [6, 8, 12], ciri: ['6 muka segi empat sama yang kongruen', 'Setiap bucu ialah pertemuan 3 muka'], bentang: '6 segi empat sama' },
  kuboid: { kira: [6, 8, 12], ciri: ['6 muka segi empat tepat', 'Muka yang bertentangan adalah kongruen'], bentang: '6 segi empat tepat: 3 pasang yang kongruen' },
  prisma3: { kira: [5, 6, 9], ciri: ['2 tapak segi tiga yang kongruen dan selari', '3 muka lain berbentuk segi empat tepat', 'Keratan rentasnya seragam'], bentang: '2 segi tiga dan 3 segi empat tepat' },
  prisma6: { kira: [8, 12, 18], ciri: ['2 tapak heksagon yang kongruen dan selari', '6 muka lain berbentuk segi empat tepat', 'Keratan rentasnya seragam'], bentang: '2 heksagon dan 6 segi empat tepat' },
  piramid4: { kira: [5, 5, 8], ciri: ['1 tapak segi empat sama', '4 muka segi tiga bertemu di puncak'], bentang: '1 segi empat sama dan 4 segi tiga' },
  piramid3: { kira: [4, 4, 6], ciri: ['1 tapak segi tiga', '3 muka segi tiga lain bertemu di puncak'], bentang: '4 segi tiga' },
  silinder: { kira: [3, 0, 2], ciri: ['2 tapak bulatan yang kongruen dan selari', '1 permukaan melengkung mencantumkan dua tapak', 'Tiada bucu'], bentang: '2 bulatan dan 1 segi empat tepat. Panjang segi empat tepat = lilitan bulatan' },
  kon: { kira: [2, 1, 1], ciri: ['1 tapak berbentuk bulatan', '1 permukaan melengkung bertemu di satu puncak'], bentang: '1 bulatan dan 1 sektor. Panjang lengkok sektor = lilitan tapak' },
  sfera: { kira: [1, 0, 0], ciri: ['1 permukaan melengkung sahaja', 'Semua titik pada permukaannya sama jarak dari pusat', 'Tiada bentangan'], bentang: 'Sfera tiada bentangan. Permukaannya tidak boleh dibentangkan menjadi rata' }
};
export const lengkungKah = id => ['silinder', 'kon', 'sfera'].includes(id);
/* petunjuk Shape Detective: [ayat, ujian kebenaran bagi setiap bentuk]. Ujian memastikan maklum balas adil:
   jawapan yang masih sepadan dengan semua petunjuk tidak dikira salah. */
const k = (id, i) => MAKLUMAT[id].kira[i], dlm = (...a) => id => a.includes(id), prisma = dlm('kubus', 'kuboid', 'prisma3', 'prisma6'), puncak = dlm('piramid4', 'piramid3', 'kon');
const bucu = n => [`Saya ada ${n} bucu.`, id => k(id, 1) === n], tepi = n => [`Saya ada ${n} tepi.`, id => k(id, 2) === n], muka = n => [`Saya ada ${n} muka.`, id => !lengkungKah(id) && k(id, 0) === n];
const lengkung = ['Saya ada permukaan melengkung.', lengkungKah], rata = ['Semua permukaan saya rata.', id => !lengkungKah(id)], seragam = ['Keratan rentas saya seragam.', id => prisma(id) || id === 'silinder'], satuPuncak = ['Saya ada satu puncak.', puncak];
export const PETUNJUK = {
  kubus: [rata, bucu(8), tepi(12), ['Semua muka saya kongruen dan berbentuk segi empat sama.', dlm('kubus')]],
  kuboid: [rata, tepi(12), ['Muka saya yang bertentangan kongruen.', dlm('kubus', 'kuboid')], ['Tidak semua muka saya sama saiz.', id => id !== 'kubus']],
  prisma3: [seragam, bucu(6), tepi(9), ['Dua tapak saya berbentuk segi tiga.', dlm('prisma3')]],
  prisma6: [seragam, bucu(12), tepi(18), ['Dua tapak saya berbentuk heksagon.', dlm('prisma6')]],
  piramid4: [satuPuncak, rata, muka(5), ['Tapak saya segi empat sama.', dlm('piramid4', 'kubus')]],
  piramid3: [satuPuncak, rata, tepi(6), ['Semua muka saya segi tiga.', dlm('piramid3')]],
  silinder: [lengkung, ['Saya tiada bucu.', id => k(id, 1) === 0], ['Saya ada 2 tapak yang selari.', id => prisma(id) || id === 'silinder'], ['Tapak saya berbentuk bulatan.', dlm('silinder', 'kon')]],
  kon: [lengkung, ['Saya ada satu tapak sahaja.', puncak], ['Tapak saya berbentuk bulatan.', dlm('silinder', 'kon')], satuPuncak],
  sfera: [lengkung, ['Saya tiada bucu.', id => k(id, 1) === 0], ['Saya tiada tapak rata.', dlm('sfera')], ['Semua titik pada permukaan saya sama jarak dari pusat.', dlm('sfera')]]
};
