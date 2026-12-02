import { dictionaries, type Dictionary, type Locale } from '@/lib/content'
import type { ContentRepository } from '../ports/content.repository'

/**
 * Creates a content repository backed by the bundled static dictionaries.
 *
 * `getDictionary` resolves immediately with the static dictionary for the locale,
 * and `subscribeToDictionary` emits it once and returns a no-op unsubscribe.
 *
 * @returns {ContentRepository} A static content repository.
 */
export function createStaticContentRepository(): ContentRepository {
  return {
    async getDictionary(locale: Locale): Promise<Dictionary> {
      return dictionaries[locale]
    },

    subscribeToDictionary(locale, listener) {
      listener(dictionaries[locale])
      return () => undefined
    },
  }
}
