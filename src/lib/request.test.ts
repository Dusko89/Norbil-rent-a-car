import { describe, expect, it } from 'vitest'

import { parseRentalRequest } from './request'

const now = '2027-05-20T12:00'

// Invented guest; example.com is reserved for examples.
const valid = {
  locale: 'no',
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
  message: 'We land late.\nIs that fine?',
  consent: true,
}

const parse = (changes: Record<string, unknown> = {}) => parseRentalRequest({ ...valid, ...changes }, now)
const errorsOf = (changes: Record<string, unknown>) => {
  const result = parse(changes)
  return result.ok ? {} : result.errors
}

describe('parseRentalRequest', () => {
  it('returns the checked request with a price calculated from the data', () => {
    const result = parse()
    expect(result).toMatchObject({ ok: true, request: { ...valid, days: 7 } })
    // Clio: 7 x 35 rental, 7 x 10 full coverage, 7 x 5 child seat.
    expect(result.ok && result.quote.total).toBe(350)
    expect(result.ok && result.quote.excess).toBe(0)
  })

  it('ignores a price or a day count sent by the browser', () => {
    const result = parse({ total: 1, days: 1, quote: { total: 1 } })
    expect(result.ok && result.quote.total).toBe(350)
    expect(result.ok && result.request).not.toHaveProperty('total')
    expect(result.ok && result.request.days).toBe(7)
  })

  it('counts the extra day of a late return', () => {
    const result = parse({ toTime: '12:30' })
    expect(result.ok && result.quote.days).toBe(8)
  })

  it('trims text and treats an empty flight number and message as absent', () => {
    const result = parse({ name: '  Test Guest ', email: ' guest@example.com ', flight: '  ', message: '' })
    expect(result.ok && result.request).toMatchObject({ name: 'Test Guest', email: 'guest@example.com' })
    expect(result.ok && result.request.flight).toBeUndefined()
    expect(result.ok && result.request.message).toBeUndefined()
  })

  it('reports all wrong fields together, with the first date problem', () => {
    expect(
      errorsOf({ name: ' ', email: '', phone: undefined, consent: false, loc: '', from: '', toTime: '' }),
    ).toEqual({
      name: 'required',
      email: 'required',
      phone: 'required',
      consent: 'required',
      loc: 'required',
      from: 'invalid-from',
    })
  })

  it('puts a date or time error on its own field', () => {
    expect(errorsOf({ from: '2027-05-19' })).toEqual({ from: 'from-in-past' })
    expect(errorsOf({ to: '2027-06-01' })).toEqual({ to: 'return-before-pickup' })
    expect(errorsOf({ to: '2027-06-02' })).toEqual({ to: 'too-short' })
    expect(errorsOf({ to: '9999-12-31' })).toEqual({ to: 'too-long' })
    expect(errorsOf({ fromTime: '10:15' })).toEqual({ fromTime: 'invalid-from-time' })
    expect(errorsOf({ toTime: '24:00' })).toEqual({ toTime: 'invalid-to-time' })
  })

  it('rejects a pick-up less than 24 hours away', () => {
    expect(errorsOf({ from: '2027-05-21', to: '2027-05-25', fromTime: '11:30' })).toEqual({ fromTime: 'too-soon' })
    expect(errorsOf({ from: '2027-05-21', to: '2027-05-25', fromTime: '12:00' })).toEqual({})
  })

  it('requires both times', () => {
    expect(errorsOf({ fromTime: undefined, toTime: undefined })).toEqual({ fromTime: 'invalid-from-time' })
    expect(errorsOf({ toTime: undefined })).toEqual({ toTime: 'invalid-to-time' })
  })

  it('rejects unknown cars, places, extras and languages, also inherited object keys', () => {
    expect(errorsOf({ carId: 'toString' })).toEqual({ carId: 'invalid' })
    expect(errorsOf({ loc: 'paris' })).toEqual({ loc: 'invalid' })
    expect(errorsOf({ extraIds: ['constructor'] })).toEqual({ extraIds: 'invalid' })
    expect(errorsOf({ extraIds: Array(50).fill('child-seat') })).toEqual({ extraIds: 'invalid' })
    expect(errorsOf({ locale: 'xx' })).toEqual({ locale: 'invalid' })
  })

  it('rejects a malformed email or phone number', () => {
    for (const email of ['guest', 'guest@example', 'a@b.com, c@d.com', 'guest@example.com\nBcc: x@example.com']) {
      expect(errorsOf({ email })).toEqual({ email: 'invalid' })
    }
    for (const phone of ['12345', 'call me', '+47 <b>000</b> 000', '1'.repeat(16)]) {
      expect(errorsOf({ phone })).toEqual({ phone: 'invalid' })
    }
  })

  it('accepts phone numbers as people write them', () => {
    for (const phone of ['+382 67 000 000', '0047 000 00 000', '(067) 000-000', '+48.000.000.000']) {
      expect(parse({ phone }).ok).toBe(true)
    }
  })

  it('rejects line breaks in one-line fields, which could forge email headers', () => {
    expect(errorsOf({ name: 'Guest\r\nBcc: x@example.com' })).toEqual({ name: 'invalid' })
    expect(errorsOf({ flight: 'DY1\nX' })).toEqual({ flight: 'invalid' })
    expect(errorsOf({ phone: '067 000\n000' })).toEqual({ phone: 'invalid' })
  })

  it('limits the length of every text field', () => {
    expect(errorsOf({ name: 'a'.repeat(101) })).toEqual({ name: 'too-long' })
    expect(errorsOf({ email: `${'a'.repeat(250)}@example.com` })).toEqual({ email: 'too-long' })
    expect(errorsOf({ flight: 'A'.repeat(21) })).toEqual({ flight: 'too-long' })
    expect(errorsOf({ message: 'a'.repeat(2001) })).toEqual({ message: 'too-long' })
    expect(parse({ message: 'a'.repeat(2000) }).ok).toBe(true)
  })

  it('needs consent to be exactly true', () => {
    expect(errorsOf({ consent: 'true' })).toEqual({ consent: 'required' })
  })

  it('rejects a body that is not an object', () => {
    for (const body of [null, undefined, 'text', 5, []]) {
      expect(parseRentalRequest(body, now).ok).toBe(false)
    }
  })
})
