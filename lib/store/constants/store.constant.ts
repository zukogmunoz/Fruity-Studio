import type { ContactFormFields } from '../types'

/**
 * Redux slice names used across the store.
 * @type {{ readonly UI: 'ui'; readonly CMS: 'cms'; readonly CONTACT: 'contact' }}
 */
export const SLICE_NAMES = {
  UI: 'ui',
  CMS: 'cms',
  CONTACT: 'contact',
} as const

/**
 * Async thunk type prefixes for the contact slice.
 * @type {{ readonly SUBMIT: 'contact/submit' }}
 */
export const CONTACT_THUNK_TYPES = {
  SUBMIT: 'contact/submit',
} as const

/**
 * Initial values for the contact form fields.
 * @type {ContactFormFields}
 */
export const CONTACT_INITIAL_FORM: ContactFormFields = {
  nombre: '',
  email: '',
  whatsapp: '',
  servicio: '',
  mensaje: '',
}

/**
 * User-facing error messages for contact form submissions.
 * @type {{ readonly SUBMIT_FAILED: string; readonly GENERIC_SUBMIT: string }}
 */
export const CONTACT_ERROR_MESSAGES = {
  SUBMIT_FAILED: 'No se pudo enviar el formulario',
  GENERIC_SUBMIT: 'Error al enviar',
} as const