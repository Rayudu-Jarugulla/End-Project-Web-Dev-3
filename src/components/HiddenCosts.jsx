import { useMemo } from 'react'
import { formatInr } from '../state/calc'
import { hiddenCostItems, sumSelectedHiddenCosts } from '../state/hiddenCosts'
import './HiddenCosts.css'

function HiddenCosts({ inputs, result, selected, onToggle }) {
  const total = useMemo(
    () => sumSelectedHiddenCosts(selected, inputs, result),
    [selected, inputs, result]
  )
  const countOn = Object.values(selected).filter(Boolean).length

  return (
    <section className="hidden-costs" id="hidden-costs">
      <div className="section-head">
        <span className="section-kicker">03</span>
        <h2 className="section-title">The fine print banks skip over</h2>
        <p className="section-lede">
          Every one of these has shown up on a real sanction letter. Tick the ones that apply to your situation and
          we'll tally the damage.
        </p>
      </div>

      <ul className="hidden-list">
        {hiddenCostItems.map((item) => {
          const isOn = !!selected[item.id]
          const cost = item.compute(inputs, result)
          return (
            <li key={item.id} className={`hidden-card ${isOn ? 'is-on' : ''}`}>
              <label className="hidden-card-inner">
                <input
                  type="checkbox"
                  checked={isOn}
                  onChange={() => onToggle(item.id)}
                />
                <span className="hidden-check" aria-hidden="true">
                  <span className="hidden-check-box" />
                </span>
                <div className="hidden-body">
                  <div className="hidden-title-row">
                    <h3 className="hidden-title">{item.title}</h3>
                    <span className="hidden-cost">{formatInr(cost)}</span>
                  </div>
                  <p className="hidden-desc">{item.description}</p>
                  <p className="hidden-applies">Applies: {item.applies}</p>
                </div>
              </label>
            </li>
          )
        })}
      </ul>

      <footer className="hidden-total">
        <div>
          <span className="hidden-total-label">Potential extra bill</span>
          <span className="hidden-total-meta">
            {countOn === 0
              ? 'tick items above to see how quickly these add up'
              : `from the ${countOn} item${countOn === 1 ? '' : 's'} you ticked`}
          </span>
        </div>
        <span className="hidden-total-value">{formatInr(total)}</span>
      </footer>
    </section>
  )
}

export default HiddenCosts
