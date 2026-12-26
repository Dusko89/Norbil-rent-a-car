// Checks the rental dates a guest chose. The same function runs in the browser (to show an
// error next to the field) and on the server (which never trusts the browser).

import { MIN_RENTAL_DAYS, type IsoDate } from '@/data/pricing'
import { daysBetween, parseIsoDate } from './dates'

export type RentalDatesError = 'invalid-from' | 'invalid-to' | 'from-in-past' | 'return-before-pickup' | 'too-short'

export type RentalDatesResult =
  | { readonly ok: true; readonly from: IsoDate; readonly to: IsoDate; readonly days: number }
  | { readonly ok: false; readonly error: RentalDatesError }

type Input = {
  readonly from: unknown
  readonly to: unknown
  // Today in Montenegro (todayInMontenegro), passed in so tests and the server agree on it.
  readonly today: IsoDate
}

// A rental runs from the pick-up date to the return date; the number of days is the difference,
// as on the live site (1 June to 8 June is 7 days).
export function validateRentalDates({ from, to, today }: Input): RentalDatesResult {
  const pickUp = parseIsoDate(from)
  if (!pickUp) return { ok: false, error: 'invalid-from' }
  const dropOff = parseIsoDate(to)
  if (!dropOff) return { ok: false, error: 'invalid-to' }
  if (daysBetween(today, pickUp) < 0) return { ok: false, error: 'from-in-past' }

  const days = daysBetween(pickUp, dropOff)
  if (days <= 0) return { ok: false, error: 'return-before-pickup' }
  if (days < MIN_RENTAL_DAYS) return { ok: false, error: 'too-short' }
  return { ok: true, from: pickUp, to: dropOff, days }
}
