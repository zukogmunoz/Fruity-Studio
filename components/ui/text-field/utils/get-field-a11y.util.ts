/**
 * Returns accessibility attributes for a form field based on its key and error state.
 * @param {string} fieldKey - Unique identifier for the field, used as `id` and `name`.
 * @param {string} [error] - Optional validation error message; when present, marks the field as invalid and links it to the error element.
 * @returns {{ id: string, name: string, 'aria-invalid': boolean, 'aria-describedby': string | undefined }} The accessibility attributes object.
 */
export function getFieldA11y(fieldKey: string, error?: string) {
  return {
    id: fieldKey,
    name: fieldKey,
    'aria-invalid': Boolean(error),
    'aria-describedby': error ? `${fieldKey}-error` : undefined,
  }
}