import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { defaultLocale, type Locale } from '@/lib/content'

export type ThemeMode = 'light' | 'dark'
export type CookieConsentStatus = 'pending' | 'accepted' | 'rejected'

interface UiState {
  locale: Locale
  theme: ThemeMode
  cookieConsent: CookieConsentStatus
}

const initialState: UiState = {
  locale: defaultLocale,
  theme: 'light',
  cookieConsent: 'pending',
}

/**
 * Slice global de UI para idioma y tema.
 */
const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setLocaleState(state, action: PayloadAction<Locale>) {
      state.locale = action.payload
    },
    setThemeState(state, action: PayloadAction<ThemeMode>) {
      state.theme = action.payload
    },
    toggleThemeState(state) {
      state.theme = state.theme === 'light' ? 'dark' : 'light'
    },
    setCookieConsent(state, action: PayloadAction<CookieConsentStatus>) {
      state.cookieConsent = action.payload
    },
  },
})

export const {
  setLocaleState,
  setThemeState,
  toggleThemeState,
  setCookieConsent,
} = uiSlice.actions
export const uiReducer = uiSlice.reducer
