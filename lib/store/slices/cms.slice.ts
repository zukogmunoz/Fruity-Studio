import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { dictionaries } from '@/lib/content'
import type { AppError } from '@/lib/http'
import { SLICE_NAMES } from '../constants'
import type { CmsState, SetDictionaryPayload } from '../types'

const initialState: CmsState = {
  dictionaries,
  error: null,
}

/**
 * Global CMS slice holding localized dictionaries synced from Firestore (with static fallback).
 */
const cmsSlice = createSlice({
  name: SLICE_NAMES.CMS,
  initialState,
  reducers: {
    setDictionary(state, action: PayloadAction<SetDictionaryPayload>) {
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
