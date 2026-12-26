import { describe, expect, it } from 'vitest'

import { addDays, daysBetween, parseIsoDate, todayInMontenegro } from './dates'

describe('parseIsoDate', () => {
  it('accepts a real calendar date', () => {
    expect(parseIsoDate('2027-06-01')).toBe('2027-06-01')
    expect(parseIsoDate('2028-02-29')).toBe('2028-02-29') // leap year
  })

  it('rejects impossible dates', () => {
    expect(parseIsoDate('2027-02-29')).toBeUndefined() // not a leap year
    expect(parseIsoDate('2027-04-31')).toBeUndefined()
    expect(parseIsoDate('2027-13-01')).toBeUndefined()
    expect(parseIsoDate('2027-00-10')).toBeUndefined()
  })

  it('rejects other formats and other types', () => {
    for (const value of ['1.6.2027', '2027-6-1', '2027-06-01T10:00', ' 2027-06-01', '', null, undefined, 20270601]) {
      expect(parseIsoDate(value)).toBeUndefined()
    }
  })
})

describe('todayInMontenegro', () => {
  it('uses Montenegrin time, not UTC', () => {
    // 23:30 UTC on 31 May is already 1 June in Montenegro (UTC+2 in summer).
    expect(todayInMontenegro(new Date('2027-05-31T23:30:00Z'))).toBe('2027-06-01')
    // 23:30 UTC on 31 December is 00:30 on 1 January in winter (UTC+1).
    expect(todayInMontenegro(new Date('2027-12-31T23:30:00Z'))).toBe('2028-01-01')
  })

  it('keeps the date before midnight in Montenegro', () => {
    expect(todayInMontenegro(new Date('2027-06-01T21:59:00Z'))).toBe('2027-06-01')
  })
})

describe('daysBetween', () => {
  it('counts calendar days', () => {
    expect(daysBetween('2027-06-01', '2027-06-08')).toBe(7)
    expect(daysBetween('2027-06-01', '2027-06-01')).toBe(0)
    expect(daysBetween('2027-06-08', '2027-06-01')).toBe(-7)
  })

  it('is not changed by the switch to summer or winter time', () => {
    expect(daysBetween('2027-03-27', '2027-03-29')).toBe(2) // clocks go forward on 28 March
    expect(daysBetween('2027-10-30', '2027-11-01')).toBe(2) // clocks go back on 31 October
  })

  it('crosses months and years', () => {
    expect(daysBetween('2027-12-30', '2028-01-02')).toBe(3)
    expect(daysBetween('2028-02-28', '2028-03-01')).toBe(2)
  })
})

describe('addDays', () => {
  it('moves across months and years', () => {
    expect(addDays('2027-06-30', 1)).toBe('2027-07-01')
    expect(addDays('2027-12-31', 1)).toBe('2028-01-01')
    expect(addDays('2027-03-01', -1)).toBe('2027-02-28')
  })
})
