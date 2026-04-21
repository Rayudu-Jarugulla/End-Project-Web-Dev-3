import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import {
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
} from 'firebase/auth'
import { auth, isFirebaseConfigured } from '../services/firebase'

const AuthContext = createContext(null)
const provider = new GoogleAuthProvider()

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [authReady, setAuthReady] = useState(false)

  useEffect(() => {
    if (!isFirebaseConfigured || !auth) {
      setAuthReady(true)
      return
    }
    const unsub = onAuthStateChanged(auth, (next) => {
      setUser(next)
      setAuthReady(true)
    })
    return unsub
  }, [])

  const loginWithGoogle = useCallback(() => {
    if (!auth) {
      return Promise.reject(new Error('Firebase is not configured yet'))
    }
    return signInWithPopup(auth, provider)
  }, [])

  const logout = useCallback(() => {
    if (!auth) return Promise.resolve()
    return signOut(auth)
  }, [])

  const value = useMemo(
    () => ({ user, authReady, loginWithGoogle, logout, isFirebaseConfigured }),
    [user, authReady, loginWithGoogle, logout]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider')
  }
  return ctx
}
