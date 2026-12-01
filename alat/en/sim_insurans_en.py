"""English (DLP) simulasi Bab 3 T5 Insurans (Insurance). Jalankan dari akar repo."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from sim_en import jalankan
T = {
 'deduktibel-koinsurans': [('<title>Deduktibel &amp; Ko-insurans · Bab 3</title>', '<title>Deductible &amp; Co-insurance · Chapter 3</title>'),
   ('<h1>Deduktibel &amp; Ko-insurans</h1>', '<h1>Deductible &amp; Co-insurance</h1>'),
   ('aria-label="Bar kerugian: bahagian syarikat insurans dan pemegang polisi"', 'aria-label="Loss bar: insurance company and policyholder shares"'),
   ('>Harta (kebakaran)<', '>Property (fire)<'), ('>Perubatan<', '>Medical<'),
   ('<label>Nilai harta: ', '<label>Property value: '), ('<label>Jumlah insurans dibeli: ', '<label>Amount of insurance bought: '),
   ('<label>Kerugian (seret bar): ', '<label>Loss (drag the bar): '), ('<label>Ko-insurans</label>', '<label>Co-insurance</label>'),
   ('<label>Deduktibel</label>', '<label>Deductible</label>'), ('<label>Kos rawatan (seret bar): ', '<label>Treatment cost (drag the bar): '),
   ('<label>Ko-insurans (syarikat/pemegang polisi)</label>', '<label>Co-insurance (company/policyholder)</label>'),
   ('`Nilai harta ${RM(S.v)}`', '`Property value ${RM(S.v)}`'), ("'Kos rawatan (skala hingga RM50 000)'", "'Treatment cost (scale up to RM50 000)'"),
   ("'Kerugian ':'Kos '", "'Loss ':'Cost '"), ('`Perlu dibeli ${S.p}%: ${RM(c.need)}`', '`Required ${S.p}%: ${RM(c.need)}`'),
   ("`Dibeli: ${RM(S.beli)} ${c.cukup?'(mencukupi)':'(tidak mencukupi)'}`", "`Bought: ${RM(S.beli)} ${c.cukup?'(adequate)':'(under-insured)'}`"),
   ('`Syarikat insurans: ${RM(c.pay)}`', '`Insurance company: ${RM(c.pay)}`'), ('`Pemegang polisi: ${RM(c.own)}`', '`Policyholder: ${RM(c.own)}`'),
   ("'Seret bar kuning ke kiri / ke kanan'", "'Drag the yellow bar left / right'"),
   ('<b class="t">Pengiraan pampasan</b><div class="w">Perlu dibeli = ', '<b class="t">Compensation calculation</b><div class="w">Required = '),
   (' → mencukupi<br>Pampasan = ', ' → adequate<br>Compensation = '), (' → tidak mencukupi<br>Pampasan = ', ' → under-insured<br>Compensation = '),
   ('`<br>Had: tidak melebihi jumlah dibeli, ${RM(S.beli)}`', '`<br>Limit: not more than the amount bought, ${RM(S.beli)}`'),
   ("'<br>Kerugian kecil: tiada pampasan'", "'<br>Small loss: no compensation'"),
   ('<b class="t">Pengiraan bayaran</b><div class="w">Selepas deduktibel = ', '<b class="t">Payment calculation</b><div class="w">After deductible = '),
   ('<br>Syarikat = ${S.a}%', '<br>Company = ${S.a}%'), ('<br>Pemegang polisi = ', '<br>Policyholder = ')],
 'premium-hayat': [('<title>Premium Insurans Hayat · Bab 3</title>', '<title>Life Insurance Premium · Chapter 3</title>'),
   ('<h1>Premium Insurans Hayat</h1>', '<h1>Life Insurance Premium</h1>'),
   ('aria-label="Graf bar kadar premium mengikut umur"', 'aria-label="Bar chart of premium rates by age"'),
   ('>Lelaki<', '>Male<'), ('>Perempuan<', '>Female<'), ('>Bukan perokok<', '>Non-smoker<'), ('>Perokok<', '>Smoker<'),
   ('Umur (seret bar): <span id="uv"></span> tahun', 'Age (drag the bar): <span id="uv"></span> years'), ('>Nilai muka: <', '>Face value: <'),
   ('<b class="t">Pengiraan premium</b>', '<b class="t">Premium calculation</b>'),
   ("`Kadar premium per RM1 000 · ${S.j?'Perempuan':'Lelaki'}, ${S.r?'perokok':'bukan perokok'}`", "`Premium rate per RM1 000 · ${S.j?'Female':'Male'}, ${S.r?'smoker':'non-smoker'}`"),
   ("'Umur (tahun)'", "'Age (years)'"), ("'bar kecil: jika bukan perokok'", "'small bar: if non-smoker'"), ("'bar kecil: jika perokok'", "'small bar: if smoker'"),
   ("'Seret / ketik bar umur'", "'Drag / tap an age bar'"),
   ('`Kadar = <b>${RM2(k)}</b> per RM1 000<br>Bilangan unit = ', '`Rate = <b>${RM2(k)}</b> per RM1 000<br>Number of units = '),
   ('<br>Premium tahunan = ', '<br>Annual premium = '), ('<br>Premium bulanan ≈ ', '<br>Monthly premium ≈ '), ('>setahun</span>', '>per year</span>')],
}
jalankan('insurans', T)
