import type { Dictionary, Locale } from '@/lib/content'
import type { AppError } from '@/lib/http'

/**
 * CmsState interface defines the global CMS slice state.
 * @property {Record<Locale, Dictionary>} dictionaries - The localized dictionaries keyed by locale.
 * @property {AppError | null} error - The last synchronization error, if any.
 */
export interface CmsState {
  dictionaries: Record<Locale, Dictionary>
  error: AppError | null
}

/**
 * SetDictionaryPayload interface defines the payload for updating a single locale dictionary.
 * @property {Locale} locale - The locale whose dictionary is being updated.
 * @property {Dictionary} dictionary - The new dictionary for the locale.
 */
export interface SetDictionaryPayload {
  locale: Locale
  dictionary: Dictionary
}