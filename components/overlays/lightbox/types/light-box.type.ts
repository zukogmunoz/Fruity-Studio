import type { PortfolioItem } from '@/lib/content'

export type { PortfolioItem }

/** * Props for the Lightbox component.
 * @interface LightboxProps
 * @property {PortfolioItem | null} item - The portfolio item to display in the lightbox. Can be null if no item is selected.
 * @property {() => void} onClose - Callback function to handle the close action of the lightbox.
 * @property {string} closeLabel - Label for the close button, used for accessibility purposes.
 * @property {string} categoryLabel - Label for the category of the portfolio item, used for display purposes.
 */
export interface LightboxProps {
  item: PortfolioItem | null
  onClose: () => void
  closeLabel: string
  categoryLabel: string
  previousLabel: string
  nextLabel: string
}