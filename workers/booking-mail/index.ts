// A small Worker of its own, apart from the website: Cloudflare Email Routing gives it every email
// sent to booking@norbil.me. It forwards the email first and only then thinks about an automatic
// answer, so a problem with the answer can never cost us the guest's email.

import { autoReplyEmail } from '@/emails/autoReplyEmail'
import { contact } from '@/data/company'
import { passesDmarc, skipReason, type IncomingEmail } from '@/lib/autoReply'
import { sha256 } from '@/lib/hash'
import { sendEmail } from '@/lib/resend'

type Env = { readonly FORWARD_TO: string }

// The part of Cloudflare's ForwardableEmailMessage that is used here.
type Message = IncomingEmail & {
  readonly raw: ReadableStream<Uint8Array>
  forward(to: string): Promise<unknown>
}

// Cloudflare's result stands at the very top, so the start of the email is enough.
const HEAD_BYTES = 16_384

const worker = {
  async email(message: Message, env: Env): Promise<void> {
    // If this fails, the error goes out on purpose: Cloudflare then asks the sending server to
    // try again later, instead of losing the email.
    await message.forward(env.FORWARD_TO)

    // From here on nothing may throw, or the same email would be delivered twice.
    try {
      console.log('Automatic reply:', await answer(message))
    } catch (error) {
      console.error('Automatic reply failed:', error instanceof Error ? error.name : 'unknown error')
    }
  },
}

export default worker

// Returns a word for the log. Addresses and texts are never logged.
async function answer(message: Message): Promise<string> {
  const reason = skipReason(message)
  if (reason) return `skipped, ${reason}`
  if (!passesDmarc(await readHead(message.raw))) return 'skipped, sender not proven'

  const sent = await sendEmail({
    to: message.from,
    replyTo: contact.email,
    email: autoReplyEmail,
    // Resend sends one email per key within 24 hours, so nobody gets a second answer that day.
    idempotencyKey: `auto-reply/${await sha256(message.from.trim().toLowerCase())}`,
    // Tells other automatic systems not to answer this answer.
    headers: { 'Auto-Submitted': 'auto-replied', 'X-Auto-Response-Suppress': 'All' },
  })
  return sent ? 'sent' : 'not sent'
}

async function readHead(raw: ReadableStream<Uint8Array>): Promise<string> {
  const reader = raw.getReader()
  const decoder = new TextDecoder()
  let head = ''
  while (head.length < HEAD_BYTES) {
    const { done, value } = await reader.read()
    if (done) break
    head += decoder.decode(value, { stream: true })
  }
  await reader.cancel()
  return head
}
