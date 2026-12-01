"""Bab 3 T5 Matematik Pengguna: Insurans. Nota ikut buku teks Matematik T5 KSSM (ayat buku, nombor dan nama ditukar;
kadar Tarif Motor dikekalkan kerana ia data rasmi). CONTOH 1–8 ikut buku. SUBS folder insurans dikekalkan (3.1.1–3.1.3)."""
import os, sys
from decimal import Decimal as D, ROUND_HALF_UP
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
exec(open(os.path.join(HERE, 'helpers.py')).read())
import graf as GF
from graf import TR, PA, PU, AM, PK, GR, MU, MU3, TX

SUBS = [{"no": "3.1.1", "name": "Risk and Types of Insurance", "col": "#38BDF8"}, {"no": "3.1.2", "name": "Insurance Rates and Premiums", "col": "#34D399"}, {"no": "3.1.3", "name": "Deductible and Co-insurance", "col": "#FBBF24"}]
COL = {x['no']: x['col'] for x in SUBS}
OUT.clear()
exec(open(os.path.join(HERE, 'umum.py')).read())


def pen(s, items, label=True):
    return (p('<b>Solution:</b>') if label else '') + steps(s, items)


def note(html, lb='Reminder:'):
    return f'<div class="sl-note"><b>{lb}</b> {html}</div>'
F = fr


def r2(v):
    return D(str(v)).quantize(D('0.01'), rounding=ROUND_HALF_UP)


def rm(v, dp=2):
    v = r2(v)
    s_ = f'{v:,.2f}' if dp else f'{v:,.0f}'
    if dp and s_.endswith('.00') and dp == 'auto':
        s_ = s_[:-3]
    return 'RM' + s_.replace(',', ' ')


def rm0(v):
    v = r2(v)
    s_ = f'{v:,.2f}'
    if s_.endswith('.00'):
        s_ = s_[:-3]
    return 'RM' + s_.replace(',', ' ')


def ps4(a, b, c_, d, s, fs=15):
    return work([('Understanding the problem', a), ('Planning a strategy', b), ('Implementing the strategy', c_), ('Making a conclusion', d)], s, 2, fs)


# =====================================================================
# 3.1.1 RISIKO DAN JENIS INSURANS
# =====================================================================
s = '3.1.1'
c = COL[s]
S(s, 'DEFINITION', 'Risk',
  p('Road accidents that injure the driver and passengers, destruction of property due to fire, high medical bills due to critical illness and so on may happen in our lives. The fact that we are exposed to such losses and the uncertainty of whether these incidents could happen create a risk.')
  + de(s, 'In general, risk is the possibility of an unavoidable misfortune happening.'),
  stack(work([('Important elements in the definition of risk', ['(i) Risk cannot be determined', '(ii) Risk that involves losses'])], s, 1, 18),
        p('Risks that a pupil may face include having an accident on the way to school, being injured during a football match or falling down the stairs.'),
        note('Even if you live your life carefully, risks still exist. Insurance provides financial protection if an undesirable incident happens.', 'Info:')))

S(s, 'CONCEPT', 'Insurance and the principle of indemnity',
  de(s, 'Insurance is intended to transfer risks from individuals to an insurance organisation. The insurance company is required to pay compensation for the losses covered as stated in the policy, in return for the premium payments made by the policyholder.')
  + p('Insurance cannot prevent a loss from happening, but insurance is important to reduce the financial burden borne by the policyholder when a loss occurs.'),
  stack(table(['Term', 'Meaning'], [['Insurance company', 'The party that agrees to pay compensation for losses that have been insured.'], ['Policyholder', 'The party that will claim and receive compensation for the losses suffered.'],
                                      ['Insurance contract', 'A policy as proof of the agreement between the insurance company and the policyholder.'], ['Premium', 'The amount of money paid by the policyholder to the insurance company.']], c, 15, False),
        note('Principle of indemnity: the insurance company will pay compensation of an amount not exceeding the loss suffered. The policyholder cannot make a profit from insurance.', 'Remember:')))

S(s, 'CONCEPT', 'Life insurance and general insurance',
  p('Insurance is divided into two main types, namely life insurance and general insurance. Both types of insurance cover different risks.')
  + work([('Life insurance', ['Guarantees the payment of financial benefits to the policyholder in the event of the death of the insured person or under the conditions stated in the contract.', 'Risks covered: death, critical illness, disability.']),
          ('General insurance', ['Provides protection against any loss or damage to property, other than the risks covered by life insurance.'])], s, 1, 17),
  table(['Types of general insurance', 'Coverage'], [['Motor insurance', 'Loss or damage related to the use of motor vehicles (compulsory under the Road Transport Act 1987).'], ['Fire insurance', 'Losses due to fire, lightning and explosion to residential houses or business premises.'],
                                                ['Medical and health insurance', 'Costs of hospitalisation, surgery, critical illness, disability.'], ['Personal accident insurance', 'Injury, deformity, disability or death due to an accident.'],
                                                ['Travel insurance', 'Losses during travel such as loss of baggage, passport, medical expenses.']], c, 14, False))

S(s, 'CONCEPT', 'Motor insurance',
  table(['Coverage', 'Act', 'Third party', 'Third party, fire & theft', 'Comprehensive'],
        [['Liability to third parties due to injury and death', 'Yes', 'Yes', 'Yes', 'Yes'], ['Loss of third party property', 'No', 'Yes', 'Yes', 'Yes'],
         ['Loss of own vehicle due to fire or theft', 'No', 'No', 'Yes', 'Yes'], ['Loss and damage of own vehicle due to an accident', 'No', 'No', 'No', 'Yes']], c, 14)
  + p('A comprehensive policy provides complete protection. The coverage does not include claims by the driver and passengers of the vehicle such as injury and death.'),
  stack(work([('Example situation', ['Hakim was driving his car with a passenger, Zaki. Hakim’s car lost control and crashed into a car driven by Mei. All three of them were injured and both cars were damaged.',
                                  'If Hakim’s car is insured under a comprehensive policy, this policy covers the injury and the damage to the third party’s car (Mei) and the damage to Hakim’s car. The medical costs of Hakim and Zaki are not covered.'])], s, 1, 15),
        note('In motor insurance, the first party is the driver (policyholder), the second party is the insurance company and the third party is any individual involved in the accident, excluding passengers.', 'Info:')))

S(s, 'CONCEPT', 'Group insurance and the purpose of getting insurance',
  p('The coverage period for most general insurance policies is one year or less.')
  + bul(s, ['<b>Group insurance for organisations:</b> financial protection for employees such as death, disability, hospitalisation and surgery.', '<b>Group insurance for pupils:</b> for example the Malaysian School Pupils Takaful scheme (TPSM) for pupils in government and government-aided schools.']),
  work([('Purpose of getting insurance', ['As financial help for your family if you become disabled, suffer from a critical illness or pass away', 'To manage living expenses, debts and commitments if you are unable to work',
                                         'Payment of high medical treatment expenses', 'As compensation for the losses suffered'])], s, 1, 17))

# =====================================================================
# 3.1.2 KADAR DAN PREMIUM INSURANS
# =====================================================================
s = '3.1.2'
c = COL[s]
S(s, 'EXAMPLE 1', 'Interpreting a travel insurance premium table',
  p('The table shows the premiums for travel insurance offered by PQ Insurance Company Bhd. to countries in Asia and Europe.')
  + table(['Number of days', 'Policyholder Asia', 'Europe', 'With spouse Asia', 'Europe', 'Family Asia', 'Europe'],
          [['1 – 5', '42', '56', '72', '102', '90', '138'], ['6 – 10', '61', '82', '110', '155', '140', '190'], ['11 – 18', '82', '130', '156', '250', '222', '310'], ['Annual premium (18 – 69 years old)', '240', '290', '–', '–', '–', '–']], c, 14)
  ,
  stack(p('(a) What factors affect the difference in premiums? (b) Why is it that the longer the travel period, the higher the premium? (c) Firdaus, a photographer, visits many European countries in a year, between 12 and 15 days for each country. Which insurance should he buy?'),
  work([('Solution', ['(a) The destination, the travel period and the number of people insured.', '(b) A longer travel period increases the probability of a loss happening to the policyholder while abroad.',
                          '(c) Firdaus should buy annual premium travel insurance for countries in Europe (RM290) as this is more economical than buying the RM130 insurance for a period of 11 to 18 days for every trip.'])], s, 1, 16)))

RATE = {35: (2.10, 2.70, 1.44, 1.76), 36: (2.17, 2.79, 1.49, 1.83), 37: (2.25, 2.90, 1.55, 1.92), 38: (2.34, 3.03, 1.62, 2.01), 39: (2.46, 3.20, 1.70, 2.12), 40: (2.62, 3.44, 1.79, 2.24)}
pl = r2(D(150000) / 1000 * D('2.34'))
base, ci = r2(D(200000) / 1000 * D('1.55')), r2(D(80000) / 1000 * D('1.80'))
assert pl == D('351.00') and base == D('310.00') and ci == D('144.00') and base + ci == D('454.00')
S(s, 'FORMULA', 'Life insurance premium',
  p('For life insurance, the premium paid depends on the chosen face value, age, gender and whether the person smokes. The calculation of the premium refers to the premium rate table per RM<i>x</i> of face value.')
  + formula(f'Premium = {F("Face value of policy", "RM<i>x</i>")} × Premium rate per RM<i>x</i>', c)
  + note('The face value of a policy is the amount of money chosen by the policyholder to obtain insurance coverage. This amount will be paid to the beneficiaries in the event of death or permanent disability of the policyholder.', 'Info:'),
  stack(p('<b>EXAMPLE 2</b> The annual premium rate table per RM1 000 face value of a yearly renewable term insurance offered by XYZ Insurance Company:'),
        table(['Age', 'Male non-smoker', 'Male smoker', 'Female non-smoker', 'Female smoker'], [[str(a)] + [f'{v:.2f}' for v in r] for a, r in RATE.items()], c, 14)))

S(s, 'EXAMPLE 2', 'Calculating life insurance premiums',
  p('(a) Why does the premium rate increase (i) as age increases? (ii) for a smoker?')
  + p('(b) Calculate the annual premium for each of the following situations. (i) Encik Lau wants to buy an insurance policy worth RM150 000. He is 38 years old, healthy and a non-smoker. (ii) Puan Kavitha is 37 years old, healthy and a non-smoker, and wants to buy a policy worth RM200 000 and add a critical illness policy that provides coverage of 40% of the basic face value at a premium rate of RM1.80 per RM1 000.')
  + work([('(a)', ['(i) The life expectancy of every person becomes shorter as age increases.', '(ii) The probability of a smoker being exposed to the risk of illness is higher compared to a person who practises a healthy lifestyle.'])], s, 1, 16),
  work([('(b)(i)', ['Based on the table, the premium rate is RM2.34.', f'Encik Lau’s annual premium = {F("RM150 000", "RM1 000")} × RM2.34 = RM351.00']),
        ('(b)(ii)', ['Based on the table, the premium rate is RM1.55.', f'Critical illness coverage = {F(40, 100)} × RM200 000 = RM80 000', f'Annual premium = {F("RM200 000", "RM1 000")} × RM1.55 + {F("RM80 000", "RM1 000")} × RM1.80', '= RM310.00 + RM144.00 = RM454.00'])], s, 1, 16))

TARIF = [('1 400', '273.80', '120.60', '196.20', '67.50'), ('1 650', '305.50', '135.00', '220.00', '75.60'), ('2 200', '339.10', '151.20', '243.90', '85.20'), ('3 050', '372.60', '167.40', '266.50', '93.60'),
         ('4 100', '404.30', '181.80', '290.40', '101.70'), ('4 250', '436.00', '196.20', '313.00', '110.10'), ('4 400', '469.60', '212.40', '336.90', '118.20'), ('Exceeding 4 400', '501.30', '226.80', '359.50', '126.60')]
S(s, 'CONCEPT', 'Motor insurance premium',
  p('Motor insurance is calculated based on the Motor Tariff, which provides the minimum premium. The total premium depends on the type of vehicle, the use of the vehicle, the engine capacity, and the type and amount of coverage desired.')
  + bul(s, ['Comprehensive policy: depends on the engine capacity and the value of the vehicle to be insured.', 'Third party, fire and theft policy: the premium rate is 75% of the basic premium of the comprehensive policy.', 'Third party policy: depends only on the engine capacity of the vehicle.'])
  + work([('Basic premium of comprehensive policy (Peninsular Malaysia)', ['Rate for the first RM1 000 + RM26 for every RM1 000 or part thereof for the value exceeding RM1 000 (Sabah and Sarawak: RM20.30)'])], s, 1, 16),
  stack(table(['Engine capacity not exceeding (cc)', 'Peninsular comprehensive* (RM)', 'Peninsular third party (RM)', 'Sabah & Sarawak comprehensive* (RM)', 'Sabah & Sarawak third party (RM)'], [list(r) for r in TARIF], c, 13),
        p('* Rate for the first RM1 000 of the sum insured. Source: Motor Tariff Schedule 2015')))

a3 = D('339.10')
b3 = D(26) * 49
asas = a3 + b3
ncd = r2(asas * D('0.30'))
kasar = asas - ncd
asas2 = r2(asas * D('0.75'))
ncd2 = r2(asas2 * D('0.30'))
tp, ncd3 = D('151.20'), r2(D('151.20') * D('0.30'))
assert asas == D('1613.10') and ncd == D('483.93') and kasar == D('1129.17') and asas2 == D('1209.83') and ncd2 == D('362.95') and asas2 - ncd2 == D('846.88') and tp - ncd3 == D('105.84')
S(s, 'EXAMPLE 3', 'Calculating motor insurance premiums',
  p('Encik Azman has a car to be used in Peninsular Malaysia. The information on the car is as follows.')
  + table(['Information', ''], [['Sum to be insured', 'RM50 000'], ['Age of vehicle', '6 years'], ['Engine capacity', '1 800 cc'], ['NCD', '30%']], c, 16)
  + p('Calculate the gross premium for Encik Azman’s car for the comprehensive policy, the third party, fire and theft policy, and the third party policy.')
  + note('A No Claim Discount (NCD) is given if no claim is made during the coverage period before the renewal of the policy.', 'Info:'),
  work([('Comprehensive policy', [f'(a) The first RM1 000 (refer to the table, 1 800 cc): RM339.10', f'(b) RM26 × {F("50 000 − 1 000", "1 000")} = RM26 × 49 = RM1 274.00', '(c) Basic premium = (a) + (b) = RM1 613.10', '(d) NCD 30% = 0.30 × RM1 613.10 = RM483.93', '(e) Gross premium = (c) − (d) = RM1 129.17']),
        ('Third party, fire and theft policy', ['Basic premium = 0.75 × RM1 613.10 = RM1 209.83', 'NCD 30% = 0.30 × RM1 209.83 = RM362.95', 'Gross premium = RM846.88']),
        ('Third party policy', ['Basic premium = RM151.20; NCD 30% = RM45.36', 'Gross premium = RM105.84'])], s, 1, 15))

# =====================================================================
# 3.1.3 DEDUKTIBEL DAN KO-INSURANS
# =====================================================================
s = '3.1.3'
c = COL[s]
ded = 350
L4 = [('Mac', 3200), ('July', 300), ('August', 500)]
pay4 = [(m, l, l > ded, l - ded if l > ded else None) for m, l in L4]
assert [p_[3] for p_ in pay4] == [2850, None, 150]
S(s, 'DEFINITION', 'Deductible',
  p('There are several provisions in an insurance contract which may cause the policyholder to receive compensation less than the actual loss and bear part of it, namely deductible and co-insurance.')
  + de(s, 'A deductible is the amount that the policyholder has to bear before being eligible to make a claim from the insurance company.')
  + p('Usually, deductibles are found in property insurance, medical and health insurance, and motor insurance contracts. This provision is not found in life insurance and personal liability insurance.'),
  stack(work([('EXAMPLE 4', [f'Puan Rohani bought a motor insurance policy with a deductible provision of RM350. During the insurance period, she had three accidents in March, July and August with losses of RM3 200, RM300 and RM500 respectively. State whether she can make a claim and the amount of compensation for each loss.'])], s, 1, 15),
        table(['Month', 'Loss (RM)', 'Can make a claim?', 'Compensation payment (RM)'], [[m, f'{l:,}'.replace(',', ' '), 'Yes' if ok else 'No', f'{l:,} − 350 = {v:,}'.replace(',', ' ') if ok else 'None'] for m, l, ok, v in pay4], c, 15),
        p('A claim can be made if the amount of loss exceeds the deductible amount.')))

S(s, 'EXAMPLE 5', 'Deductible in medical insurance',
  p('Cher Lin has a medical insurance policy with a deductible of RM25 000 a year and an annual limit of RM250 000. In the first year, she was admitted to hospital for an appendix operation and was charged a treatment cost of RM9 500. The following year, she had to undergo heart surgery with a treatment cost of RM180 000. State the amount that Cher Lin has to bear and the amount paid by the insurance company for the first and second years.')
  + note('In motor insurance, the policyholder bears a compulsory deductible of RM400 if the vehicle is driven by an individual who is not named in the policy, is under 21 years old, holds a learner’s (L) licence or has held a full licence for less than 2 years.', 'Info:'),
  work([('First year', ['Treatment cost = RM9 500', 'The treatment cost is less than the deductible amount.', 'Amount borne by Cher Lin = RM9 500']),
        ('Second year', ['Treatment cost = RM180 000', 'The treatment cost is more than the deductible amount.', 'Amount borne by Cher Lin = RM25 000', 'Amount paid by the insurance company = RM180 000 − RM25 000 = RM155 000'])], s, 1, 18))
assert 180000 - 25000 == 155000

S(s, 'FORMULA', 'Co-insurance in property insurance',
  de(s, 'Co-insurance is the sharing of losses between the insurance company and the policyholder.')
  + p('The policyholder is required to insure his property at a certain amount based on the co-insurance percentage of the insurable value of the property. If this provision is not fulfilled, the policyholder has to bear part of the loss.')
  + formula('Amount of required insurance = Percentage of co-insurance × Insurable value of property', c),
  stack(table(['Condition', 'Compensation payment'], [['Amount insured ≥ amount of required insurance', 'Amount of loss − Deductible'],
                                               ['Amount insured &lt; amount of required insurance', f'{F("Amount of insurance purchased", "Amount of required insurance")} × Amount of loss − Deductible'],
                                               ['Total loss', 'Amount of insurance purchased − Deductible']], c, 15, False),
        note('With the deductible and co-insurance provisions, the premium paid will be lower.', 'Info:')))

need = D(80) / 100 * 400000
pay_i = 30000 - 2500
part = D(200000) / need * 30000
pay_ii = part - 2500
pen = 30000 - part
assert need == 320000 and pay_i == 27500 and part == 18750 and pay_ii == 16250 and pen == 11250 and 240000 - 2500 == 237500 and 400000 - 237500 == 162500
S(s, 'EXAMPLE 6', 'Solving property co-insurance problems',
  p('Encik Ismail wants to buy fire insurance for his house. The insurable value of the house is RM400 000. The policy has a co-insurance provision to insure 80% of the insurable value and a deductible of RM2 500.')
  + p('(a) Calculate the amount of required insurance. (b) Encik Ismail’s house caught fire and the amount of loss was RM30 000. Calculate the compensation payment if he insured his house (i) at the amount of required insurance, (ii) with an amount of RM200 000. Hence, calculate the co-insurance penalty. (c) The house suffered a total loss. If he insured his house with an amount of RM240 000, calculate the compensation payment.')
  ,
  stack(work([('(a)', [f'Amount of required insurance = {F(80, 100)} × RM400 000 = RM320 000']), ('(b)(i)', ['Compensation payment = RM30 000 − RM2 500 = RM27 500']),
        ('(b)(ii)', ['RM200 000 &lt; RM320 000', f'Compensation payment = {F("RM200 000", "RM320 000")} × RM30 000 − RM2 500', '= RM18 750 − RM2 500 = RM16 250', 'Co-insurance penalty = RM30 000 − RM18 750 = RM11 250']),
        ('(c)', ['Compensation payment = RM240 000 − RM2 500 = RM237 500', 'Loss borne by Encik Ismail = RM400 000 − RM237 500 = RM162 500'])], s, 1, 15),
  note('The amount borne by the policyholder due to not fulfilling the co-insurance provision is known as the co-insurance penalty.', 'Info:')))

after = 15400 - 400
assert after == 15000 and after * 80 // 100 == 12000 and after * 20 // 100 + 400 == 3400
S(s, 'EXAMPLE 7', 'Co-insurance in health insurance',
  p('In a health insurance contract, co-insurance is stated in the percentage participation clause. The policyholder bears part of the medical costs according to an agreed rate after taking into account the deductible provision. For example, 80/20 co-insurance means that the insurance company bears 80% and 20% is borne by the policyholder.')
  + p('<b>EXAMPLE 7</b> Puan Siti has a major medical insurance policy with a deductible provision of RM400 and an 80/20 co-insurance percentage participation clause. Calculate the costs borne by the insurance company and by Puan Siti if the medical costs covered by her policy amount to RM15 400.'),
  stack(work([('Solution', ['Medical cost after deductible = RM15 400 − RM400 = RM15 000', f'Cost borne by the insurance company = {F(80, 100)} × RM15 000 = RM12 000', f'Cost borne by Puan Siti = {F(20, 100)} × RM15 000 + RM400 = RM3 400'])], s, 1, 17),
        note('A deductible is the amount that must be paid first by the policyholder. Co-insurance is the sharing of costs, with the policyholder bearing a certain percentage of the loss.', 'Difference:')))

S(s, 'EXAMPLE 8', 'Comparing insurance policy plans',
  p('Jesnita wants to buy a medical insurance policy for herself. She compares the benefits of the policy plans from two insurance companies, XX and YY. Based on the table, which insurance policy plan is better for Jesnita? Justify your answer.')
  + table(['Benefits', 'XX (RM)', 'YY (RM)'], [['Overall annual limit', '60 000', '60 000'], ['Hospital room and board', '180 (maximum 365 days a year)', '220 (maximum 200 days a year)'],
                                             ['Intensive care unit', 'As charged (maximum 90 days)', '450 (maximum 90 days)'], ['Daily cash allowance in government hospitals', '100 (maximum 365 days)', '60 (maximum 200 days)'], ['Annual premium', '520.50', '648.30']], c, 14, False),
  stack(work([('Solution', ['Policy plan XX is better because although both give the same overall annual limit, namely RM60 000, the annual premium of XX is lower.',
                                'The benefits of XX are also better in terms of the coverage period, that is throughout the year for hospital room and board, and the daily cash allowance in government hospitals.',
                                'There is no limit for the intensive care unit because compensation is paid as charged, unlike YY which has a limit of RM450.'])], s, 1, 16),
        note('Know the amount of coverage needed, understand the scope of coverage, compare premium rates and benefits, and avoid unnecessary coverage.', 'Guide:')))

OUTFILE = os.environ.get('NOTA_OUT') or os.path.join(HERE, '..', '..', 'insurans', 'slides_en.js')
HEAD = '/* Chapter 3 Form 5 notes (English DLP), following the Form 5 Mathematics DLP textbook. Generated by script; do not edit by hand. */'
exec(open(os.path.join(HERE, 'tail.py')).read())
