import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { defaultLocale, type Locale } from '@/lib/content'
import { SLICE_NAMES } from '../constants'
import type { ThemeMode, UiState } from '../types'

const initialState: UiState = {
  locale: defaultLocale,
  theme: 'light',
}

/**
 * Global UI slice for active locale and theme mode.
 */
const uiSlice = createSlice({
  name: SLICE_NAMES.UI,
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
  },
})

export const { setLocaleState, setThemeState, toggleThemeState } = uiSlice.actions
export const uiReducer = uiSlice.reducer
