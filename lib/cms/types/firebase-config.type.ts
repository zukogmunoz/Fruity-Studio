/**
 * FirebaseConfigProps interface defines the Firebase configuration values used to initialize the app.
 * @property {string} [apiKey] - Firebase API key.
 * @property {string} [authDomain] - Firebase auth domain.
 * @property {string} [projectId] - Firebase project ID.
 * @property {string} [storageBucket] - Firebase storage bucket.
 * @property {string} [messagingSenderId] - Firebase messaging sender ID.
 * @property {string} [appId] - Firebase app ID.
 */
export interface FirebaseConfigProps {
  apiKey?: string
  authDomain?: string
  projectId?: string
  storageBucket?: string
  messagingSenderId?: string
  appId?: string
}
