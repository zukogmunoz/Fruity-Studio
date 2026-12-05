'use client'

import { createContext, useCallback, useContext, useMemo, useSyncExternalStore } from 'react'
import type { Locale } from '@/lib/content'
import { useCmsDictionaries } from '@/lib/cms/hooks'
import { setLocaleState, useAppDispatch } from '@/lib/store'
import { LOCALE_COOKIE } from './constants'
import { getLocaleSnapshot, setLocaleCookie, subscribeToLocale } from './hooks'
import type { LocaleContextValue, LocaleProviderProps } from './types'

export { LOCALE_COOKIE }
export * from './constants'
export * from './hooks'
export * from './types'

const LocaleContext = createContext<LocaleContextValue | null>(null)

/**
 * LocaleProvider component supplies the active locale, a setter, and the current
 * dictionary to its subtree.
 *
 * It syncs the locale from the locale cookie via `useSyncExternalStore`, uses CMS
 * dictionaries from `useCmsDictionaries`, and updates `document.title` when the
 * locale changes.
 *
 * @component
 * @param {LocaleProviderProps} props - The component props.
 * @returns {JSX.Element} The context provider wrapping its children.
 */
export function LocaleProvider({ initialLocale, children }: LocaleProviderProps) {
  const dispatch = useAppDispatch()
  const cmsDictionaries = useCmsDictionaries()

  const locale = useSyncExternalStore(
    subscribeToLocale,
    () => getLocaleSnapshot(initialLocale),
    () => initialLocale,
  )

  const setLocale = useCallback((next: Locale) => {
    setLocaleCookie(next)
    dispatch(setLocaleState(next))
    document.title = cmsDictionaries[next].meta.title
  }, [cmsDictionaries, dispatch])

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