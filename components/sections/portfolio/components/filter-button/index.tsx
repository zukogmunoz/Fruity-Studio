import {
  PORTFOLIO_FILTER_BUTTON_ACTIVE_CLASSES,
  PORTFOLIO_FILTER_BUTTON_BASE_CLASSES,
  PORTFOLIO_FILTER_BUTTON_INACTIVE_CLASSES,
} from '../../constants'
import { getFilterButtonClasses } from '../../utils'
import type { FilterButtonProps } from './types'

/**
 * Renders a filter button for the portfolio component.
 * @param {FilterButtonProps} props - The properties for the filter button.
 * @returns {JSX.Element} A button element that can be used to filter portfolio items.
 */
export function FilterButton({
  category,
  isActive,
  onSelect,
  label,
}: FilterButtonProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(category)}
      aria-pressed={isActive}
      className={getFilterButtonClasses(
        isActive,
        PORTFOLIO_FILTER_BUTTON_BASE_CLASSES,
        PORTFOLIO_FILTER_BUTTON_ACTIVE_CLASSES,
        PORTFOLIO_FILTER_BUTTON_INACTIVE_CLASSES,
      )}
    >
      {label}
    </button>
  )
}