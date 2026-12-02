import type { Locale } from '../types'

/**
 * @file locale.constant.ts
 * @description Locale constants supported by the site.
 */

/**
 * Immutable list of enabled locale codes.
 * Each value maps to a `site-content/{locale}` document in Firestore.
 * @type {readonly ['es', 'en']}
 */
export const locales = ['es', 'en'] as const satisfies readonly Locale[]

/**
 * Default locale used for initial server-side rendering and as a fallback.
 * @type {'es'}
 */
export const defaultLocale: Locale = 'es'