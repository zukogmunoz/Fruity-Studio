import {
  PACKAGES_TAB_BAR_CLASSES,
  PACKAGES_TAB_BUTTON_ACTIVE_CLASSES,
  PACKAGES_TAB_BUTTON_BASE_CLASSES,
  PACKAGES_TAB_BUTTON_INACTIVE_CLASSES,
} from '../../constants'
import { CategoryTabsProps } from './types'

/**
 * CategoryTabs component renders a group of toggle buttons for filtering packages by category.
 *
 * Each tab exposes `aria-pressed` to reflect the active state, and the group is labeled
 * for accessibility via `groupLabel`.
 *
 * @component
 * @param {CategoryTabsProps} props - The component props.
 * @returns {JSX.Element} The rendered category tab group.
 */
export function CategoryTabs({
  categories,
  activeCategory,
  labels,
  groupLabel,
  onSelect,
}: CategoryTabsProps) {
  return (
    <div role="group" aria-label={groupLabel} className={PACKAGES_TAB_BAR_CLASSES}>
      {categories.map((cat) => {
        const isActive = cat === activeCategory
        return (
          <button
            key={cat}
            type="button"
            aria-pressed={isActive}
            onClick={() => onSelect(cat)}
            className={`${PACKAGES_TAB_BUTTON_BASE_CLASSES} ${
              isActive
                ? PACKAGES_TAB_BUTTON_ACTIVE_CLASSES
                : PACKAGES_TAB_BUTTON_INACTIVE_CLASSES
            }`}
          >
            {labels[cat]}
          </button>
        )
      })}
    </div>
  )
}
