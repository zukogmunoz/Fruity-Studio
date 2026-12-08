import { ADMIN_INBOX_TRIGGER_CLASSES } from '../constants'
import { formatSubmittedAt, getMessageCardClasses } from '../utils'
import type { AdminInboxMessageProps } from '../types'
import { AdminInboxMessageHeader } from './admin-inbox-message-header'
import { AdminInboxMessageDetails } from './admin-inbox-message-details'

export function AdminInboxMessage({
  message,
  isOpen,
  onToggle,
}: AdminInboxMessageProps) {
  const isUnread = !message.read
  const dateLabel = formatSubmittedAt(message.lastSubmittedAt)

  return (
    <div className={getMessageCardClasses(isUnread)}>
      <button
        type="button"
        onClick={onToggle}
        className={ADMIN_INBOX_TRIGGER_CLASSES}
      >
        <AdminInboxMessageHeader
          message={message}
          isUnread={isUnread}
          dateLabel={dateLabel}
        />
      </button>

      {isOpen && <AdminInboxMessageDetails message={message} />}
    </div>
  )
}