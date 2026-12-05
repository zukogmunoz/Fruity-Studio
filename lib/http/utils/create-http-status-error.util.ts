import type { AppError } from '../types'
import { createAppError } from './create-app-error.util'
import { mapStatusToErrorCode } from './map-status-to-error-code.util'

/**
 * @file create-http-status-error.util.ts
 * @description Builds standardized `AppError` objects from non-OK HTTP responses.
 */

/**
 * Constructs an `AppError` from an unsuccessful HTTP status code and parsed response body.
 *
 * @param {number} status - HTTP response status code.
 * @param {unknown} body - Parsed response body.
 * @returns {AppError} Standardized `AppError` describing the HTTP failure.
 */
export function createHttpStatusError(status: number, body: unknown): AppError {
  const code = mapStatusToErrorCode(status)
  const message =
    typeof body === 'object' &&
    body !== null &&
    'message' in body &&
    typeof body.message === 'string'
      ? body.message
      : `Error HTTP ${status}`

  return createAppError(code, message, status, body)
}
