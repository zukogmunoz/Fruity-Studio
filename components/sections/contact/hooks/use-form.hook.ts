'use client'

import { useCallback, useMemo, type FormEvent } from 'react'
import type { Dictionary } from '@/lib/content'
import { useContactPackage } from './use-contact-package.hook'
import { useContactFields } from './use-contact-fields.hook'
import { useContactValidation } from './use-contact-validation.hook'
import { useContactSubmission } from './use-contact-submission.hook'
import { DataProps, FieldKey } from '../types'

/**
 * Orchestrates contact form state, validation, and submission.
 * Combines the package, fields, validation, and submission hooks into a single API.
 * @param {Dictionary['contact']['errors']} errorsCopy - The localized error messages used during validation.
 * @returns {{
 *   form: DataProps,
 *   errors: Errors,
 *   submitting: boolean,
 *   submitError: unknown,
 *   paquete: string,
 *   update: (key: FieldKey, value: string) => void,
 *   reset: () => void,
 *   handleSubmit: (e: FormEvent<HTMLFormElement>) => Promise<boolean>
 * }} An object with the merged form data, validation/submission state, an updater, a reset function, and a submit handler.
 */
export function useForm(errorsCopy: Dictionary['contact']['errors']) {
  const { selectedPackage, setSelectedPackage, resetPackage } = useContactPackage()

  const fields = useContactFields()
  const validation = useContactValidation(errorsCopy)
  const submission = useContactSubmission()

  /**
   * Merges the contact field state with the currently selected package
   * into a single DataProps object. Recomputed only when the fields or
   * the selected package change.
   * @type {DataProps}
   */
  const mergedForm = useMemo<DataProps>(
    () => ({ ...fields.form, paquete: selectedPackage }),
    [fields.form, selectedPackage],
  )

  /**
   * Updates a single form field by key.
   * If the key is `paquete`, delegates to the package selection setter.
   * Otherwise, updates the field value and clears any existing error for that field.
   * @param {FieldKey} key - The key of the field to update.
   * @param {string} value - The new value for the field.
   * @returns {void}
   */
  const update = useCallback(
    (key: FieldKey, value: string) => {
      if (key === 'paquete') {
        setSelectedPackage(value)
        return
      }
      fields.update(key, value)
      validation.clearFieldError(key)
    },
    [setSelectedPackage, fields, validation],
  )

  /**
   * Resets the entire contact form to its initial state.
   * Clears the fields, validation errors, submission state, and the selected package.
   * @returns {void}
   */
  const reset = useCallback(() => {
    fields.reset()
    validation.reset()
    submission.reset()
    resetPackage()
  }, [fields, validation, submission, resetPackage])

  /**
   * Handles the form submission event.
   * Prevents the default form behavior, clears previous submission errors,
   * validates the merged form, and submits it if valid. On a successful
   * submission, resets the form.
   * @param {FormEvent<HTMLFormElement>} e - The form submission event.
   * @returns {Promise<boolean>} Resolves to true if validation and submission succeeded, false otherwise.
   */
  const handleSubmit = useCallback(
    async (e: FormEvent<HTMLFormElement>): Promise<boolean> => {
      e.preventDefault()
      submission.reset()

      if (!validation.validate(mergedForm)) return false

      const ok = await submission.submit(mergedForm)
      if (ok) reset()
      return ok
    },
    [mergedForm, validation, submission, reset],
  )

  return {
    form: mergedForm,
    errors: validation.errors,
    submitting: submission.submitting,
    submitError: submission.submitError,
    selectedPackage,
    update,
    reset,
    handleSubmit,
  }
}