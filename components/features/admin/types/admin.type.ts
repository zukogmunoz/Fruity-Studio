import type { Timestamp } from 'firebase/firestore'
import type { Dictionary } from '@/lib/content'

export type AdminTab = 'content' | 'inbox'

export interface EditableSection {
  key: keyof Dictionary
  label: string
}

export interface AdminLoginProps {
  error: string | null
  onLogin: (email: string, password: string) => Promise<boolean>
}

export interface ContactMessage {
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
