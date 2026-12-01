"""Bab 10 T4 Matematik Pengguna: Pengurusan Kewangan. Nota ikut buku teks (ayat buku, nombor dan nama ditukar).
SUBS folder kewangan dikekalkan (10.1.1, 10.1.2, 10.1.3; 10.1.3 digabung ke 10.1.2 melalui BAB.gabung). Contoh 1–6 ikut buku."""
import os, sys
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
exec(open(os.path.join(HERE, 'helpers.py')).read())
import graf as GF
from graf import TR, PA, PU, AM, PK, GR, MU, MU3, TX

SUBS = [{"no": "10.1.1", "name": "Financial Process", "col": "#38BDF8"}, {"no": "10.1.2", "name": "Plans & Cash Flow", "col": "#34D399"}, {"no": "10.1.3", "name": "Evaluating Plans", "col": "#FBBF24"}]
COL = {x['no']: x['col'] for x in SUBS}
OUT.clear()
exec(open(os.path.join(HERE, 'umum.py')).read())


def pen(s, items, label=True):
    return (p('<b>Solution:</b>') if label else '') + steps(s, items)


def note(html, lb='Reminder:'):
    return f'<div class="sl-note"><b>{lb}</b> {html}</div>'
F = fr


def rm(v):
    v = round(v, 2)
    s_ = f'{abs(v):,.2f}' if v != int(v) else f'{abs(int(v)):,}'
    return ('−' if v < 0 else '') + 'RM' + s_.replace(',', ' ')


def n(v):
    v = round(v, 2)
    return (f'{v:,.2f}' if v != int(v) else f'{int(v):,}').replace(',', ' ')


def plan(rows, cols=('(RM)',), fs=14, title='Financial plan'):
    """rows: (label, [nilai...], jenis) jenis: '' biasa, 'b' jumlah (tebal), 'h' tajuk bahagian."""
    out = []
    for lab, vals, kind in rows:
        if kind == 'h':
            out.append([f'<b>{lab}</b>'] + [''] * len(cols))
        elif kind == 'b':
            out.append([f'<b>{lab}</b>'] + [f'<b>{n(v)}</b>' if v is not None else '' for v in vals])
        else:
            out.append([lab] + [n(v) if v is not None else '' for v in vals])
    return table([title] + list(cols), out, c, fs, False)


# =====================================================================
# 10.1.1 PROSES PENGURUSAN KEWANGAN
# =====================================================================
s = '10.1.1'
c = COL[s]
S(s, 'DEFINITION', 'Financial management process',
  p('Financial planning and management should be practised by every individual. Prudent financial management will help an individual to be free from the burden of debt.')
  + de(s, 'Financial management is a process that involves managing money from sources of income into savings, expenses, protection and investment.')
  + p('There are five steps in the financial management process.'),
  steps(s, ['Setting financial goals', 'Evaluating financial status', 'Creating a financial plan', 'Carrying out the financial plan', 'Reviewing and revising the progress']))

S(s, 'CONCEPT', 'Setting financial goals',
  p('Setting financial goals is the first step in the financial management process. The financial goals set must be based on priorities and be specific. For example, an individual who wants to save RM12 000 in a bank over a period of three years before getting married.')
  + table(['Short-term financial goals', 'Long-term financial goals'],
          [['To be achieved in less than a year.', 'Takes more than five years.'], ['Does not involve a large amount.', 'Involves a large amount.'],
           ['Examples: buying a laptop, a sofa, a mobile phone.', 'Examples: savings for retirement, children\'s education, buying a house.']], c, 16, False),
  stack(p('When setting financial goals, a person should give priority in spending to <b>needs</b> over <b>wants</b>. For example, basic needs such as food, shelter and clothing need to be prioritised.'),
        p('Wants are the desire to lead a luxurious life. Spending according to wants will cause a person to spend more than the income earned.'),
        note('Being disciplined and consistent in following the financial plan set will help an individual achieve the financial goals.', 'Tips:')))

S(s, 'CONCEPT', 'SMART financial goals',
  p('Clear financial goals are the most important aspect of financial planning. Financial goals based on the SMART concept will help an individual to control spending in order to achieve the desired financial goals.')
  + p('The five key main components in this strategy are:'),
  table(['', 'Component', 'Meaning'], [['S', '<i>Specific</i>', 'Specific'], ['M', '<i>Measurable</i>', 'Measurable'], ['A', '<i>Attainable</i>', 'Attainable'], ['R', '<i>Realistic</i>', 'Realistic'], ['T', '<i>Time-bound</i>', 'Time-bound']], c, 18))

assert 300 * 8 == 2400
S(s, 'EXAMPLE 1', 'Financial goals based on the SMART concept',
  p('Encik Hafiz will celebrate Family Day in Cherating in 8 months. The celebration will cost RM2 400. Encik Hafiz needs to save RM300 a month from his income of RM3 000 a month to achieve his financial goal. Does Encik Hafiz\'s financial goal meet the SMART approach?')
  + note('Therefore, Encik Hafiz practises financial goals based on the SMART concept.', 'Conclusion:'),
  work([('Specific', ['Encik Hafiz\'s goal is to celebrate Family Day in Cherating. He does not just want to go on holiday but sets a specific location.']),
        ('Measurable', ['He knows the amount of money needed, that is RM2 400.']),
        ('Attainable', ['It can be achieved by saving RM300 a month from the monthly income of RM3 000.']),
        ('Realistic', ['Saving RM300 a month for 8 months to reach RM2 400 is realistic.']),
        ('Time-bound', ['Encik Hafiz\'s financial goal has a time period, that is eight months.'])], s, 1, 15))

S(s, 'CONCEPT', 'Evaluating financial status and creating a financial plan',
  p('Assets and liabilities are the yardsticks for evaluating financial status. Examples of assets are cash, savings, property investments, fixed deposits, unit trusts or company shares. Liabilities are bank loans, credit card debts and so on.')
  + p('Managing life based on a financial plan helps a person monitor the cash flow. There are two important components in a financial plan, namely sources of income and expenses.')
  + note('As a general guide, save money for basic needs for at least six months.', 'Tips:'),
  stack(table(['', 'Type', 'Example'], [['Income<br>(cash inflow)', 'Active', 'Salary, allowance, commission'], ['', 'Passive', 'Rent received, interest, dividends'],
                                        ['Expenses<br>(cash outflow)', 'Fixed', 'House rent, insurance, house and car instalments, credit card payments'], ['', 'Variable', 'Petrol, groceries, electricity bill, water bill']], c, 15, False),
        bul(s, ['A positive cash flow exists if the total income exceeds the total expenses.', 'A negative cash flow exists if the total income is less than the total expenses.'])))

# =====================================================================
# 10.1.2 PELAN KEWANGAN DAN ALIRAN TUNAI
# =====================================================================
s = '10.1.2'
c = COL[s]
assert 12000 / 3 / 12 > 333 and 20000 / 4 / 12 > 416
S(s, 'CONCEPT', 'Steps before creating a financial plan',
  bul(s, ['Determine the purpose to be achieved for the short-term and long-term goals.', 'Make an initial estimate to achieve each goal.', 'Calculate the monthly savings needed to achieve the short-term and long-term goals.',
            'Set a time period to achieve each of the goals.', 'Determine the income strategies that will help achieve the financial goals.', 'Analyse spending habits.']),
  stack(p('Efficient financial management helps a person to strategise spending patterns in order to accumulate monthly savings. Examples of an individual\'s financial goals:'),
        table(['Goal', 'Starting year', 'Target year', 'Period (years)', 'Amount (RM)', 'Savings per month (RM)'],
              [['Getting married', '2026', '2029', '3', '12 000', '333.33'], ['Owning a car (down payment)', '2027', '2031', '4', '20 000', '416.67']], c, 14)))

inc2, ex2 = 3200 + 800, 1500 + 700
assert inc2 - ex2 == 1800 and 3200 - ex2 * 1.6 == -320 and 3800 + 900 + 700 - 1300 - 650 == 3450
S(s, 'EXAMPLE 2', 'Calculating the monthly cash flow',
  p('<b>EXAMPLE 2</b> Encik Derrick receives an active income of RM3 200 and a passive income of RM800 a month. He also has fixed expenses of RM1 500 and variable expenses of RM700 a month. (a) Calculate Encik Derrick\'s monthly cash flow. Explain your answer. (b) Explain Encik Derrick\'s cash flow if there is no passive income and the total expenses increase by 60%.')
  + work([('Solution', ['(a) Total income − Total expenses = RM3 200 + RM800 − RM1 500 − RM700 = RM1 800 (Positive cash flow)',
                            'A positive cash flow is good because Encik Derrick has a surplus to invest or to face emergencies.',
                            '(b) New total expenses = RM2 200 × 1.6 = RM3 520', 'RM3 200 − RM3 520 = −RM320 (Negative cash flow)', 'A negative cash flow will burden Encik Derrick and may cause him to use credit card facilities.'])], s, 1, 14),
  stack(p('<b>EXAMPLE 3</b> Cik Janani works as a private school teacher with an income of RM3 800. She also gives tuition and earns RM900, and rents out her house for RM700 a month. Her fixed expenses are RM1 300 and her variable expenses are RM650 a month. Calculate Cik Janani\'s monthly cash flow. Explain your answer.'),
        work([('Solution', ['RM3 800 + RM900 + RM700 − RM1 300 − RM650 = RM3 450 (Positive cash flow)', 'A positive cash flow is good because Cik Janani can save the money in a bank and enjoy interest. This interest is a passive income.'])], s, 1, 15)))

S(s, 'CONCEPT', 'Carrying out the financial plan',
  p('Carrying out a financial plan turns financial planning into actions that can be carried out.')
  + p('An individual should be ready to change and make comparisons between the planned monthly expenses and the actual expenses. This gives an opportunity to identify any wastage.')
  + bul(s, ['Prioritise the payment of fixed expenses such as house instalments, credit cards and car instalments. Late payment will result in late payment charges.', 'Make sure the monthly cash flow is always positive. If there is a negative cash flow, take quick action to change the spending pattern.']),
  stack(table(['Encik Razak\'s expenses', 'Planned (RM)', 'Actual (RM)'], [['Electricity bill', '180', '230'], ['Food', '650', '900']], c, 17),
        p('Encik Razak\'s expenses show an increase in the electricity bill and food compared to what was planned. Therefore, he needs to reduce his electricity usage by RM50 and his food expenses by RM250.')))

P4 = dict(suami=4000, isteri=3500, pasif=0)
inc4 = sum(P4.values())
sav4, em4 = inc4 * 0.10, 100
baki4 = inc4 - sav4 - em4
tetap4 = {'Housing loan': 1600, 'Husband\'s car instalment': 700, 'Insurance premium': 450}
tt4 = {'Nursery': 450, 'Children\'s needs': 500, 'House utilities': 400, 'Petrol expenses': 400, 'Toll charges': 120, 'Groceries': 1100, 'Giving to parents': 500}
tt4s = dict(tt4, **{'Groceries': 1000})
lb4 = baki4 - sum(tetap4.values()) - sum(tt4.values())
lb4s = baki4 - sum(tetap4.values()) - sum(tt4s.values())
assert inc4 == 7500 and sav4 == 750 and baki4 == 6650 and lb4 == 430 and lb4s == 530 and sav4 * 12 - 8500 == 500
rows4 = [('Husband\'s salary (net salary)', [4000, 4000], ''), ('Puan Salina\'s salary (net salary)', [3500, 3500], ''), ('Passive income', [0, 0], ''), ('Total monthly income', [inc4, inc4], 'b'),
         ('Less monthly fixed savings (10%)', [sav4, sav4], ''), ('Less emergency fund savings', [em4, em4], ''), ('Balance of income', [baki4, baki4], 'b')]
rows4 += [(k, [v, v], '') for k, v in tetap4.items()] + [('Total monthly fixed expenses', [sum(tetap4.values())] * 2, 'b')]
rows4 += [(k, [v, tt4s[k]], '') for k, v in tt4.items()] + [('Total variable expenses', [sum(tt4.values()), sum(tt4s.values())], 'b'), ('Surplus income', [lb4, lb4s], 'b')]
S(s, 'EXAMPLE 4', 'Financial plan and actual cash flow',
  p('Puan Salina wants to buy a car costing RM60 000 within a year. She plans to pay a down payment of RM8 500 from her savings. Previously, Puan Salina did not have any savings. She chose a seven-year bank vehicle loan because she can only afford the monthly instalments for that period.')
  + p('(a) Can Puan Salina\'s financial goal be achieved? (b) Is Puan Salina a person who is wise in managing finances? (c) Does Puan Salina use the SMART approach? Give your justification.')
  ,
  plan(rows4[:11], ('Plan (RM)', 'Actual (RM)'), 14, 'Puan Salina\'s family financial plan'))

S(s, 'EXAMPLE 4 (continued)', 'Variable expenses and cash flow',
  plan(rows4[11:], ('Plan (RM)', 'Actual (RM)'), 14, 'Monthly variable expenses')
  + note('Surplus income = Balance of income − Total monthly fixed expenses − Total monthly variable expenses', 'Reminder:'),
  stack(note('10% of the income should be kept as savings before spending. A positive cash flow is additional savings.', 'Tips:'),
        p('Puan Salina\'s thrifty attitude brings a decrease in grocery expenses of RM100, so the actual surplus income is RM530.')))

S(s, 'EXAMPLE 4 (continued)', 'Solution',
  work([('(a)', ['Puan Salina can achieve her short-term financial goal, that is buying a car with a down payment of RM8 500.', 'Monthly savings RM750 × 12 (months) = RM9 000',
                 'She still has a surplus of RM500 over her needs. She also has a surplus of RM530 every month to face emergencies or unexpected expenses.']),
        ('(b)', ['She is wise in managing finances because she spends on basic needs, has monthly savings, prioritises protection (insurance) and has no credit card debt.'])], s, 1, 17),
  work([('(c) SMART approach', ['Specific: buying a car costing RM60 000', 'Measurable: paying a down payment of RM8 500', 'Attainable: the down payment of RM8 500 can be achieved within a year',
                                  'Realistic: monthly savings of RM750 from an income of RM7 500 is only 10%', 'Time-bound: within 1 year'])], s, 1, 17))

assert 4000 * 0.1 == 400
S(s, 'EXAMPLE 5', 'Reviewing and revising the progress',
  p('The advantage of reviewing and revising the progress of a financial plan from time to time is to make sure that the cash flow is always positive. This helps to achieve the financial goals as planned. You should also be ready to change your financial goals if they are not realistic for your monthly income.')
  + p('<b>EXAMPLE 5</b> Puan Salina\'s husband is promoted with a salary increase of 10%. Their other expenses remain fixed. What is the effect of her husband\'s salary increase on Puan Salina\'s financial goal? Example 4 is referred to.'),
  stack(work([('Solution', [f'Salary increase of the husband = {F(10, 100)} × RM4 000 = RM400', 'Husband\'s new salary = RM4 000 + RM400 = RM4 400',
                                'When the husband\'s salary increases by 10%, the amount of bank savings can be increased. This helps the purchase of the car in a shorter period than a year as planned, since the other expenses are fixed.'])], s, 1, 17),
        note('A financial plan needs to be reviewed from time to time. If the financial strategy is not adjusted according to the current situation, it is difficult to achieve the financial goals as planned.', 'Tips:')))

# =====================================================================
# 10.1.3 MENILAI KEBOLEHLAKSANAAN PELAN KEWANGAN
# =====================================================================
s = '10.1.3'
c = COL[s]
K0 = dict(gaji=4000, pasif=0)
t0 = {'Housing loan instalment': 900, 'Insurance premium': 400}
u0 = {'Food and drinks': 700, 'Children\'s education': 500, 'Petrol expenses': 380, 'Telephone bill': 320, 'Utility bills': 300, 'Travelling': 300}
baki0 = 4000 - 0 - 200
assert baki0 - sum(t0.values()) - sum(u0.values()) == 0
rows0 = [('Encik Kamal\'s salary (net salary)', [4000], ''), ('Passive income', [0], ''), ('Total monthly income', [4000], 'b'), ('Less monthly fixed savings', [0], ''), ('Less emergency fund savings', [200], ''), ('Balance of income', [baki0], 'b')]
rows0 += [(k, [v], '') for k, v in t0.items()] + [('Total monthly fixed expenses', [sum(t0.values())], 'b')]
rows0 += [(k, [v], '') for k, v in u0.items()] + [('Total variable expenses', [sum(u0.values())], 'b'), ('Surplus / deficit income', [0], 'b')]
S(s, 'CONCEPT', 'Evaluating the feasibility of financial plans',
  p('A financial plan aims to achieve short-term and long-term financial goals. To construct a financial plan, an individual needs to identify the sources of income and expenses.')
  + bul(s, ['An efficient financial plan should put savings of 10% of the total income first before fixed and variable expenses.', 'A financial plan should prioritise the payment of fixed expenses such as monthly car and house instalments and credit card balances.',
            'If there is a negative cash flow, correct the financial plan by reducing variable expenses or increasing sources of income.']),
  stack(note('Every financial plan should be evaluated from time to time. For example, the current inflation rate can cause the cost of living to increase and in turn increase the total expenses.', 'Info:'),
        note('If expenses increase, take steps to increase income, for example through a side job or investment.', 'Tips:')))

S(s, 'EXAMPLE', 'Encik Kamal\'s financial plan',
  p('Encik Kamal is an insurance agent while his wife is a housewife. They have three children who are still studying. Encik Kamal wants to buy a computer worth RM4 800 for his insurance sales business within a year. Can Encik Kamal achieve his goal?'),
  plan(rows0[:9], ('(RM)',), 15, 'Encik Kamal\'s financial plan'))

S(s, 'EXAMPLE', 'Can Encik Kamal achieve his goal?',
  plan(rows0[9:], ('(RM)',), 14, 'Monthly variable expenses'),
  work([('Solution', ['Balance of income − Total expenses = RM3 800 − (RM1 300 + RM2 500) = RM0', 'Based on the financial plan, Encik Kamal has no savings to achieve his short-term financial goal. Therefore, it is difficult for Encik Kamal to achieve his goal.',
                          'Help Encik Kamal solve his financial problem without using the emergency fund: (a) Does he manage his finances efficiently? (b) How much monthly savings should be kept? (c) How can additional income be obtained? (d) Create a new financial plan based on the SMART concept.'])], s, 1, 16))

t1 = dict(t0)
u1 = {'Food and drinks': 650, 'Children\'s education': 500, 'Petrol expenses': 300, 'Telephone bill': 150, 'Utility bills': 250, 'Travelling': 0, 'Unit trust investment': 250}
baki1 = 4000 - 400 - 200
assert baki1 - sum(t1.values()) - sum(u1.values()) == 0 and 4800 / 12 == 400 and 400 / 4000 == 0.1
rows1 = [('Total monthly income', [4000], 'b'), ('Less monthly fixed savings (10%)', [400], ''), ('Less emergency fund savings', [200], ''), ('Balance of income', [baki1], 'b'), ('Total monthly fixed expenses', [sum(t1.values())], 'b')]
rows1 += [(k, [v], '') for k, v in u1.items()] + [('Total variable expenses', [sum(u1.values())], 'b'), ('Surplus income', [0], 'b')]
S(s, 'EXAMPLE (continued)', 'Encik Kamal\'s new financial plan',
  work([('(a) Does Encik Kamal manage his finances efficiently?', ['No, because there are expenses that can be reduced such as the telephone bill and food and drinks, and there is no investment for the future.']),
        ('(b) Monthly savings needed', [f'{F("RM4 800", 12)} = RM400']),
        ('(c) Additional income', ['Selling more insurance products and introducing new agents.']),
        ('(d) SMART', ['Specific: buying a computer. Measurable: RM4 800, savings of RM400 a month. Attainable and Realistic: RM400 is only 10% of the income of RM4 000. Time-bound: one year.'])], s, 1, 14),
  stack(plan(rows1, ('(RM)',), 13, 'Encik Kamal\'s new financial plan'), p('Savings of RM400 a month enable Encik Kamal to collect RM4 800 in a year.')))

assert 600000 * 0.1 == 60000 and 60000 / 5 == 12000 and 12000 / 12 == 1000
S(s, 'EXAMPLE 6', 'Long-term financial plans',
  p('A long-term financial plan is a financial plan that exceeds five years, such as education for children, retirement and buying a house. The main aspects to be taken into account are the inflation rate, interest rate and personal health.')
  + p('When building a long-term financial plan, it is better if we start saving earlier because this practice is safe and can help us achieve our financial goals quickly.')
  + note('The inflation rate is an economic situation that experiences a continuous rise in the general price level.', 'Info:'),
  stack(p('<b>EXAMPLE 6</b> Encik Faiz and his wife want to buy a house within five years. Their combined income is RM9 000 and their total fixed and variable expenses are RM7 000. They plan to buy a house costing RM600 000 with a down payment of RM60 000. (a) How much monthly savings is needed? (b) Is Encik Faiz wise in buying the house? Give your justification.'),
        work([('Solution', [f'(a) Annual savings = {F("RM60 000", "5 years")} = RM12 000', f'Monthly savings = {F("RM12 000", "12 months")} = RM1 000',
                                '(b) No. Although Encik Faiz can pay the down payment, the monthly house instalments are burdensome because the total expenses are already high. Saving RM1 000 a month is not difficult considering the income of RM9 000.'])], s, 1, 15)))

W = {'Encik Lim\'s salary (net salary)': 7000, 'Passive income (monthly rent)': 500}
incW = sum(W.values())
savW = incW * 0.1
bakiW = incW - savW - 100
tW = {'Housing loan instalment': 1500, 'Car instalment': 800, 'Insurance premium': 600}
uW = {'Kitchen expenses': 1400, 'Travelling': 600, 'House utilities': 350, 'Telephone bill': 300, 'Petrol expenses': 900, 'Gymnasium': 200}
uW2 = dict(uW, **{'Travelling': 450, 'Petrol expenses': 800})
assert incW == 7500 and savW == 750 and bakiW == 6650 and bakiW - sum(tW.values()) - sum(uW.values()) == 0
need = 180000 / 15 / 12
assert need == 1000 and need - savW == 250 and 600 * 0.25 == 150 and 150 + 100 == 250 and bakiW - sum(tW.values()) - sum(uW2.values()) == 250 and (750 + 250) * 12 * 15 == 180000
rowsW = [(k, [v, v], '') for k, v in W.items()] + [('Total monthly income', [incW, incW], 'b'), ('Less monthly fixed savings (10%)', [savW, savW], ''), ('Less emergency fund savings', [100, 100], ''), ('Balance of income', [bakiW, bakiW], 'b'),
                                                    ('Total monthly fixed expenses', [sum(tW.values())] * 2, 'b')]
rowsW += [(k, [v, uW2[k]], '') for k, v in uW.items()] + [('Total variable expenses', [sum(uW.values()), sum(uW2.values())], 'b'), ('Surplus income', [0, 250], 'b')]
S(s, 'KAJIAN KES', 'Building a long-term financial plan',
  p('Imagine you are a financial consultant. Encik Lim works as a marketing officer while his wife is a housewife and they have two young children. Encik Lim wants to save RM180 000 for his children\'s education within 15 years from now. Build a financial plan that can achieve Encik Lim\'s goal.')
  + work([('Solution', [f'Annual savings = {F("RM180 000", "15 years")} = RM12 000', f'Monthly savings = {F("RM12 000", "12 months")} = RM1 000', 'Additional savings needed = RM1 000 − RM750 = RM250'])], s, 1, 16),
  plan(rowsW, ('Original (RM)', 'New (RM)'), 13, 'Encik Lim\'s financial plan'))

S(s, 'CASE STUDY (continued)', 'Suggestions and feasibility of the plan',
  work([('Suggestions', [f'1. Reduce travelling expenses by 25%: {F(25, 100)} × RM600 = RM150; new expenses = RM600 − RM150 = RM450', '2. Reduce petrol expenses by RM100 by carpooling with colleagues.',
                      '3. Both steps increase the savings by RM150 + RM100 = RM250.']),
        ('Total savings', ['Total savings for 1 month = RM750 + RM250 = RM1 000', 'Total savings for 15 years = RM1 000 × 12 × 15 = RM180 000',
                             'In reality, the amount of money collected is more because savings in a bank offer interest.'])], s, 1, 16),
  stack(work([('The feasibility of the plan depends on the following factors', ['1. The inflation rate does not exceed the salary increment.', '2. The house rent received is fixed.', '3. Encik Lim is healthy and can continue working.',
                                                                         '4. Increases in expenses can be overcome with increases in salary, rent and part-time work.', '5. There are no unexpected events that involve high costs.'])], s, 1, 16),
        note('Encik Lim can also invest the money collected every year so as to obtain passive income, that is dividends and interest.', 'Tips:')))

OUTFILE = os.environ.get('NOTA_OUT') or os.path.join(HERE, '..', '..', 'kewangan', 'slides_en.js')
HEAD = '/* Nota Bab 10 ikut buku teks Matematik T4 KSSM. Dijana skrip; jangan sunting dengan tangan. */'
exec(open(os.path.join(HERE, 'tail.py')).read())
