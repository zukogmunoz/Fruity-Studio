'use client'

import { useCallback, useEffect, useMemo, useState, type FormEvent } from 'react'
import type { Dictionary } from '@/lib/content'
import { useLocale } from '@/lib/i18n'
import {
  clearContactFieldError,
  clearContactSubmitError,
  resetContactForm,
  setContactErrors,
  submitContactThunk,
  updateContactField,
  useAppDispatch,
  useAppSelector,
} from '@/lib/store'
import { useContactPackage } from './use-contact-package.hook'
import { validateContact } from '../util'
import { DataProps, FieldKey } from '../types'

/**
 * Orchestrates contact form state, validation, and submission backed by Redux Toolkit.
 */
export function useForm(errorsCopy: Dictionary['contact']['errors']) {
  const dispatch = useAppDispatch()
  const { t } = useLocale()
  const { selectedPackage, setSelectedPackage, resetPackage } = useContactPackage()
  const { form: fieldsForm, errors, submitting, submitError } = useAppSelector(
    (state) => state.contact,
  )
  const [consent, setConsent] = useState(false)

  useEffect(() => {
    if (!selectedPackage) return
    const isSocialPack = t.packages.items.some((p) => p.id === selectedPackage)
    const isSoftwarePack = t['web-development-packages'].items.some(
      (p) => p.id === selectedPackage,
    )

    if (isSocialPack) {
      dispatch(updateContactField({ key: 'servicio', value: 'redes' }))
    } else if (isSoftwarePack) {
      dispatch(updateContactField({ key: 'servicio', value: 'web' }))
    }
  }, [selectedPackage, t, dispatch])

  const mergedForm = useMemo<DataProps>(
    () => ({ ...fieldsForm, paquete: selectedPackage }),
    [fieldsForm, selectedPackage],
  )

  // Live validity (no errors dispatched): drives the disabled state of the
  // submit button — it only enables once every field passes and the visitor
  // accepted the privacy policy.
  const isValid = useMemo(
    () => Object.keys(validateContact(mergedForm, errorsCopy)).length === 0,
    [mergedForm, errorsCopy],
  )
  const canSubmit = isValid && consent

  const update = useCallback(
    (key: FieldKey, value: string) => {
      if (key === 'paquete') {
        setSelectedPackage(value)
        dispatch(clearContactFieldError('paquete'))
        return
      }
      dispatch(updateContactField({ key, value }))
    },
    [dispatch, setSelectedPackage],
  )

  const reset = useCallback(() => {
    dispatch(resetContactForm())
    resetPackage()
    setConsent(false)
  }, [dispatch, resetPackage])

  const handleSubmit = useCallback(
    async (e: FormEvent<HTMLFormElement>): Promise<boolean> => {
      e.preventDefault()
      dispatch(clearContactSubmitError())

      // Honeypot anti-bot: a filled hidden field means a bot — pretend success
      // without persisting or notifying anything.
      if (mergedForm.website?.trim()) {
        return true
      }

      // Field validation only. The 48-hour cooldown is enforced in `submitContact`
      // (local + Firestore) to keep persistence rules out of the UI layer.
      const nextErrors = validateContact(mergedForm, errorsCopy)
      if (Object.keys(nextErrors).length > 0) {
        dispatch(setContactErrors(nextErrors))
        return false
      }

      // Consent gate (the submit button is already disabled without it; this
      // covers Enter-key submits).
      if (!consent) {
        return false
      }

      const result = await dispatch(submitContactThunk(mergedForm))
      if (submitContactThunk.fulfilled.match(result)) {
        reset()
        return true
      }

      return false
    },
    [dispatch, mergedForm, errorsCopy, reset, consent],
  )

  return {
    form: mergedForm,
    errors,
    submitting,
    submitError,
    consent,
    setConsent,
    isValid,
    canSubmit,
    selectedPackage,
    update,
    reset,
    handleSubmit,
  }
}
