// The estimated price of a rental. The browser shows it, and the server recalculates it from the
// data before it sends anything, so a price sent by the browser is never trusted.
//
// Each day is priced on its own: an active promotion for the car, otherwise the season price,
// otherwise the car's base price. Prices are whole euros, so the sums stay exact.

import { cars, type Car } from '@/data/cars'
import { getExtraById, type ExtraId } from '@/data/extras'
import {
  FULL_COVERAGE_EXCESS,
  MIN_RENTAL_DAYS,
  promotions as currentPromotions,
  seasons as currentSeasons,
  type ClockTime,
  type IsoDate,
  type Promotion,
  type Season,
} from '@/data/pricing'
import { addDays } from './dates'
import { rentalDays } from './rental'

export type PricingRules = {
  readonly seasons: readonly Season[]
  readonly promotions: readonly Promotion[]
}

export type QuoteInput = {
  readonly car: Car
  // Already checked with validateRentalDates.
  readonly from: IsoDate
  readonly to: IsoDate
  // Optional; with both, a return more than two hours late adds a day (rentalDays).
  readonly fromTime?: ClockTime
  readonly toTime?: ClockTime
  readonly extraIds: readonly ExtraId[]
  readonly fullCoverage: boolean
}

export type Quote = {
  readonly days: number
  readonly rentalTotal: number
  // What the same days cost without the promotion. Set only when a promotion lowers the price,
  // so the site can never show an invented "earlier price".
  readonly regularRentalTotal: number | undefined
  readonly extras: readonly { readonly id: ExtraId; readonly total: number }[]
  readonly coverageTotal: number
  readonly total: number
  readonly excess: number
}

const currentRules: PricingRules = { seasons: currentSeasons, promotions: currentPromotions }

export function quote(input: QuoteInput, rules: PricingRules = currentRules): Quote {
  const { car, from, to, fromTime, toTime, fullCoverage } = input
  const times = fromTime && toTime ? { pickUp: fromTime, dropOff: toTime } : undefined
  const days = rentalDays(from, to, times)
  // validateRentalDates catches this first; the check here makes a wrong total impossible.
  if (days < MIN_RENTAL_DAYS) {
    throw new RangeError(`A rental is at least ${MIN_RENTAL_DAYS} days; got ${days}`)
  }

  let rentalTotal = 0
  let regularRentalTotal = 0
  for (let i = 0; i < days; i++) {
    const { price, regularPrice } = priceForDay(car, addDays(from, i), rules)
    rentalTotal += price
    regularRentalTotal += regularPrice
  }

  // Each extra counts once, even if it was sent twice.
  const extras = [...new Set(input.extraIds)].flatMap((id) => {
    const extra = getExtraById(id)
    return extra ? [{ id, total: extra.perDay ? extra.price * days : extra.price }] : []
  })
  const extrasTotal = extras.reduce((sum, extra) => sum + extra.total, 0)
  const coverageTotal = fullCoverage ? car.fullCoveragePerDay * days : 0

  return {
    days,
    rentalTotal,
    regularRentalTotal: regularRentalTotal > rentalTotal ? regularRentalTotal : undefined,
    extras,
    coverageTotal,
    total: rentalTotal + extrasTotal + coverageTotal,
    excess: fullCoverage ? FULL_COVERAGE_EXCESS : car.excess,
  }
}

// The "from" price: the cheapest car on its cheapest day in the year that starts at `from`.
export function lowestPricePerDay(from: IsoDate, rules: PricingRules = currentRules): number {
  const days = Array.from({ length: 365 }, (_, i) => addDays(from, i))
  return Math.min(...cars.flatMap((car) => days.map((day) => priceForDay(car, day, rules).price)))
}

function priceForDay(car: Car, date: IsoDate, rules: PricingRules): { price: number; regularPrice: number } {
  const season = rules.seasons.find((s) => isWithin(date, s.startDate, s.endDate))
  const regularPrice = season?.pricePerDay[car.id] ?? car.pricePerDay

  const promotion = rules.promotions.find(
    (p) => p.active && p.carIds.includes(car.id) && isWithin(date, p.startDate, p.endDate),
  )
  // A promotion only ever lowers the price.
  const price = promotion ? Math.min(promotion.pricePerDay, regularPrice) : regularPrice
  return { price, regularPrice }
}

// Both dates are included. YYYY-MM-DD strings compare correctly as text.
function isWithin(date: IsoDate, start: IsoDate, end: IsoDate): boolean {
  return start <= date && date <= end
}
