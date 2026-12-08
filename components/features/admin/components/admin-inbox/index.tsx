'use client'

import { useAdminInbox } from '../../hooks'
import { ADMIN_INBOX_LIST_CLASSES } from './constants'
import { AdminInboxEmpty, AdminInboxMessage } from './components'
import type { AdminInboxProps } from './types'

/**
 * AdminInbox component renders the list of contact messages for the admin panel.
 *
 * Uses `useAdminInbox` to fetch messages and track the selected one, renders
 * an empty state when there are no messages, and notifies unread count changes
 * through `onUnreadCountChange`.
 *
 * @component
 * @param {AdminInboxProps} props - The component props.
 * @returns {JSX.Element} The rendered inbox list or empty state.
 */
export function AdminInbox({ onUnreadCountChange }: AdminInboxProps) {
  const { messages, selectedId, toggleMessage } =
    useAdminInbox(onUnreadCountChange)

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