import {
  ADMIN_INBOX_CARD_BASE_CLASSES,
  ADMIN_INBOX_CARD_READ_CLASSES,
  ADMIN_INBOX_CARD_UNREAD_CLASSES,
} from '../constants'

/**
 * Returns the composed class names for a message card based on its read state.
 * @param {boolean} isUnread - Whether the message is unread.
 * @returns {string} The base card classes combined with the read or unread variant.
 */
export function getMessageCardClasses(isUnread: boolean) {
  return `${ADMIN_INBOX_CARD_BASE_CLASSES} ${
    isUnread ? ADMIN_INBOX_CARD_UNREAD_CLASSES : ADMIN_INBOX_CARD_READ_CLASSES
  }`
}