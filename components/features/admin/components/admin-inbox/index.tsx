'use client'

import { Skeleton } from '@/components/ui'
import {
  ADMIN_INBOX_ERROR_CLASSES,
  ADMIN_INBOX_ERROR_TEXT,
  ADMIN_INBOX_LIST_CLASSES,
  ADMIN_INBOX_LOADING_CLASSES,
  ADMIN_INBOX_LOADING_TEXT,
} from './constants'
import { AdminInboxEmpty, AdminInboxMessage } from './components'
import type { AdminInboxProps } from './types'

/**
 * AdminInbox component renders the list of contact messages for the admin panel.
 *
 * Presentational only: the data comes from `useAdminInbox`, mounted by the
 * admin editor so the unread badge updates even on other tabs. Renders a
 * loading skeleton, an error alert, an empty state, or the message list.
 *
 * @component
 * @param {AdminInboxProps} props - The component props.
 * @returns {JSX.Element} The rendered inbox list or empty state.
 */
export function AdminInbox({ messages, selectedId, toggleMessage, loading, error }: AdminInboxProps) {

  if (loading) {
    return (
      <div aria-busy="true" className={ADMIN_INBOX_LOADING_CLASSES}>
        <span className="sr-only">{ADMIN_INBOX_LOADING_TEXT}</span>
        {[0, 1, 2].map((index) => (
          <Skeleton key={index} className="h-16 w-full rounded-2xl" />
        ))}
      </div>
    )
  }

  if (error) {
    return (
      <div role="alert" className={ADMIN_INBOX_ERROR_CLASSES}>
        {ADMIN_INBOX_ERROR_TEXT}
      </div>
    )
  }

  if (messages.length === 0) {
    return <AdminInboxEmpty />
  }

  return (
    <div className={ADMIN_INBOX_LIST_CLASSES}>
      {messages.map((msg) => (
        <AdminInboxMessage
          key={msg.id}
          message={msg}
          isOpen={selectedId === msg.id}
          onToggle={() => toggleMessage(msg)}
        />
      ))}
    </div>
  )
}