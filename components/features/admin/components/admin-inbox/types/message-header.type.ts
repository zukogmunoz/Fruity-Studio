import type { ContactMessage } from '../../../types'

/**
 * AdminInboxMessageHeaderProps interface defines the props for the AdminInboxMessageHeader component.
 * @property {ContactMessageProps} message - The contact message data.
 * @property {boolean} isUnread - Whether the message is unread.
 * @property {string} dateLabel - Formatted date label shown in the header.
 */
export interface AdminInboxMessageHeaderProps {
  message: ContactMessage
  isUnread: boolean
  dateLabel: string
}
