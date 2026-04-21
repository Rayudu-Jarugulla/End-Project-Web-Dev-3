import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import './Header.css'

function Header() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const onSignOut = async () => {
    await logout()
    navigate('/login', { replace: true })
  }

  return (
    <header className="site-header">
      <div className="header-inner">
        <a href="#top" className="brand">
          <span className="brand-mark" aria-hidden="true">
            <span className="brand-mark-bar" />
            <span className="brand-mark-bar" />
            <span className="brand-mark-bar" />
          </span>
          <span className="brand-name">Loan Clarity</span>
        </a>
        <nav className="header-nav">
          <a href="#calculator">Calculator</a>
          <a href="#hidden-costs">Hidden costs</a>
          <a href="#compare">Compare</a>
          <a href="#stress">Stress check</a>
        </nav>
        <div className="header-account">
          {user ? (
            <>
              <span className="header-email" title={user.email}>{user.email}</span>
              <button type="button" className="header-signout" onClick={onSignOut}>
                Sign out
              </button>
            </>
          ) : null}
        </div>
      </div>
    </header>
  )
}

export default Header
