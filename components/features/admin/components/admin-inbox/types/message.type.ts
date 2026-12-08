import { ContactMessageProps } from "./admin-inbox.type"

/**
 * AdminInboxMessageProps interface defines the props for the AdminInboxMessage component.
 * @property {ContactMessageProps} message - The contact message to display.
 * @property {boolean} isOpen - Whether the message detail is expanded.
 * @property {() => void} onToggle - Callback fired when the message is toggled open/closed.
 */
export interface AdminInboxMessageProps {
  message: ContactMessageProps
  isOpen: boolean
  onToggle: () => void
}