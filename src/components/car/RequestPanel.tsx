'use client'

import { usePathname, useSearchParams } from 'next/navigation'
import { Suspense, useEffect, useRef, useState, type FormEvent } from 'react'

import { WhatsAppIcon } from '@/components/icons'
import {
  TripFields,
  dateErrors,
  useNow,
  useToday,
  type TripErrors,
  type TripField,
  type TripValues,
} from '@/components/search/TripFields'
import { getCarById, type Car, type CarId } from '@/data/cars'
import { contact } from '@/data/company'
import { extras, type ExtraId } from '@/data/extras'
import { isPickUpPointId } from '@/data/locations'
import { FULL_COVERAGE_EXCESS, LOST_KEY_FEE, MIN_NOTICE_HOURS } from '@/data/pricing'
import { getDictionary } from '@/i18n'
import { formatCarName, formatDateRange, formatEuro } from '@/i18n/format'
import type { Locale } from '@/i18n/locales'
import { TIME_SLOTS, parseClockTime } from '@/lib/dates'
import { checkGuest, type GuestField, type GuestValues } from '@/lib/guest'
import { quote, type Quote } from '@/lib/quote'
import { DATE_ERROR_FIELD, isTooSoon, validateRentalDates, type DateField } from '@/lib/rental'
// Types only: the server's check uses zod, which must not reach the browser.
import type { RequestErrorCode, RequestErrors, RequestField } from '@/lib/request'
import { readTrip, tripQuery, type Trip } from '@/lib/trip'
import { Field, GuestFields } from './GuestFields'
import { PriceSummary } from './PriceSummary'
import { Turnstile } from './Turnstile'
import styles from './RequestPanel.module.css'

// The panel on a car page: dates, times, cover and extras with the estimated total, then the
// guest's details and "Send request". The total comes from quote(), the same tested function the
// server runs again, so the browser's number is never trusted.
//
// The fallback (an empty form, no total) is what the raw HTML holds; the car's own prices are
// already in the server-rendered page next to it.
export function RequestPanel({ locale, carId }: { locale: Locale; carId: CarId }) {
  // The server page already returned 404 for an unknown car.
  const car = getCarById(carId)
  if (!car) return null
  return (
    <Suspense fallback={<Panel locale={locale} car={car} initial={{}} />}>
      <PanelFromUrl locale={locale} car={car} />
    </Suspense>
  )
}

function PanelFromUrl({ locale, car }: { locale: Locale; car: Car }) {
  return <Panel locale={locale} car={car} initial={readTrip(useSearchParams())} />
}

const REQUEST_URL = '/api/request'
const SEND_TIMEOUT_MS = 15_000
const HUMAN_CHECK_TIMEOUT_MS = 30_000

// The order on the page, so focus goes to the first wrong field.
const FIELD_ORDER: readonly RequestField[] = [
  'loc', 'from', 'to', 'fromTime', 'toTime', 'name', 'email', 'phone', 'flight', 'message', 'consent',
]
const NO_GUEST: GuestValues = { name: '', email: '', phone: '', flight: '', message: '', consent: false }

// The list opens at 08:00. Earlier times stay possible, for early flights, but come last under
// their own heading, which also makes clear that they are the morning of the chosen date.
const DAY_START = '08:00'
const DAY_SLOTS = TIME_SLOTS.filter((slot) => slot >= DAY_START)
const EARLY_SLOTS = TIME_SLOTS.filter((slot) => slot < DAY_START)

const timeOption = (slot: string) => (
  <option key={slot} value={slot}>
    {slot}
  </option>
)

type TimeField = Extract<DateField, 'fromTime' | 'toTime'>

function Panel({ locale, car, initial }: { locale: Locale; car: Car; initial: Trip }) {
  const t = getDictionary(locale)
  const r = t.request
  const pathname = usePathname()
  const today = useToday()
  const now = useNow()
  const euro = (amount: number) => formatEuro(locale, amount)

  const form = useRef<HTMLFormElement>(null)
  const sentTitle = useRef<HTMLHeadingElement>(null)

  const [trip, setTrip] = useState<TripValues>({
    loc: initial.loc ?? '',
    from: initial.from ?? '',
    to: initial.to ?? '',
  })
  const [times, setTimes] = useState<Record<TimeField, string>>({ fromTime: '', toTime: '' })
  const [fullCoverage, setFullCoverage] = useState(false)
  const [extraIds, setExtraIds] = useState<readonly ExtraId[]>([])
  const [guest, setGuest] = useState<GuestValues>(NO_GUEST)
  const [codes, setCodes] = useState<RequestErrors>({})
  const [status, setStatus] = useState<'editing' | 'checking' | 'sending' | 'sent' | 'failed'>('editing')
  const isBusy = status === 'checking' || status === 'sending'

  // Turnstile loads when the guest starts on their details, not for everyone who looks at a car.
  const [needsCheck, setNeedsCheck] = useState(false)
  const [checkIsInteractive, setCheckIsInteractive] = useState(false)
  // A token works once; a new attempt gives the widget a new key, which fetches a fresh token.
  const [attempt, setAttempt] = useState(0)
  const token = useRef<string | undefined>(undefined)
  const checkFailed = useRef(false)

  // The form is replaced by the answer, so move focus there; otherwise it would be lost.
  useEffect(() => {
    if (status === 'sent') sentTitle.current?.focus()
  }, [status])

  // "Send" was pressed before the token arrived. Do not leave the guest waiting for ever, but
  // never interrupt someone who is busy with the check.
  useEffect(() => {
    if (status !== 'checking' || checkIsInteractive) return
    const timer = setTimeout(() => setStatus('failed'), HUMAN_CHECK_TIMEOUT_MS)
    return () => clearTimeout(timer)
  }, [status, checkIsInteractive])

  const clearError = (field: RequestField) => setCodes((old) => ({ ...old, [field]: undefined }))

  function onTripChange(field: TripField, value: string) {
    const next = { ...trip, [field]: value }
    setTrip(next)
    clearError(field)
    // Keep the trip in the address, so a language switch or a shared link keeps it. Only the trip:
    // the guest's details never go into a URL.
    window.history.replaceState(null, '', `${pathname}${tripQuery(readTrip(new URLSearchParams(next)))}`)
  }

  function onTimeChange(field: TimeField, value: string) {
    setTimes((old) => ({ ...old, [field]: value }))
    clearError(field)
  }

  function onGuestChange<F extends GuestField>(field: F, value: GuestValues[F]) {
    setGuest((old) => ({ ...old, [field]: value }))
    clearError(field)
  }

  function toggleExtra(id: ExtraId, on: boolean) {
    setExtraIds((old) => (on ? [...old, id] : old.filter((extra) => extra !== id)))
  }

  // The estimate follows every change. Times count once both are chosen.
  const chosenTimes = times.fromTime && times.toTime ? times : {}
  const dates =
    trip.from && trip.to && today
      ? validateRentalDates({ from: trip.from, to: trip.to, ...chosenTimes, today })
      : undefined
  const estimate: Quote | undefined = dates?.ok ? quote({ car, ...dates, extraIds, fullCoverage }) : undefined

  // Less than 24 hours of notice. Without a time yet, the last one of the day decides, so "today"
  // is known at once. The estimate stays: the guest still needs it to ask on WhatsApp.
  const tooSoon =
    dates?.ok === true &&
    now !== undefined &&
    isTooSoon(dates.from, parseClockTime(times.fromTime) ?? '23:30', now)

  // Wrong dates show at once; everything else shows after the guest tries to send.
  const tripErrors: TripErrors = {
    loc: codes.loc && t.search.errors.location,
    from: codes.from && t.search.errors.from,
    to: codes.to && t.search.errors.to,
    ...(dates && !dates.ok ? dateErrors(t.search, dates.error) : {}),
  }
  const guestErrors = Object.fromEntries(
    (Object.keys(NO_GUEST) as GuestField[]).map((field) => [field, guestErrorText(field, codes[field])]),
  )

  function guestErrorText(field: GuestField, code: RequestErrorCode | undefined): string | undefined {
    if (!code) return undefined
    if (code === 'too-long') return r.errors.tooLong
    if (field === 'email') return code === 'required' ? r.errors.email : r.errors.emailInvalid
    if (field === 'phone') return code === 'required' ? r.errors.phone : r.errors.phoneInvalid
    if (field === 'consent') return r.errors.consent
    return field === 'name' && code === 'required' ? r.errors.name : r.errors.invalid
  }

  function check(): RequestErrors {
    const found: RequestErrors = checkGuest(guest)
    if (!isPickUpPointId(trip.loc)) found.loc = 'required'
    if (!trip.from) found.from = 'invalid-from'
    if (!trip.to) found.to = 'invalid-to'
    if (!times.fromTime) found.fromTime = 'invalid-from-time'
    if (!times.toTime) found.toTime = 'invalid-to-time'
    if (dates && !dates.ok) found[DATE_ERROR_FIELD[dates.error]] = dates.error
    if (tooSoon) found.fromTime = 'too-soon'
    return found
  }

  // Returns false when the error is on nothing the guest can see.
  function showErrors(found: RequestErrors): boolean {
    setCodes(found)
    const first = FIELD_ORDER.find((field) => found[field])
    if (first) form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
    return first !== undefined
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (isBusy || showErrors(check())) return
    setNeedsCheck(true)
    if (token.current) {
      void send(token.current)
      return
    }
    // For example a lost connection when the script should have loaded: try again now.
    if (checkFailed.current) newToken()
    setStatus('checking')
  }

  function onToken(next: string | undefined) {
    token.current = next
    if (next && status === 'checking') void send(next)
  }

  function onCheckError() {
    token.current = undefined
    checkFailed.current = true
    if (status === 'checking') fail()
  }

  function newToken() {
    token.current = undefined
    checkFailed.current = false
    setCheckIsInteractive(false)
    setAttempt((old) => old + 1)
  }

  function fail() {
    setStatus('failed')
    newToken()
  }

  async function send(turnstileToken: string) {
    const website = form.current ? new FormData(form.current).get('website') : ''
    setStatus('sending')
    try {
      const response = await fetch(REQUEST_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          locale,
          carId: car.id,
          ...trip,
          ...times,
          extraIds,
          fullCoverage,
          ...guest,
          website,
          turnstileToken,
        }),
        signal: AbortSignal.timeout(SEND_TIMEOUT_MS),
      })
      if (response.ok) {
        setGuest(NO_GUEST)
        setStatus('sent')
        return
      }
      // 422: the server found something this check did not.
      const answer = response.status === 422 ? ((await response.json()) as { errors?: RequestErrors }) : {}
      if (showErrors(answer.errors ?? {})) {
        setStatus('editing')
        newToken()
      } else fail()
    } catch {
      // Offline, a timeout or an unreadable answer. Nothing is logged: it could hold personal data.
      fail()
    }
  }

  function timeErrorText(field: TimeField): string | undefined {
    if (field === 'fromTime' && (tooSoon || codes.fromTime === 'too-soon')) return r.errors.tooSoon(MIN_NOTICE_HOURS)
    return codes[field] && r.errors[field]
  }

  const covers = [
    { full: false, name: t.carPage.basicCover, excess: car.excess, price: t.carPage.includedTitle },
    {
      full: true,
      name: t.carPage.fullCoverage,
      excess: FULL_COVERAGE_EXCESS,
      price: t.carPage.perDay(euro(car.fullCoveragePerDay)),
    },
  ]

  const place = isPickUpPointId(trip.loc) ? t.pickUpPoints[trip.loc] : undefined
  const tripText = dates?.ok
    ? [
        formatDateRange(locale, dates.from, dates.to),
        place,
        times.fromTime && `${r.fromTime.toLowerCase()} ${times.fromTime}`,
      ]
        .filter(Boolean)
        .join(', ')
    : undefined
  const whatsapp = (
    <a
      className={styles.whatsapp}
      // Only the car and the trip, never the guest's details.
      href={`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(r.whatsappMessage(formatCarName(locale, car), tripText))}`}
      target="_blank"
      rel="noopener noreferrer"
    >
      <WhatsAppIcon />
      {r.whatsapp}
    </a>
  )

  if (status === 'sent') {
    return (
      <section className={styles.panel} aria-labelledby="request-sent-title">
        <h2 id="request-sent-title" ref={sentTitle} tabIndex={-1} className={styles.title}>
          {r.sentTitle}
        </h2>
        <p className={styles.notConfirmed}>{r.sentNotConfirmed}</p>
        <p className={styles.hint}>{r.sentText}</p>
        {whatsapp}
      </section>
    )
  }

  return (
    // method="post" matters: without it, a submit before the script loads would put the guest's
    // details into the address bar. The button is also disabled until then.
    <form
      ref={form}
      className={styles.panel}
      method="post"
      action={REQUEST_URL}
      noValidate
      onSubmit={onSubmit}
      aria-labelledby="price-panel-title"
    >
      <h2 id="price-panel-title" className={styles.title}>
        {t.pricePanel.title}
      </h2>

      <div className={styles.fields}>
        <TripFields
          idPrefix="panel"
          t={t}
          values={trip}
          errors={tripErrors}
          today={today}
          onChange={onTripChange}
          placeClassName={styles.wide}
        />
        {(['fromTime', 'toTime'] as const).map((field) => (
          <Field key={field} id={`panel-${field}`} label={r[field]} error={timeErrorText(field)}>
            {(aria) => (
              <select
                id={`panel-${field}`}
                name={field}
                value={times[field]}
                onChange={(event) => onTimeChange(field, event.target.value)}
                {...aria}
              >
                <option value="">{r.chooseTime}</option>
                {DAY_SLOTS.map(timeOption)}
                <optgroup label={r.earlyMorning}>{EARLY_SLOTS.map(timeOption)}</optgroup>
              </select>
            )}
          </Field>
        ))}
        <div className={styles.wide}>
          <p className={styles.note}>{r.graceNote}</p>
          {/* Always in the page, so screen readers announce the text when it appears. */}
          <div role="status" className={styles.tooSoon}>
            {tooSoon && (
              <>
                <p>{r.tooSoonHelp(MIN_NOTICE_HOURS)}</p>
                {whatsapp}
              </>
            )}
          </div>
        </div>
      </div>

      {/* Guests mix these two up, so they stand together, right above the choice that changes the
          excess and before anything is sent. */}
      <dl className={styles.costs}>
        <div>
          <dt>{t.carPage.deposit}</dt>
          <dd className={styles.amount}>{euro(0)}</dd>
          <dd>{t.carPage.depositMeaning}</dd>
        </div>
        <div>
          <dt>{t.carPage.excess}</dt>
          <dd className={styles.amount}>{euro(fullCoverage ? FULL_COVERAGE_EXCESS : car.excess)}</dd>
          <dd>{t.carPage.excessMeaning}</dd>
        </div>
      </dl>

      {/* The included cover is the starting choice: a paid option is never chosen for the guest. */}
      <fieldset className={styles.options}>
        <legend>{t.pricePanel.cover}</legend>
        {covers.map((cover) => (
          <label key={cover.name} className={styles.cover}>
            <input
              type="radio"
              name="cover"
              checked={fullCoverage === cover.full}
              onChange={() => setFullCoverage(cover.full)}
            />
            <span>
              <strong>{cover.name}</strong>
              <span className={styles.coverExcess}>
                {t.carPage.excess} {euro(cover.excess)}
              </span>
            </span>
            <span className={styles.optionPrice}>{cover.price}</span>
          </label>
        ))}
        {/* Always visible: the guest must see the limits next to the €0, before choosing. */}
        <div className={styles.coverNotes}>
          <p>
            <strong>{t.carPage.coverageIncludes}</strong>
          </p>
          <p>{t.carPage.coverageExcludes(euro(LOST_KEY_FEE))}</p>
        </div>
      </fieldset>

      <fieldset className={styles.options}>
        <legend>{t.pricePanel.options}</legend>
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
        <PriceSummary t={t} estimate={estimate} euro={euro} />
      </div>

      {/* "Estimated price…" already stands under the daily price, right above this panel. */}
      <p className={styles.note}>{t.pricePanel.nothingNow}</p>

      <div className={styles.guestHead}>
        <h3 className={styles.title}>{r.title}</h3>
        <p className={styles.hint}>{r.intro}</p>
      </div>

      {/* A trap for bots: people never see or reach this field, so a filled one is spam. */}
      <div className={styles.trap} inert>
        <label htmlFor="website">Website</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className={styles.guest} onFocus={() => setNeedsCheck(true)}>
        <GuestFields locale={locale} t={t} values={guest} errors={guestErrors} onChange={onGuestChange} />
      </div>

      <section className={styles.before} aria-labelledby="before-title">
        <h3 id="before-title">{r.beforeTitle}</h3>
        <p>{r.beforeText}</p>
      </section>

      <div className={styles.send}>
        {needsCheck && (
          <div className={checkIsInteractive ? styles.check : undefined}>
            <p role="status" className={styles.checkText}>
              {checkIsInteractive && r.securityCheck}
            </p>
            <Turnstile
              key={attempt}
              locale={locale}
              onToken={onToken}
              onError={onCheckError}
              onInteractive={setCheckIsInteractive}
            />
          </div>
        )}
        <button className={styles.submit} type="submit" disabled={!today || isBusy}>
          {isBusy ? r.sending : r.submit}
        </button>
        {/* Always in the page, so screen readers announce the text when it appears. */}
        <p role="alert" className={styles.failed}>
          {status === 'failed' && r.failed}
        </p>
      </div>
      <p className={styles.note}>{r.note}</p>
      {!tooSoon && whatsapp}
    </form>
  )
}
