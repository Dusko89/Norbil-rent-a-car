// Checks the rental dates and times a guest chose. The same function runs in the browser (to show
// an error next to the field) and on the server (which never trusts the browser).

import {
  MAX_RENTAL_DAYS,
  MIN_NOTICE_HOURS,
  MIN_RENTAL_DAYS,
  RETURN_GRACE_MINUTES,
  type ClockTime,
  type IsoDate,
  type LocalDateTime,
} from '@/data/pricing'
import { daysBetween, minutesOfDay, parseClockTime, parseIsoDate } from './dates'

export type RentalDatesError =
  | 'invalid-from'
  | 'invalid-to'
  | 'invalid-from-time'
  | 'invalid-to-time'
  | 'from-in-past'
  | 'return-before-pickup'
  | 'too-short'
  | 'too-long'

// The field each error belongs to, for the form and for the server's answer.
export type DateField = 'from' | 'to' | 'fromTime' | 'toTime'
export const DATE_ERROR_FIELD: Record<RentalDatesError, DateField> = {
  'invalid-from': 'from',
  'from-in-past': 'from',
  'invalid-to': 'to',
  'return-before-pickup': 'to',
  'too-short': 'to',
  'too-long': 'to',
  'invalid-from-time': 'fromTime',
  'invalid-to-time': 'toTime',
}

export type RentalTimes = { readonly pickUp: ClockTime; readonly dropOff: ClockTime }

export type RentalDatesResult =
  | {
      readonly ok: true
      readonly from: IsoDate
      readonly to: IsoDate
      // Present only when the guest chose times.
      readonly fromTime?: ClockTime
      readonly toTime?: ClockTime
      readonly days: number
    }
  | { readonly ok: false; readonly error: RentalDatesError }

type Input = {
  readonly from: unknown
  readonly to: unknown
  // Optional: the search and the price panel ask only for dates; the request form adds times.
  readonly fromTime?: unknown
  readonly toTime?: unknown
  // Today in Montenegro (todayInMontenegro), passed in so tests and the server agree on it.
  readonly today: IsoDate
}

// A rental runs from the pick-up date to the return date; the number of days is the difference,
// as on the live site (1 June to 8 June is 7 days). With times, a return more than two hours
// later than the pick-up time counts as one more day; an earlier return never takes a day off.
export function rentalDays(from: IsoDate, to: IsoDate, times?: RentalTimes): number {
  const days = daysBetween(from, to)
  if (!times) return days
  const lateBy = minutesOfDay(times.dropOff) - minutesOfDay(times.pickUp)
  return lateBy > RETURN_GRACE_MINUTES ? days + 1 : days
}

// True when the pick-up is less than 24 hours away. Both times are read as clock times in
// Montenegro, so "the same time tomorrow" is always enough, also when the clocks change.
export function isTooSoon(from: IsoDate, fromTime: ClockTime, now: LocalDateTime): boolean {
  const noticeMs = Date.parse(`${from}T${fromTime}Z`) - Date.parse(`${now}Z`)
  return noticeMs < MIN_NOTICE_HOURS * 3_600_000
}

export function validateRentalDates({ from, to, fromTime, toTime, today }: Input): RentalDatesResult {
  const pickUp = parseIsoDate(from)
  if (!pickUp) return { ok: false, error: 'invalid-from' }
  const dropOff = parseIsoDate(to)
  if (!dropOff) return { ok: false, error: 'invalid-to' }

  const withTimes = fromTime !== undefined || toTime !== undefined
  const pickUpTime = parseClockTime(fromTime)
  const dropOffTime = parseClockTime(toTime)
  if (withTimes && !pickUpTime) return { ok: false, error: 'invalid-from-time' }
  if (withTimes && !dropOffTime) return { ok: false, error: 'invalid-to-time' }

  if (daysBetween(today, pickUp) < 0) return { ok: false, error: 'from-in-past' }
  // A return on or before the pick-up date is wrong whatever the times (the old negative price).
  if (daysBetween(pickUp, dropOff) <= 0) return { ok: false, error: 'return-before-pickup' }

  const times = pickUpTime && dropOffTime ? { pickUp: pickUpTime, dropOff: dropOffTime } : undefined
  const days = rentalDays(pickUp, dropOff, times)
  if (days < MIN_RENTAL_DAYS) return { ok: false, error: 'too-short' }
  if (days > MAX_RENTAL_DAYS) return { ok: false, error: 'too-long' }
  return times
    ? { ok: true, from: pickUp, to: dropOff, fromTime: times.pickUp, toTime: times.dropOff, days }
    : { ok: true, from: pickUp, to: dropOff, days }
}
