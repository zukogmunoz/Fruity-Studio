import type { AppError, ErrorCode } from '../types'

/**
 * @file create-app-error.util.ts
 * @description Factory utility for constructing standardized, serializable `AppError` objects.
 */

/**
 * Creates a typed and serializable `AppError` object.
 *
 * @param {ErrorCode} code - Standardized application error code.
 * @param {string} message - Human-readable error message.
 * @param {number} [status] - Optional HTTP status code associated with the error.
 * @param {unknown} [details] - Optional additional error payload or metadata.
 * @returns {AppError} The constructed `AppError` instance.
 */
export function createAppError(
  code: ErrorCode,
  message: string,
  status?: number,
  details?: unknown,
): AppError {
  return { code, message, status, details }
}
