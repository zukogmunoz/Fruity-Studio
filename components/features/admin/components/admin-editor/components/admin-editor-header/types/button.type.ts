import { Locale } from "@/lib/content"

/**
 * AdminLocaleButtonProps interface defines the props for the AdminLocaleButton component.
 * @property {Locale} locale - The locale this button represents.
 * @property {Locale} activeLocale - The currently active locale.
 * @property {(locale: Locale) => void} onSelect - Callback fired when the locale is selected.
 */
export interface AdminLocaleButtonProps {
  locale: Locale
  activeLocale: Locale
  onSelect: (locale: Locale) => void
}