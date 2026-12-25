// Penjana soalan aritmetik mudah. Tiada gelung cuba semula, jadi rng apa pun selamat.
const JENIS = ['tambah', 'tolak', 'darab', 'bahagi'];

export function janaSoalan(rng = Math.random, lepas = null) {
  const antara = (a, b) => a + Math.min(b - a, Math.floor(rng() * (b - a + 1)));
  const ambil = a => a.splice(antara(0, a.length - 1), 1)[0];

  // Jenis sentiasa bertukar daripada soalan lepas: campuran seimbang dan tiada soalan berulang serta-merta.
  const jenis = ambil(JENIS.filter(j => j !== lepas?.jenis));
  let kiri, kanan, tanda, jawapan, beza = [1, 2, 3];
  if (jenis === 'tambah') {
    kiri = antara(2, 20); kanan = antara(2, Math.min(20, 30 - kiri));
    tanda = '+'; jawapan = kiri + kanan;
  } else if (jenis === 'tolak') {
    kiri = antara(5, 20); kanan = antara(2, kiri - 1);
    tanda = '−'; jawapan = kiri - kanan;
  } else if (jenis === 'darab') {
    const sifir = antara(2, 5), kali = antara(2, 10);
    [kiri, kanan] = rng() < 0.5 ? [sifir, kali] : [kali, sifir];
    tanda = '×'; jawapan = sifir * kali;
    beza = [...new Set([sifir, kali, 1, 2])];        // tersasar satu langkah sifir, atau salah kira sedikit
  } else {
    kanan = antara(2, 5); jawapan = antara(2, 10);
    tanda = '÷'; kiri = kanan * jawapan;
  }

  // Kedudukan nilai jawapan (terkecil, tengah, terbesar) dipilih rata supaya tidak boleh diteka.
  const bawah = beza.map(d => jawapan - d).filter(n => n >= 1), atas = beza.map(d => jawapan + d);
  const bilBawah = antara(0, Math.min(2, bawah.length));
  const salah = [];
  while (salah.length < bilBawah) salah.push(ambil(bawah));
  while (salah.length < 2) salah.push(ambil(atas));

  const betul = antara(0, 2), pilihan = [ambil(salah), salah[0]];
  pilihan.splice(betul, 0, jawapan);
  return { teks: `${kiri} ${tanda} ${kanan} = ?`, pilihan, betul, jawapan, jenis };
}
