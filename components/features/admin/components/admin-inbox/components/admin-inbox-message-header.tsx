import {
  ADMIN_INBOX_DATE_CLASSES,
  ADMIN_INBOX_HEADER_INFO_CLASSES,
  ADMIN_INBOX_META_CLASSES,
  ADMIN_INBOX_NAME_CLASSES,
  ADMIN_INBOX_UNREAD_DOT_CLASSES,
  ADMIN_INBOX_UNREAD_LABEL,
} from '../constants'
import type { AdminInboxMessageHeaderProps } from '../types'

/**
 * AdminInboxMessageHeader component renders the header row of an inbox message,
 * showing an unread dot, sender name, email and service metadata, and the date label.
 * @component
 * @param {AdminInboxMessageHeaderProps} props - The component props.
 * @returns {JSX.Element} The rendered message header.
 */
export function AdminInboxMessageHeader({
  message,
  isUnread,
  dateLabel,
}: AdminInboxMessageHeaderProps) {
  return (
    <>
      <div className={ADMIN_INBOX_HEADER_INFO_CLASSES}>
        {isUnread && (
          <span
            className={ADMIN_INBOX_UNREAD_DOT_CLASSES}
            aria-label={ADMIN_INBOX_UNREAD_LABEL}
          />
        )}
        <div>
          <p className={ADMIN_INBOX_NAME_CLASSES}>{message.nombre}</p>
          <p className={ADMIN_INBOX_META_CLASSES}>
            {message.email} · {message.servicio}
          </p>
        </div>
      </div>
      <span className={ADMIN_INBOX_DATE_CLASSES}>{dateLabel}</span>
    </>
  )
}