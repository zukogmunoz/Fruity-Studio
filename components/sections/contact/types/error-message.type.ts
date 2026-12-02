/**
 * Validation rule for a single form field.
 *
 * @property {string} value - The current field value to validate.
 * @property {string} required - Error message returned when the value is empty.
 * @property {(v: string) => string | undefined} [validate] - Optional custom validator. Returns an error message when invalid, or `undefined` when valid.
 */
export type Rule = {
  value: string
  required: string
  validate?: (v: string) => string | undefined
}