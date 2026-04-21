import { useCallback, useMemo, useState } from 'react'
import Header from '../components/Header'
import Hero from '../components/Hero'
import LoanForm from '../components/LoanForm'
import CostBreakdown from '../components/CostBreakdown'
import HiddenCosts from '../components/HiddenCosts'
import Compare from '../components/Compare'
import StressCheck from '../components/StressCheck'
import Amortization from '../components/Amortization'
import Footer from '../components/Footer'
import { defaultLoanInputs } from '../state/defaults'
import { calculateLoan } from '../state/calc'
import '../App.css'

function Dashboard() {
  const [inputs, setInputs] = useState(defaultLoanInputs)
  const [hiddenSelected, setHiddenSelected] = useState({})
  const [expectedSalary, setExpectedSalary] = useState(80000)

  const result = useMemo(() => calculateLoan(inputs), [inputs])

  const toggleHidden = useCallback((id) => {
    setHiddenSelected((prev) => ({ ...prev, [id]: !prev[id] }))
  }, [])

  return (
    <div className="app-root">
      <Header />
      <main className="app-main">
        <Hero />
        <LoanForm inputs={inputs} onChange={setInputs} />
        <CostBreakdown result={result} />
        <HiddenCosts
          inputs={inputs}
          result={result}
          selected={hiddenSelected}
          onToggle={toggleHidden}
        />
        <Compare inputs={inputs} />
        <StressCheck
          result={result}
          expectedSalary={expectedSalary}
          onSalaryChange={setExpectedSalary}
        />
        <Amortization result={result} inputs={inputs} />
      </main>
      <Footer />
    </div>
  )
}

export default Dashboard
