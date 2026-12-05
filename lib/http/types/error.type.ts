import type { ERROR_CODES } from '../constants'

/**
 * ErrorCode type defines the union of standardized application error codes.
 * Derived from the values of `ERROR_CODES`.
 * @typedef {(typeof ERROR_CODES)[keyof typeof ERROR_CODES]} ErrorCode
 */
export type ErrorCode = (typeof ERROR_CODES)[keyof typeof ERROR_CODES]

/**
 * AppError interface defines the standard serializable error contract (Redux Toolkit compatible).
 * @property {ErrorCode} code - Standardized error code.
 * @property {string} message - Human-readable error message.
 * @property {number} [status] - Optional HTTP status code.
 * @property {unknown} [details] - Optional additional error details.
 */
export interface AppError {
  code: ErrorCode
  message: string
  status?: number
  details?: unknown
}