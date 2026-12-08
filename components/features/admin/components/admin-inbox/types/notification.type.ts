/**
 * AdminInboxProps interface defines the props for the AdminInbox component.
 * @property {(count: number) => void} onUnreadCountChange - Callback fired when the unread message count changes.
 */
export interface AdminInboxProps {
  onUnreadCountChange: (count: number) => void
}