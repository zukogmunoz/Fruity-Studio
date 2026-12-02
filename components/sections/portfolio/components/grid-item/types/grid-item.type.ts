import type { PortfolioCategory, PortfolioItem } from '@/lib/content'

export type { PortfolioCategory, PortfolioItem }

/**
 * Represents the properties for a grid item in the portfolio section.
 * @property {PortfolioItem} item - The portfolio item to be displayed in the grid.
 * @property {() => void} onClick - Callback function invoked when the grid item is clicked.
 * @property {string} viewLabel - The label for the view button associated with the grid item.
 * @property {string} categoryLabel - The label for the category associated with the grid item.
 */
export interface GridItemProps {
  item: PortfolioItem
  onClick: () => void
  viewLabel: string
  categoryLabel: string
}