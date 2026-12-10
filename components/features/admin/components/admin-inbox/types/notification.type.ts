import type { ContactMessage } from '../../../types'

/**
 * AdminInboxProps interface defines the props for the AdminInbox component.
 * The inbox data comes from `useAdminInbox`, which the admin editor mounts
 * at its own level so the unread badge stays up to date on every tab.
 * @property {ContactMessage[]} messages - Contact submissions, newest first.
 * @property {string | null} selectedId - Id of the currently expanded message.
 * @property {(msg: ContactMessage) => Promise<void>} toggleMessage - Expands a message and marks it as read.
 * @property {boolean} loading - Whether the first snapshot is still arriving.
 * @property {string | null} error - User-facing error message, or null when healthy.
 */
export interface AdminInboxProps {
  messages: ContactMessage[]
  selectedId: string | null
  toggleMessage: (msg: ContactMessage) => Promise<void>
  loading: boolean
  error: string | null
}
