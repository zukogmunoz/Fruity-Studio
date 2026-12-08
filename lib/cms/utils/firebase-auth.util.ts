import { getApp, getApps, initializeApp } from 'firebase/app'
import { getAuth, type Auth } from 'firebase/auth'
import { doc, getFirestore, setDoc } from 'firebase/firestore'
import type { Dictionary, Locale } from '@/lib/content'
import { FIREBASE_CONFIG, FIRESTORE_CONTENT_COLLECTION } from '../constants'

function getFirebaseApp() {
  return getApps().length ? getApp() : initializeApp(FIREBASE_CONFIG)
}

/**
 * Returns the Firebase Auth singleton instance.
 */
export function getFirebaseAuth(): Auth {
  return getAuth(getFirebaseApp())
}

/**
 * Strips non-serializable function properties from a dictionary object
 * before persisting it to Firestore.
 */
function stripFunctions(value: unknown): unknown {
  if (Array.isArray(value)) {
    return value.map(stripFunctions)
  }
  if (value && typeof value === 'object') {
    const clean: Record<string, unknown> = {}
    for (const [key, nested] of Object.entries(value)) {
      if (typeof nested !== 'function' && nested !== undefined) {
        clean[key] = stripFunctions(nested)
      }
    }
    return clean
  }
  return value
}

/**
 * Saves an updated dictionary for the given locale to Firestore.
 * Requires an authenticated Firebase user (enforced by `firestore.rules`).
 */
export async function saveDictionaryToFirestore(
  locale: Locale,
  dictionary: Dictionary,
): Promise<void> {
  const db = getFirestore(getFirebaseApp())
  const payload = stripFunctions(dictionary) as Record<string, unknown>
  await setDoc(doc(db, FIRESTORE_CONTENT_COLLECTION, locale), payload, {
    merge: true,
  })
}
