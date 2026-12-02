'use client'

import { useCallback, useState } from 'react'
import type { Dictionary } from '@/lib/content'
import { DataProps, Errors, FieldKey } from '../types'
import { validateContact } from '../util'

/**
 * Custom hook that manages contact form validation state.
 * Uses validateContact to compute field errors, exposes a memoized validate function
 * that returns whether the form is valid, a helper to clear a single field error,
 * and a reset function to clear all errors.
 * @param {Dictionary['contact']['errors']} errorsCopy - The localized error messages used during validation.
 * @returns {{ errors: Errors, validate: (form: DataProps) => boolean, clearFieldError: (key: FieldKey) => void, reset: () => void }}
 * An object with the current errors, a validate function, a single-field error clearer, and a reset function.
 */
export function useContactValidation(errorsCopy: Dictionary['contact']['errors']) {
  const [errors, setErrors] = useState<Errors>({})

  const validate = useCallback(
    (form: DataProps): boolean => {
      const found = validateContact(form, errorsCopy)
      setErrors(found)
      return Object.keys(found).length === 0
    },
    [errorsCopy],
  )

  const clearFieldError = useCallback((key: FieldKey) => {
    setErrors((e) => (e[key] ? { ...e, [key]: undefined } : e))
  }, [])

  const reset = useCallback(() => setErrors({}), [])

  return { errors, validate, clearFieldError, reset }
}