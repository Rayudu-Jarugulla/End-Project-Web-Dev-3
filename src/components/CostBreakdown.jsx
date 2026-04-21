import { formatInr } from '../state/calc'
import './CostBreakdown.css'

function pct(part, whole) {
  if (!whole) return 0
  return Math.max(0, Math.min(100, (part / whole) * 100))
}

function CostBreakdown({ result }) {
  const {
    principal,
    processingFee,
    moratoriumInterest,
    repaymentInterest,
    totalInterest,
    totalPayable,
    markup,
  } = result

  const rows = [
    { label: 'Loan issued to you', value: principal, tone: 'principal' },
    { label: 'Processing fee', value: processingFee, tone: 'fee', hideIfZero: true },
    { label: 'Interest during study', value: moratoriumInterest, tone: 'moratorium', hideIfZero: true },
    { label: 'Interest during repayment', value: repaymentInterest, tone: 'repayment' },
  ].filter((row) => !row.hideIfZero || row.value > 0.5)

  const segments = [
    { key: 'principal', value: principal, color: 'var(--accent-ink)' },
    { key: 'fee', value: processingFee, color: '#b8781a' },
    { key: 'moratorium', value: moratoriumInterest, color: 'var(--accent)' },
    { key: 'repayment', value: repaymentInterest, color: '#e8a880' },
  ]

  return (
    <section className="breakdown" id="breakdown">
      <div className="section-head">
        <span className="section-kicker">02</span>
        <h2 className="section-title">Your true cost</h2>
        <p className="section-lede">
          This is the full bill across the life of the loan. The number at the top is what leaves your bank account,
          not what the bank markets as "loan amount".
        </p>
      </div>

      <div className="breakdown-grid">
        <article className="breakdown-main">
          <header className="breakdown-main-head">
            <span className="breakdown-main-label">You will pay back</span>
            <div className="breakdown-main-figure">{formatInr(totalPayable)}</div>
            <p className="breakdown-main-note">
              on a loan of {formatInr(principal)}, which is <strong>{(markup * 100).toFixed(1)}%</strong> more
              than you borrowed.
            </p>
          </header>

          <div className="breakdown-bar" role="presentation">
            {segments.map((seg) =>
              seg.value > 0 ? (
                <span
                  key={seg.key}
                  className={`seg seg-${seg.key}`}
                  style={{ width: `${pct(seg.value, totalPayable)}%`, background: seg.color }}
                  title={`${seg.key}: ${formatInr(seg.value)}`}
                />
              ) : null
            )}
          </div>

          <ul className="breakdown-list">
            {rows.map((row) => (
              <li key={row.label} className={`breakdown-row breakdown-row-${row.tone}`}>
                <span className="breakdown-row-dot" />
                <span className="breakdown-row-label">{row.label}</span>
                <span className="breakdown-row-value">{formatInr(row.value)}</span>
              </li>
            ))}
            <li className="breakdown-row breakdown-row-total">
              <span className="breakdown-row-label">Total payable</span>
              <span className="breakdown-row-value">{formatInr(totalPayable)}</span>
            </li>
          </ul>
        </article>

        <aside className="breakdown-side">
          <div className="side-card">
            <span className="side-card-label">Monthly EMI</span>
            <span className="side-card-value">{formatInr(result.emi)}</span>
            <span className="side-card-meta">
              {result.repaymentMonths} months, starting after a {result.moratoriumMonths} month moratorium
            </span>
          </div>
          <div className="side-card">
            <span className="side-card-label">Interest paid</span>
            <span className="side-card-value">{formatInr(totalInterest)}</span>
            <span className="side-card-meta">
              interest alone equals {(principal > 0 ? (totalInterest / principal) * 100 : 0).toFixed(1)}% of what
              you borrowed
            </span>
          </div>
          <div className="side-card">
            <span className="side-card-label">Cost multiplier</span>
            <span className="side-card-value">
              {principal > 0 ? `${(totalPayable / principal).toFixed(2)}x` : '-'}
            </span>
            <span className="side-card-meta">every rupee borrowed is a repayment of this much</span>
          </div>
        </aside>
      </div>
    </section>
  )
}

export default CostBreakdown
