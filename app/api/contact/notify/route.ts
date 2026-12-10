import {
  buildContactEmailText,
  isContactNotifyPayload,
} from '@/components/sections/contact/notify'
import { RESEND_API_URL, RESEND_FROM_EMAIL, STUDIO_EMAIL } from '@/components/sections/contact/notify/constants'
import { NextResponse } from 'next/server'

/**
 * POST route handler that sends an email notification to the studio when a
 * contact message is submitted.
 *
 * Uses Resend with the server-only `RESEND_API_KEY` env var (no `NEXT_PUBLIC_`
 * prefix). If the key is missing the handler logs the misconfiguration and
 * returns `503` instead of silently skipping the notification — the contact
 * submission itself already lives in Firestore, so failing here never blocks
 * saving it, but the error stays visible in the server logs. Invalid payloads
 * return `400`, and Resend failures return `502`.
 *
 * @param {Request} request - The incoming request whose JSON body is a `ContactNotifyPayload`.
 * @returns {Promise<NextResponse>} A JSON response indicating the result.
 */
export async function POST(request: Request) {
  let body: unknown

  try {
    body = await request.json()
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Invalid request payload' },
      { status: 400 },
    )
  }

  if (!isContactNotifyPayload(body)) {
    return NextResponse.json(
      { ok: false, error: 'Invalid request payload' },
      { status: 400 },
    )
  }

  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    console.error(
      `[contact/notify] RESEND_API_KEY no está configurada en el servidor; no se envió el aviso por mail a ${STUDIO_EMAIL}. ` +
        'Definila sin prefijo NEXT_PUBLIC_ (local: .env.local; producción: variables del hosting).',
    )
    return NextResponse.json(
      { ok: false, error: 'Email notification is not configured' },
      { status: 503 },
    )
  }

  try {
    const response = await fetch(RESEND_API_URL, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: process.env.RESEND_FROM_EMAIL || RESEND_FROM_EMAIL,
        to: [STUDIO_EMAIL],
        reply_to: body.email,
        subject: `Nuevo mensaje web de ${body.nombre ?? 'Cliente'}`,
        text: buildContactEmailText(body),
      }),
    })

    if (!response.ok) {
      const detail = await response.text().catch(() => '')
      console.error(
        `[contact/notify] Resend respondió ${response.status} al enviar el aviso a ${STUDIO_EMAIL}: ${detail.slice(0, 500)}`,
      )
      return NextResponse.json(
        { ok: false, error: 'Failed to send email notification' },
        { status: 502 },
      )
    }
  } catch (error) {
    console.error('[contact/notify] Error de red al contactar a Resend:', error)
    return NextResponse.json(
      { ok: false, error: 'Failed to send email notification' },
      { status: 502 },
    )
  }

  return NextResponse.json({ ok: true })
}
