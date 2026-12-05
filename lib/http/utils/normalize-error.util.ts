import { ERROR_CODES } from '../constants'
import type { AppError } from '../types'
import { createAppError } from './create-app-error.util'

/**
 * @file normalize-error.util.ts
 * @description Normalizes arbitrary thrown values into standardized `AppError` objects.
 */

/**
 * Normalizes any error (AppError, AbortError, TypeError, native Error, string, or unknown)
 * into the standard `AppError` format.
 *
 * @param {unknown} error - The caught error value to normalize.
 * @param {string} [fallbackMessage='Ocurrió un error inesperado'] - Fallback message when none can be extracted.
 * @returns {AppError} A standardized, serializable `AppError`.
 */
export function normalizeError(
  error: unknown,
  fallbackMessage = 'Ocurrió un error inesperado',
): AppError {
  if (
    typeof error === 'object' &&
    error !== null &&
    'code' in error &&
    'message' in error
  ) {
    return error as AppError
  }

  if (error instanceof DOMException && error.name === 'AbortError') {
    return createAppError(
      ERROR_CODES.TIMEOUT,
      'La solicitud excedió el tiempo de espera',
    )
  }

  if (error instanceof TypeError) {
    return createAppError(
      ERROR_CODES.NETWORK,
      'Error de conexión. Verificá tu internet.',
      undefined,
      error.message,
    )
  }

  if (error instanceof Error) {
    return createAppError(ERROR_CODES.UNKNOWN, error.message || fallbackMessage)
  }

  if (typeof error === 'string') {
    return createAppError(ERROR_CODES.UNKNOWN, error)
  }

  return createAppError(ERROR_CODES.UNKNOWN, fallbackMessage, undefined, error)
}
