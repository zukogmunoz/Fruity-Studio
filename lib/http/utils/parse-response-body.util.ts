/**
 * @file parse-response-body.util.ts
 * @description Pure utility for safely parsing a Fetch `Response` body as JSON or text.
 */

/**
 * Parses a Fetch `Response` body based on its `content-type` header.
 *
 * @param {Response} response - The Fetch API response object.
 * @returns {Promise<unknown>} Parsed JSON object, plain text, or `null` if parsing fails.
 */
export async function parseResponseBody(response: Response): Promise<unknown> {
  const contentType = response.headers.get('content-type') ?? ''
  if (contentType.includes('application/json')) {
    return response.json().catch(() => null)
  }
  return response.text().catch(() => null)
}
