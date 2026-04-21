import { useCallback, useMemo, useState } from 'react'
import { useScenarios } from '../context/ScenariosContext'
import { calculateLoan, formatInr } from '../state/calc'
import './Compare.css'

function formatSavedDate(ts) {
  if (!ts?.toDate) return ''
  try {
    return ts.toDate().toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    })
  } catch {
    return ''
  }
}

function deltaLabel(a, b, lowerIsBetter = true) {
  if (a == null || b == null) return null
  const diff = b - a
  if (Math.abs(diff) < 0.5) return { text: 'same as A', tone: 'neutral' }
  const formatted = formatInr(Math.abs(diff))
  const bWins = lowerIsBetter ? diff < 0 : diff > 0
  return {
    text: bWins ? `${formatted} cheaper than A` : `${formatted} more than A`,
    tone: bWins ? 'good' : 'bad',
  }
}

function ScenarioRow({ scenario, selection, onSetA, onSetB, onUpdate, onDelete, busy }) {
  const result = useMemo(() => calculateLoan(scenario.inputs), [scenario.inputs])
  const isA = selection.A === scenario.id
  const isB = selection.B === scenario.id
  const [confirmingDelete, setConfirmingDelete] = useState(false)

  return (
    <li className="scenario-item">
      <div className="scenario-item-main">
        <h4 className="scenario-item-name">{scenario.name || 'Untitled scenario'}</h4>
        <div className="scenario-item-meta">
          <span>{formatInr(result.emi)} / month</span>
          <span>{scenario.inputs.annualRate}% rate</span>
          <span>{scenario.inputs.repaymentYears}y tenure</span>
          {scenario.savedAt && (
            <span className="scenario-date">saved {formatSavedDate(scenario.savedAt)}</span>
          )}
        </div>
      </div>
      <div className="scenario-item-actions">
        <button
          type="button"
          onClick={() => onSetA(scenario.id)}
          className={isA ? 'slot-pill is-on' : 'slot-pill'}
          aria-pressed={isA}
        >
          {isA ? 'Using as A' : 'Set as A'}
        </button>
        <button
          type="button"
          onClick={() => onSetB(scenario.id)}
          className={isB ? 'slot-pill is-on' : 'slot-pill'}
          aria-pressed={isB}
        >
          {isB ? 'Using as B' : 'Set as B'}
        </button>
        <button
          type="button"
          onClick={() => onUpdate(scenario.id)}
          className="row-link"
          disabled={busy}
        >
          Update with current form
        </button>
        {confirmingDelete ? (
          <span className="row-confirm">
            <span>Really delete?</span>
            <button
              type="button"
              onClick={() => { onDelete(scenario.id); setConfirmingDelete(false) }}
              className="row-link row-link-danger"
              disabled={busy}
            >
              Yes
            </button>
            <button
              type="button"
              onClick={() => setConfirmingDelete(false)}
              className="row-link"
              disabled={busy}
            >
              Cancel
            </button>
          </span>
        ) : (
          <button
            type="button"
            onClick={() => setConfirmingDelete(true)}
            className="row-link row-link-danger"
            disabled={busy}
          >
            Delete
          </button>
        )}
      </div>
    </li>
  )
}

function Compare({ inputs }) {
  const {
    scenarios,
    loading,
    error,
    saveScenario,
    updateScenario,
    deleteScenario,
  } = useScenarios()

  const [name, setName] = useState('')
  const [selection, setSelection] = useState({ A: null, B: null })
  const [busy, setBusy] = useState(false)
  const [actionError, setActionError] = useState('')

  const a = useMemo(
    () => scenarios.find((s) => s.id === selection.A) || null,
    [scenarios, selection.A]
  )
  const b = useMemo(
    () => scenarios.find((s) => s.id === selection.B) || null,
    [scenarios, selection.B]
  )

  const diffs = useMemo(() => {
    if (!a || !b) return null
    const ra = calculateLoan(a.inputs)
    const rb = calculateLoan(b.inputs)
    return {
      emi: deltaLabel(ra.emi, rb.emi),
      total: deltaLabel(ra.totalPayable, rb.totalPayable),
      interest: deltaLabel(ra.totalInterest, rb.totalInterest),
    }
  }, [a, b])

  const onSaveCurrent = useCallback(
    async (e) => {
      e.preventDefault()
      setActionError('')
      setBusy(true)
      try {
        await saveScenario({ name: name.trim(), inputs })
        setName('')
      } catch (err) {
        setActionError(err.message || 'Could not save the scenario')
      } finally {
        setBusy(false)
      }
    },
    [saveScenario, name, inputs]
  )

  const onUpdate = useCallback(
    async (id) => {
      setActionError('')
      setBusy(true)
      try {
        await updateScenario(id, { inputs })
      } catch (err) {
        setActionError(err.message || 'Could not update the scenario')
      } finally {
        setBusy(false)
      }
    },
    [updateScenario, inputs]
  )

  const onDelete = useCallback(
    async (id) => {
      setActionError('')
      setBusy(true)
      try {
        await deleteScenario(id)
        setSelection((prev) => ({
          A: prev.A === id ? null : prev.A,
          B: prev.B === id ? null : prev.B,
        }))
      } catch (err) {
        setActionError(err.message || 'Could not delete the scenario')
      } finally {
        setBusy(false)
      }
    },
    [deleteScenario]
  )

  const setA = useCallback((id) => {
    setSelection((prev) => ({ ...prev, A: prev.A === id ? null : id, B: prev.B === id ? null : prev.B }))
  }, [])

  const setB = useCallback((id) => {
    setSelection((prev) => ({ ...prev, B: prev.B === id ? null : id, A: prev.A === id ? null : prev.A }))
  }, [])

  return (
    <section className="compare" id="compare">
      <div className="section-head">
        <span className="section-kicker">04</span>
        <h2 className="section-title">Compare saved offers</h2>
        <p className="section-lede">
          Save the current form with a name you will recognise later. Pick two scenarios to see how they stack up
          against each other.
        </p>
      </div>

      <form className="compare-save" onSubmit={onSaveCurrent}>
        <input
          className="compare-save-input"
          type="text"
          placeholder="Name this scenario, like SBI fixed or HDFC floating"
          value={name}
          onChange={(e) => setName(e.target.value)}
          maxLength={60}
        />
        <button type="submit" className="btn-primary" disabled={busy}>
          {busy ? 'Saving...' : 'Save current form as a scenario'}
        </button>
      </form>

      {actionError && <div className="compare-error">{actionError}</div>}
      {error && <div className="compare-error">{error}</div>}

      {loading ? (
        <ul className="scenario-list" aria-busy="true">
          <li className="scenario-skeleton" />
          <li className="scenario-skeleton" />
          <li className="scenario-skeleton" />
        </ul>
      ) : scenarios.length === 0 ? (
        <p className="compare-empty">
          No scenarios saved yet. Fill in the form above, give it a name, and save a few to compare.
        </p>
      ) : (
        <ul className="scenario-list">
          {scenarios.map((s) => (
            <ScenarioRow
              key={s.id}
              scenario={s}
              selection={selection}
              onSetA={setA}
              onSetB={setB}
              onUpdate={onUpdate}
              onDelete={onDelete}
              busy={busy}
            />
          ))}
        </ul>
      )}

      {a && b && diffs && (
        <div className="compare-verdict">
          <h3 className="compare-verdict-title">
            {a.name || 'Scenario A'} versus {b.name || 'Scenario B'}
          </h3>
          <ul className="compare-verdict-list">
            <li className={`verdict-item verdict-${diffs.emi?.tone}`}>
              <span className="verdict-label">EMI</span>
              <span className="verdict-text">{diffs.emi?.text ?? 'no difference'}</span>
            </li>
            <li className={`verdict-item verdict-${diffs.total?.tone}`}>
              <span className="verdict-label">Total bill</span>
              <span className="verdict-text">{diffs.total?.text ?? 'no difference'}</span>
            </li>
            <li className={`verdict-item verdict-${diffs.interest?.tone}`}>
              <span className="verdict-label">Interest paid</span>
              <span className="verdict-text">{diffs.interest?.text ?? 'no difference'}</span>
            </li>
          </ul>
        </div>
      )}
    </section>
  )
}

export default Compare
