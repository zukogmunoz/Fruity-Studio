import { isLocale, locales, type Locale } from '@/lib/content'
import { LOCALE_COOKIE } from '../constants/i18n.constant'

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

/**
 * Reads the current locale from the locale cookie, falling back to a default.
 * @param {Locale} initialLocale - The locale returned when the cookie is missing or invalid.
 * @returns {Locale} The locale stored in the cookie, or `initialLocale`.
 */
export function getLocaleSnapshot(initialLocale: Locale): Locale {
  const value = document.cookie
    .split('; ')
    .find((item) => item.startsWith(`${LOCALE_COOKIE}=`))
    ?.slice(LOCALE_COOKIE.length + 1)

  return isLocale(value) ? value : initialLocale
}

/**
 * Persists the given locale to the locale cookie, updates `<html lang>`, and notifies listeners.
 * @param {Locale} locale - The locale to store.
 */
export function setLocaleCookie(locale: Locale) {
  document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=31536000; samesite=lax`
  document.documentElement.lang = locale === 'es' ? 'es-AR' : 'en'
  window.dispatchEvent(new Event('localechange'))
}

/**
 * Returns the list of available locales.
 * @returns {Locale[]} The supported locales.
 */
export function getLocaleOptions() {
  return locales
}