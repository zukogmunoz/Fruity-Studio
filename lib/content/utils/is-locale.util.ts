import { locales } from '../constants'
import type { Locale } from '../types'

/**
 * Type guard that checks whether a value is a supported {@link Locale}.
 *
 * @param {unknown} value - The value to check.
 * @returns {value is Locale} `true` if `value` is a string contained in {@link locales}, narrowing its type to {@link Locale}.
 *
 * @example
 * ```ts
 * if (isLocale(params.lang)) {
 *   // params.lang is now typed as Locale
 * }
 * ```
 */
export function isLocale(value: unknown): value is Locale {
  return typeof value === 'string' && (locales as readonly string[]).includes(value)
}
