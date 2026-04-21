export function toNumber(value) {
  const n = Number(value)
  return Number.isFinite(n) ? n : 0
}

export function computeEmi(principal, monthlyRate, months) {
  if (months <= 0) return 0
  if (monthlyRate === 0) return principal / months
  const factor = Math.pow(1 + monthlyRate, months)
  return (principal * monthlyRate * factor) / (factor - 1)
}

export function calculateLoan(inputs) {
  const tuition = toNumber(inputs.tuition)
  const extras = toNumber(inputs.extras)
  const margin = toNumber(inputs.marginMoney)
  const principal = Math.max(tuition + extras - margin, 0)

  const annualRate = toNumber(inputs.annualRate) / 100
  const monthlyRate = annualRate / 12

  const studyMonths = Math.round(toNumber(inputs.studyYears) * 12)
  const graceMonths = Math.round(toNumber(inputs.gracePeriodMonths))
  const moratoriumMonths = studyMonths + graceMonths
  const repaymentMonths = Math.round(toNumber(inputs.repaymentYears) * 12)

  const procFeePct = toNumber(inputs.processingFeePct) / 100
  const processingFee = principal * procFeePct

  let effectivePrincipal = principal
  let moratoriumInterest = 0

  if (inputs.moratoriumMode === 'capitalized') {
    effectivePrincipal = principal * Math.pow(1 + monthlyRate, moratoriumMonths)
    moratoriumInterest = effectivePrincipal - principal
  } else if (inputs.moratoriumMode === 'simple') {
    moratoriumInterest = principal * monthlyRate * moratoriumMonths
    effectivePrincipal = principal
  }

  const emi = computeEmi(effectivePrincipal, monthlyRate, repaymentMonths)
  const totalEmiPayments = emi * repaymentMonths
  const repaymentInterest = Math.max(totalEmiPayments - effectivePrincipal, 0)
  const totalInterest = moratoriumInterest + repaymentInterest
  const totalPayable = principal + totalInterest + processingFee
  const markup = principal > 0 ? (totalPayable - principal) / principal : 0

  return {
    principal,
    processingFee,
    moratoriumMonths,
    repaymentMonths,
    effectivePrincipal,
    moratoriumInterest,
    emi,
    totalEmiPayments,
    repaymentInterest,
    totalInterest,
    totalPayable,
    markup,
  }
}

export function buildAmortization(result, annualRate, months = 12) {
  const monthlyRate = (toNumber(annualRate) / 100) / 12
  const limit = Math.min(months, result.repaymentMonths)
  if (limit <= 0 || result.emi <= 0) return []

  const schedule = []
  let balance = result.effectivePrincipal
  for (let m = 1; m <= limit; m++) {
    const opening = balance
    const interest = opening * monthlyRate
    const principal = Math.max(result.emi - interest, 0)
    balance = Math.max(opening - principal, 0)
    schedule.push({
      month: m,
      opening,
      emi: result.emi,
      interest,
      principal,
      closing: balance,
    })
  }
  return schedule
}

export function formatInr(value, options = {}) {
  if (!Number.isFinite(Number(value))) return '-'
  const num = Number(value)
  const { decimals = 0, compact = false } = options
  if (compact && Math.abs(num) >= 100000) {
    if (Math.abs(num) >= 10000000) {
      return `₹ ${(num / 10000000).toFixed(2)} Cr`
    }
    return `₹ ${(num / 100000).toFixed(2)} L`
  }
  return `₹ ${num.toLocaleString('en-IN', {
    maximumFractionDigits: decimals,
    minimumFractionDigits: decimals,
  })}`
}
