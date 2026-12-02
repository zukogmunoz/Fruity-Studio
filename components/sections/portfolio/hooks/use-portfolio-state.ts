'use client'

import { useCallback, useMemo, useState } from 'react'
import { getPortfolio } from '@/lib/content'
import { useLocale } from '@/lib/i18n'
import { getActiveItem, getFilteredItems } from '../utils'
import type { Filter } from '../types'

/**
 * Custom hook to manage the state of the portfolio component.
 * It handles filtering, active item selection, and provides necessary callbacks.
 * @returns {object} An object containing the current filter, active item, filtered items, and callback functions.
 */
export function usePortfolioState() {
  const { locale, t } = useLocale()
  const [filter, setFilter] = useState<Filter>('all')
  const [activeId, setActiveId] = useState<string | null>(null)

  const portfolio = useMemo(() => getPortfolio(locale), [locale])
  const items = useMemo(() => getFilteredItems(portfolio, filter), [portfolio, filter])
  const active = useMemo(() => getActiveItem(portfolio, activeId), [portfolio, activeId])

  const openLightbox = useCallback((id: string) => setActiveId(id), [])
  const closeLightbox = useCallback(() => setActiveId(null), [])

  return {
    copy: t.portfolio,
    filter,
    setFilter,
    items,
    active,
    openLightbox,
    closeLightbox,
  }
}