'use client'

import type { AdminLoginProps } from '../../types'
import { AdminLoginField, AdminLoginHeader } from './components'
import {
  ADMIN_LOGIN_CONTAINER_CLASSES,
  ADMIN_LOGIN_FORM_CLASSES,
  ADMIN_LOGIN_SUBMIT_CLASSES,
} from './constants'
import { useAdminLogin } from './hooks'

/**
 * Mobile-first login form for `/gestion-fruity` using Firebase Email/Password authentication.
 *
 * Manages email and password state via `useAdminLogin`, renders the login header
 * and fields, surfaces the auth error in an alert region, and shows a submitting
 * state on the submit button.
 *
 * @component
 * @param {AdminLoginProps} props - The component props.
 * @returns {JSX.Element} The rendered admin login form.
 */
export function AdminLogin({ error, onLogin }: AdminLoginProps) {
  const { email, setEmail, password, setPassword, submitting, handleSubmit } =
    useAdminLogin(onLogin)

  return (
    <div className={ADMIN_LOGIN_CONTAINER_CLASSES}>
      <form onSubmit={handleSubmit} className={ADMIN_LOGIN_FORM_CLASSES}>
        <AdminLoginHeader />

        <AdminLoginField
          label="Email"
          type="email"
          autoComplete="email"
          placeholder="equipo@fruitystudio.com"
          value={email}
          onChange={setEmail}
        />

        <AdminLoginField
          label="Contraseña"
          type="password"
          autoComplete="current-password"
          placeholder="••••••••"
          value={password}
          onChange={setPassword}
        />

        {error && (
          <p role="alert" className="text-sm font-medium text-red-400">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={submitting}
          className={ADMIN_LOGIN_SUBMIT_CLASSES}
        >
          {submitting ? 'Ingresando...' : 'Ingresar'}
        </button>
      </form>
    </div>
  )
}