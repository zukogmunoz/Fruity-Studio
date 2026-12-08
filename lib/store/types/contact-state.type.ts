import type { DataProps, Errors, FieldKey } from '@/components/sections/contact/types'
import type { AppError } from '@/lib/http'

/**
 * ContactFormFields type defines the contact form fields managed directly by the contact slice
 * (excluding `paquete`, which is handled separately).
 * @typedef {Omit<DataProps, 'paquete'>} ContactFormFields
 */
export type ContactFormFields = Omit<DataProps, 'paquete'>

/**
 * UpdateContactFieldPayload interface defines the payload for updating a single contact form field.
 * @property {Exclude<FieldKey, 'paquete'>} key - The field key to update.
 * @property {string} value - The new value for the field.
 */
export interface UpdateContactFieldPayload {
  key: Exclude<FieldKey, 'paquete'>
  value: string
}

/**
 * ContactState interface defines the global contact form slice state.
 * @property {ContactFormFields} form - The current form field values.
 * @property {Errors} errors - Validation errors keyed by field.
 * @property {boolean} submitting - Whether the form is currently submitting.
 * @property {AppError | null} submitError - The error returned from the last submission, if any.
 * @property {boolean} submitted - Whether the form was submitted successfully.
 */
export interface ContactState {
  form: ContactFormFields
  errors: Errors
  submitting: boolean
  submitError: AppError | null
  submitted: boolean
}