'use client'

import { useAdminAuth } from './hooks'
import { AdminLogin } from './components/admin-login'
import { AdminEditor } from './components/admin-editor'

/**
 * AdminPanel component is the protected admin panel entry point for `/admin`.
 *
 * It subscribes to `useAdminAuth` and renders one of three states:
 * a loading screen while auth is resolving, the `AdminLogin` form when there
 * is no authenticated user, or the `AdminEditor` when a user is present.
 *
 * @component
 * @returns {JSX.Element} The rendered admin panel for the current auth state.
 */
export function AdminPanel() {
  const { user, loading, error, login, logout } = useAdminAuth()

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-paper text-sm text-ink/60">
        Cargando...
      </div>
    )
  }

  if (!user) {
    return <AdminLogin error={error} onLogin={login} />
  }

  return <AdminEditor userEmail={user.email ?? 'Editor'} onLogout={logout} />
}