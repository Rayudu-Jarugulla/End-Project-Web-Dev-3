import { useMemo } from 'react'
import { buildAmortization, formatInr } from '../state/calc'
import './Amortization.css'

function Amortization({ result, inputs }) {
  const schedule = useMemo(
    () => buildAmortization(result, inputs.annualRate, 12),
    [result, inputs.annualRate]
  )

  if (schedule.length === 0) {
    return (
      <section className="amort" id="schedule">
        <div className="section-head">
          <span className="section-kicker">06</span>
          <h2 className="section-title">Your first year of EMIs</h2>
          <p className="section-lede">Fill in the form above to see a month by month breakdown.</p>
        </div>
      </section>
    )
  }

  const firstInterest = schedule[0].interest
  const firstPrincipal = schedule[0].principal
  const firstInterestShare = (firstInterest / (firstInterest + firstPrincipal)) * 100

  return (
    <section className="amort" id="schedule">
      <div className="section-head">
        <span className="section-kicker">06</span>
        <h2 className="section-title">Your first year of EMIs</h2>
        <p className="section-lede">
          Early EMIs are mostly interest, only a sliver goes to principal. In month one, {firstInterestShare.toFixed(0)}%
          of your payment is pure interest. This is why prepaying early hurts less than prepaying late feels like it
          should.
        </p>
      </div>

      <div className="amort-table-wrap">
        <table className="amort-table">
          <thead>
            <tr>
              <th>Month</th>
              <th>Opening balance</th>
              <th>EMI</th>
              <th>Interest</th>
              <th>Principal</th>
              <th>Closing balance</th>
              <th className="split-col">Split</th>
            </tr>
          </thead>
          <tbody>
            {schedule.map((row) => {
              const interestPct = (row.interest / row.emi) * 100
              return (
                <tr key={row.month}>
                  <td className="month-cell">{String(row.month).padStart(2, '0')}</td>
                  <td>{formatInr(row.opening, { compact: true })}</td>
                  <td>{formatInr(row.emi)}</td>
                  <td className="num-interest">{formatInr(row.interest)}</td>
                  <td className="num-principal">{formatInr(row.principal)}</td>
                  <td>{formatInr(row.closing, { compact: true })}</td>
                  <td className="split-col">
                    <div className="split-bar">
                      <span className="split-interest" style={{ width: `${interestPct}%` }} />
                      <span className="split-principal" style={{ width: `${100 - interestPct}%` }} />
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      <p className="amort-footnote">
        After twelve months you still owe {formatInr(schedule[schedule.length - 1].closing)}. The schedule runs for
        {` ${result.repaymentMonths} months`} in total.
      </p>
    </section>
  )
}

export default Amortization
