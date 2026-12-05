'use client'

import { Moon, Sun } from 'lucide-react'
import { useThemeToggle } from './hooks'
import {
  THEME_HIDDEN_CLASS,
  THEME_ICON_CLASSES,
  THEME_LABELS,
  THEME_TOGGLE_CLASSES,
  THEME_VALUES,
} from './constants'

/**
 * ThemeToggleButton component renders a button that toggles between light and dark themes.
 *
 * The icon and accessible labels reflect the current theme, and the button exposes
 * `aria-pressed` for its toggle state. When `hidden` is `true`, the button is hidden.
 *
 * @component
 * @param {Object} props - The component props.
 * @param {boolean} [props.hidden=false] - Whether to hide the button.
 * @returns {JSX.Element} The rendered theme toggle button.
 */
export function ThemeToggleButton({ hidden = false }: { hidden?: boolean }) {
  const { theme, toggleTheme } = useThemeToggle()
  const isDark = theme === THEME_VALUES.DARK

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className={hidden ? THEME_HIDDEN_CLASS : THEME_TOGGLE_CLASSES}
      aria-label={isDark ? THEME_LABELS.toLightAria : THEME_LABELS.toDarkAria}
      aria-pressed={isDark}
      title={isDark ? THEME_LABELS.toLightTitle : THEME_LABELS.toDarkTitle}
    >
      {isDark ? (
        <Sun className={THEME_ICON_CLASSES} aria-hidden />
      ) : (
        <Moon className={THEME_ICON_CLASSES} aria-hidden />
      )}
    </button>
  )
}
