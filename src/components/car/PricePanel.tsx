'use client'

import { usePathname, useSearchParams } from 'next/navigation'
import { Suspense, useState } from 'react'

import { getCarById, type CarId } from '@/data/cars'
import { extras, type ExtraId } from '@/data/extras'
import { getDictionary } from '@/i18n'
import { formatEuro } from '@/i18n/format'
import type { Locale } from '@/i18n/locales'
import { quote, type Quote } from '@/lib/quote'
import { validateRentalDates } from '@/lib/rental'
import { readTrip, tripQuery, type Trip } from '@/lib/trip'
import {
  TripFields,
  dateErrors,
  useToday,
  type TripErrors,
  type TripField,
  type TripValues,
} from '@/components/search/TripFields'
import styles from './PricePanel.module.css'

// The price panel on a car page: dates, full coverage and extras, with the estimated total.
// The total comes from quote(), the same tested function the server will run again in Phase 4
// before anything is sent, so the browser's number is never trusted. The request form joins
// this panel in Phase 4.
//
// The fallback (empty fields, no total) is what the raw HTML holds; the car's own prices are
// already in the server-rendered page next to it.
export function PricePanel({ locale, carId }: { locale: Locale; carId: CarId }) {
  return (
    <Suspense fallback={<Panel locale={locale} carId={carId} initial={{}} />}>
      <PanelFromUrl locale={locale} carId={carId} />
    </Suspense>
  )
}

function PanelFromUrl({ locale, carId }: { locale: Locale; carId: CarId }) {
  return <Panel locale={locale} carId={carId} initial={readTrip(useSearchParams())} />
}

function Panel({ locale, carId, initial }: { locale: Locale; carId: CarId; initial: Trip }) {
  const t = getDictionary(locale)
  const p = t.pricePanel
  const pathname = usePathname()
  const today = useToday()
  const euro = (amount: number) => formatEuro(locale, amount)
  // carId comes from the server page, which already returned 404 for an unknown car.
  const car = getCarById(carId)

  const [values, setValues] = useState<TripValues>({
    loc: initial.loc ?? '',
    from: initial.from ?? '',
    to: initial.to ?? '',
  })
  const [fullCoverage, setFullCoverage] = useState(false)
  const [extraIds, setExtraIds] = useState<readonly ExtraId[]>([])

  // The pick-up point does not change the price; it is kept for the request form (Phase 4).
  function onChange(field: TripField, value: string) {
    const next = { ...values, [field]: value }
    setValues(next)
    // Keep the trip in the address, so a language switch or a shared link keeps it.
    // Next.js picks up history.replaceState, so useSearchParams stays in step.
    const trip = readTrip(new URLSearchParams(next))
    window.history.replaceState(null, '', `${pathname}${tripQuery(trip)}`)
  }

  function toggleExtra(id: ExtraId, on: boolean) {
    setExtraIds((old) => (on ? [...old, id] : old.filter((extra) => extra !== id)))
  }

  // Errors show only once both dates are chosen, so the guest is not scolded while typing.
  let errors: TripErrors = {}
  let estimate: Quote | undefined
  if (car && values.from && values.to && today) {
    const dates = validateRentalDates({ from: values.from, to: values.to, today })
    if (dates.ok) estimate = quote({ car, from: dates.from, to: dates.to, extraIds, fullCoverage })
    else errors = dateErrors(t.search, dates.error)
  }
  if (!car) return null

  return (
    <section className={styles.panel} aria-labelledby="price-panel-title">
      <h2 id="price-panel-title" className={styles.title}>
        {p.title}
      </h2>

      <div className={styles.fields}>
        <TripFields
          idPrefix="panel"
          t={t}
          values={values}
          errors={errors}
          today={today}
          onChange={onChange}
          placeClassName={styles.place}
        />
      </div>

      <fieldset className={styles.options}>
        <legend>{p.options}</legend>
        <label className={styles.option}>
          <input
            type="checkbox"
            checked={fullCoverage}
            onChange={(event) => setFullCoverage(event.target.checked)}
          />
          <span>{t.carPage.fullCoverage}</span>
          <span className={styles.optionPrice}>{t.carPage.perDay(euro(car.fullCoveragePerDay))}</span>
        </label>
        {extras.map((extra) => (
          <label key={extra.id} className={styles.option}>
            <input
              type="checkbox"
              checked={extraIds.includes(extra.id)}
              onChange={(event) => toggleExtra(extra.id, event.target.checked)}
            />
            <span>{t.extras[extra.id]}</span>
            <span className={styles.optionPrice}>
              {extra.perDay ? t.carPage.perDay(euro(extra.price)) : t.carPage.perRental(euro(extra.price))}
            </span>
          </label>
        ))}
      </fieldset>

      <div className={styles.summary} aria-live="polite">
        {estimate ? (
          <>
            <dl className={styles.lines}>
              <div>
                <dt>{p.rental(estimate.days)}</dt>
                <dd>
                  {estimate.regularRentalTotal !== undefined && (
                    <s className={styles.regular}>
                      <span className="visually-hidden">{p.regularPrice} </span>
                      {euro(estimate.regularRentalTotal)}
                    </s>
                  )}{' '}
                  {euro(estimate.rentalTotal)}
                </dd>
              </div>
              {estimate.coverageTotal > 0 && (
                <div>
                  <dt>{t.carPage.fullCoverage}</dt>
                  <dd>{euro(estimate.coverageTotal)}</dd>
                </div>
              )}
              {estimate.extras.map((extra) => (
                <div key={extra.id}>
                  <dt>{t.extras[extra.id]}</dt>
                  <dd>{euro(extra.total)}</dd>
                </div>
              ))}
              <div className={styles.excess}>
                <dt>{p.excess}</dt>
                <dd>{euro(estimate.excess)}</dd>
              </div>
            </dl>
            <p className={styles.total}>
              <span>{p.total}</span>
              <strong>{euro(estimate.total)}</strong>
            </p>
          </>
        ) : (
          <p className={styles.hint}>{p.chooseDates}</p>
        )}
      </div>

      {/* "Estimated price…" already stands under the daily price, right above this panel. */}
      <p className={styles.note}>{p.nothingNow}</p>
    </section>
  )
}
