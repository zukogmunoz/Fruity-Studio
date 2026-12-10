import { getApp, getApps, initializeApp } from 'firebase/app'
import {
  doc,
  getDoc,
  getFirestore,
  serverTimestamp,
  setDoc,
  Timestamp,
} from 'firebase/firestore'
import { FIREBASE_CONFIG } from '@/lib/cms'
import { createAppError, createHttpClient, ERROR_CODES } from '@/lib/http'
import type { DataProps } from '../types'

const COOLDOWN_MS = 48 * 60 * 60 * 1000
const LOCAL_COOLDOWN_KEY = 'fruity-contact-last-sent'
const RATE_LIMIT_MESSAGE =
  'Ya enviaste un mensaje hace poco. Nos comunicamos con vos en menos de 48 hs.'

function toDocId(email: string): string {
  return email
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9._-]/g, '_')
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
  const submissionRef = doc(db, 'contact-submissions', toDocId(data.email))

  const existing = await getDoc(submissionRef)
  if (existing.exists()) {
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

  // Notifica por mail a fruitystudio.team@gmail.com. La consulta ya está
  // guardada en Firestore, así que si el aviso falla no se bloquea el envío:
  // el error queda registrado en los logs del servidor (ver /api/contact/notify).
  // Se espera la respuesta (con el timeout del cliente HTTP) en vez de disparar
  // la petición y olvidarse, para que el aviso no se pierda si el usuario
  // navega enseguida.
  try {
    await createHttpClient().post('/api/contact/notify', data)
  } catch {
    // Intencionalmente ignorado del lado del cliente: el guardado en Firestore
    // ya es la fuente de verdad y la bandeja del admin lo muestra igual.
  }
}
