import { PORTFOLIO_FILTER_BAR_CLASSES } from '../../constants'
import type { FilterBarProps } from './types'
import { FilterButton } from '../filter-button'

/** * Renders a filter bar for the portfolio component.
 * @param {FilterBarProps} props - The properties for the filter bar.
 * @returns {JSX.Element} A div element containing filter buttons for the portfolio items.
 * @props {string[]} props.filters - An array of filter categories to display as buttons.
 * @props {string} props.activeFilter - The currently active filter category.
 * @props {function} props.onSelect - A callback function to handle filter selection.
 * @props {string} props.filterLabel - An accessible label for the filter bar.
 * @props {string} props.allLabel - The label for the 'all' filter button.
 * @props {Record<string, string>} props.categories - A mapping of category keys to their display labels.
 */
export function PortfolioFilterBar({
  filters,
  activeFilter,
  onSelect,
  filterLabel,
  allLabel,
  categories,
}: FilterBarProps) {
  return (
    <div className={PORTFOLIO_FILTER_BAR_CLASSES} role="group" aria-label={filterLabel}>
      {filters.map((cat) => (
        <FilterButton
          key={cat}
          category={cat}
          isActive={activeFilter === cat}
          onSelect={onSelect}
          label={cat === 'all' ? allLabel : categories[cat]}
        />
      ))}
    </div>
  )
}