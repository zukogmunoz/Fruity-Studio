import {
  THEME_ATTRIBUTE,
  THEME_STORAGE_EVENT,
  THEME_VALUES,
} from '../constants'
import type { Theme } from '../types'

/**
 * Reads the active theme from the `data-theme` attribute on `document.documentElement`.
 */
export function getThemeSnapshot(): Theme {
  // Dark is the default: only an explicit `data-theme="light"` (set from the
  // saved preference by the inline script in the root layout) opts into light.
  return document.documentElement.dataset.theme === THEME_VALUES.LIGHT
    ? THEME_VALUES.LIGHT
    : THEME_VALUES.DARK
}

/**
 * Returns the default theme used during server-side rendering.
 */
export function getServerThemeSnapshot(): Theme {
  return THEME_VALUES.DARK
}

/**
 * Subscribes to `data-theme` attribute mutations and cross-tab `storage` events.
 */
export function subscribeToTheme(onStoreChange: () => void) {
  const observer = new MutationObserver(onStoreChange)
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: [THEME_ATTRIBUTE],
  })
  window.addEventListener(THEME_STORAGE_EVENT, onStoreChange)

  return () => {
    observer.disconnect()
    window.removeEventListener(THEME_STORAGE_EVENT, onStoreChange)
  }
}
