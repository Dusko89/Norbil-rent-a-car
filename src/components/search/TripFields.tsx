import { useSyncExternalStore } from 'react'

import { pickUpPoints } from '@/data/locations'
import { MAX_RENTAL_DAYS, MIN_RENTAL_DAYS, type IsoDate, type LocalDateTime } from '@/data/pricing'
import { CalendarIcon, PinIcon } from '@/components/icons'
import type { Dictionary } from '@/i18n'
import { addDays, nowInMontenegro, parseIsoDate, todayInMontenegro } from '@/lib/dates'
import type { RentalDatesError } from '@/lib/rental'
import styles from './TripFields.module.css'

// The three trip fields (pick-up point, pick-up date, return date), shared by the search in the
// hero and the price panel on a car page, so labels, errors and accessibility are written once.

export type TripField = 'loc' | 'from' | 'to'
export type TripValues = Record<TripField, string>
export type TripErrors = Partial<Record<TripField, string>>
export const TRIP_FIELD_ORDER: readonly TripField[] = ['loc', 'from', 'to']

type SearchText = Dictionary['search']

// Which field shows which message when the dates do not work.
export function dateErrors(s: SearchText, error: RentalDatesError): TripErrors {
  switch (error) {
    case 'invalid-from':
    case 'invalid-from-time':
      return { from: s.errors.from }
    case 'from-in-past':
      return { from: s.errors.fromInPast }
    // The search and the panel ask for no times; the request form maps these to its own fields.
    case 'invalid-to':
    case 'invalid-to-time':
      return { to: s.errors.to }
    case 'return-before-pickup':
      return { to: s.errors.returnBeforePickup }
    case 'too-short':
      return { to: s.errors.tooShort(MIN_RENTAL_DAYS) }
    case 'too-long':
      return { to: s.errors.tooLong(MAX_RENTAL_DAYS) }
  }
}

// "Today" must come from the guest's clock, never from the build, or it would go stale.
// On the server it is undefined, so the date fields simply have no minimum in the raw HTML.
const noSubscription = () => () => {}
export function useToday(): IsoDate | undefined {
  return useSyncExternalStore(noSubscription, todayInMontenegro, () => undefined)
}

// The same for the time, read again on every render.
export function useNow(): LocalDateTime | undefined {
  return useSyncExternalStore(noSubscription, nowInMontenegro, () => undefined)
}

type Props = {
  idPrefix: string
  t: Dictionary
  values: TripValues
  errors: TripErrors
  today: IsoDate | undefined
  onChange: (field: TripField, value: string) => void
  // Lets the parent's grid place the wide pick-up field.
  placeClassName?: string
  // The search shows an icon in front of each field.
  iconClassName?: string
}

export function TripFields({ idPrefix, t, values, errors, today, onChange, placeClassName, iconClassName }: Props) {
  const s = t.search
  // Browsers write mm/dd/yyyy in an empty date field. The search shows "Select date" over it until
  // the guest enters the field.
  const selectDate = iconClassName && s.datePlaceholder
  // The return date starts at the shortest rental after pick-up.
  const fromDate = parseIsoDate(values.from)
  const toMin = fromDate ? addDays(fromDate, MIN_RENTAL_DAYS) : today

  const describedBy = (field: TripField) => (errors[field] ? `${idPrefix}-${field}-error` : undefined)
  const error = (field: TripField) =>
    errors[field] && (
      <p id={`${idPrefix}-${field}-error`} className={styles.error}>
        {errors[field]}
      </p>
    )

  return (
    <>
      <div className={`${styles.field} ${placeClassName ?? ''}`}>
        {iconClassName && <PinIcon className={iconClassName} />}
        <label htmlFor={`${idPrefix}-loc`}>{s.location}</label>
        <select
          id={`${idPrefix}-loc`}
          name="loc"
          value={values.loc}
          onChange={(event) => onChange('loc', event.target.value)}
          aria-invalid={errors.loc ? true : undefined}
          aria-describedby={describedBy('loc')}
        >
          <option value="">{s.locationPlaceholder}</option>
          {pickUpPoints.map((point) => (
            <option key={point.id} value={point.id}>
              {t.pickUpPoints[point.id]}
            </option>
          ))}
        </select>
        {error('loc')}
      </div>

      <div className={styles.field}>
        {iconClassName && <CalendarIcon className={iconClassName} />}
        <label htmlFor={`${idPrefix}-from`}>{s.from}</label>
        <input
          id={`${idPrefix}-from`}
          name="from"
          type="date"
          min={today}
          value={values.from}
          data-empty={(selectDate && !values.from) || undefined}
          onChange={(event) => onChange('from', event.target.value)}
          aria-invalid={errors.from ? true : undefined}
          aria-describedby={describedBy('from')}
        />
        {selectDate && !values.from && <span className={styles.placeholder} aria-hidden="true">{selectDate}</span>}
        {error('from')}
      </div>

      <div className={styles.field}>
        {iconClassName && <CalendarIcon className={iconClassName} />}
        <label htmlFor={`${idPrefix}-to`}>{s.to}</label>
        <input
          id={`${idPrefix}-to`}
          name="to"
          type="date"
          min={toMin}
          value={values.to}
          data-empty={(selectDate && !values.to) || undefined}
          onChange={(event) => onChange('to', event.target.value)}
          aria-invalid={errors.to ? true : undefined}
          aria-describedby={describedBy('to')}
        />
        {selectDate && !values.to && <span className={styles.placeholder} aria-hidden="true">{selectDate}</span>}
        {error('to')}
      </div>
    </>
  )
}
