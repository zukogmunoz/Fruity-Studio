import { PortfolioCategory } from "../components/grid-item/types/grid-item.type";

/**
 * Represents a filter option for portfolio items.
 * It can be either 'all' to show all items or a specific PortfolioCategory.
 */
export type Filter = 'all' | PortfolioCategory
