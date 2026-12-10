import type { PortfolioItem } from '@/lib/content'

/**
 * Props for the Caption component.
 * @interface CaptionProps
 * @property {PortfolioItem} item - The portfolio item whose title, year, and description are shown.
 * @property {string} categoryLabel - Localized category label shown in the badge.
 */
export interface CaptionProps {
  item: PortfolioItem
  categoryLabel: string
}
