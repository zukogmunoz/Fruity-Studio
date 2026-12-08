import { configureStore } from '@reduxjs/toolkit'
import { cmsReducer, contactReducer, uiReducer } from './slices'

/**
 * Creates a Redux Toolkit store instance per request/client tree.
 * Disables `serializableCheck` for `cms.dictionaries` because it contains format helpers.
 *
 * @returns {AppStore} A configured Redux store instance.
 */
export function makeStore() {
  return configureStore({
    reducer: {
      ui: uiReducer,
      cms: cmsReducer,
      contact: contactReducer,
    },
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware({
        serializableCheck: {
          ignoredPaths: ['cms.dictionaries'],
          ignoredActions: ['cms/setDictionary'],
        },
      }),
  })
}

/**
 * AppStore type represents the configured Redux store instance.
 */
export type AppStore = ReturnType<typeof makeStore>

/**
 * RootState type represents the full application state shape.
 */
export type RootState = ReturnType<AppStore['getState']>

/**
 * AppDispatch type represents the store's dispatch function.
 */
export type AppDispatch = AppStore['dispatch']