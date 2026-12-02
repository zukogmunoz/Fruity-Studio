import type { Dictionary, Locale } from '@/lib/content'
import type { ContentRepository } from '../ports/content.repository'

/**
 * Creates a content repository that reads from `primary` and falls back to `fallback` on error.
 *
 * @param {ContentRepository} primary - The preferred content source.
 * @param {ContentRepository} fallback - The content source used when the primary fails.
 * @returns {ContentRepository} A composed repository with fallback behavior.
 */
export function createFallbackContentRepository(
  primary: ContentRepository,
  fallback: ContentRepository,
): ContentRepository {
  return {
    async getDictionary(locale: Locale): Promise<Dictionary> {
      try {
        return await primary.getDictionary(locale)
      } catch {
        return fallback.getDictionary(locale)
      }
    },

    subscribeToDictionary(locale, listener) {
      const unsubscribePrimary = primary.subscribeToDictionary(locale, listener)
      const unsubscribeFallback = fallback.subscribeToDictionary(locale, () => undefined)

      return () => {
        unsubscribePrimary()
        unsubscribeFallback()
      }
    },
  }
}
