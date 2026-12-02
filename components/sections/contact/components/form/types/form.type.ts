import type { FormEvent } from 'react'
import type { Dictionary } from '@/lib/content'
import type { DataProps, Errors, FieldKey } from '../../../types'

/**
 * Props for the contact form component.
 *
 * @typedef {Object} FormProps
 * @property {Dictionary['contact']} copy - Dictionary strings for the contact section
 * @property {{id: string, name: string}[]} services - Available services
 * @property {{id: string, name: string, price: string, period: string}[]} packages - Available packages with price and billing period
 * @property {DataProps} form - Current form field values
 * @property {Errors} errors - Validation errors keyed by field
 * @property {string} selectedPackage - ID of the currently selected package
 * @property {boolean} submitting - Whether the form is currently being submitted
 * @property {(key: FieldKey, value: string) => void} onUpdate - Callback invoked when a field value changes
 * @property {(event: FormEvent<HTMLFormElement>) => void} onSubmit - Callback invoked on form submit
 */
export interface FormProps {
  copy: Dictionary['contact']
  services: { id: string; name: string }[]
  packages: { id: string; name: string; price: string; period: string }[]
  form: DataProps
  errors: Errors
  selectedPackage: string
  submitting: boolean
  onUpdate: (key: FieldKey, value: string) => void
  onSubmit: (event: FormEvent<HTMLFormElement>) => void
}
