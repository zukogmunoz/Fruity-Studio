import { STUDIO_EMAIL } from '../constants'
import type { ContactNotifyPayloadProps, ResendEmailBodyProps } from '../types'
import { buildContactEmailText } from './build-contact-email-text.util'

/**
 * Builds the Resend email body for a contact form submission notification.
 * Pure: it only maps the payload (plus the resolved sender address) into the
 * shape the Resend API expects; sending happens in the notification service.
 *
 * @param {ContactNotifyPayloadProps} payload - The validated contact payload.
 * @param {string} fromEmail - Sender address (`Name <address@example.com>`).
 * @returns {ResendEmailBodyProps} The email body ready to POST to Resend.
 */
export function buildResendEmail(
  payload: ContactNotifyPayloadProps,
  fromEmail: string,
): ResendEmailBodyProps {
  return {
    from: fromEmail,
    to: [STUDIO_EMAIL],
    reply_to: payload.email,
    subject: `Nuevo mensaje web de ${payload.nombre ?? 'Cliente'}`,
    text: buildContactEmailText(payload),
  }
}
