import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import PageFallback from './PageFallback'

function ProtectedRoute({ children }) {
  const { user, authReady } = useAuth()

  if (!authReady) return <PageFallback />
  if (!user) return <Navigate to="/login" replace />

  return children
}

export default ProtectedRoute
