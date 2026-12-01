"""Cari baki perkataan BM dalam fail English: python3 alat/en/semak_bm.py <fail> [...]
Abaikan kunci kod biasa; cetak konteks setiap jumpaan (maks 40 setiap fail)."""
import sys, re
W = set('''ialah dan yang bagi dengan nombor maka sebutan jujukan pola daripada kepada iaitu tentukan hitung nyatakan
luas panjang sudut bulatan jawapan betul salah soalan cari berikut rajah dalam atau tidak ini itu satu dua tiga empat lima
bilangan jumlah setiap sama sisi bucu tepi muka isi padu jejari diameter lilitan perentas lengkok sektor tembereng titik
garis paksi kecerunan pintasan jarak laju pecutan masa jam minit saat kebarangkalian peristiwa ruang sampel kesudahan
min median mod julat data kekerapan jadual graf fungsi pemboleh ubah ungkapan pecahan faktor sebutan pekali rumus perkara
pantulan putaran translasi imej objek pusat arah ikut lawan darjah poligon sekata pedalaman peluaran segi empat tepat
sama kaki kubus kuboid prisma piramid silinder kon sfera bentangan permukaan koordinat titik tengah asalan sebelumnya
seterusnya berapakah hitungkan lengkapkan permudahkan kembangkan faktorkan ungkapkan tunjukkan terangkan pilih seret
ketik tekan cuba lagi mula tunjuk sorok kosong baharu pertama kedua ketiga keempat kelima diberi diberikan terdapat
mempunyai menggunakan tersebut adalah oleh kerana jika maka manakala selepas sebelum antara semua hanya juga lebih kurang
besar kecil tinggi rendah atas bawah kiri kanan murid guru kelas buah orang kereta rumah sekolah hari minggu bulan tahun
harga jualan untung ganjil genap sekata pedalaman peluaran bulatan lilitan tembereng sukuan paksi'''.split())
OK = set('min mod data graf'.split())  # sama dalam English atau kunci
for p in sys.argv[1:]:
    s = open(p, encoding='utf-8').read()
    s = re.sub(r'/\*.*?\*/', ' ', s, flags=re.S); s = re.sub(r'(^|\s)//[^\n]*', ' ', s)
    s = re.sub(r'<!--.*?-->', ' ', s, flags=re.S)
    s2 = re.sub(r'<[^>]*>', ' ', s) + ' '.join(re.findall(r'(?:aria-label|title|placeholder|alt)="([^"$]*)"', s))
    hits = []
    for m in re.finditer(r"(?<![\w.$#-])([a-z]+)(?![\w(-])", s2):
        w = m.group(1)
        if w in W and w not in OK:
            a, b = max(0, m.start() - 40), m.end() + 40
            hits.append(f'{w}: ...{s2[a:b]}...'.replace('\n', ' '))
    print(f'== {p}: {len(hits)}')
    for h in hits[:40]: print('  ', h)
