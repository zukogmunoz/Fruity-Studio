import { Timestamp } from 'firebase/firestore'

/**
 * ContactMessageProps interface defines a contact form submission stored in Firestore.
 * @property {string} id - Document id.
 * @property {string} nombre - Sender's name.
 * @property {string} email - Sender's email address.
 * @property {string} whatsapp - Sender's WhatsApp number.
 * @property {string} servicio - Selected service.
 * @property {string} [paquete] - Optional selected package.
 * @property {string} mensaje - Message body.
 * @property {boolean} [read] - Whether the message has been read by an admin.
 * @property {Timestamp} [lastSubmittedAt] - Firestore timestamp of the last submission.
 */
export interface ContactMessageProps {
  id: string
  nombre: string
  email: string
  whatsapp: string
  servicio: string
  paquete?: string
  mensaje: string
  read?: boolean
  lastSubmittedAt?: Timestamp
}