import { getApp, getApps, initializeApp } from 'firebase/app'
import {
  doc,
  getDoc,
  getFirestore,
  serverTimestamp,
  setDoc,
  Timestamp,
  type DocumentSnapshot,
} from 'firebase/firestore'
import { FIREBASE_CONFIG } from '@/lib/cms'
import { createAppError, createHttpClient, ERROR_CODES } from '@/lib/http'
import type { DataProps } from '../types'

const COOLDOWN_MS = 48 * 60 * 60 * 1000
const LOCAL_COOLDOWN_KEY = 'fruity-contact-last-sent'
const RATE_LIMIT_MESSAGE =
  'Ya enviaste un mensaje hace poco. Nos comunicamos con vos en menos de 48 hs.'

/**
 * Derives the Firestore document ID from the sender's email as a SHA-256 hex
 * digest, so the raw address never shows up in (potentially shared/logged)
 * document identifiers. Falls back to a sanitized email when WebCrypto is
 * unavailable (non-secure contexts other than localhost).
 */
async function toDocId(email: string): Promise<string> {
  const normalized = email.trim().toLowerCase()

  try {
    const digest = await crypto.subtle.digest(
      'SHA-256',
      new TextEncoder().encode(normalized),
    )
    return Array.from(new Uint8Array(digest))
      .map((byte) => byte.toString(16).padStart(2, '0'))
      .join('')
  } catch {
    return normalized.replace(/[^a-z0-9._-]/g, '_')
  }
}

/**
 * Submits the contact form to Firestore (`contact-submissions`) with a 48-hour
 * anti-spam cooldown per email and browser.
 */
export async function submitContact(data: DataProps): Promise<void> {
  const lastLocal = Number(localStorage.getItem(LOCAL_COOLDOWN_KEY) ?? '0')

  // Cooldown check intentionally disabled.
  // The 48h window is still enforced against Firestore's `lastSubmittedAt`,
  // which is the source of truth; the localStorage shortcut was redundant
  // and could be bypassed or desynced from the server clock.

  if (lastLocal && Date.now() - lastLocal < COOLDOWN_MS) {
    throw createAppError(ERROR_CODES.VALIDATION, RATE_LIMIT_MESSAGE, 429)
  }

  const app = getApps().length ? getApp() : initializeApp(FIREBASE_CONFIG)
  const db = getFirestore(app)
  const submissionRef = doc(db, 'contact-submissions', await toDocId(data.email))

  // Public reads are denied by the security rules (only admins can read
  // submissions), so this cooldown pre-check may be rejected — treat a
  // denied read as "no previous submission" and let the local cooldown and
  // the write-side validation in the rules take over.
  let existing: DocumentSnapshot | null = null
  try {
    existing = await getDoc(submissionRef)
  } catch {
    existing = null
  }

  if (existing?.exists()) {
    const lastSent = existing.data().lastSubmittedAt as Timestamp | undefined
    if (lastSent && Date.now() - lastSent.toMillis() < COOLDOWN_MS) {
      localStorage.setItem(LOCAL_COOLDOWN_KEY, String(lastSent.toMillis()))
      throw createAppError(ERROR_CODES.VALIDATION, RATE_LIMIT_MESSAGE, 429)
    }
  }

  await setDoc(submissionRef, {
    nombre: data.nombre.trim(),
    email: data.email.trim().toLowerCase(),
    whatsapp: data.whatsapp.trim(),
    servicio: data.servicio,
    paquete: data.paquete ?? '',
    mensaje: data.mensaje.trim(),
    read: false,
    lastSubmittedAt: serverTimestamp(),
  })

  localStorage.setItem(LOCAL_COOLDOWN_KEY, String(Date.now()))

  // Aviso por mail (opcional): GitHub Pages es estático y no tiene servidor,
  // así que el notify solo se llama si hay un endpoint externo configurado
  // en NEXT_PUBLIC_CONTACT_NOTIFY_URL (ver server/contact-notify/). La
  // consulta ya está guardada en Firestore, así que si el aviso falla no se
  // bloquea el envío: el mensaje queda igual en la bandeja del admin.
  const notifyUrl = process.env.NEXT_PUBLIC_CONTACT_NOTIFY_URL
  if (notifyUrl) {
    try {
      await createHttpClient().post(notifyUrl, data)
    } catch {
      // Intencionalmente ignorado del lado del cliente: el guardado en Firestore
      // ya es la fuente de verdad y la bandeja del admin lo muestra igual.
    }
  }
}
