// Sends one email through Resend's HTTP API. A plain fetch is enough, so there is no SDK.
// Server only: it uses the secret API key.

import { company, contact } from '@/data/company'
import type { Email } from '@/emails/layout'

const RESEND_URL = 'https://api.resend.com/emails'
// The form waits 15 seconds: up to 4 for Turnstile, then two emails.
const TIMEOUT_MS = 5_000

type Message = {
  readonly to: string
  readonly replyTo: string
  readonly email: Email
  // Resend sends one email per key within 24 hours, however often the guest presses "Send".
  readonly idempotencyKey: string
  // Extra headers of the email itself.
  readonly headers?: Readonly<Record<string, string>>
}

// Returns false instead of throwing. The log holds only a status and Resend's error name; its
// error message can repeat an email address, so it is never logged.
export async function sendEmail({ to, replyTo, email, idempotencyKey, headers }: Message): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    console.error('Email not sent: RESEND_API_KEY is not set')
    return false
  }

  try {
    const response = await fetch(RESEND_URL, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        // Required by Resend, and Cloudflare Workers do not add one.
        'User-Agent': 'norbil.me',
        'Idempotency-Key': idempotencyKey,
      },
      body: JSON.stringify({
        from: `${company.brandName.toUpperCase()} <${contact.email}>`,
        to: [to],
        reply_to: replyTo,
        subject: email.subject,
        html: email.html,
        text: email.text,
        headers,
      }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    })
    if (response.ok) return true
    console.error('Email not sent: Resend answered', response.status, await errorName(response))
  } catch (error) {
    console.error('Email not sent:', error instanceof Error ? error.name : 'unknown error')
  }
  return false
}

async function errorName(response: Response): Promise<string> {
  const body: unknown = await response.json().catch(() => undefined)
  const name = typeof body === 'object' && body !== null && 'name' in body ? String(body.name) : ''
  // Names look like "daily_quota_exceeded". Anything else is not a name, so it is not logged.
  return /^[a-z_]{1,60}$/.test(name) ? name : 'without an error name'
}
