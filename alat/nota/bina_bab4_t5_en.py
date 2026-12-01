"""Bab 4 T5 Matematik Pengguna: Percukaian. Nota ikut buku teks Matematik T5 KSSM (ayat buku, nombor dan nama ditukar;
jadual kadar rasmi (cukai pendapatan TT2020, cukai jalan, tarif elektrik) dikekalkan). CONTOH 1–13 ikut buku.
SUBS folder percukaian dikekalkan (4.1.1, 4.1.3, 4.1.4; digabung 4.1 melalui BAB.gabung)."""
import os, sys
from decimal import Decimal as D, ROUND_HALF_UP
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
exec(open(os.path.join(HERE, 'helpers.py')).read())
import graf as GF
from graf import TR, PA, PU, AM, PK, GR, MU, MU3, TX

SUBS = [{"no": "4.1.1", "name": "Purposes & Types of Tax", "col": "#38BDF8"}, {"no": "4.1.3", "name": "Income Tax", "col": "#34D399"}, {"no": "4.1.4", "name": "Road Tax, Assessment Tax, Quit Rent & SST", "col": "#FB923C"}]
COL = {x['no']: x['col'] for x in SUBS}
OUT.clear()
exec(open(os.path.join(HERE, 'umum.py')).read())


def pen(s, items, label=True):
    return (p('<b>Solution:</b>') if label else '') + steps(s, items)


def note(html, lb='Reminder:'):
    return f'<div class="sl-note"><b>{lb}</b> {html}</div>'
F = fr


def q2(v):
    return D(str(v)).quantize(D('0.01'), rounding=ROUND_HALF_UP)


def RM(v):
    v = q2(v)
    neg = v < 0
    s_ = f'{abs(v):,.2f}'
    if s_.endswith('.00'):
        s_ = s_[:-3]
    return ('−' if neg else '') + 'RM' + s_.replace(',', ' ')


def RM2(v):
    v = q2(v)
    return 'RM' + f'{v:,.2f}'.replace(',', ' ')


BR = [(0, 5000, 0, 0), (5000, 20000, 1, 0), (20000, 35000, 3, 150), (35000, 50000, 8, 600), (50000, 70000, 14, 1800), (70000, 100000, 21, 4600), (100000, 250000, 24, 10900),
      (250000, 400000, D('24.5'), 46900), (400000, 600000, 25, 83650), (600000, 1000000, 26, 133650), (1000000, 2000000, 28, 237650), (2000000, 10 ** 12, 30, 517650)]


def taxparts(p):
    for lo, hi, r, base in BR:
        if lo < p <= hi or (p == 0 and lo == 0):
            return lo, D(str(r)), D(base), q2(D(p - lo) * D(str(r)) / 100)
    raise ValueError


def ps4(a, b, c_, d, s, fs=15):
    return work([('Understanding the problem', a), ('Planning a strategy', b), ('Implementing the strategy', c_), ('Making a conclusion', d)], s, 2, fs)


# =====================================================================
# 4.1.1 TUJUAN DAN JENIS CUKAI
# =====================================================================
s = '4.1.1'
c = COL[s]
S(s, 'DEFINITION', 'Purpose of taxation',
  de(s, 'Taxation is a process in which revenue (money) is collected from individuals or companies to be used for national development by providing various facilities (for example education, health, security and welfare) for the well-being of all citizens.')
  + p('All tax revenue is collected based on acts passed in parliament. The Inland Revenue Board of Malaysia (IRBM) and the Royal Malaysian Customs Department are responsible for collecting direct taxes and indirect taxes respectively in Malaysia.'),
  table(['Purpose of taxation', 'Description'], [['Source of government revenue', 'To administer the country, finance national development projects and redistribute income imbalances in society.'],
                                           ['Tool to implement government policies', 'Example: tax relief for the medical treatment of parents to create a caring society.'],
                                           ['Control of the sale of goods or services', 'Taxes are imposed so that people reduce their purchase of certain goods, for example cigarette tax, alcohol tax and gambling tax.'],
                                           ['Fiscal tool to stabilise the economy', 'Example: Real Property Gains Tax is imposed to reduce excessive property investment activities.']], c, 15, False))

S(s, 'CONCEPT', 'Use of tax revenue and responsibility of taxpayers',
  p('Tax revenue is used for development in education, infrastructure and public facilities, health, agriculture and industry, welfare, as well as national security and defence.')
  + p('Paying tax is a responsibility of citizens that must be carried out. Citizens must pay tax honestly and comply with the law so that the government does not suffer losses.')
  + note('National development planning will be affected if the country loses tax revenue due to the dishonest and irresponsible attitude of taxpayers.', 'Remember:'),
  table(['Type of tax', 'Collecting party'], [['Income tax', 'Inland Revenue Board of Malaysia (IRBM)'], ['Road tax', 'Road Transport Department (JPJ)'], ['Property assessment tax', 'Local authority (municipal council or district council)'],
                                                 ['Quit rent', 'State authority (Land and Mines Office)'], ['Sales and service tax', 'Royal Malaysian Customs Department (RMCD)']], c, 16, False))

S(s, 'CONCEPT', 'Income tax and the effects of tax evasion',
  bul(s, ['Tax imposed on income earned by a salaried individual or a company operating in Malaysia.', 'The Self-Assessment System is used: taxpayers must assess their own tax, keep records (7 years) and pay the tax.',
          'Report all income, exemptions, deductions, reliefs and rebates by submitting the Income Tax Return Form (ITRF), including electronically through ezHasil.', 'Payment can be made in a lump sum to the IRBM or through monthly tax deduction (PCB).']),
  stack(table(['Tax evasion', 'Penalty (Income Tax Act 1967)'], [['Failing to notify that one is liable to tax', 'Fine of RM200 to RM20 000 or imprisonment not exceeding 6 months or both'],
                                                                         ['Failing to report actual income in the ITRF', 'Fine of RM1 000 to RM10 000 and a penalty of 200% on the under-reported tax'],
                                                                         ['Wilfully evading tax or helping others to evade tax', 'Fine of RM1 000 to RM20 000 or imprisonment not exceeding 3 years or both, and a penalty of 300%']], c, 14, False),
        p('* Subject to change from time to time.')))

S(s, 'CONCEPT', 'Road tax, property assessment tax and quit rent',
  work([('Road tax', ['Tax imposed on road users who own vehicles, including motorcycles and cars.', 'Effect of evasion: using a vehicle without valid road tax can be fined not exceeding RM2 000 (Road Transport Act 1987).']),
        ('Property assessment tax', ['Tax imposed on all holdings or real property to finance the cost of maintaining towns, such as collecting rubbish and cleaning drains. Also known as assessment tax.',
                         'Effect of evasion: a Form E notice is issued; if payment still fails within 15 days, a Form F detention warrant is issued and movable property can be seized (Local Government Act 1976).'])], s, 1, 15),
  work([('Quit rent', ['Tax imposed on owners of agricultural land, industrial land and building land. Interpreted as rent under Section 5 of the National Land Code 1965.',
                         'Effect of evasion: a Form 6A notice of demand is issued; if payment still fails, the land can be seized or forfeited (National Land Code 1965).'])], s, 1, 15)
  + note('Parcel tax is imposed on strata titles (for example apartments and condominiums) to replace quit rent.', 'Info:'))

S(s, 'CONCEPT', 'Sales and service tax',
  bul(s, ['The Sales and Service Tax came into force on 1 September 2018 and consists of sales tax and service tax.', 'Sales tax is imposed once only on various taxable goods at the manufacturing or importing level.',
          'Service tax is imposed on consumers of certain taxable services such as hotels, insurance, food and beverage preparation, telecommunications and credit cards.', 'Collecting service tax is the responsibility of the service provider on behalf of the government.'])
  + note('Sales and service tax is not imposed in duty-free areas, among them Langkawi Island and Pengkalan Kubor, Kelantan.', 'Info:'),
  table(['Sales tax evasion', 'Penalty (Sales Tax Act 2018)'], [['First offence', 'Fine of 10 to 20 times the amount of tax or imprisonment not exceeding 5 years or both'],
                                                                     ['Second or subsequent offence', 'Fine of 20 to 40 times the amount of tax or imprisonment not exceeding 7 years or both'],
                                                                     ['Helping to prepare an incorrect tax return', 'Fine of RM2 000 to RM20 000 or imprisonment not exceeding 3 years or both']], c, 14, False))

# =====================================================================
# 4.1.3 CUKAI PENDAPATAN
# =====================================================================
s = '4.1.3'
c = COL[s]
S(s, 'FORMULA', 'Calculating income tax',
  p('The income tax payable is calculated through the process: calculate chargeable income → calculate income tax → subtract tax rebates.')
  + formula('Chargeable income = total annual income − tax exemptions − tax reliefs', c)
  + formula('Income tax = tax on the first amount + tax on the next balance − tax rebates', c),
  table(['Term', 'Meaning'], [['Total annual income', 'All forms of wages, salaries, bonuses, dividends, interest, rent, royalties and so on. Allowances such as petrol allowance, employer subsidies and medical benefits are not taxed.'],
                                 ['Tax exemption', 'Expenses in the form of gifts, donations and contributions to the government or approved organisations, subject to certain limits.'],
                                 ['Tax relief', 'Expenses for the benefit of oneself or family members that are not taxed, among them EPF contributions, medical treatment and study fees.'],
                                 ['Tax rebate', '(a) RM400 if the chargeable income does not exceed RM35 000. (b) Payment of zakat or fitrah.']], c, 15, False))

rows = [['0 – 5 000', 'First 5 000', '0', '0'], ['5 001 – 20 000', 'First 5 000<br>Next 15 000', '1', '0<br>150'], ['20 001 – 35 000', 'First 20 000<br>Next 15 000', '3', '150<br>450'],
        ['35 001 – 50 000', 'First 35 000<br>Next 15 000', '8', '600<br>1 200'], ['50 001 – 70 000', 'First 50 000<br>Next 20 000', '14', '1 800<br>2 800'], ['70 001 – 100 000', 'First 70 000<br>Next 30 000', '21', '4 600<br>6 300'],
        ['100 001 – 250 000', 'First 100 000<br>Next 150 000', '24', '10 900<br>36 000']]
S(s, 'CONCEPT', 'Individual income tax rate schedule',
  p('After the chargeable income is obtained, the income tax can be determined by referring to the tax rate schedule. Tax rates are set by the government and can change according to government policy in the annual budget.')
  + note('Income tax is a progressive tax in which the tax rate increases as income increases.', 'Info:')
  + p('The table beside shows part of the individual income tax rates for the Year of Assessment 2020 (ranges up to RM250 000).'),
  stack(table(['Chargeable income (RM)', 'Calculation (RM)', 'Rate (%)', 'Tax (RM)'], rows, c, 13), p('* Subject to change. Source: IRBM Official Portal')))

inc1, ex1, don1, rel1 = 118600, 10200, 1500, 21800
pb1 = inc1 - ex1 - don1 - rel1
assert pb1 == 85100
pb2, z2 = 43250, 350
lo, r, base, top = taxparts(pb2)
t2 = base + top - z2
assert (lo, base, top, t2) == (35000, 600, D('660.00'), D('910.00'))
S(s, 'EXAMPLE 1', 'Chargeable income and income tax',
  p('<b>EXAMPLE 1</b> Encik Hakimi earns an annual income of RM118 600 including allowances. Given that the allowances totalling RM10 200 are tax exempt. He donated RM1 500 to a library. His total relief is RM21 800. Calculate the chargeable income of Encik Hakimi.')
  + work([('Solution', ['Total annual income = RM118 600 − RM10 200 = RM108 400', 'Chargeable income = total annual income − tax exemptions − tax reliefs', '= RM108 400 − RM1 500 − RM21 800 = RM85 100'])], s, 1, 17),
  stack(p('<b>EXAMPLE 2</b> Faizal has a chargeable income of RM43 250 in 2020. He paid zakat totalling RM350. Calculate the income tax payable by Faizal for that year.'),
        work([('Solution', ['RM43 250 lies in the range RM35 001 – RM50 000 (rate 8%).', 'Tax on the first RM35 000 = RM600', 'Tax on the next balance = (RM43 250 − RM35 000) × 8% = RM660', 'Eligible rebate (zakat) = RM350',
                                'Income tax = RM600 + RM660 − RM350 = RM910'])], s, 1, 16)))

inc3, don3 = 54380, 400
rel3 = [('Individual', 9000), ('Life insurance and EPF (limit RM7 000)', 6200), ('Medical insurance (limit RM3 000)', 1500), ('Own study fees (limit RM7 000)', 3500)]
pb3 = inc3 - don3 - sum(v for _, v in rel3)
lo, r, base, top = taxparts(pb3)
t3 = base + top - 400
assert pb3 == 33780 and top == D('413.40') and t3 == D('163.40')
S(s, 'EXAMPLE 3', 'Income tax with an RM400 rebate',
  p('Encik Tan has a total annual income of RM54 380 in 2020. He donated RM400 to a welfare body approved by the government. The table shows the tax reliefs he claimed. Calculate the income tax payable, taking into account the tax rebate if eligible.')
  + table(['Tax relief', 'Amount (RM)'], [[a, f'{v:,}'.replace(',', ' ')] for a, v in rel3], c, 16),
  work([('Solution', ['Chargeable income = RM54 380 − RM400 − (RM9 000 + RM6 200 + RM1 500 + RM3 500)', '= RM33 780', 'RM33 780 lies in the range RM20 001 – RM35 000 (rate 3%).', 'Tax on the first RM20 000 = RM150',
                          'Tax on the next balance = (RM33 780 − RM20 000) × 3% = RM413.40', 'Eligible rebate = RM400 (chargeable income &lt; RM35 000)', 'Income tax = RM150 + RM413.40 − RM400 = RM163.40'])], s, 1, 17))

inc4, don4, pcb = 78000, 1200, 190
rel4 = 9000 + 7000 + 1500 + 1800
pb4 = inc4 - don4 - rel4
lo, r, base, top = taxparts(pb4)
t4 = base + top
assert pb4 == 57500 and top == D('1050.00') and t4 == D('2850.00') and pcb * 12 == 2280 and t4 - 2280 == 570
S(s, 'EXAMPLE 4', 'Monthly tax deduction (PCB)',
  p('Monthly Tax Deduction (PCB) is a deduction from an employee\'s income for the payment of income tax for the current year. If the tax payable &gt; PCB, the insufficient tax payment must be settled with the IRBM. If the tax &lt; PCB, the excess deduction will be refunded.')
  + p('<b>EXAMPLE 4</b> Encik Wong\'s annual salary is RM78 000 in 2020. He claims individual relief of RM9 000, life insurance and EPF of RM7 000, medical insurance of RM1 500 and medical treatment expenses for his mother of RM1 800. He also donated RM1 200 to an approved welfare centre. Each month RM190 is deducted from his salary for PCB. (a) Calculate the income tax payable. (b) Does Encik Wong need to pay the balance of income tax? Explain.'),
  work([('(a)', ['Chargeable income = RM78 000 − RM1 200 − (RM9 000 + RM7 000 + RM1 500 + RM1 800) = RM57 500', 'Tax on the first RM50 000 = RM1 800', 'Tax on the next balance = (RM57 500 − RM50 000) × 14% = RM1 050',
                 'Rebate = RM0 (chargeable income &gt; RM35 000)', 'Income tax = RM1 800 + RM1 050 = RM2 850']),
        ('(b)', ['Total PCB = RM190 × 12 = RM2 280', 'Tax payable &gt; PCB, so the insufficient tax payment = RM2 850 − RM2 280 = RM570', 'Encik Wong must pay RM570 to the IRBM.'])], s, 1, 16))

hs, ws, dn = 56000, 58000, 600
relH = {'Individual': 9000, 'Lifestyle (limit RM2 500)': 2500, 'Life insurance (limit RM7 000)': 5900, 'Medical insurance (limit RM3 000)': 2700}
relW = {'Individual': 9000, 'Lifestyle (limit RM2 500)': 2800, 'Life insurance (limit RM7 000)': 6200, 'Medical insurance (limit RM3 000)': 2400}
cap = {'Individual': 9000, 'Lifestyle (limit RM2 500)': 2500, 'Life insurance (limit RM7 000)': 7000, 'Medical insurance (limit RM3 000)': 3000}
relHc = {k: min(v, cap[k]) for k, v in relH.items()}
relWc = {k: min(v, cap[k]) for k, v in relW.items()}
pbJ = hs + ws - 2 * dn - sum(cap.values())
pbH = hs - dn - sum(relHc.values())
pbW = ws - dn - sum(relWc.values())
_, _, bJ, tJ = taxparts(pbJ)
_, _, bH, tH = taxparts(pbH)
_, _, bW, tW = taxparts(pbW)
TJ, TH, TW = bJ + tJ, bH + tH, bW + tW
assert pbJ == 91300 and TJ == D('9073.00') and pbH == 35300 and TH == D('624.00') and pbW == 37300 and TW == D('784.00')
S(s, 'EXAMPLE 5', 'Joint tax assessment and separate tax assessment',
  p('<b>Joint tax assessment:</b> the wife\'s (or husband\'s) income is combined with the husband\'s (or wife\'s) income. <b>Separate tax assessment:</b> the husband and wife each make their own assessment separately.')
  + p('<b>EXAMPLE 5</b> In 2020, Encik Ravi and his wife received annual salaries of RM56 000 and RM58 000. They each donated RM600 to an approved welfare body. (a) Calculate the total income tax with joint tax assessment and with separate tax assessment. (b) Which assessment is more suitable? Explain.')
  ,
  stack(table(['Relief', 'Encik Ravi', 'Wife'], [[k, RM(relH[k]), RM(relW[k])] for k in relH], c, 15), note('Even though the assessment is made jointly, the relief claim limit is still counted only once.', 'Info:'),
        p('In general, joint tax assessment can reduce the total relief because most reliefs have a claim limit. This can cause the tax payment to increase.')))

S(s, 'EXAMPLE 5 (continued)', 'Comparing joint and separate tax assessments',
  table(['Item', 'Joint', 'Ravi', 'Wife'],
        [['Total income', 'RM114 000', 'RM56 000', 'RM58 000'], ['Exemption (donation)', '− RM1 200', '− RM600', '− RM600'],
         ['Relief', '− RM21 500', f'− {RM(sum(relHc.values()))}', f'− {RM(sum(relWc.values()))}'], ['Chargeable income', RM(pbJ), RM(pbH), RM(pbW)],
         ['Tax on the first amount', 'RM4 600', 'RM600', 'RM600'], ['Tax on the next balance', f'RM21 300 × 21% = {RM(tJ)}', f'RM300 × 8% = {RM(tH)}', f'RM2 300 × 8% = {RM(tW)}'], ['Income tax', RM(TJ), RM(TH), RM(TW)]], c, 15, False),
  p(f'(b) Separate tax assessment is more suitable because the total tax of {RM(TH + TW)} is much lower than {RM(TJ)} through joint tax assessment.'))

# =====================================================================
# 4.1.4 CUKAI JALAN, PINTU, TANAH DAN SST
# =====================================================================
s = '4.1.4'
c = COL[s]
cj = 280 + (1860 - 1800) * D('0.50')
assert cj == D('310.00')
S(s, 'EXAMPLE 6', 'Calculating road tax',
  p('<b>EXAMPLE 6</b> Encik Wan Ali owns a private motorcycle in Sarawak with an engine capacity of 230 cc. Calculate the road tax for his motorcycle.')
  + table(['Motorcycles (Sabah and Sarawak)', 'Base rate'], [['151 cc – 200 cc', 'RM9.00'], ['201 cc – 250 cc', 'RM12.00'], ['251 cc – 500 cc', 'RM30.00']], c, 15)
  + work([('Solution', ['Road tax for the motorcycle (230 cc) = RM12.00'])], s, 1, 17),
  stack(p('<b>EXAMPLE 7</b> Aliya owns two private cars in Melaka (998 cc and 1 860 cc). Calculate the road tax for both of her cars.'),
        table(['Private cars (Peninsular Malaysia)', 'Base rate', 'Progressive rate'], [['1 000 cc and below', 'RM20.00', '–'], ['1 001 – 1 200 cc', 'RM55.00', '–'], ['1 201 – 1 400 cc', 'RM70.00', '–'], ['1 401 – 1 600 cc', 'RM90.00', '–'],
                                                                                       ['1 601 – 1 800 cc', 'RM200.00', '+ RM0.40 for every cc above 1 600 cc'], ['1 801 – 2 000 cc', 'RM280.00', '+ RM0.50 for every cc above 1 800 cc']], c, 13),
        work([('Solution', ['Road tax for the car (998 cc) = RM20.00', 'Car 1 860 cc = RM280.00 + (1 860 − 1 800) × RM0.50 = RM310.00'])], s, 1, 15)))

assert D('0.04') * 7200 == 288 and q2(D('0.45') * 150) == D('67.50') and q2(D(260) * 3 * D('0.06')) == D('46.80')
S(s, 'EXAMPLE 8', 'Property assessment tax, quit rent and service tax',
  formula('Total property assessment tax = assessment tax rate × annual value', c)
  + p('Annual value = estimated monthly rent × 12 months, that is the reasonable gross estimate of the annual rent if the holding is rented out.')
  + work([('EXAMPLE 8', ['Mariani owns a residential house in Kajang. The annual value is RM7 200 and the assessment tax rate is 4%. Calculate the property assessment tax payable for every half year.',
                        'Total property assessment tax = 4% × RM7 200 = RM288 per year', f'Property assessment tax for every half year = {F("RM288", 2)} = RM144'])], s, 1, 16),
  stack(formula('Total quit rent = quit rent rate per unit area × total land area', c),
        work([('EXAMPLE 9', ['Encik Hamid owns a house with an area of 150 m². The quit rent rate is RM0.45 per square metre. Calculate the total quit rent per year.', 'Total quit rent = RM0.45 × 150 = RM67.50 per year']),
              ('EXAMPLE 10', ['The service tax rate is 6%. Sofia rents a hotel room at RM260 per night for three nights. Calculate the service tax payable.', 'Service tax = RM260 × 3 × 6% = RM46.80'])], s, 1, 15)))

pb11, z11 = 28450, 260
_, _, b11, t11 = taxparts(pb11)
assert b11 + t11 == D('403.50') and b11 + t11 - 660 < 0
S(s, 'EXAMPLE 11', 'Solving taxation problems',
  p('Nurul has a chargeable income of RM28 450 in 2020. She paid zakat totalling RM260 that year. (a) What is the total tax rebate of Nurul? (b) Calculate the income tax payable by Nurul.'),
  ps4(['Chargeable income = RM28 450', 'Rebate (zakat) = RM260'], ['(a) Determine the zakat rebate and the rebate for chargeable income &lt; RM35 000.', '(b) Calculate the income tax by referring to the tax rate schedule and the total rebate.'],
      ['(a) Total rebate = RM400 + RM260 = RM660', '(b) Tax on the first RM20 000 = RM150', 'Tax on the next balance = (RM28 450 − RM20 000) × 3% = RM253.50', 'RM150 + RM253.50 − RM660 = −RM256.50', 'Hence, the tax payable = RM0'],
      ['(a) RM660', '(b) RM0', 'Excess rebates will not be refunded to the taxpayer.'], s, 15))

pb12 = 72000 - 800 - (9000 + 6500)
_, _, b12, t12 = taxparts(pb12)
assert pb12 == 55700 and t12 == D('798.00') and b12 + t12 - 600 == D('1998.00')
S(s, 'EXAMPLE 12', 'Tax relief and tax rebate',
  p('Encik Azlan has an annual income of RM72 000 in 2020. Individual relief RM9 000, life insurance and EPF RM6 500, donation to a library RM800 and zakat payment RM600. (a) Calculate the chargeable income. (b) Calculate the income tax payable. (c) Discuss the difference between tax relief and tax rebate.'),
  ps4(['Annual income = RM72 000', 'Relief = RM9 000 + RM6 500', 'Donation exemption = RM800', 'Zakat = RM600'], ['(a) Determine the chargeable income.', '(b) Calculate the tax using the tax rate schedule and rebate.', '(c) Distinguish the meaning of relief and rebate.'],
      ['(a) RM72 000 − RM800 − (RM9 000 + RM6 500) = RM55 700', '(b) Tax on the first RM50 000 = RM1 800', 'Tax on the next balance = (RM55 700 − RM50 000) × 14% = RM798', 'Income tax = RM1 800 + RM798 − RM600 = RM1 998'],
      ['(a) RM55 700', '(b) RM1 998', '(c) Tax relief is subtracted from the annual income whereas tax rebate is subtracted from the income tax charged.'], s, 15))

blk = [(200, D('0.218')), (100, D('0.334')), (300, D('0.516')), (80, D('0.546'))]
am = [q2(u * r_) for u, r_ in blk]
untaxed = sum(am[:3])
st = q2(am[3] * D('0.06'))
assert am == [D('43.60'), D('33.40'), D('154.80'), D('43.68')] and untaxed == D('231.80') and st == D('2.62')
S(s, 'EXAMPLE 13', 'Service tax in an electricity bill',
  p('Encik Lee used 680 kWh of electricity in November. Usage exceeding 600 kWh in a month is charged a service tax of 6%. The table shows the electricity bill of Encik Lee\'s residential house.')
  + table(['Tariff block (kWh)', 'Prorated block (kWh)', 'Rate (RM)', 'Amount (RM)'], [['200', '200', '0.218', '43.60'], ['100', '100', '0.334', i('x') if False else '<i>x</i>'], ['300', '300', '0.516', '<i>y</i>'], ['300', '80', '0.546', '<i>z</i>']], c, 15)
  + p('(a) Calculate the values of <i>x</i>, <i>y</i> and <i>z</i>. (b) Calculate the total payment that is not charged service tax. (c) Calculate the service tax charged.'),
  ps4(['Total electricity usage = 680 kWh', 'Service tax rate = 6%'], ['Calculate the amount for each block, then identify the part that exceeds 600 kWh.'],
      ['(a) <i>x</i> = 100 × 0.334 = 33.40; <i>y</i> = 300 × 0.516 = 154.80; <i>z</i> = 80 × 0.546 = 43.68', '(b) RM43.60 + RM33.40 + RM154.80 = RM231.80', '(c) RM43.68 × 6% = RM2.62'],
      ['(a) <i>x</i> = 33.40, <i>y</i> = 154.80, <i>z</i> = 43.68', '(b) RM231.80', '(c) RM2.62'], s, 15))

OUTFILE = os.environ.get('NOTA_OUT') or os.path.join(HERE, '..', '..', 'percukaian', 'slides_en.js')
HEAD = '/* Chapter 4 Form 5 notes (English DLP), following the Form 5 Mathematics DLP textbook. Generated by script; do not edit by hand. */'
exec(open(os.path.join(HERE, 'tail.py')).read())
