// The rules for the guest's own details. The form uses checkGuest() to show errors at once; the
// server uses the same limits in its zod schema (request.ts) and always checks again. They live
// here so the form does not pull zod into the browser.

export const GUEST_MAX_LENGTH = { name: 100, email: 254, phone: 30, flight: 20, message: 2000 } as const

// Line breaks and other control characters in a one-line field could forge email headers.
export const ONE_LINE = /^[^\p{Cc}\u2028\u2029]*$/u

// Quick check for the form only; the server's check is stricter.
const EMAIL_SHAPE = /^[^\s@,;]+@[^\s@,;]+\.[^\s@,;]+$/

// People write phone numbers in many ways; only the characters and the digit count are checked.
// International numbers have at most 15 digits.
export function isPhone(value: string): boolean {
  const digits = value.replace(/\D/g, '').length
  return /^\+?[\d \u00a0()./-]+$/.test(value) && digits >= 6 && digits <= 15
}

export type GuestValues = {
  readonly name: string
  readonly email: string
  readonly phone: string
  readonly flight: string
  readonly message: string
  readonly consent: boolean
}
export type GuestField = keyof GuestValues
export type GuestErrorCode = 'required' | 'invalid' | 'too-long'
export type GuestErrors = Partial<Record<GuestField, GuestErrorCode>>

export function checkGuest(guest: GuestValues): GuestErrors {
  const errors: GuestErrors = {}
  const check = (field: keyof typeof GUEST_MAX_LENGTH, isValid: (value: string) => boolean, required: boolean) => {
    const value = guest[field].trim()
    if (!value) {
      if (required) errors[field] = 'required'
    } else if (value.length > GUEST_MAX_LENGTH[field]) errors[field] = 'too-long'
    else if (!isValid(value)) errors[field] = 'invalid'
  }
  check('name', (value) => ONE_LINE.test(value), true)
  check('email', (value) => EMAIL_SHAPE.test(value), true)
  check('phone', isPhone, true)
  check('flight', (value) => ONE_LINE.test(value), false)
  check('message', () => true, false)
  if (!guest.consent) errors.consent = 'required'
  return errors
}
