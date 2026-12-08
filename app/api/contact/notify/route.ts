import { buildContactEmailText, ContactNotifyPayloadProps } from '@/components/sections/contact/notify'
import { RESEND_API_URL, RESEND_FROM_EMAIL, STUDIO_EMAIL } from '@/components/sections/contact/notify/constants'
import { NextResponse } from 'next/server'

/**
 * POST route handler that sends an email notification to the studio when a
 * contact message is submitted.
 *
 * Uses Resend if `RESEND_API_KEY` is configured; otherwise it returns
 * `{ ok: true, skipped: true }` without sending. Invalid payloads return
 * `400`, and Resend failures return `502`.
 *
 * @param {Request} request - The incoming request whose JSON body is a `ContactNotifyPayload`.
 * @returns {Promise<NextResponse>} A JSON response indicating the result.
 */
export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactNotifyPayloadProps
    const apiKey = process.env.RESEND_API_KEY
    if (!apiKey) return NextResponse.json({ ok: true, skipped: true })

    const response = await fetch(RESEND_API_URL, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: RESEND_FROM_EMAIL,
        to: [STUDIO_EMAIL],
        reply_to: body.email,
        subject: `Nuevo mensaje web de ${body.nombre ?? 'Cliente'}`,
        text: buildContactEmailText(body),
      }),
    })

    if (!response.ok) {
      return NextResponse.json(
        { ok: false, error: 'Failed to send email notification' },
        { status: 502 },
      )
    }

    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Invalid request payload' },
      { status: 400 },
    )
  }
}