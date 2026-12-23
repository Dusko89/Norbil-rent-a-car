// Pricing rules, seasons and promotions.
//
// All prices are estimates. The server always recalculates the price from these data;
// a price sent by the browser is never trusted.
//
// Seasons and promotions are empty in R1, so every day uses the car's base price
// (cars.ts), exactly like the live site. Dusko enters them through the admin in R2.

import type { CarId } from './cars'

export const CURRENCY = 'EUR'

// The shortest rental. Checked by the form and again on the server.
export const MIN_RENTAL_DAYS = 2

// Paid full coverage reduces the excess of every car to €0.
export const FULL_COVERAGE_EXCESS = 0

// A calendar date as written in the data, YYYY-MM-DD. The template type catches
// values like "1 June" but not impossible dates, so the server still validates them.
export type IsoDate = `${number}-${number}-${number}`

// --- Seasons ----------------------------------------------------------------
// Each rental day is priced by the season it falls in, so one rental can span two seasons.
// Days outside every season use the car's base price.
// Later: D1 tables `seasons` (id, name, start_date, end_date) and
// `season_prices` (season_id, car_id, price_per_day).

export type Season = {
  readonly id: string
  // Internal name for the admin, for example a year and a label. Not shown to guests.
  readonly name: string
  // Both dates are included in the season.
  readonly startDate: IsoDate
  readonly endDate: IsoDate
  // Price in EUR per day for each car. A car not listed keeps its base price.
  readonly pricePerDay: Partial<Record<CarId, number>>
}

// TODO(Dusko): season dates and prices (plan item O5). Entered through the admin in R2.
export const seasons: readonly Season[] = []

// --- Promotions -------------------------------------------------------------
// A promotion applies by itself, without a code, to the rental days inside its period.
// At most one promotion per day; promotions are never added together.
// A promotion only ever shows a real earlier price, never an invented "was €X".
// Later: D1 tables `promotions` and `promotion_cars` (promotion_id, car_id).

// TODO(Dusko): confirm which kinds of discount are wanted. The plan mentions
// "a new price or a discount"; a fixed new price and a percentage are modelled here.
export type PromotionDiscount =
  | { readonly kind: 'newPricePerDay'; readonly pricePerDay: number }
  | { readonly kind: 'percentOff'; readonly percent: number }

export type Promotion = {
  readonly id: string
  // Internal name for the admin. Not shown to guests.
  readonly name: string
  // Lets the admin switch a promotion off without deleting it.
  readonly active: boolean
  // Travel period: both dates are included.
  readonly startDate: IsoDate
  readonly endDate: IsoDate
  readonly carIds: readonly CarId[]
  readonly discount: PromotionDiscount
}

// TODO(Dusko): promotions are entered through the admin in R2. None exist yet.
export const promotions: readonly Promotion[] = []
