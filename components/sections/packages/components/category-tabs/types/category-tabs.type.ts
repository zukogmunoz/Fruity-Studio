import type { PackageCategory } from '../../../types'

/**
 * CategoryTabsProps interface defines the props for the CategoryTabs component.
 * @property {readonly PackageCategory[]} categories - The list of categories to render as tabs.
 * @property {PackageCategory} activeCategory - The currently selected category.
 * @property {Record<PackageCategory, string>} labels - Localized display labels keyed by category.
 * @property {string} groupLabel - Accessible label for the tab group.
 * @property {(category: PackageCategory) => void} onSelect - Callback fired when a tab is selected.
 */
export interface CategoryTabsProps {
  categories: readonly PackageCategory[]
  activeCategory: PackageCategory
  labels: Record<PackageCategory, string>
  groupLabel: string
  onSelect: (category: PackageCategory) => void
}
