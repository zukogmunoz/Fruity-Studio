'use client'

import { useCallback, useEffect, useState } from 'react'
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  type User,
} from 'firebase/auth'
import { getFirebaseAuth } from '@/lib/cms'

/**
 * Hook that manages Firebase Auth session state for the `/admin` editor.
 *
 * @description
 * Subscribes to `onAuthStateChanged` on mount and exposes the current `user`,
 * a `loading` flag while the session resolves, an `error` message for failed
 * logins, and `login`/`logout` callbacks.
 *
 * @returns {Object} The admin auth state and actions.
 * @returns {User | null} return.user - The authenticated Firebase user, or `null`.
 * @returns {boolean} return.loading - Whether the auth state is still resolving.
 * @returns {string | null} return.error - The last login error message, if any.
 * @returns {(email: string, password: string) => Promise<boolean>} return.login - Signs in with email/password; resolves `true` on success, `false` on failure.
 * @returns {() => Promise<void>} return.logout - Signs the current user out.
 */
export function useAdminAuth() {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const auth = getFirebaseAuth()
    const unsubscribe = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser)
      setLoading(false)
    })
    return () => unsubscribe()
  }, [])

  const login = useCallback(async (email: string, password: string) => {
    setError(null)
    try {
      await signInWithEmailAndPassword(getFirebaseAuth(), email.trim(), password)
      return true
    } catch {
      setError('Credenciales inválidas. Verificá tu email y contraseña.')
      return false
    }
  }, [])

  const logout = useCallback(async () => {
    await signOut(getFirebaseAuth())
  }, [])

  return { user, loading, error, login, logout }
}
