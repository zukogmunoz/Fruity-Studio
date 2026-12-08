import type { Locale } from '@/lib/content'

/**
 * ThemeMode type defines the supported UI theme modes.
 * @typedef {'light' | 'dark'} ThemeMode
 */
export type ThemeMode = 'light' | 'dark'

/**
 * UiState interface defines the global UI slice state.
 * @property {Locale} locale - The current active locale.
 * @property {ThemeMode} theme - The current theme mode.
 */
export interface UiState {
  locale: Locale
  theme: ThemeMode
}