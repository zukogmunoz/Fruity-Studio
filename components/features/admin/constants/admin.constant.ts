import type { EditableSection } from '../types'

export const EDITABLE_SECTIONS: EditableSection[] = [
  { key: 'hero', label: 'Hero' },
  { key: 'marquee', label: 'Marquee' },
  { key: 'services', label: 'Servicios' },
  { key: 'packages', label: 'Paquetes (Redes)' },
  { key: 'web-development-packages', label: 'Paquetes (Software)' },
  { key: 'portfolio', label: 'Portfolio' },
  { key: 'team', label: 'Equipo' },
  { key: 'socials', label: 'Redes sociales' },
  { key: 'contact', label: 'Contacto' },
  { key: 'contactInfo', label: 'Email y WhatsApp' },
  { key: 'footer', label: 'Footer' },
  { key: 'legal', label: 'Privacidad y Términos' },
  { key: 'nav', label: 'Navegación' },
  { key: 'meta', label: 'SEO / Meta' },
]

export const ADMIN_INPUT_CLASSES =
  'w-full rounded-xl border border-ink/20 bg-paper px-3 py-2 text-sm text-ink outline-none focus:border-primary'
