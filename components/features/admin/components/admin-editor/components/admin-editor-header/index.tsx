'use client'

import { locales } from '@/lib/content'
import {
  ADMIN_HEADER_ACTIONS_CLASSES,
  ADMIN_HEADER_CLASSES,
  ADMIN_HEADER_TITLE,
  ADMIN_LOGOUT_CLASSES,
  ADMIN_LOGOUT_LABEL,
  ADMIN_TAB_CONTENT_LABEL,
  ADMIN_TAB_INBOX_LABEL,
} from './constants'
import {
  AdminEditorTitle,
  AdminLocaleButton,
  AdminTabButton,
} from './components'
import type { AdminEditorHeaderProps } from './types'

export function AdminEditorHeader({
  userEmail,
  activeTab,
  unreadCount,
  activeLocale,
  onTabChange,
  onLocaleChange,
  onLogout,
}: AdminEditorHeaderProps) {
  return (
    <header className={ADMIN_HEADER_CLASSES}>
      <AdminEditorTitle title={ADMIN_HEADER_TITLE} userEmail={userEmail} />

      <div className={ADMIN_HEADER_ACTIONS_CLASSES}>
        <AdminTabButton
          tab="content"
          activeTab={activeTab}
          label={ADMIN_TAB_CONTENT_LABEL}
          onSelect={onTabChange}
        />
        <AdminTabButton
          tab="inbox"
          activeTab={activeTab}
          label={ADMIN_TAB_INBOX_LABEL}
          unreadCount={unreadCount}
          onSelect={onTabChange}
        />
        {locales.map((loc) => (
          <AdminLocaleButton
            key={loc}
            locale={loc}
            activeLocale={activeLocale}
            onSelect={onLocaleChange}
          />
        ))}
        <button
          type="button"
          onClick={onLogout}
          className={ADMIN_LOGOUT_CLASSES}
        >
          {ADMIN_LOGOUT_LABEL}
        </button>
      </div>
    </header>
  )
}