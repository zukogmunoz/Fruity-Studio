import {
  ADMIN_BADGE_CLASSES,
  ADMIN_TAB_WITH_BADGE_CLASSES,
} from '../constants'
import type { AdminTabButtonProps } from '../types'
import { getTabButtonClasses } from '../utils'

/**
 * AdminTabButton component renders a pill-style tab button, optionally showing
 * an unread count badge.
 *
 * The button reflects its active state via `aria-pressed` and applies the badge
 * layout classes only when `unreadCount` is provided.
 *
 * @component
 * @param {AdminTabButtonProps} props - The component props.
 * @returns {JSX.Element} The rendered tab button.
 */
export function AdminTabButton({
  tab,
  activeTab,
  label,
  unreadCount,
  onSelect,
}: AdminTabButtonProps) {
  const isActive = activeTab === tab
  const hasBadge = typeof unreadCount === 'number'
  const className = hasBadge
    ? `${getTabButtonClasses(isActive)} ${ADMIN_TAB_WITH_BADGE_CLASSES}`
    : getTabButtonClasses(isActive)

  return (
    <button
      type="button"
      onClick={() => onSelect(tab)}
      className={className}
      aria-pressed={isActive}
    >
      {label}
      {hasBadge && unreadCount > 0 && (
        <span className={ADMIN_BADGE_CLASSES}>{unreadCount}</span>
      )}
    </button>
  )
}