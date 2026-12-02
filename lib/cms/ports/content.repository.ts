import type { Dictionary, Locale } from '@/lib/content'

/**
 * ContentRepository interface defines the contract for accessing localized content dictionaries.
 * @property {(locale: Locale) => Promise<Dictionary>} getDictionary - Fetches the dictionary for the given locale.
 * @property {(locale: Locale, listener: (dictionary: Dictionary) => void) => () => void} subscribeToDictionary - Subscribes to dictionary updates for the given locale and returns an unsubscribe function.
 */
export interface ContentRepository {
  getDictionary(locale: Locale): Promise<Dictionary>
  subscribeToDictionary(locale: Locale, listener: (dictionary: Dictionary) => void): () => void
}
