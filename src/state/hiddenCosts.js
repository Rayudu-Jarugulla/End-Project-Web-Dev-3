import { toNumber } from './calc'

export const hiddenCostItems = [
  {
    id: 'forex',
    title: 'Forex markup on overseas fees',
    description:
      'If the program is abroad, banks load one to three percent every time tuition is wired across in another currency.',
    applies: 'if you are studying outside India',
    compute: (inputs) => toNumber(inputs.tuition) * 0.02,
  },
  {
    id: 'gst',
    title: 'GST on the processing fee',
    description:
      'Eighteen percent GST sits on top of the processing fee. Some brochures quote inclusive, most quote exclusive.',
    applies: 'almost always',
    compute: (_inputs, result) => result.processingFee * 0.18,
  },
  {
    id: 'valuation',
    title: 'Collateral valuation charge',
    description:
      'When property or gold is pledged, a bank-empanelled valuer has to inspect and certify it. That visit is not free.',
    applies: 'for any secured loan above four lakh',
    compute: () => 5000,
  },
  {
    id: 'legal',
    title: 'Legal documentation and stamp duty',
    description:
      'Title search, stamp paper, and legal vetting for mortgaged collateral. Charged once at disbursal.',
    applies: 'when collateral is pledged',
    compute: () => 8000,
  },
  {
    id: 'insurance',
    title: 'Loan-linked insurance bundle',
    description:
      'Many banks quietly bundle a term cover with the loan and capitalise the premium. Ask to see the policy if it shows up.',
    applies: 'pushed by the relationship manager',
    compute: (inputs) => Math.min(toNumber(inputs.tuition) * 0.005, 15000),
  },
  {
    id: 'prepayment',
    title: 'Prepayment or foreclosure fee',
    description:
      'Fixed rate loans and some NBFCs charge up to two percent if you close early. Floating rate bank loans are typically free to prepay.',
    applies: 'only if you foreclose and your loan has this clause',
    compute: (_inputs, result) => result.principal * 0.02,
  },
]

export function sumSelectedHiddenCosts(selected, inputs, result) {
  return hiddenCostItems.reduce((sum, item) => {
    if (!selected[item.id]) return sum
    const value = item.compute(inputs, result)
    return sum + (Number.isFinite(value) ? value : 0)
  }, 0)
}
