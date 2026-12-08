import { AdminTab } from "@/components/features/admin/types"

/**
 * AdminTabButtonProps interface defines the props for the AdminTabButton component.
 * @property {AdminTab} tab - The tab this button represents.
 * @property {AdminTab} activeTab - The currently active tab.
 * @property {string} label - The button label.
 * @property {number} [unreadCount] - Optional unread count shown as a badge.
 * @property {(tab: AdminTab) => void} onSelect - Callback fired when the tab is selected.
 */
export interface AdminTabButtonProps {
  tab: AdminTab
  activeTab: AdminTab
  label: string
  unreadCount?: number
  onSelect: (tab: AdminTab) => void
}