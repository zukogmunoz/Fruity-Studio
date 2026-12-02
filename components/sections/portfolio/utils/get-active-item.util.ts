import type { PortfolioItem } from '@/lib/content'

/**
 * Retrieves the active portfolio item based on the provided active ID.
 * @param {PortfolioItem[]} portfolio - An array of portfolio items to search through.
 * @param {string | null} activeId - The ID of the active portfolio item. If null, no item is considered active.
 * @returns {PortfolioItem | null} - The active portfolio item if found; otherwise, null.
 */
export function getActiveItem(
  portfolio: PortfolioItem[],
  activeId: string | null,
): PortfolioItem | null {
  if (!activeId) return null
  return portfolio.find((item) => item.id === activeId) ?? null
}
