'use client'

import { createContext, useCallback, useContext, useEffect, useMemo } from 'react'
import type { Locale } from '@/lib/content'
import { useCmsDictionaries } from '@/lib/cms/hooks'
import { setLocaleState, useAppDispatch, useAppSelector } from '@/lib/store'
import { getLocaleSnapshot, persistLocale, subscribeToLocale } from './hooks'
import type { LocaleContextValue, LocaleProviderProps } from './types'

export * from './hooks'
export * from './types'

const LocaleContext = createContext<LocaleContextValue | null>(null)

/**
 * LocaleProvider component supplies the active locale, a setter, and the current
 * dictionary to its subtree.
 *
 * Redux (`state.ui.locale`) is the single source of truth: `locale` is read from
 * the store with `useAppSelector`, so the language toggle, the active button
 * state and the dictionary (`t`) always update together. `setLocale` dispatches
 * the new locale to Redux and persists it with `persistLocale` so it survives
 * reloads. On mount (and on cross-tab `storage` changes) the persisted locale is
 * hydrated back into Redux.
 *
 * It uses CMS dictionaries from `useCmsDictionaries` and updates
 * `document.title` when the locale changes.
 *
 * @component
 * @param {LocaleProviderProps} props - The component props.
 * @returns {JSX.Element} The context provider wrapping its children.
 */
export function LocaleProvider({ initialLocale, children }: LocaleProviderProps) {
  const dispatch = useAppDispatch()
  const cmsDictionaries = useCmsDictionaries()

  const locale = useAppSelector((state) => state.ui.locale)

  // Hydrate Redux from localStorage on mount and keep it in sync across tabs.
  // Depending on `locale` ensures the comparison always uses the current value.
  useEffect(() => {
    const syncFromStorage = () => {
      const storedLocale = getLocaleSnapshot(initialLocale)
      if (storedLocale !== locale) {
        dispatch(setLocaleState(storedLocale))
        document.documentElement.lang = storedLocale === 'es' ? 'es-AR' : 'en'
      }
    }

    syncFromStorage()
    return subscribeToLocale(syncFromStorage)
  }, [dispatch, initialLocale, locale])

  const setLocale = useCallback(
    (next: Locale) => {
      dispatch(setLocaleState(next))
      persistLocale(next)
      document.title = cmsDictionaries[next].meta.title
    },
    [cmsDictionaries, dispatch],
  )

  const value = useMemo<LocaleContextValue>(
    () => ({ locale, setLocale, t: cmsDictionaries[locale] }),
    [locale, setLocale, cmsDictionaries],
  )

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
}

/**
 * Hook to access the locale context.
 * @returns {LocaleContextValue} The current locale, setter, and dictionary.
 * @throws {Error} If used outside of a `LocaleProvider`.
 */
export function useLocale() {
  const context = useContext(LocaleContext)
  if (!context) throw new Error('useLocale must be used within LocaleProvider')
  return context
}
