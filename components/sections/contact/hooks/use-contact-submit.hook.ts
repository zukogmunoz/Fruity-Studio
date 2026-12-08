'use client'

import { useCallback } from 'react'
import type { Dictionary } from '@/lib/content'
import { useToast } from '@/components/ui/toast/hooks'
import { useForm } from './use-form.hook'

/**
 * Hook that wires the contact form to a toast notification on successful submit.
 *
 * Delegates form state and submission to `useForm`, and shows a toast via
 * `useToast` when the form resolves successfully.
 *
 * @param {Dictionary['contact']['errors']} errorsCopy - Localized validation error messages.
 * @returns {Object} The form state from `useForm` plus `toast` visibility and `onSubmit`.
 * @returns {boolean} return.toast - Whether the success toast is visible.
 * @returns {(e: React.FormEvent<HTMLFormElement>) => Promise<void>} return.onSubmit - Form submit handler that triggers the toast on success.
 */
export function useContactSubmit(errorsCopy: Dictionary['contact']['errors']) {
  const formState = useForm(errorsCopy)
  const { visible: toast, showToast } = useToast()

  const onSubmit = useCallback(
    async (e: React.FormEvent<HTMLFormElement>) => {
      const ok = await formState.handleSubmit(e)
      if (ok) showToast()
    },
    [formState, showToast],
  )

  return { ...formState, toast, onSubmit }
}