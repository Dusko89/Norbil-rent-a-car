import { describe, expect, it } from 'vitest'

import { getCarById, type Car } from '@/data/cars'
import type { Promotion, Season } from '@/data/pricing'
import { lowestPricePerDay, quote } from './quote'

function car(id: string): Car {
  const found = getCarById(id)
  if (!found) throw new Error(`Test car ${id} is missing from the data`)
  return found
}

const clio = car('renault-clio') // base price 35, excess 600
const fabia = car('skoda-fabia') // base price 40

const noRules = { seasons: [], promotions: [] }

describe('quote with the R1 data (no seasons, no promotions)', () => {
  it('multiplies the base price by the number of days, like the live site', () => {
    const result = quote({ car: clio, from: '2027-06-01', to: '2027-06-08', extraIds: [], fullCoverage: false }, noRules)
    expect(result.days).toBe(7)
    expect(result.rentalTotal).toBe(7 * 35)
    expect(result.total).toBe(7 * 35)
    expect(result.regularRentalTotal).toBeUndefined()
    expect(result.excess).toBe(600)
  })

  it('adds per-day and one-off extras, each counted once', () => {
    const result = quote(
      {
        car: clio,
        from: '2027-06-01',
        to: '2027-06-04',
        extraIds: ['child-seat', 'border-crossing', 'child-seat'],
        fullCoverage: false,
      },
      noRules,
    )
    // child seat 5 per day x 3 days, border crossing 50 once
    expect(result.extras).toEqual([
      { id: 'child-seat', total: 15 },
      { id: 'border-crossing', total: 50 },
    ])
    expect(result.total).toBe(3 * 35 + 15 + 50)
  })

  it('adds full coverage per day and reduces the excess to zero', () => {
    const result = quote({ car: clio, from: '2027-06-01', to: '2027-06-04', extraIds: [], fullCoverage: true }, noRules)
    expect(result.coverageTotal).toBe(3 * clio.fullCoveragePerDay)
    expect(result.total).toBe(3 * 35 + 3 * clio.fullCoveragePerDay)
    expect(result.excess).toBe(0)
  })

  it('refuses a rental shorter than two days instead of returning a wrong price', () => {
    expect(() =>
      quote({ car: clio, from: '2027-06-05', to: '2027-06-02', extraIds: [], fullCoverage: false }, noRules),
    ).toThrow(RangeError)
    expect(() =>
      quote({ car: clio, from: '2027-06-05', to: '2027-06-06', extraIds: [], fullCoverage: false }, noRules),
    ).toThrow(RangeError)
  })
})

const summer: Season = {
  id: 'summer-2027',
  name: 'Summer 2027',
  startDate: '2027-07-01',
  endDate: '2027-08-31',
  pricePerDay: { 'renault-clio': 50 },
}

const julyPromo: Promotion = {
  id: 'july-clio',
  name: 'Clio in early July',
  active: true,
  startDate: '2027-07-01',
  endDate: '2027-07-05',
  carIds: ['renault-clio'],
  pricePerDay: 40,
}

describe('seasons', () => {
  it('prices each day by its own season, so one rental can span two', () => {
    // 29 and 30 June at base 35, then 1 and 2 July at summer 50
    const result = quote(
      { car: clio, from: '2027-06-29', to: '2027-07-03', extraIds: [], fullCoverage: false },
      { seasons: [summer], promotions: [] },
    )
    expect(result.days).toBe(4)
    expect(result.rentalTotal).toBe(35 + 35 + 50 + 50)
  })

  it('keeps the base price for a car the season does not list', () => {
    const result = quote(
      { car: fabia, from: '2027-07-10', to: '2027-07-12', extraIds: [], fullCoverage: false },
      { seasons: [summer], promotions: [] },
    )
    expect(result.rentalTotal).toBe(2 * 40)
  })

  it('includes the last day of the season', () => {
    // 31 August is summer (50); 1 September is back to base (35)
    const result = quote(
      { car: clio, from: '2027-08-31', to: '2027-09-02', extraIds: [], fullCoverage: false },
      { seasons: [summer], promotions: [] },
    )
    expect(result.rentalTotal).toBe(50 + 35)
  })
})

describe('promotions', () => {
  it('replaces the season price on its days and shows the real regular total', () => {
    // 4 and 5 July promo 40, 6 July summer 50
    const result = quote(
      { car: clio, from: '2027-07-04', to: '2027-07-07', extraIds: [], fullCoverage: false },
      { seasons: [summer], promotions: [julyPromo] },
    )
    expect(result.rentalTotal).toBe(40 + 40 + 50)
    expect(result.regularRentalTotal).toBe(50 + 50 + 50)
  })

  it('ignores an inactive promotion and other cars', () => {
    const inactive = { ...julyPromo, active: false }
    expect(
      quote(
        { car: clio, from: '2027-07-01', to: '2027-07-03', extraIds: [], fullCoverage: false },
        { seasons: [summer], promotions: [inactive] },
      ).regularRentalTotal,
    ).toBeUndefined()
    expect(
      quote(
        { car: fabia, from: '2027-07-01', to: '2027-07-03', extraIds: [], fullCoverage: false },
        { seasons: [summer], promotions: [julyPromo] },
      ).rentalTotal,
    ).toBe(2 * 40)
  })

  it('never shows an "earlier price" that is not higher than the promotional one', () => {
    // A promotion priced above the regular price is not a promotion: the guest pays the lower price.
    const odd = { ...julyPromo, pricePerDay: 60 }
    const result = quote(
      { car: clio, from: '2027-07-01', to: '2027-07-03', extraIds: [], fullCoverage: false },
      { seasons: [summer], promotions: [odd] },
    )
    expect(result.rentalTotal).toBe(2 * 50)
    expect(result.regularRentalTotal).toBeUndefined()
  })
})

describe('quote with pick-up and return times', () => {
  it('prices the extra day of a late return like any other day', () => {
    const result = quote(
      {
        car: clio,
        from: '2027-06-01',
        to: '2027-06-08',
        fromTime: '10:00',
        toTime: '13:00',
        extraIds: ['child-seat'],
        fullCoverage: true,
      },
      noRules,
    )
    expect(result.days).toBe(8)
    expect(result.rentalTotal).toBe(8 * 35)
    expect(result.coverageTotal).toBe(8 * clio.fullCoveragePerDay)
    expect(result.extras).toEqual([{ id: 'child-seat', total: 8 * 5 }])
  })
})


describe('lowestPricePerDay: the "from" price', () => {
  const season = (startDate: Season['startDate'], endDate: Season['endDate'], price: number): Season => ({
    id: startDate,
    name: 'Test',
    startDate,
    endDate,
    pricePerDay: { 'volkswagen-up': price },
  })

  it('is the cheapest car on its cheapest day', () => {
    expect(lowestPricePerDay('2027-01-01', noRules)).toBe(30)
    const rules = { seasons: [season('2027-02-01', '2027-03-01', 25)], promotions: [] }
    expect(lowestPricePerDay('2027-01-01', rules)).toBe(25)
  })

  it('ignores a cheap season that is over', () => {
    const rules = { seasons: [season('2027-02-01', '2027-03-01', 25)], promotions: [] }
    expect(lowestPricePerDay('2027-03-02', rules)).toBe(30)
  })
})
