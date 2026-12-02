import type { FirebaseConfigProps } from '../types'

/**
 * Firestore collection name where localized site content dictionaries are stored.
 * @type {string}
 */
export const FIRESTORE_CONTENT_COLLECTION = 'site-content'

/**
 * Firebase configuration object, populated from `NEXT_PUBLIC_FIREBASE_*` environment variables.
 * @type {FirebaseConfigProps}
 */
export const FIREBASE_CONFIG: FirebaseConfigProps = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
}
