/**
 * Deeply merges a remote partial object over a fallback object.
 *
 * - Non-object `remote` values return the fallback unchanged.
 * - Arrays are replaced entirely (remote wins if it is an array, otherwise fallback).
 * - `undefined` remote values are skipped.
 * - Functions on the fallback are never overwritten.
 * - Nested plain objects are merged recursively; other values are taken from `remote`.
 *
 * @template T - The type of the fallback object.
 * @param {T} fallback - The base object providing default values.
 * @param {Partial<T>} remote - The partial object whose values override the fallback.
 * @returns {T} A new merged object.
 */
export function mergeFallback<T>(fallback: T, remote: Partial<T>): T {
  if (!remote || typeof remote !== 'object') return fallback

  if (Array.isArray(fallback)) {
    return (Array.isArray(remote) ? remote : fallback) as T
  }

  const merged = { ...fallback } as T

  for (const [key, value] of Object.entries(remote)) {
    if (value === undefined) continue

    const fallbackValue = (fallback as Record<string, unknown>)[key]
    if (typeof fallbackValue === 'function') continue

    ;(merged as Record<string, unknown>)[key] =
      fallbackValue && typeof fallbackValue === 'object' && !Array.isArray(fallbackValue)
        ? mergeFallback(fallbackValue, value as Partial<Record<string, unknown>>)
        : value
  }

  return merged
}
