'use client'

import { useState, type FormEvent } from 'react'

/**
 * Hook that manages form state and submission for `AdminLogin`.
 *
 * Tracks email, password, and a `submitting` flag, and exposes a submit handler
 * that prevents default, delegates to `onLogin`, and toggles `submitting` around
 * the call.
 *
 * @param {(email: string, password: string) => Promise<boolean>} onLogin - Callback invoked with the credentials on submit.
 * @returns {Object} The login form state and handlers.
 * @returns {string} return.email - The current email value.
 * @returns {(email: string) => void} return.setEmail - Updates the email value.
 * @returns {string} return.password - The current password value.
 * @returns {(password: string) => void} return.setPassword - Updates the password value.
 * @returns {boolean} return.submitting - Whether a login attempt is in progress.
 * @returns {(e: FormEvent) => Promise<void>} return.handleSubmit - Form submit handler.
 */
export function useAdminLogin(
  onLogin: (email: string, password: string) => Promise<boolean>,
) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    await onLogin(email, password)
    setSubmitting(false)
  }

  return { email, setEmail, password, setPassword, submitting, handleSubmit }
}