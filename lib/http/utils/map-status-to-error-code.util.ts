import { ERROR_CODES } from '../constants'
import type { ErrorCode } from '../types'

/**
 * @file map-status-to-error-code.util.ts
 * @description Pure utility that maps HTTP status codes to standardized `ErrorCode` values.
 */

/**
 * Maps a numeric HTTP status code to a standardized `ErrorCode`.
 *
 * @param {number} status - HTTP response status code.
 * @returns {ErrorCode} The corresponding standardized error code.
 */
export function mapStatusToErrorCode(status: number): ErrorCode {
  if (status === 401) return ERROR_CODES.UNAUTHORIZED
  if (status === 403) return ERROR_CODES.FORBIDDEN
  if (status === 404) return ERROR_CODES.NOT_FOUND
  if (status === 400 || status === 422) return ERROR_CODES.VALIDATION
  if (status >= 500) return ERROR_CODES.SERVER
  return ERROR_CODES.UNKNOWN
}
