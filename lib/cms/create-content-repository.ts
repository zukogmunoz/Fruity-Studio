import { createFirestoreContentRepository } from './adapters/firestore-content.repository'
import { createFallbackContentRepository } from './adapters/fallback-content.repository'
import { createStaticContentRepository } from './adapters/static-content.repository'

/**
 * Creates the default content repository, combining a Firestore-backed source
 * with a static fallback.
 *
 * The returned `FallbackContentRepository` resolves content from Firestore first
 * and falls back to the static repository when Firestore is unavailable or empty.
 *
 * @returns {FallbackContentRepository} The composed content repository.
 */
export function createContentRepository() {
  return createFallbackContentRepository(
    createFirestoreContentRepository(),
    createStaticContentRepository(),
  )
}
