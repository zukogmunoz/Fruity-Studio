/**
 * @file build-url.util.ts
 * @description Pure utility for appending serialized query parameters to a URL.
 */

/**
 * Appends defined query parameters to a base URL.
 *
 * @param {string} url - Base request URL.
 * @param {Record<string, string | number | boolean | undefined>} [params] - Optional query parameters.
 * @returns {string} The URL with serialized query parameters appended.
 */
export function buildUrl(
  url: string,
  params?: Record<string, string | number | boolean | undefined>,
): string {
  if (!params) return url

  const search = new URLSearchParams()
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined) search.set(key, String(value))
  }

  const query = search.toString()
  if (!query) return url

  return url.includes('?') ? `${url}&${query}` : `${url}?${query}`
}
