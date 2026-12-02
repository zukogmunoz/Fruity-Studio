import type { Dispatch, ReactNode, SetStateAction } from 'react'
import type { Dictionary, Locale } from '@/lib/content'

/**
 * LocaleContextValue interface defines the value exposed by the locale context.
 * @property {Locale} locale - The current active locale.
 * @property {(locale: Locale) => void} setLocale - Updates the active locale.
 * @property {Dictionary} t - The dictionary for the current locale.
 */
export interface LocaleContextValue {
  locale: Locale
  setLocale: (locale: Locale) => void
  t: Dictionary
}

/**
 * LocaleProviderProps interface defines the props for the LocaleProvider component.
 * @property {Locale} initialLocale - The locale used on first render (typically from the server).
 * @property {ReactNode} children - The subtree that consumes the locale context.
 */
export interface LocaleProviderProps {
  initialLocale: Locale
  children: ReactNode
}

/**
 * LocaleStateSetter type represents the state setter for the active locale.
 */
export type LocaleStateSetter = Dispatch<SetStateAction<Locale>>