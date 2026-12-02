'use client'

import { useCallback, useState } from 'react'
import { DataProps } from '../types'
import { submitContact } from '../util'

/**
 * Custom hook that manages the contact form submission lifecycle.
 * Tracks submitting state and any submission error, exposes a memoized submit
 * function that returns whether the submission succeeded, and a reset function
 * to clear the submission error.
 * @returns {{ submitting: boolean, submitError: unknown, submit: (form: DataProps) => Promise<boolean>, reset: () => void }}
 * An object with the submitting flag, the submission error, a submit function, and a reset function.
 */
export function useContactSubmission() {
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<unknown>(null)

  const submit = useCallback(async (form: DataProps): Promise<boolean> => {
    setSubmitError(null)
    setSubmitting(true)
    try {
      await submitContact(form)
      return true
    } catch (err) {
      setSubmitError(err)
      return false
    } finally {
      setSubmitting(false)
    }
  }, [])

  const reset = useCallback(() => setSubmitError(null), [])

  return { submitting, submitError, submit, reset }
}