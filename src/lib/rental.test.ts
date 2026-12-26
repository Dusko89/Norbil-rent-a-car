import { describe, expect, it } from 'vitest'

import { isTooSoon, rentalDays, validateRentalDates } from './rental'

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

describe('the longest rental', () => {
  it('accepts 365 days and rejects more, so a far-off year cannot stall the price loop', () => {
    expect(validateRentalDates({ from: '2027-06-01', to: '2028-05-31', today })).toMatchObject({ ok: true, days: 365 })
    expect(validateRentalDates({ from: '2027-06-01', to: '2028-06-01', today })).toEqual({ ok: false, error: 'too-long' })
    expect(validateRentalDates({ from: '2027-06-01', to: '9999-12-31', today })).toEqual({ ok: false, error: 'too-long' })
  })
})

describe('rentalDays and the two-hour grace period', () => {
  it('counts calendar days when no times are given, like the live site', () => {
    expect(rentalDays('2027-06-01', '2027-06-08')).toBe(7)
  })

  it('adds no day for a return up to two hours later than the pick-up time', () => {
    expect(rentalDays('2027-06-01', '2027-06-08', { pickUp: '10:00', dropOff: '10:00' })).toBe(7)
    expect(rentalDays('2027-06-01', '2027-06-08', { pickUp: '10:00', dropOff: '12:00' })).toBe(7)
  })

  it('adds one day once the return is more than two hours later', () => {
    expect(rentalDays('2027-06-01', '2027-06-08', { pickUp: '10:00', dropOff: '12:30' })).toBe(8)
    expect(rentalDays('2027-06-01', '2027-06-08', { pickUp: '00:00', dropOff: '23:30' })).toBe(8)
  })

  it('never takes a day off for an earlier return', () => {
    expect(rentalDays('2027-06-01', '2027-06-08', { pickUp: '18:00', dropOff: '08:00' })).toBe(7)
  })
})

describe('validateRentalDates with times', () => {
  it('returns the times and counts the extra day', () => {
    expect(
      validateRentalDates({ from: '2027-06-01', to: '2027-06-03', fromTime: '10:00', toTime: '12:30', today }),
    ).toEqual({ ok: true, from: '2027-06-01', to: '2027-06-03', fromTime: '10:00', toTime: '12:30', days: 3 })
  })

  it('lets a late return make up the two-day minimum: 10:00 to 13:00 the next day is two days', () => {
    expect(
      validateRentalDates({ from: '2027-06-01', to: '2027-06-02', fromTime: '10:00', toTime: '13:00', today }),
    ).toMatchObject({ ok: true, days: 2 })
  })

  it('still rejects a return on the pick-up date, whatever the times', () => {
    expect(
      validateRentalDates({ from: '2027-06-01', to: '2027-06-01', fromTime: '08:00', toTime: '20:00', today }),
    ).toEqual({ ok: false, error: 'return-before-pickup' })
  })

  it('rejects a time off the half-hour grid', () => {
    expect(
      validateRentalDates({ from: '2027-06-01', to: '2027-06-05', fromTime: '10:15', toTime: '10:00', today }),
    ).toEqual({ ok: false, error: 'invalid-from-time' })
    expect(
      validateRentalDates({ from: '2027-06-01', to: '2027-06-05', fromTime: '10:00', toTime: '25:00', today }),
    ).toEqual({ ok: false, error: 'invalid-to-time' })
  })
})

describe('isTooSoon: a car needs 24 hours of notice', () => {
  const now = '2027-06-01T14:10'

  it('rejects a pick-up less than 24 hours away', () => {
    expect(isTooSoon('2027-06-01', '23:30', now)).toBe(true)
    expect(isTooSoon('2027-06-02', '14:00', now)).toBe(true)
  })

  it('accepts exactly 24 hours and more', () => {
    expect(isTooSoon('2027-06-02', '14:30', now)).toBe(false)
    expect(isTooSoon('2027-06-02', '14:00', '2027-06-01T14:00')).toBe(false)
    expect(isTooSoon('2027-07-01', '00:00', '2027-06-30T00:00')).toBe(false)
  })
})
