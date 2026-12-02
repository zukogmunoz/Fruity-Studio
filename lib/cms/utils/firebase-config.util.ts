import type { FirebaseConfigProps } from '../types/firebase-config.type'

/**
 * Checks whether the Firebase configuration has the minimum required values.
 * @param {FirebaseConfigProps} config - The Firebase configuration to validate.
 * @returns {boolean} `true` if `apiKey`, `projectId`, and `appId` are all set.
 */
export function isFirebaseConfigured(config: FirebaseConfigProps) {
  return Boolean(config.apiKey && config.projectId && config.appId)
}
