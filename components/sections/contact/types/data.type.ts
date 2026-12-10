/** * Represents the data structure for contact form submission.
 * @property {string} nombre - The name of the contact.
 * @property {string} email - The email address of the contact.
 * @property {string} whatsapp - The WhatsApp number of the contact.
 * @property {string} servicio - The service selected by the contact.
 * @property {string} paquete - The package selected by the contact.
 * @property {string} mensaje - The message provided by the contact.
 * @property {string} [website] - Honeypot field: must stay empty; bots that fill it are silently ignored.
 */
export interface DataProps {
  nombre: string
  email: string
  whatsapp: string
  servicio: string
  paquete: string
  mensaje: string
  website?: string
}