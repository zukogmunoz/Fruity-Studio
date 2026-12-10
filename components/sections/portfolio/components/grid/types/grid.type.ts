import { PortfolioCategory, PortfolioItem } from "../../grid-item/types/grid-item.type"

/**
 * Represents the properties for the portfolio grid component.
 * @property {PortfolioItem[]} items - An array of portfolio items to be displayed in the grid.
 * @property {(id: string) => void} onItemClick - Callback function invoked when a portfolio item is clicked, receiving the item's ID as an argument.
 * @property {(title: string) => string} viewLabel - Function that generates a label for the view button based on the item's title.
 * @property {Record<PortfolioCategory, string>} categories - A record mapping each PortfolioCategory to its corresponding display label.
 * @property {string} emptyLabel - Message shown when the (filtered) grid has no items.
 */
export interface GridProps {
  items: PortfolioItem[]
  onItemClick: (id: string) => void
  viewLabel: (title: string) => string
  categories: Record<PortfolioCategory, string>
  emptyLabel: string
}
