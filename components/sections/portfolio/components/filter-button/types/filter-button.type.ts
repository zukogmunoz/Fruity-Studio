import { Filter } from "../../../types/filter.type"

/**
 * Represents the properties for a filter button in the portfolio section.
 * @property {Filter} category - The filter category associated with the button.
 * @property {boolean} isActive - Indicates whether the filter button is currently active.
 * @property {(category: Filter) => void} onSelect - Callback function invoked when the filter button is selected.
 * @property {string} label - The text label displayed on the filter button.
 */
export interface FilterButtonProps {
  category: Filter
  isActive: boolean
  onSelect: (category: Filter) => void
  label: string
}