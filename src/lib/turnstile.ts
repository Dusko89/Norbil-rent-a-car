// Asks Cloudflare Turnstile whether a token from the form is real. The widget in the browser
// proves nothing by itself: a bot can skip it and post straight to the server. Server only: it
// uses the secret key.

const VERIFY_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify'
const MAX_TOKEN_LENGTH = 2048
const TIMEOUT_MS = 4_000

// Anything that is not a clear yes is a no, also when Cloudflare cannot be reached or the key is
// missing. The guest then sees that the request was not sent and how else to reach us.
// The guest's IP address is optional here, so it is not sent.
export async function isHuman(token: unknown): Promise<boolean> {
  if (typeof token !== 'string' || !token || token.length > MAX_TOKEN_LENGTH) return false

  const secret = process.env.TURNSTILE_SECRET_KEY
  if (!secret) {
    console.error('Turnstile: TURNSTILE_SECRET_KEY is not set')
    return false
  }

  try {
    const response = await fetch(VERIFY_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ secret, response: token }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    })
    const result = (await response.json()) as { success?: unknown; 'error-codes'?: unknown }
    if (result.success === true) return true
    // Fixed codes such as "timeout-or-duplicate"; they never contain the token.
    console.error('Turnstile refused a token:', response.status, result['error-codes'])
  } catch (error) {
    console.error('Turnstile could not be reached:', error instanceof Error ? error.name : 'unknown error')
  }
  return false
}
