// Formatting that depends on the language: prices, car names and drive times.

import type { Car } from '@/data/cars'
import type { IsoDate } from '@/data/pricing'
import { getDictionary } from './index'
import type { Locale } from './locales'

const intlLocales: Record<Locale, string> = { en: 'en-IE', no: 'nb-NO', pl: 'pl-PL' }

// A price in euro the way each language writes it: "€35" in English, "35 €" in Norwegian and Polish.
export function formatEuro(locale: Locale, amount: number): string {
  return new Intl.NumberFormat(intlLocales[locale], {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
  }).format(amount)
}

// Every car is shown as a model "or similar", never with its year.
export function formatCarName(locale: Locale, car: Pick<Car, 'model'>): string {
  return `${car.model} ${getDictionary(locale).car.orSimilar}`
}

// 25 -> "25 min", 60 -> "1 h", 90 -> "1 h 30" (the format of the live site; the same in all three languages).
export function formatDriveTime(minutes: number): string {
  if (minutes < 60) return `${minutes} min`
  const hours = Math.floor(minutes / 60)
  const rest = minutes % 60
  return rest === 0 ? `${hours} h` : `${hours} h ${rest}`
}

// "Tue 1 Jun 2027" the way each language writes it.
export function formatDate(locale: Locale, date: IsoDate): string {
  return new Intl.DateTimeFormat(intlLocales[locale], {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(date))
}

// "1–8 Jun 2027" the way each language writes it. Dates have no time zone, so UTC is used on both ends.
export function formatDateRange(locale: Locale, from: IsoDate, to: IsoDate): string {
  return new Intl.DateTimeFormat(intlLocales[locale], { dateStyle: 'medium', timeZone: 'UTC' }).formatRange(
    new Date(from),
    new Date(to),
  )
}
