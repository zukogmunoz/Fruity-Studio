import { RESEND_API_URL, RESEND_FROM_EMAIL, STUDIO_EMAIL } from '../constants'
import type { ContactNotifyPayloadProps, SendContactNotificationResultProps } from '../types'
import { buildResendEmail } from '../utils/build-resend-email.util'
import { createHttpClient, normalizeError } from '@/lib/http'

const httpClient = createHttpClient()

/**
 * Sends the studio email notification for a validated contact payload
 * through Resend, using the shared HTTP client from `lib/http` (default
 * timeout, JSON headers, and normalized `AppError`s).
 *
 * Reads the server-only `RESEND_API_KEY` env var (no `NEXT_PUBLIC_` prefix).
 * When it is missing, the misconfiguration is logged and `'not-configured'`
 * is returned instead of throwing, so the caller can map it to `503` without
 * conflating it with a delivery failure. Delivery failures are rethrown as a
 * normalized `AppError`.
 *
 * @param {ContactNotifyPayloadProps} payload - The validated contact payload.
 * @returns {Promise<SendContactNotificationResultProps>} `'sent'` or `'not-configured'`.
 * @throws {AppError} When Resend rejects the email or the request fails.
 */
export async function sendContactNotification(
  payload: ContactNotifyPayloadProps,
): Promise<SendContactNotificationResultProps> {
  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    console.error(
      `[contact/notify] RESEND_API_KEY no está configurada en el servidor; no se envió el aviso por mail a ${STUDIO_EMAIL}. ` +
        'Definila sin prefijo NEXT_PUBLIC_ (local: .env.local; producción: variables del hosting).',
    )
    return 'not-configured'
  }

  const email = buildResendEmail(
    payload,
    process.env.RESEND_FROM_EMAIL || RESEND_FROM_EMAIL,
  )

  try {
    await httpClient.post(RESEND_API_URL, email, {
      headers: { Authorization: `Bearer ${apiKey}` },
    })
  } catch (error) {
    throw normalizeError(error, 'Failed to send email notification')
  }

  return 'sent'
}
