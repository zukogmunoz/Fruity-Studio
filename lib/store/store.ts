import { configureStore } from '@reduxjs/toolkit'
import { cmsReducer, contactReducer, uiReducer } from './slices'

/**
 * Crea una instancia del store de Redux Toolkit por request/árbol de cliente.
 * Desactiva `serializableCheck` para `cms.dictionaries` porque contiene helpers de formato.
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

export type AppStore = ReturnType<typeof makeStore>
export type RootState = ReturnType<AppStore['getState']>
export type AppDispatch = AppStore['dispatch']
