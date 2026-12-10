/**
 * ContactNotifyPayload interface defines the payload accepted by `POST /api/contact/notify`.
 * Fields are optional because the body comes from an untrusted request.
 * @property {string} [nombre] - Sender's name.
 * @property {string} [email] - Sender's email address.
 * @property {string} [whatsapp] - Sender's WhatsApp number.
 * @property {string} [servicio] - Selected service.
 * @property {string} [paquete] - Optional selected package.
 * @property {string} [mensaje] - Message body.
 * @property {string} [website] - Honeypot field: must stay empty; a filled value means a bot.
 */
export interface ContactNotifyPayloadProps {
  nombre?: string
  email?: string
  whatsapp?: string
  servicio?: string
  paquete?: string
  mensaje?: string
  website?: string
}

/**
 * SendContactNotificationResultProps type defines the outcome of attempting to
 * email the studio about a contact submission.
 *
 * `'sent'` means Resend accepted the email. `'not-configured'` means the
 * server-only `RESEND_API_KEY` env var is missing and nothing was sent (the
 * misconfiguration is already logged by the sending service). Delivery
 * failures are not represented here: they throw a normalized `AppError` from
 * `lib/http` instead.
 * @typedef {'sent' | 'not-configured'} SendContactNotificationResultProps
 */
export type SendContactNotificationResultProps = 'sent' | 'not-configured'