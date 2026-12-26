import { describe, expect, it } from 'vitest'

import { checkGuest } from './guest'

// Invented guest; example.com is reserved for examples.
const valid = {
  name: 'Test Guest',
  email: 'guest@example.com',
  phone: '+47 000 00 000',
  flight: '',
  message: '',
  consent: true,
}

describe('checkGuest', () => {
  it('accepts a complete guest without the optional fields', () => {
    expect(checkGuest(valid)).toEqual({})
  })

  it('reports every missing required field at once', () => {
    expect(checkGuest({ ...valid, name: ' ', email: '', phone: '', consent: false })).toEqual({
      name: 'required',
      email: 'required',
      phone: 'required',
      consent: 'required',
    })
  })

  it('tells a malformed value from a missing or a too long one', () => {
    expect(checkGuest({ ...valid, email: 'guest@example', phone: '12' })).toEqual({
      email: 'invalid',
      phone: 'invalid',
    })
    expect(checkGuest({ ...valid, name: 'a'.repeat(101), message: 'a'.repeat(2001) })).toEqual({
      name: 'too-long',
      message: 'too-long',
    })
  })
})
