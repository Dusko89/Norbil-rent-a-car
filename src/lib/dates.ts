// Calendar dates as plain YYYY-MM-DD strings and times as HH:MM. There are no time zones here,
// except for "today" and "now", which are today and now in Montenegro.

import { TIME_STEP_MINUTES, type ClockTime, type IsoDate, type LocalDateTime } from '@/data/pricing'

const MS_PER_DAY = 86_400_000
const ISO_DATE = /^(\d{4})-(\d{2})-(\d{2})$/
const CLOCK_TIME = /^([01]\d|2[0-3]):([0-5]\d)$/

// Returns the date if the value is a real calendar date written as YYYY-MM-DD, otherwise undefined.
// Used at every boundary (URL parameters, the form, the server), so it accepts unknown input.
export function parseIsoDate(value: unknown): IsoDate | undefined {
  if (typeof value !== 'string') return undefined
  const match = ISO_DATE.exec(value)
  if (!match) return undefined
  const [, year, month, day] = match.map(Number) as [number, number, number, number]
  const date = new Date(Date.UTC(year, month - 1, day))
  // Date.UTC rolls 31 April over to 1 May; a real date survives the round trip unchanged.
  const isRealDate =
    date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day
  return isRealDate ? (value as IsoDate) : undefined
}

// Today's date in Montenegro. The live site used UTC, so between midnight and 01:00 (02:00 in summer)
// guests could still pick yesterday. `now` is a parameter so tests can fix the time.
export function todayInMontenegro(now: Date = new Date()): IsoDate {
  // The en-CA format writes dates as YYYY-MM-DD.
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Podgorica',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(now) as IsoDate
}

// The date and time on a clock in Montenegro now, to the minute.
export function nowInMontenegro(now: Date = new Date()): LocalDateTime {
  const time = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Podgorica',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).format(now) as ClockTime
  return `${todayInMontenegro(now)}T${time}`
}

// Whole days from one date to another. Counted in UTC, so summer and winter time do not matter.
export function daysBetween(from: IsoDate, to: IsoDate): number {
  return Math.round((toUtcMs(to) - toUtcMs(from)) / MS_PER_DAY)
}

export function addDays(date: IsoDate, days: number): IsoDate {
  return new Date(toUtcMs(date) + days * MS_PER_DAY).toISOString().slice(0, 10) as IsoDate
}

function toUtcMs(date: IsoDate): number {
  const [year, month, day] = date.split('-').map(Number) as [number, number, number]
  return Date.UTC(year, month - 1, day)
}

// Returns the time if it is HH:MM between 00:00 and 23:30 on the half-hour grid, otherwise
// undefined. Like parseIsoDate, it is used at every boundary, so it accepts unknown input.
export function parseClockTime(value: unknown): ClockTime | undefined {
  if (typeof value !== 'string') return undefined
  const match = CLOCK_TIME.exec(value)
  if (!match) return undefined
  return Number(match[2]) % TIME_STEP_MINUTES === 0 ? (value as ClockTime) : undefined
}

// Minutes since midnight, for comparing two times.
export function minutesOfDay(time: ClockTime): number {
  const [hours, minutes] = time.split(':').map(Number) as [number, number]
  return hours * 60 + minutes
}

// Every time a guest can choose: 00:00, 00:30, … 23:30.
export const TIME_SLOTS: readonly ClockTime[] = Array.from({ length: (24 * 60) / TIME_STEP_MINUTES }, (_, i) => {
  const minutes = i * TIME_STEP_MINUTES
  const hh = String(Math.floor(minutes / 60)).padStart(2, '0')
  const mm = String(minutes % 60).padStart(2, '0')
  return `${hh}:${mm}` as ClockTime
})
