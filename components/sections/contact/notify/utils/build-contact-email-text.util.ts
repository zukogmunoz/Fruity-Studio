import type { ContactNotifyPayloadProps } from '../types'

/**
 * Formats a plain-text email body from a contact form submission.
 *
 * Missing values fall back to `-`, except `paquete`, which falls back to
 * `'Ninguno'`. Fields are rendered as `Label: value` lines, followed by a
 * blank line and the message body.
 *
 * @param {ContactNotifyPayloadProps} body - The contact form payload.
 * @returns {string} The formatted plain-text email body.
 */
export function buildContactEmailText(body: ContactNotifyPayloadProps): string {
  return [
    `Nombre: ${body.nombre ?? '-'}`,
    `Email: ${body.email ?? '-'}`,
    `WhatsApp: ${body.whatsapp ?? '-'}`,
    `Servicio: ${body.servicio ?? '-'}`,
    `Paquete: ${body.paquete || 'Ninguno'}`,
    '',
    'Mensaje:',
    body.mensaje ?? '',
  ].join('\n')
}
