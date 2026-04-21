import { useMemo } from 'react'
import { formatInr, toNumber } from '../state/calc'
import './StressCheck.css'

const bands = [
  { max: 10, tone: 'ok', title: 'Barely a dent', note: 'Below ten percent of your in-hand. You have real breathing room.' },
  { max: 20, tone: 'ok', title: 'Comfortable', note: 'Between ten and twenty percent. Standard, manageable, leaves room for savings.' },
  { max: 30, tone: 'warn', title: 'Tight', note: 'You will feel this every month. Big ticket spends will need planning.' },
  { max: 40, tone: 'warn', title: 'Heavy', note: 'Rent plus EMI will take most of what you earn. Emergency fund becomes critical.' },
  { max: Infinity, tone: 'bad', title: 'Step back', note: 'This ratio usually leads to default if anything goes wrong. Rework the loan first.' },
]

function bandFor(pct) {
  return bands.find((b) => pct < b.max) || bands[bands.length - 1]
}

function StressCheck({ result, expectedSalary, onSalaryChange }) {
  const emi = result.emi
  const salary = toNumber(expectedSalary)
  const stressPct = salary > 0 ? (emi / salary) * 100 : 0
  const leftover = Math.max(salary - emi, 0)

  const band = useMemo(() => bandFor(stressPct), [stressPct])
  const barWidth = Math.min(Math.max(stressPct, 0), 100)

  return (
    <section className="stress" id="stress">
      <div className="section-head">
        <span className="section-kicker">05</span>
        <h2 className="section-title">How much of your paycheck does this eat</h2>
        <p className="section-lede">
          Put in the monthly take-home you realistically expect in your first job. The verdict below is not a
          prediction, it is a rule of thumb used by lenders and financial planners.
        </p>
      </div>

      <div className="stress-grid">
        <div className="stress-input-card">
          <label className="stress-label" htmlFor="salary">
            Expected in-hand salary each month
          </label>
          <div className="stress-input-row">
            <span className="stress-currency">₹</span>
            <input
              id="salary"
              type="number"
              inputMode="numeric"
              value={expectedSalary}
              min={0}
              step={1000}
              onChange={(e) => onSalaryChange(e.target.value)}
            />
          </div>
          <p className="stress-hint">
            Use the number that lands in your account, not the CTC that appears on the offer letter.
          </p>

          <div className="stress-line">
            <span>Monthly EMI</span>
            <strong>{formatInr(emi)}</strong>
          </div>
          <div className="stress-line">
            <span>Left for rent, food, life</span>
            <strong>{formatInr(leftover)}</strong>
          </div>
        </div>

        <div className={`stress-verdict stress-${band.tone}`}>
          <div className="stress-verdict-head">
            <span className="stress-pct">{stressPct.toFixed(1)}%</span>
            <span className="stress-pct-label">of your salary goes to EMI</span>
          </div>
          <div className="stress-bar" role="presentation">
            <div className="stress-bar-track">
              <span className="stress-tick stress-tick-10" />
              <span className="stress-tick stress-tick-20" />
              <span className="stress-tick stress-tick-30" />
              <span className="stress-tick stress-tick-40" />
            </div>
            <div className="stress-bar-fill" style={{ width: `${barWidth}%` }} />
          </div>
          <h3 className="stress-title">{band.title}</h3>
          <p className="stress-note">{band.note}</p>
          <div className="stress-legend">
            <span className="leg-ok">&lt; 20% comfortable</span>
            <span className="leg-warn">20 to 40% tight</span>
            <span className="leg-bad">&gt; 40% risky</span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default StressCheck
