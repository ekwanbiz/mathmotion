"""English (DLP) simulasi Bab 4 T5 Percukaian (Taxation). Jalankan dari akar repo."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from sim_en import jalankan
T = {
 'kalkulator-cukai': [('<title>Kalkulator Cukai Pendapatan · Bab 4</title>', '<title>Income Tax Calculator · Chapter 4</title>'),
   ('>Kalkulator Cukai Pendapatan<', '>Income Tax Calculator<'), ('aria-label="Rajah cukai berperingkat"', 'aria-label="Progressive tax diagram"'),
   ('<span>Pendapatan tahunan</span>', '<span>Annual income</span>'), ('<span>Pelepasan (termasuk individu RM9,000)</span>', '<span>Relief (including individual RM9,000)</span>'),
   ('<span>Zakat dibayar (rebat)</span>', '<span>Zakat paid (rebate)</span>'),
   ('>Seret penanda ▼ untuk ubah pendapatan bercukai<', '>Drag the ▼ marker to change the chargeable income<'),
   ('>Pendapatan bercukai (RM)<', '>Chargeable income (RM)<'), ('<span>Pendapatan bercukai</span>', '<span>Chargeable income</span>'),
   ('<span>Cukai dikira</span>', '<span>Tax calculated</span>'), ('<div class="tip">Ikut peringkat: ', '<div class="tip">By bracket: '),
   ('<span>Rebat individu</span>', '<span>Individual rebate</span>'), ('<span>Rebat zakat</span>', '<span>Zakat rebate</span>'),
   ('<span>Cukai perlu dibayar</span>', '<span>Tax payable</span>'),
   ('<div class="tip">Kadar cukai berkesan: ', '<div class="tip">Effective tax rate: '),
   ('% daripada pendapatan tahunan. Rebat ditolak daripada cukai, pelepasan ditolak daripada pendapatan.</div>', '% of annual income. Rebates are subtracted from the tax, reliefs are subtracted from the income.</div>')],
 'troli-sst': [('<title>Troli Belanja &amp; SST · Bab 4</title>', '<title>Shopping Trolley &amp; SST · Chapter 4</title>'),
   ('>Troli Belanja &amp; SST<', '>Shopping Trolley &amp; SST<'), ('aria-label="Troli belanja dan cukai"', 'aria-label="Shopping trolley and tax"'),
   ("['Beras 10 kg',", "['Rice 10 kg',"), ("['Roti',", "['Bread',"), ("['Kasut',", "['Shoes',"), ("['Telefon',", "['Phone',"), ("['Peti sejuk',", "['Refrigerator',"),
   ("['Kosmetik',", "['Cosmetics',"), ("['Makan restoran',", "['Restaurant meal',"), ("['Hotel 1 malam',", "['Hotel 1 night',"), ("['Servis kereta',", "['Car service',"),
   ("'dikecualikan':(t[3]==='p'?'perkhidmatan ':'jualan ')", "'exempted':(t[3]==='p'?'service ':'sales ')"),
   ('>Troli anda (ketik item untuk buang 1)<', '>Your trolley (tap an item to remove 1)<'), ('>Ketik barang di atas untuk masukkan ke troli<', '>Tap an item above to put it into the trolley<'),
   ('>harga · cukai<', '>price · tax<'), ('<span>Harga barang & perkhidmatan</span>', '<span>Price of goods & services</span>'),
   ('>Cukai jualan (5% / 10%)<', '>Sales tax (5% / 10%)<'), ('>Cukai perkhidmatan (${svRate}%)<', '>Service tax (${svRate}%)<'),
   ('<span>Jumlah bayaran</span>', '<span>Total payment</span>'), ('>Perkhidmatan 6%<', '>Service 6%<'), ('>Perkhidmatan 8%<', '>Service 8%<'), ('>Kosongkan<', '>Clear<'),
   ('<div class="tip">Cukai = harga × kadar. Barang keperluan asas seperti beras dan roti dikecualikan. Cukai dipungut oleh JKDM.</div>', '<div class="tip">Tax = price × rate. Basic necessities such as rice and bread are exempted. The tax is collected by the RMCD.</div>')],
}
jalankan('percukaian', T)
