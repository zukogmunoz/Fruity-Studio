import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { dictionaries, type Dictionary, type Locale } from '@/lib/content'
import type { AppError } from '@/lib/http'

interface CmsState {
  dictionaries: Record<Locale, Dictionary>
  error: AppError | null
}

const initialState: CmsState = {
  dictionaries,
  error: null,
}

/**
 * Slice que almacena los diccionarios sincronizados desde Firestore (con fallback estático).
 */
const cmsSlice = createSlice({
  name: 'cms',
  initialState,
  reducers: {
    setDictionary(
      state,
      action: PayloadAction<{ locale: Locale; dictionary: Dictionary }>,
    ) {
      state.dictionaries[action.payload.locale] = action.payload.dictionary
      state.error = null
    },
    setCmsError(state, action: PayloadAction<AppError | null>) {
      state.error = action.payload
    },
  },
})

export const { setDictionary, setCmsError } = cmsSlice.actions
export const cmsReducer = cmsSlice.reducer
