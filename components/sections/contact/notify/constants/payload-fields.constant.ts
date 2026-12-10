import type { ContactNotifyPayloadProps } from '../types'

/**
 * Ordered list of fields accepted by the contact notify payload.
 *
 * Typed as a readonly tuple of `ContactNotifyPayloadProps` keys so the compiler
 * catches typos and keeps this list in sync with the payload type.
 * @type {readonly (keyof ContactNotifyPayloadProps)[]}
 */
export const PAYLOAD_FIELDS = [
  'nombre',
  'email',
  'whatsapp',
  'servicio',
  'paquete',
  'mensaje',
  'website',
] as const satisfies readonly (keyof ContactNotifyPayloadProps)[]