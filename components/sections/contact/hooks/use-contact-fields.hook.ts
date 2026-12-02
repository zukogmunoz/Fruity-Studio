'use client'

import { useCallback, useState } from 'react'
import { CONTACT_EMPTY_FORM } from '../constants'
import { DataProps, FieldKey } from '../types'

/** Contact fields excluding the selected package. */
type FieldsOnly = Omit<DataProps, 'paquete'>

/** Manages contact field state and updates. */
export function useContactFields() {
  const [form, setForm] = useState<FieldsOnly>(CONTACT_EMPTY_FORM)

  const update = useCallback((key: Exclude<FieldKey, 'paquete'>, value: string) => {
    setForm((f) => (f[key] === value ? f : { ...f, [key]: value }))
  }, [])

  const reset = useCallback(() => setForm(CONTACT_EMPTY_FORM), [])

  return { form, update, reset, setForm }
}