/**
 * ContactNotifyPayload interface defines the payload accepted by `POST /api/contact/notify`.
 * Fields are optional because the body comes from an untrusted request.
 * @property {string} [nombre] - Sender's name.
 * @property {string} [email] - Sender's email address.
 * @property {string} [whatsapp] - Sender's WhatsApp number.
 * @property {string} [servicio] - Selected service.
 * @property {string} [paquete] - Optional selected package.
 * @property {string} [mensaje] - Message body.
 */
export interface ContactNotifyPayloadProps {
  nombre?: string
  email?: string
  whatsapp?: string
  servicio?: string
  paquete?: string
  mensaje?: string
}

/**
 * ContactNotifyResult type defines the result of attempting to email the studio
 * about a contact submission.
 *
 * `skipped` means Resend is not configured and nothing was sent.
 * @typedef {{ ok: true; skipped?: true } | { ok: false; error: string }} ContactNotifyResult
 */
export type ContactNotifyResultProps =
  | { ok: true; skipped?: true }
  | { ok: false; error: string }