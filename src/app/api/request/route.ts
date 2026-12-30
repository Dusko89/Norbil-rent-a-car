// Receives a rental request from the form, checks it, and emails it to NORBIL and to the guest.
// Nothing is stored here, and nothing the guest typed is ever logged.

import { contact } from '@/data/company'
import { guestEmail, ownerEmail } from '@/emails/requestEmails'
import { nowInMontenegro } from '@/lib/dates'
import { sha256 } from '@/lib/hash'
import { isOverLimit } from '@/lib/rateLimit'
import { parseRentalRequest } from '@/lib/request'
import { sendEmail } from '@/lib/resend'
import { isHuman } from '@/lib/turnstile'

// The longest valid request, with every character of the message escaped, stays below this.
const MAX_BODY_BYTES = 20_000

export async function POST(httpRequest: Request): Promise<Response> {
  // Requiring JSON also stops other websites from posting here: browsers ask this server for
  // permission first (CORS), and it never gives it.
  if (!httpRequest.headers.get('content-type')?.startsWith('application/json')) return fail(415)

  const length = Number(httpRequest.headers.get('content-length'))
  if (!length || length > MAX_BODY_BYTES) return fail(413)

  const body: unknown = await httpRequest.json().catch(() => undefined)
  if (typeof body !== 'object' || body === null) return fail(400)

  // The trap field. It answers with an error, not a pretended success: if a browser ever fills
  // it for a real guest, they see that the request was not sent and can write to us instead.
  if ('website' in body && body.website) return fail(400)

  const result = parseRentalRequest(body, nowInMontenegro())
  if (!result.ok) return Response.json({ ok: false, errors: result.errors }, { status: 422 })

  // After the fields, so typing mistakes do not count.
  if (await isOverLimit(httpRequest.headers)) return fail(429)

  // After the fields, because a token works only once: a typing mistake must not use it up.
  if (!(await isHuman('turnstileToken' in body ? body.turnstileToken : undefined))) return fail(403)

  const { request } = result
  const id = await fingerprint(request)

  // NORBIL first: without this email the request is lost, so the guest must hear that it failed.
  const received = await sendEmail({
    to: contact.email,
    replyTo: request.email,
    email: ownerEmail(result),
    idempotencyKey: `request-owner/${id}`,
  })
  if (!received) return fail(502)

  // If only the confirmation fails, the request itself still arrived.
  await sendEmail({
    to: request.email,
    replyTo: contact.email,
    email: guestEmail(result),
    idempotencyKey: `request-guest/${id}`,
  })
  return Response.json({ ok: true })
}

function fail(status: number): Response {
  return Response.json({ ok: false }, { status })
}

// The same request always gives the same id, so a second try after a slow answer is recognised.
function fingerprint(request: object): Promise<string> {
  return sha256(JSON.stringify(request))
}
