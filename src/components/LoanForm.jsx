import { useMemo } from 'react'
import './LoanForm.css'

function formatInr(value) {
  if (value === '' || value === null || Number.isNaN(Number(value))) return ''
  const num = Number(value)
  return num.toLocaleString('en-IN')
}

function NumberField({ id, label, suffix, value, onChange, min, max, step, hint }) {
  return (
    <label className="field" htmlFor={id}>
      <span className="field-label">{label}</span>
      <span className="field-control">
        <input
          id={id}
          type="number"
          inputMode="decimal"
          value={value}
          min={min}
          max={max}
          step={step ?? 'any'}
          onChange={(e) => onChange(e.target.value)}
        />
        {suffix && <span className="field-suffix">{suffix}</span>}
      </span>
      {hint && <span className="field-hint">{hint}</span>}
    </label>
  )
}

function LoanForm({ inputs, onChange }) {
  const set = (key) => (value) => {
    onChange({ ...inputs, [key]: value === '' ? '' : Number(value) })
  }

  const setRaw = (key, value) => {
    onChange({ ...inputs, [key]: value })
  }

  const loanAmount = useMemo(() => {
    const tuition = Number(inputs.tuition) || 0
    const extras = Number(inputs.extras) || 0
    const margin = Number(inputs.marginMoney) || 0
    return Math.max(tuition + extras - margin, 0)
  }, [inputs.tuition, inputs.extras, inputs.marginMoney])

  return (
    <section className="loan-form" id="calculator">
      <div className="section-head">
        <span className="section-kicker">01</span>
        <h2 className="section-title">Tell us about the offer</h2>
        <p className="section-lede">
          Pull the numbers from your loan letter. Every field has a sensible default so you can test the shape of a
          loan before an offer even arrives.
        </p>
      </div>

      <div className="form-grid">
        <fieldset className="form-group">
          <legend>How much you need</legend>
          <NumberField
            id="tuition"
            label="Tuition and program cost"
            suffix="₹"
            value={inputs.tuition}
            onChange={set('tuition')}
            min={0}
            step={10000}
            hint={`approx. ${formatInr(inputs.tuition)} rupees`}
          />
          <NumberField
            id="extras"
            label="Living, travel, books"
            suffix="₹"
            value={inputs.extras}
            onChange={set('extras')}
            min={0}
            step={5000}
            hint="what the bank will bundle in beyond tuition"
          />
          <NumberField
            id="margin"
            label="What you will put in yourself"
            suffix="₹"
            value={inputs.marginMoney}
            onChange={set('marginMoney')}
            min={0}
            step={5000}
            hint="margin money or family contribution up front"
          />
          <div className="derived-row">
            <span>Loan the bank will actually issue</span>
            <strong>₹ {formatInr(loanAmount)}</strong>
          </div>
        </fieldset>

        <fieldset className="form-group">
          <legend>Rate and tenure</legend>
          <NumberField
            id="rate"
            label="Annual interest rate"
            suffix="%"
            value={inputs.annualRate}
            onChange={set('annualRate')}
            min={0}
            max={30}
            step={0.05}
            hint="floating rates often land between 9 and 12 percent"
          />
          <NumberField
            id="studyYears"
            label="Study duration"
            suffix="years"
            value={inputs.studyYears}
            onChange={set('studyYears')}
            min={0}
            max={8}
            step={0.5}
            hint="how long the program runs"
          />
          <NumberField
            id="grace"
            label="Grace period after course"
            suffix="months"
            value={inputs.gracePeriodMonths}
            onChange={set('gracePeriodMonths')}
            min={0}
            max={24}
            step={1}
            hint="time before EMIs kick in, usually 6 to 12 months"
          />
          <NumberField
            id="tenure"
            label="Repayment tenure"
            suffix="years"
            value={inputs.repaymentYears}
            onChange={set('repaymentYears')}
            min={1}
            max={20}
            step={1}
            hint="EMI duration after the moratorium ends"
          />
        </fieldset>

        <fieldset className="form-group">
          <legend>Fine print</legend>
          <NumberField
            id="procFee"
            label="Processing fee"
            suffix="%"
            value={inputs.processingFeePct}
            onChange={set('processingFeePct')}
            min={0}
            max={5}
            step={0.05}
            hint="one-time fee taken from the sanctioned amount"
          />
          <div className="field radio-field">
            <span className="field-label">Interest during moratorium</span>
            <div className="radio-row">
              <label className={`radio-pill ${inputs.moratoriumMode === 'capitalized' ? 'is-on' : ''}`}>
                <input
                  type="radio"
                  name="moratoriumMode"
                  value="capitalized"
                  checked={inputs.moratoriumMode === 'capitalized'}
                  onChange={(e) => setRaw('moratoriumMode', e.target.value)}
                />
                <span>Added to principal</span>
              </label>
              <label className={`radio-pill ${inputs.moratoriumMode === 'simple' ? 'is-on' : ''}`}>
                <input
                  type="radio"
                  name="moratoriumMode"
                  value="simple"
                  checked={inputs.moratoriumMode === 'simple'}
                  onChange={(e) => setRaw('moratoriumMode', e.target.value)}
                />
                <span>Paid monthly</span>
              </label>
              <label className={`radio-pill ${inputs.moratoriumMode === 'waived' ? 'is-on' : ''}`}>
                <input
                  type="radio"
                  name="moratoriumMode"
                  value="waived"
                  checked={inputs.moratoriumMode === 'waived'}
                  onChange={(e) => setRaw('moratoriumMode', e.target.value)}
                />
                <span>Waived (subsidy)</span>
              </label>
            </div>
            <span className="field-hint">
              Most commercial loans capitalize moratorium interest. If you can pay it monthly while studying, you
              avoid compounding.
            </span>
          </div>
        </fieldset>
      </div>
    </section>
  )
}

export default LoanForm
