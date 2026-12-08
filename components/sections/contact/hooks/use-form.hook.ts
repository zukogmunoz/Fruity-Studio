'use client'

import { useCallback, useEffect, useMemo, type FormEvent } from 'react'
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
  }, [dispatch, resetPackage])

  const handleSubmit = useCallback(
    async (e: FormEvent<HTMLFormElement>): Promise<boolean> => {
      e.preventDefault()
      dispatch(clearContactSubmitError())

      const nextErrors = validateContact(mergedForm, errorsCopy)
      if (Object.keys(nextErrors).length > 0) {
        dispatch(setContactErrors(nextErrors))
        return false
      }

         // const nextErrors = validateContact(mergedForm, errorsCopy)
      // if (Object.keys(nextErrors).length > 0) {
      //   dispatch(setContactErrors(nextErrors))
      //   return false
      // }
      
      const result = await dispatch(submitContactThunk(mergedForm))
      if (submitContactThunk.fulfilled.match(result)) {
        reset()
        return true
      }

      return false
    },
    [dispatch, mergedForm, errorsCopy, reset],
  )

  return {
    form: mergedForm,
    errors,
    submitting,
    submitError,
    selectedPackage,
    update,
    reset,
    handleSubmit,
  }
}
