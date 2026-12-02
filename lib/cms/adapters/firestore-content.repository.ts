import { getApp, getApps, initializeApp } from 'firebase/app'
import { getFirestore, doc, getDoc, onSnapshot } from 'firebase/firestore'
import { dictionaries, type Dictionary, type Locale } from '@/lib/content'
import type { ContentRepository } from '../ports/content.repository'
import { FIREBASE_CONFIG, FIRESTORE_CONTENT_COLLECTION } from '../constants'
import { isFirebaseConfigured, mergeFallback } from '../utils'

/**
 * Returns a Firestore instance, initializing the Firebase app on first use.
 * @returns {Firestore} The Firestore database instance.
 */
function getDatabase() {
  const app = getApps().length ? getApp() : initializeApp(FIREBASE_CONFIG)
  return getFirestore(app)
}

/**
 * Creates a content repository backed by Firestore.
 *
 * Each locale's dictionary is read from a document in `FIRESTORE_CONTENT_COLLECTION`
 * and merged over the static fallback. When Firebase is not configured or a request
 * fails, the static fallback dictionary is returned.
 *
 * @returns {ContentRepository} A Firestore-backed content repository.
 */
export function createFirestoreContentRepository(): ContentRepository {
  return {
    async getDictionary(locale: Locale): Promise<Dictionary> {
      const fallback = dictionaries[locale]
      if (!isFirebaseConfigured(FIREBASE_CONFIG)) return fallback

      try {
        const snapshot = await getDoc(doc(getDatabase(), FIRESTORE_CONTENT_COLLECTION, locale))
        if (!snapshot.exists()) return fallback
        return mergeFallback(fallback, snapshot.data() as Partial<Dictionary>)
      } catch (error) {
        console.warn(`Could not load ${locale} content from Firestore`, error)
        return fallback
      }
    },

    subscribeToDictionary(locale, listener) {
      if (!isFirebaseConfigured(FIREBASE_CONFIG)) {
        listener(dictionaries[locale])
        return () => undefined
      }

      const fallback = dictionaries[locale]

      return onSnapshot(
        doc(getDatabase(), FIRESTORE_CONTENT_COLLECTION, locale),
        (snapshot) => {
          listener(snapshot.exists()
            ? mergeFallback(fallback, snapshot.data() as Partial<Dictionary>)
            : fallback)
        },
        (error) => {
          console.warn(`Could not subscribe to ${locale} content from Firestore`, error)
          listener(fallback)
        },
      )
    },
  }
}
