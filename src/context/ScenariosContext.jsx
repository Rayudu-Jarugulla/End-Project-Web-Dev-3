import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
} from 'firebase/firestore'
import { db } from '../services/firebase'
import { useAuth } from './AuthContext'

const ScenariosContext = createContext(null)

export function ScenariosProvider({ children }) {
  const { user } = useAuth()
  const [scenarios, setScenarios] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!db || !user) {
      setScenarios([])
      setLoading(false)
      return undefined
    }
    setLoading(true)
    setError(null)
    const q = query(
      collection(db, 'users', user.uid, 'scenarios'),
      orderBy('savedAt', 'desc')
    )
    const unsub = onSnapshot(
      q,
      (snap) => {
        setScenarios(
          snap.docs.map((d) => ({
            id: d.id,
            ...d.data(),
          }))
        )
        setLoading(false)
      },
      (err) => {
        setError(err.message || 'Could not load your saved scenarios')
        setLoading(false)
      }
    )
    return unsub
  }, [user])

  const saveScenario = useCallback(
    async ({ name, inputs }) => {
      if (!db || !user) throw new Error('You need to sign in first')
      const ref = collection(db, 'users', user.uid, 'scenarios')
      return addDoc(ref, {
        name: name || 'Untitled scenario',
        inputs,
        savedAt: serverTimestamp(),
      })
    },
    [user]
  )

  const updateScenario = useCallback(
    async (id, patch) => {
      if (!db || !user) throw new Error('You need to sign in first')
      const ref = doc(db, 'users', user.uid, 'scenarios', id)
      return updateDoc(ref, { ...patch, savedAt: serverTimestamp() })
    },
    [user]
  )

  const deleteScenario = useCallback(
    async (id) => {
      if (!db || !user) throw new Error('You need to sign in first')
      const ref = doc(db, 'users', user.uid, 'scenarios', id)
      return deleteDoc(ref)
    },
    [user]
  )

  const value = useMemo(
    () => ({
      scenarios,
      loading,
      error,
      saveScenario,
      updateScenario,
      deleteScenario,
    }),
    [scenarios, loading, error, saveScenario, updateScenario, deleteScenario]
  )

  return (
    <ScenariosContext.Provider value={value}>
      {children}
    </ScenariosContext.Provider>
  )
}

export function useScenarios() {
  const ctx = useContext(ScenariosContext)
  if (!ctx) {
    throw new Error('useScenarios must be used inside ScenariosProvider')
  }
  return ctx
}
