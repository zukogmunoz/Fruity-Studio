import { ADMIN_INBOX_DATE_LOCALE } from "../constants"

/**
 * Formats a Firestore timestamp into a localized date string for the admin inbox.
 * @param {{ toDate: () => Date } | undefined} lastSubmittedAt - The Firestore timestamp; returns an empty string when missing.
 * @returns {string} The localized date string, or an empty string if no timestamp is provided.
 */
export function formatSubmittedAt(
  lastSubmittedAt: { toDate: () => Date } | undefined,
) {
  if (!lastSubmittedAt) return ''
  return lastSubmittedAt.toDate().toLocaleString(ADMIN_INBOX_DATE_LOCALE)
}