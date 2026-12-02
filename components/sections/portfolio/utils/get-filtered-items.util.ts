import type { PortfolioItem } from '@/lib/content'
import type { Filter } from '../types'

/**
 * Filters a portfolio collection based on the given filter.
 * If the filter is 'all', returns the full portfolio; otherwise,
 * returns only the items whose category matches the filter.
 * @param {PortfolioItem[]} portfolio - The array of portfolio items to filter.
 * @param {Filter} filter - The category filter to apply, or 'all' to return everything.
 * @returns {PortfolioItem[]} The filtered array of portfolio items.
 */
export function getFilteredItems(
  portfolio: PortfolioItem[],
  filter: Filter,
): PortfolioItem[] {
  return filter === 'all'
    ? portfolio
    : portfolio.filter((item) => item.category === filter)
}