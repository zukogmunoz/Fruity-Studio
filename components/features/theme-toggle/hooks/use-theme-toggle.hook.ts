'use client'

import { useCallback, useSyncExternalStore } from 'react'
import { setThemeState, useAppDispatch } from '@/lib/store'
import { THEME_STORAGE_KEY, THEME_VALUES } from '../constants'
import type { Theme } from '../types'
import {
  getServerThemeSnapshot,
  getThemeSnapshot,
  subscribeToTheme,
} from '../utils'

/**
 * Hook that reads, updates, and toggles the active UI theme,
 * keeping DOM attributes, `localStorage`, and Redux state in sync.
 */
export function useThemeToggle() {
  const dispatch = useAppDispatch()
  const theme = useSyncExternalStore(
    subscribeToTheme,
    getThemeSnapshot,
    getServerThemeSnapshot,
  )

  const setTheme = useCallback(
    (nextTheme: Theme) => {
      document.documentElement.dataset.theme = nextTheme
      document.documentElement.style.colorScheme = nextTheme
      localStorage.setItem(THEME_STORAGE_KEY, nextTheme)
      dispatch(setThemeState(nextTheme))
    },
    [dispatch],
  )

  const toggleTheme = useCallback(() => {
    setTheme(
      theme === THEME_VALUES.LIGHT ? THEME_VALUES.DARK : THEME_VALUES.LIGHT,
    )
  }, [setTheme, theme])

  return { theme, setTheme, toggleTheme }
}
