'use client'

import { Moon, Sun } from 'lucide-react'
import { useThemeToggle } from './hooks/use-theme-toggle.hook'
import { THEME_TOGGLE_CLASSES } from './constants/theme-toggle.constant'

/**
 * ThemeToggleButton component renders a button that toggles between light and dark themes.
 *
 * The icon and accessible labels reflect the current theme, and the button exposes
 * `aria-pressed` for its toggle state. When `hidden` is `true`, the button is not rendered.
 *
 * @component
 * @param {Object} props - The component props.
 * @param {boolean} [props.hidden=false] - Whether to hide the button.
 * @returns {JSX.Element} The rendered theme toggle button.
 */
export function ThemeToggleButton({ hidden = false }: { hidden?: boolean }) {
  const { theme, toggleTheme } = useThemeToggle()
  const isDark = theme === 'dark'

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className={hidden ? 'hidden' : THEME_TOGGLE_CLASSES}
      aria-label={isDark ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro'}
      aria-pressed={isDark}
      title={isDark ? 'Tema claro' : 'Tema oscuro'}
    >
      {isDark ? <Sun className="size-5" aria-hidden /> : <Moon className="size-5" aria-hidden />}
    </button>
  )
}
