// Handler preservado fuera de `app/` porque GitHub Pages es estático y no
// admite Route Handlers dinámicos. Para reactivar el aviso por mail en un
// hosting con servidor, volver a ubicarlo en `app/api/contact/notify/route.ts`
// (o desplegarlo como función serverless) y apuntar
// NEXT_PUBLIC_CONTACT_NOTIFY_URL a ese endpoint desde el cliente.
import { NextResponse } from 'next/server'
import { isContactNotifyPayload, sendContactNotification } from '@/components/sections/contact/notify'
import { normalizeError } from '@/lib/http'

const invalidPayloadResponse = () =>
  NextResponse.json({ ok: false, error: 'Invalid request payload' }, { status: 400 })

/**
 * POST route handler that emails the studio when a contact message is
 * submitted. This handler only owns the HTTP layer: it parses and validates
 * the payload (`400` when invalid), delegates the actual Resend delivery to
 * `sendContactNotification`, and maps its outcome to a status code —
 * `503` when the mail provider is not configured, `502` on delivery failure.
 * The submission itself already lives in Firestore, so failing here never
 * blocks saving it, but every failure stays visible in the server logs.
 *
 * @param {Request} request - The incoming request whose JSON body is a `ContactNotifyPayload`.
 * @returns {Promise<NextResponse>} A JSON response indicating the result.
 */
export async function POST(request: Request) {
  let body: unknown

  try {
    body = await request.json()
  } catch {
    return invalidPayloadResponse()
  }

  if (!isContactNotifyPayload(body)) {
    return invalidPayloadResponse()
  }

  // Honeypot anti-bot: the hidden `website` field is never filled by humans.
  // A filled value means a bot — answer success without sending any email.
  if (body.website?.trim()) {
    return NextResponse.json({ ok: true })
  }

  try {
    const result = await sendContactNotification(body)

    if (result === 'not-configured') {
      return NextResponse.json(
        { ok: false, error: 'Email notification is not configured' },
        { status: 503 },
      )
    }
  } catch (error) {
    const appError = normalizeError(error, 'Failed to send email notification')
    const status = appError.status ? ` HTTP ${appError.status}` : ''
    console.error(
      `[contact/notify] No se pudo enviar el aviso por mail (${appError.code}${status}): ${appError.message}`,
      appError.details ?? '',
    )
    return NextResponse.json(
      { ok: false, error: 'Failed to send email notification' },
      { status: 502 },
    )
  }

  return NextResponse.json({ ok: true })
}
