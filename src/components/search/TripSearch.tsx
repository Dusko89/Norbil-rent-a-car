'use client'

import { Suspense, useRef, useState, type FormEvent } from 'react'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'

import { SearchIcon } from '@/components/icons'
import { isPickUpPointId, type PickUpPointId } from '@/data/locations'
import { getDictionary } from '@/i18n'
import { localizedPath, type Locale } from '@/i18n/locales'
import { validateRentalDates } from '@/lib/rental'
import { readTrip, tripQuery, type Trip } from '@/lib/trip'
import {
  TRIP_FIELD_ORDER,
  TripFields,
  dateErrors,
  useToday,
  type TripErrors,
  type TripField,
  type TripValues,
} from './TripFields'
import styles from './TripSearch.module.css'
import { writePickUpPoint } from './writePickUpPoint'

// The search in the hero: pick-up point and dates. It is a plain GET form, so it also works
// without JavaScript (the browser opens /?from=…&to=…&loc=…). With JavaScript it checks the
// fields first, writes the trip into the URL without a reload and scrolls to the fleet.
//
// useSearchParams() needs a Suspense boundary on a statically built page. The fallback is the
// same form, empty, so the search is in the raw HTML and visible on first paint.
//
// An airport page passes its own path and pick-up point; the guest can still choose another.
type Props = { locale: Locale; path?: string; defaultLoc?: PickUpPointId }

export function TripSearch(props: Props) {
  return (
    <Suspense fallback={<SearchForm {...props} initial={{ loc: props.defaultLoc }} />}>
      <SearchFromUrl {...props} />
    </Suspense>
  )
}

function SearchFromUrl(props: Props) {
  const trip = readTrip(useSearchParams())
  return <SearchForm {...props} initial={{ ...trip, loc: trip.loc ?? props.defaultLoc }} urlLoc={trip.loc} />
}

function SearchForm({ locale, path = '/', initial, urlLoc }: Props & { initial: Trip; urlLoc?: PickUpPointId }) {
  const t = getDictionary(locale)
  const s = t.search
  const router = useRouter()
  const pathname = usePathname()
  const today = useToday()
  const form = useRef<HTMLFormElement>(null)

  const [values, setValues] = useState<TripValues>({
    loc: initial.loc ?? '',
    from: initial.from ?? '',
    to: initial.to ?? '',
  })
  // The guest can also pick the place on the map further down, which writes it into the URL.
  const [lastUrlLoc, setLastUrlLoc] = useState(urlLoc)
  if (urlLoc !== lastUrlLoc) {
    setLastUrlLoc(urlLoc)
    if (urlLoc) setValues((old) => ({ ...old, loc: urlLoc }))
  }
  const [errors, setErrors] = useState<TripErrors>({})
  const [result, setResult] = useState('')

  function onChange(field: TripField, value: string) {
    setValues((old) => ({ ...old, [field]: value }))
    // The message goes as soon as the guest corrects the field. "Return too early" also depends on
    // the pick-up date, so a new pick-up date clears it too, unless the return date is still empty.
    const clearsReturn = field === 'from' && values.to !== ''
    setErrors((old) => ({ ...old, [field]: undefined, ...(clearsReturn && { to: undefined }) }))
    if (field !== 'loc') return
    // The pick-up point goes into the URL at once, so the map and the distance table follow it. The dates wait
    // for the search button, which checks them first.
    writePickUpPoint(isPickUpPointId(value) ? value : undefined)
  }

  function validate(): { errors: TripErrors; trip?: Required<Trip>; days?: number } {
    const { loc, from, to } = values
    const errors: TripErrors = {}
    if (!isPickUpPointId(loc)) errors.loc = s.errors.location
    if (!from) errors.from = s.errors.from
    if (!to) errors.to = s.errors.to
    if (!from || !to || !today) return { errors }

    const dates = validateRentalDates({ from, to, today })
    if (!dates.ok) return { errors: { ...errors, ...dateErrors(s, dates.error) } }
    if (!isPickUpPointId(loc)) return { errors }
    return { errors, trip: { loc, from: dates.from, to: dates.to }, days: dates.days }
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const checked = validate()
    setErrors(checked.errors)

    if (!checked.trip || checked.days === undefined) {
      setResult('')
      const first = TRIP_FIELD_ORDER.find((field) => checked.errors[field])
      if (first) form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
      return
    }

    setResult(s.result(checked.days, t.pickUpPoints[checked.trip.loc]))
    router.replace(`${pathname}${tripQuery(checked.trip)}`, { scroll: false })
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    document.getElementById('fleet')?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' })
  }

  return (
    <form
      ref={form}
      className={styles.search}
      method="get"
      action={localizedPath(locale, path)}
      noValidate
      onSubmit={onSubmit}
      aria-label={s.title}
    >
      <TripFields
        idPrefix="search"
        t={t}
        values={values}
        errors={errors}
        today={today}
        onChange={onChange}
        placeClassName={styles.place}
        iconClassName={styles.icon}
      />

      <button className={styles.submit} type="submit">
        <SearchIcon />
        {s.submit}
      </button>

      <p className={styles.result} aria-live="polite">
        {result}
      </p>
    </form>
  )
}
