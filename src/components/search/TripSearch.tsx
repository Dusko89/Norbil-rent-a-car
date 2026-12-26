'use client'

import { Suspense, useRef, useState, useSyncExternalStore, type FormEvent } from 'react'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'

import { isPickUpPointId, pickUpPoints } from '@/data/locations'
import { MIN_RENTAL_DAYS, type IsoDate } from '@/data/pricing'
import { getDictionary } from '@/i18n'
import { localizedPath, type Locale } from '@/i18n/locales'
import { addDays, parseIsoDate, todayInMontenegro } from '@/lib/dates'
import { validateRentalDates, type RentalDatesError } from '@/lib/rental'
import { readTrip, tripQuery, type Trip } from '@/lib/trip'
import styles from './TripSearch.module.css'

// The search in the hero: pick-up point and dates. It is a plain GET form, so it also works
// without JavaScript (the browser opens /?from=…&to=…&loc=…). With JavaScript it checks the
// fields first, writes the trip into the URL without a reload and scrolls to the fleet.
//
// useSearchParams() needs a Suspense boundary on a statically built page. The fallback is the
// same form, empty, so the search is in the raw HTML and visible on first paint.
export function TripSearch({ locale }: { locale: Locale }) {
  return (
    <Suspense fallback={<SearchForm locale={locale} initial={{}} />}>
      <SearchFromUrl locale={locale} />
    </Suspense>
  )
}

function SearchFromUrl({ locale }: { locale: Locale }) {
  return <SearchForm locale={locale} initial={readTrip(useSearchParams())} />
}

type Field = 'loc' | 'from' | 'to'
type Errors = Partial<Record<Field, string>>
const FIELD_ORDER: readonly Field[] = ['loc', 'from', 'to']

// "Today" must come from the guest's clock, never from the build, or it would go stale.
// On the server it is undefined, so the date fields simply have no minimum in the raw HTML.
const noSubscription = () => () => {}
function useToday(): IsoDate | undefined {
  return useSyncExternalStore(noSubscription, todayInMontenegro, () => undefined)
}

function SearchForm({ locale, initial }: { locale: Locale; initial: Trip }) {
  const t = getDictionary(locale)
  const s = t.search
  const router = useRouter()
  const pathname = usePathname()
  const today = useToday()
  const form = useRef<HTMLFormElement>(null)

  const [loc, setLoc] = useState<string>(initial.loc ?? '')
  const [from, setFrom] = useState<string>(initial.from ?? '')
  const [to, setTo] = useState<string>(initial.to ?? '')
  const [errors, setErrors] = useState<Errors>({})
  const [result, setResult] = useState('')

  // Which field shows which message when the dates do not work.
  const dateErrors: Record<RentalDatesError, Errors> = {
    'invalid-from': { from: s.errors.from },
    'from-in-past': { from: s.errors.fromInPast },
    'invalid-to': { to: s.errors.to },
    'return-before-pickup': { to: s.errors.returnBeforePickup },
    'too-short': { to: s.errors.tooShort(MIN_RENTAL_DAYS) },
  }

  function validate(): { errors: Errors; trip?: Required<Trip>; days?: number } {
    const errors: Errors = {}
    if (!isPickUpPointId(loc)) errors.loc = s.errors.location
    if (!from) errors.from = s.errors.from
    if (!to) errors.to = s.errors.to
    if (!from || !to || !today) return { errors }

    const dates = validateRentalDates({ from, to, today })
    if (!dates.ok) return { errors: { ...errors, ...dateErrors[dates.error] } }
    if (!isPickUpPointId(loc)) return { errors }
    return { errors, trip: { loc, from: dates.from, to: dates.to }, days: dates.days }
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const checked = validate()
    setErrors(checked.errors)

    if (!checked.trip || checked.days === undefined) {
      setResult('')
      const first = FIELD_ORDER.find((field) => checked.errors[field])
      if (first) form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
      return
    }

    setResult(s.result(checked.days, t.pickUpPoints[checked.trip.loc]))
    router.replace(`${pathname}${tripQuery(checked.trip)}`, { scroll: false })
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    document.getElementById('fleet')?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' })
  }

  // The return date starts at the shortest rental after pick-up.
  const fromDate = parseIsoDate(from)
  const toMin = fromDate ? addDays(fromDate, MIN_RENTAL_DAYS) : today

  return (
    <form
      ref={form}
      className={styles.search}
      method="get"
      action={localizedPath(locale, '/')}
      noValidate
      onSubmit={onSubmit}
      aria-label={s.title}
    >
      <div className={`${styles.field} ${styles.place}`}>
        <label htmlFor="search-loc">{s.location}</label>
        <select
          id="search-loc"
          name="loc"
          value={loc}
          onChange={(event) => setLoc(event.target.value)}
          aria-invalid={errors.loc ? true : undefined}
          aria-describedby={errors.loc ? 'search-loc-error' : undefined}
        >
          <option value="">{s.locationPlaceholder}</option>
          {pickUpPoints.map((point) => (
            <option key={point.id} value={point.id}>
              {t.pickUpPoints[point.id]}
            </option>
          ))}
        </select>
        {errors.loc && (
          <p id="search-loc-error" className={styles.error}>
            {errors.loc}
          </p>
        )}
      </div>

      <div className={styles.field}>
        <label htmlFor="search-from">{s.from}</label>
        <input
          id="search-from"
          name="from"
          type="date"
          min={today}
          value={from}
          onChange={(event) => setFrom(event.target.value)}
          aria-invalid={errors.from ? true : undefined}
          aria-describedby={errors.from ? 'search-from-error' : undefined}
        />
        {errors.from && (
          <p id="search-from-error" className={styles.error}>
            {errors.from}
          </p>
        )}
      </div>

      <div className={styles.field}>
        <label htmlFor="search-to">{s.to}</label>
        <input
          id="search-to"
          name="to"
          type="date"
          min={toMin}
          value={to}
          onChange={(event) => setTo(event.target.value)}
          aria-invalid={errors.to ? true : undefined}
          aria-describedby={errors.to ? 'search-to-error' : undefined}
        />
        {errors.to && (
          <p id="search-to-error" className={styles.error}>
            {errors.to}
          </p>
        )}
      </div>

      <button className={styles.submit} type="submit">
        {s.submit}
      </button>

      <p className={styles.result} aria-live="polite">
        {result}
      </p>
    </form>
  )
}
