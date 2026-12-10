import type { PortfolioItem } from '@/lib/content'

export type { PortfolioItem }

/**
 * Props for the Figure component.
 * @interface FigureProps
 * @property {PortfolioItem} item - The portfolio item to be displayed in the lightbox.
 * @property {string} categoryLabel - The label for the category of the portfolio item.
 */
export interface FigureProps {
  item: PortfolioItem
  categoryLabel: string
  previousLabel: string
  nextLabel: string
}
