import { PAYLOAD_FIELDS } from '../constants'
import type { ContactNotifyPayloadProps } from '../types'

/**
 * Narrows an untrusted JSON value to `ContactNotifyPayload`.
 * Every known field must be a string when present.
 *
 * @param {unknown} value - Parsed request body.
 * @returns {boolean} Whether `value` matches the contact notify contract.
 */
export function isContactNotifyPayload(value: unknown): value is ContactNotifyPayloadProps {
  if (typeof value !== 'object' || value === null) return false

  const record = value as Record<string, unknown>
  return PAYLOAD_FIELDS.every((field) => {
    const fieldValue = record[field]
    return fieldValue === undefined || typeof fieldValue === 'string'
  })
}
