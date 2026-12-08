import { type Locale } from '@/lib/content'
import type { AdminTab } from '../../../../../types'

/**
 * AdminEditorHeaderProps interface defines the props for the AdminEditorHeader component.
 * @property {string} userEmail - The authenticated admin user's email.
 * @property {AdminTab} activeTab - The currently active tab (e.g., inbox or editor).
 * @property {number} unreadCount - Number of unread messages shown as a badge.
 * @property {Locale} activeLocale - The locale currently being edited.
 * @property {(tab: AdminTab) => void} onTabChange - Callback fired when the active tab changes.
 * @property {(locale: Locale) => void} onLocaleChange - Callback fired when the active locale changes.
 * @property {() => Promise<void>} onLogout - Callback that signs the current admin out.
 */
export interface AdminEditorHeaderProps {
  userEmail: string
  activeTab: AdminTab
  unreadCount: number
  activeLocale: Locale
  onTabChange: (tab: AdminTab) => void
  onLocaleChange: (locale: Locale) => void
  onLogout: () => Promise<void>
}