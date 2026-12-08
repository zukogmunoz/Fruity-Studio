import { getLocaleButtonClasses } from '../utils'
import type { AdminLocaleButtonProps } from '../types'

/**
 * AdminLocaleButton component renders a pill-style button for switching the active locale.
 *
 * The button reflects its active state via `aria-pressed` and applies the
 * locale pill classes based on whether it matches `activeLocale`.
 *
 * @component
 * @param {AdminLocaleButtonProps} props - The component props.
 * @returns {JSX.Element} The rendered locale button.
 */
export function AdminLocaleButton({
  locale,
  activeLocale,
  onSelect,
}: AdminLocaleButtonProps) {
  const isActive = activeLocale === locale
  return (
    <button
      type="button"
      onClick={() => onSelect(locale)}
      className={getLocaleButtonClasses(isActive)}
      aria-pressed={isActive}
    >
      {locale}
    </button>
  )
}