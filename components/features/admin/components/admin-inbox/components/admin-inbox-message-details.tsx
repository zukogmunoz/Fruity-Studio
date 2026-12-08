import {
  ADMIN_INBOX_DETAILS_CLASSES,
  ADMIN_INBOX_DETAILS_LABEL_CLASSES,
  ADMIN_INBOX_MESSAGE_BODY_CLASSES,
  ADMIN_INBOX_PACKAGE_LABEL,
  ADMIN_INBOX_WHATSAPP_LABEL,
} from '../constants'
import type { AdminInboxMessageDetailsProps } from '../types'

/**
 * AdminInboxMessageDetails component renders the expanded details of an inbox message,
 * including the WhatsApp number, optional package, and message body.
 * @component
 * @param {AdminInboxMessageDetailsProps} props - The component props.
 * @returns {JSX.Element} The rendered message details.
 */
export function AdminInboxMessageDetails({
  message,
}: AdminInboxMessageDetailsProps) {
  return (
    <div className={ADMIN_INBOX_DETAILS_CLASSES}>
      <p>
        <span className={ADMIN_INBOX_DETAILS_LABEL_CLASSES}>
          {ADMIN_INBOX_WHATSAPP_LABEL}:
        </span>{' '}
        {message.whatsapp}
      </p>
      {message.paquete && (
        <p>
          <span className={ADMIN_INBOX_DETAILS_LABEL_CLASSES}>
            {ADMIN_INBOX_PACKAGE_LABEL}:
          </span>{' '}
          {message.paquete}
        </p>
      )}
      <p className={ADMIN_INBOX_MESSAGE_BODY_CLASSES}>{message.mensaje}</p>
    </div>
  )
}