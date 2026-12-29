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

// A technical limit, not a business rule: the price is added up day by day, so a mistyped or
// hostile year (9999) must not keep the server or the page busy.
export const MAX_RENTAL_DAYS = 365

// A car needs this much notice before pick-up (decided 26 December 2026). Guests who need one
// sooner are asked to write on WhatsApp instead.
export const MIN_NOTICE_HOURS = 24

// A return up to this much later than the pick-up time does not count as a new day
// (decided 26 December 2026). Pick-up and return times are chosen in half hours.
export const RETURN_GRACE_MINUTES = 120
export const TIME_STEP_MINUTES = 30

// No car has a deposit.
export const DEPOSIT = 0

// Paid full coverage reduces the excess of every car to €0.
export const FULL_COVERAGE_EXCESS = 0

// What a guest pays for a lost key, in EUR. No cover includes it (decided 29 December 2026).
export const LOST_KEY_FEE = 100

// The most a guest pays, in EUR, when the police charge for a damage report (decided 29 December 2026).
export const MAX_POLICE_REPORT_FEE = 50

// A calendar date as written in the data, YYYY-MM-DD. The template type catches
// values like "1 June" but not impossible dates, so the server still validates them.
export type IsoDate = `${number}-${number}-${number}`

// A time of day as HH:MM on the half-hour grid, for example 09:30.
export type ClockTime = `${number}:${number}`

// A date and time on a clock in Montenegro, for example 2027-06-01T14:10.
export type LocalDateTime = `${IsoDate}T${ClockTime}`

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

// Season dates and prices are entered through the admin in R2.
export const seasons: readonly Season[] = []

// --- Promotions -------------------------------------------------------------
// A promotion applies by itself, without a code, to the rental days inside its period.
// At most one promotion per day; promotions are never added together.
// A promotion only ever shows a real earlier price, never an invented "was €X".
// Later: D1 tables `promotions` and `promotion_cars` (promotion_id, car_id).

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
  // The promotional price in EUR per day. There are no percentage discounts.
  readonly pricePerDay: number
}

// Promotions are entered through the admin in R2. None exist yet.
export const promotions: readonly Promotion[] = []
