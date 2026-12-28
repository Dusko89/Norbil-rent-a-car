'use client'

import { useSearchParams } from 'next/navigation'
import { Suspense } from 'react'

import { useToday } from '@/components/search/TripFields'
import { getCarById, type CarId } from '@/data/cars'
import { getDictionary } from '@/i18n'
import { formatEuro } from '@/i18n/format'
import type { Locale } from '@/i18n/locales'
import { quote } from '@/lib/quote'
import { validateRentalDates } from '@/lib/rental'
import { readTrip } from '@/lib/trip'
import styles from './Fleet.module.css'

type Props = { locale: Locale; carId: CarId }

// The estimated total on a card, once the guest has searched with valid dates. It uses the same
// quote() as the car page and the server. Without dates nothing is shown, also in the raw HTML.
export function CardTotal(props: Props) {
  return (
    <Suspense fallback={null}>
      <TotalFromUrl {...props} />
    </Suspense>
  )
}

function TotalFromUrl({ locale, carId }: Props) {
  const t = getDictionary(locale)
  const trip = readTrip(useSearchParams())
  const today = useToday()
  const car = getCarById(carId)
  if (!car || !today || !trip.from || !trip.to) return null

  const dates = validateRentalDates({ from: trip.from, to: trip.to, today })
  if (!dates.ok) return null
  const { total, days } = quote({ car, from: dates.from, to: dates.to, extraIds: [], fullCoverage: false })

  return (
    <p className={styles.total}>
      {t.pricePanel.total}{' '}
      <span className={styles.amount}>
        <strong>{formatEuro(locale, total)}</strong> {t.car.totalForDays(days)}
      </span>
    </p>
  )
}
