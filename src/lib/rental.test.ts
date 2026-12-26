import { describe, expect, it } from 'vitest'

import { validateRentalDates } from './rental'

const today = '2027-06-01'

describe('validateRentalDates', () => {
  it('accepts a rental of at least two days that starts today or later', () => {
    expect(validateRentalDates({ from: '2027-06-01', to: '2027-06-03', today })).toEqual({
      ok: true,
      from: '2027-06-01',
      to: '2027-06-03',
      days: 2,
    })
    expect(validateRentalDates({ from: '2027-07-10', to: '2027-07-24', today })).toMatchObject({ ok: true, days: 14 })
  })

  it('rejects missing or impossible dates', () => {
    expect(validateRentalDates({ from: '', to: '2027-06-05', today })).toEqual({ ok: false, error: 'invalid-from' })
    expect(validateRentalDates({ from: '2027-06-02', to: '2027-02-30', today })).toEqual({ ok: false, error: 'invalid-to' })
    expect(validateRentalDates({ from: undefined, to: undefined, today })).toEqual({ ok: false, error: 'invalid-from' })
  })

  it('rejects a pick-up date in the past', () => {
    expect(validateRentalDates({ from: '2027-05-31', to: '2027-06-05', today })).toEqual({
      ok: false,
      error: 'from-in-past',
    })
  })

  it('rejects a return on or before the pick-up date (the old negative price)', () => {
    expect(validateRentalDates({ from: '2027-06-05', to: '2027-06-02', today })).toEqual({
      ok: false,
      error: 'return-before-pickup',
    })
    expect(validateRentalDates({ from: '2027-06-05', to: '2027-06-05', today })).toEqual({
      ok: false,
      error: 'return-before-pickup',
    })
  })

  it('rejects a one-day rental: the minimum is two days', () => {
    expect(validateRentalDates({ from: '2027-06-05', to: '2027-06-06', today })).toEqual({
      ok: false,
      error: 'too-short',
    })
  })
})
