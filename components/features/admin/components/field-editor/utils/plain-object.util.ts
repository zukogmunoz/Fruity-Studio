/**
 * Type guard that checks whether a value is a non-null, non-array object.
 * @param {unknown} value - The value to check.
 * @returns {value is Record<string, unknown>} `true` if the value is a plain object.
 */
export function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}