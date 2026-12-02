import { Filter } from "../../../types/filter.type"
import { PortfolioCategory } from "../../grid-item/types/grid-item.type"

/** * Represents the properties for a filter bar in the portfolio section.
 * @property {Filter[]} filters - An array of available filter options.
 * @property {Filter} activeFilter - The currently active filter option.
 * @property {(category: Filter) => void} onSelect - Callback function invoked when a filter option is selected.
 * @property {string} filterLabel - The label for the filter section.
 * @property {string} allLabel - The label for the "all" filter option.
 * @property {Record<PortfolioCategory, string>} categories - A mapping of PortfolioCategory to their display labels.
 */
export interface FilterBarProps {
  filters: Filter[]
  activeFilter: Filter
  onSelect: (category: Filter) => void
  filterLabel: string
  allLabel: string
  categories: Record<PortfolioCategory, string>
}