// Decides whether an email to booking@ gets an automatic answer. When in doubt, it does not: a
// missing answer costs little, but answering machines or forged senders makes us a source of spam.

import { contact } from '@/data/company'

export type IncomingEmail = {
  // The address the sending server gave (the envelope), not the "From" the reader sees.
  readonly from: string
  readonly headers: Headers
}

export type SkipReason = 'no-sender' | 'our-own' | 'machine' | 'conversation' | 'other-sender'

const OUR_DOMAIN = contact.email.slice(contact.email.indexOf('@'))
const MACHINE_NAME = /^(no-?reply|do-?not-?reply|mailer-daemon|postmaster|bounces?|notifications?)([^a-z]|$)/
// Newsletters, mailing lists and other automatic replies carry one of these.
const MACHINE_HEADERS = ['list-id', 'list-unsubscribe', 'x-auto-response-suppress', 'x-autoreply', 'feedback-id']

export function skipReason({ from, headers }: IncomingEmail): SkipReason | undefined {
  const sender = from.trim().toLowerCase()
  if (!sender.includes('@')) return 'no-sender'
  // The website's own requests also arrive at booking@.
  if (sender.endsWith(OUR_DOMAIN)) return 'our-own'

  const automatic = headers.get('auto-submitted')
  if (automatic && automatic.trim().toLowerCase() !== 'no') return 'machine'
  if (/bulk|list|junk/i.test(headers.get('precedence') ?? '')) return 'machine'
  if (MACHINE_NAME.test(sender) || MACHINE_HEADERS.some((name) => headers.has(name))) return 'machine'

  // Someone who answers our email is already talking to us.
  if (headers.has('in-reply-to') || headers.has('references')) return 'conversation'

  // DMARC proves the visible "From" address. The answer goes to the envelope address, so it is
  // safe only when they are the same.
  const visible = headers.get('from')?.toLowerCase().match(/[^\s<>,"']+@[^\s<>,"']+/g) ?? []
  if (visible.length === 0 || visible.some((address) => address !== sender)) return 'other-sender'
  return undefined
}

// Cloudflare checks the sender and puts its result on top of the email. Anyone can write the same
// header further down, so only the first one counts, and only with Cloudflare's name on it.
// (Headers.get() joins all of them into one text, so it cannot be used for this.)
export function passesDmarc(rawHead: string): boolean {
  const [head = ''] = rawHead.split(/\r?\n\r?\n/, 1)
  // A line that starts with a space continues the one before it.
  const fields = head.replace(/\r?\n[ \t]+/g, ' ').split(/\r?\n/)
  const first = fields.find((field) => /^authentication-results:/i.test(field))
  if (!first) return false

  // Quoted text and comments can hold words chosen by the sender.
  const [server, ...results] = first
    .slice(first.indexOf(':') + 1)
    .replace(/"[^"]*"|\([^()]*\)/g, '')
    .split(';')
    .map((part) => part.trim().toLowerCase())
  const dmarc = results.filter((result) => result.startsWith('dmarc='))
  return server === 'mx.cloudflare.net' && dmarc.length === 1 && /^dmarc=pass(\s|$)/.test(dmarc[0] ?? '')
}
