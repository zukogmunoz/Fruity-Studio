/**
 * Returns the id used to link a form field to its error message element.
 * @param {string} fieldKey - Unique identifier for the field.
 * @returns {string} The error element id in the format `${fieldKey}-error`.
 */
export function getFormFieldErrorId(fieldKey: string) {
  return `${fieldKey}-error`
}