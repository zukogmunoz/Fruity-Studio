import {
  ADMIN_INBOX_EMPTY_CLASSES,
  ADMIN_INBOX_EMPTY_TEXT,
} from '../constants'

/**
 * AdminInboxEmpty component renders the empty state shown when there are no messages in the inbox.
 * @component
 * @returns {JSX.Element} The rendered empty-state message.
 */
export function AdminInboxEmpty() {
  return (
    <div className={ADMIN_INBOX_EMPTY_CLASSES}>{ADMIN_INBOX_EMPTY_TEXT}</div>
  )
}