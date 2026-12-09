import { isLocale, locales, type Locale } from '@/lib/content'

/**
 * Subscribes to locale changes from both custom `localechange` events and cross-tab `storage` events.
 * @param {() => void} onStoreChange - Callback invoked when the locale changes.
 * @returns {() => void} A function that removes both event listeners.
 */
export function subscribeToLocale(onStoreChange: () => void) {
  window.addEventListener('localechange', onStoreChange)
  window.addEventListener('storage', onStoreChange)

  return () => {
    window.removeEventListener('localechange', onStoreChange)
    window.removeEventListener('storage', onStoreChange)
  }
}

const LOCALE_STORAGE_KEY = 'fruity-locale'

/**
 * Reads the current locale from `localStorage`, falling back to a default.
 * @param {Locale} initialLocale - The locale returned when storage is missing or invalid.
 * @returns {Locale} The locale stored in `localStorage`, or `initialLocale`.
 */
export function getLocaleSnapshot(initialLocale: Locale): Locale {
  const value = localStorage.getItem(LOCALE_STORAGE_KEY)
  return isLocale(value) ? value : initialLocale
}

/**
 * Persists the given locale to `localStorage`, updates `<html lang>`, and notifies listeners.
 *
 * This is the write half of the locale persistence layer. Redux (`state.ui.locale`)
 * is the runtime source of truth for the UI; this function only makes sure the
 * choice survives reloads and stays in sync across tabs.
 *
 * @param {Locale} locale - The locale to store.
 */
export function persistLocale(locale: Locale) {
  localStorage.setItem(LOCALE_STORAGE_KEY, locale)
  document.documentElement.lang = locale === 'es' ? 'es-AR' : 'en'
  window.dispatchEvent(new Event('localechange'))
}

/**
 * @deprecated Kept as an alias of {@link persistLocale} for backward compatibility.
 * Despite the historical name, the locale is stored in `localStorage`, not in a cookie.
 */
export const setLocaleCookie = persistLocale

/**
 * Returns the list of available locales.
 * @returns {Locale[]} The supported locales.
 */
export function getLocaleOptions() {
  return locales
}
