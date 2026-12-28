// The automatic answer to someone who writes straight to booking@. The language is not known, so
// it is English with a short line in Norwegian and Polish. It never repeats anything from the
// incoming email, and it is always the same: Resend refuses a different text under the same key.

import { contact } from '@/data/company'
import { renderEmail, type Email } from './layout'

export const autoReplyEmail: Email = renderEmail({
  lang: 'en',
  subject: 'We received your email',
  before: ['Hi,', 'Thank you for writing to us. We will read your email and reply as soon as we can.'],
  important: 'This is an automatic reply. Nothing is booked or confirmed yet.',
  after: [
    'Asking about a car? Your dates, times and pick-up point help us answer faster. You can reply to this email.',
    `If it is urgent, message us on WhatsApp: ${contact.phone.display}.`,
    'Norsk: Takk for e-posten! Vi svarer så snart vi kan. Dette er et automatisk svar, og ingenting er reservert eller bekreftet ennå.',
    'Polski: Dziękujemy za wiadomość! Odpowiemy tak szybko, jak to możliwe. To automatyczna odpowiedź: nic nie zostało jeszcze zarezerwowane ani potwierdzone.',
  ],
  signature: contact.person,
})
