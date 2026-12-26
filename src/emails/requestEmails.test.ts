import { describe, expect, it } from 'vitest'

import { parseRentalRequest } from '@/lib/request'
import { guestEmail, ownerEmail } from './requestEmails'

// Invented guest; example.com is reserved for examples.
function checked(changes: Record<string, unknown> = {}) {
  const result = parseRentalRequest(
    {
      locale: 'en',
      carId: 'renault-clio',
      loc: 'tivat',
      from: '2027-06-01',
      to: '2027-06-08',
      fromTime: '10:00',
      toTime: '12:00',
      extraIds: ['child-seat'],
      fullCoverage: true,
      name: 'Test Guest',
      email: 'guest@example.com',
      phone: '+47 000 00 000',
      flight: 'DY 1234',
      message: 'We land late.\n<b>Is that fine?</b>',
      consent: true,
      ...changes,
    },
    '2027-05-20T12:00',
  )
  if (!result.ok) throw new Error(JSON.stringify(result.errors))
  return result
}

describe('guestEmail', () => {
  it('says the reservation is not confirmed and the price is an estimate', () => {
    const { subject, html, text } = guestEmail(checked())
    expect(subject).toBe('We received your request: Renault Clio or similar, 1–8 Jun 2027')
    for (const body of [html, text]) {
      expect(body).toContain('Hi Test Guest,')
      expect(body).toContain('Your reservation is not confirmed yet.')
      expect(body).toContain('The total is an estimate.')
      expect(body).toContain('€350')
      expect(body).toContain('Duško Drakić')
    }
  })

  it('is written in the language of the page', () => {
    expect(guestEmail(checked({ locale: 'no' })).text).toContain('Reservasjonen er ikke bekreftet ennå.')
    expect(guestEmail(checked({ locale: 'pl' })).text).toContain('Rezerwacja nie jest jeszcze potwierdzona.')
  })

  // Anyone can type someone else's address, so the email must not carry a stranger's text to it.
  it('never repeats free text, and greets only with something that looks like a name', () => {
    const { html, text } = guestEmail(checked({ name: 'Win at www.example.com', flight: 'FLIGHT-TEXT' }))
    for (const body of [html, text]) {
      expect(body).not.toContain('www.example.com')
      expect(body).not.toContain('We land late')
      expect(body).not.toContain('FLIGHT-TEXT')
      expect(body).not.toContain('000 00 000')
    }
    expect(text).toMatch(/^Hi,\n/)
  })
})

describe('both emails', () => {
  // Next to the prices, an excess of €600 looked like a deposit of €600.
  it('show no deposit, and the excess apart from what the guest pays', () => {
    const request = checked({ fullCoverage: false })
    for (const { text } of [guestEmail(request), ownerEmail(request)]) {
      expect(text).toContain('Estimated total: €280\nDeposit: €0\nExcess (only if the car is damaged): €600')
    }
  })
})

describe('ownerEmail', () => {
  it('holds everything needed to answer the guest', () => {
    const { subject, text } = ownerEmail(checked({ locale: 'no' }))
    expect(subject).toBe('New request: Renault Clio, 1–8 Jun 2027, Test Guest')
    for (const value of ['guest@example.com', '+47 000 00 000', 'DY 1234', 'We land late.', 'Norsk', '€350', '10:00']) {
      expect(text).toContain(value)
    }
  })

  it('shows HTML typed by a guest as plain text', () => {
    const { html } = ownerEmail(checked())
    expect(html).toContain('We land late.<br>&lt;b&gt;Is that fine?&lt;/b&gt;')
    expect(html).not.toContain('<b>')
  })
})
