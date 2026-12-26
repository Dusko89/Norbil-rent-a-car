import type { ReactNode } from 'react'

import type { Dictionary } from '@/i18n'
import { localizedPath, type Locale } from '@/i18n/locales'
import { GUEST_MAX_LENGTH, type GuestField, type GuestValues } from '@/lib/guest'
import fieldStyles from '@/components/search/TripFields.module.css'
import styles from './RequestPanel.module.css'

type Aria = { 'aria-invalid'?: true; 'aria-describedby'?: string }

type FieldProps = {
  id: string
  label: string
  note?: string
  error?: string
  className?: string
  children: (aria: Aria) => ReactNode
}

// A label, its control and the error under it, tied together for screen readers.
export function Field({ id, label, note, error, className, children }: FieldProps) {
  const errorId = `${id}-error`
  return (
    <div className={`${fieldStyles.field} ${className ?? ''}`}>
      <label htmlFor={id}>
        {label}
        {note && ` (${note})`}
      </label>
      {children(error ? { 'aria-invalid': true, 'aria-describedby': errorId } : {})}
      {error && (
        <p id={errorId} className={fieldStyles.error}>
          {error}
        </p>
      )}
    </div>
  )
}

type Props = {
  locale: Locale
  t: Dictionary
  values: GuestValues
  errors: Partial<Record<GuestField, string>>
  onChange: <F extends GuestField>(field: F, value: GuestValues[F]) => void
}

// One-line fields. The browser can fill in the first three by itself (autocomplete).
const TEXT_FIELDS = [
  { name: 'name', type: 'text', autoComplete: 'name', required: true },
  { name: 'email', type: 'email', autoComplete: 'email', required: true },
  { name: 'phone', type: 'tel', autoComplete: 'tel', required: true },
  { name: 'flight', type: 'text', autoComplete: 'off', required: false },
] as const

export function GuestFields({ locale, t, values, errors, onChange }: Props) {
  const r = t.request

  return (
    <>
      <div className={styles.fields}>
        {TEXT_FIELDS.map(({ name, type, autoComplete, required }) => (
          <Field
            key={name}
            id={`guest-${name}`}
            label={r[name]}
            note={required ? undefined : r.optional}
            error={errors[name]}
          >
            {(aria) => (
              <input
                id={`guest-${name}`}
                name={name}
                type={type}
                autoComplete={autoComplete}
                maxLength={GUEST_MAX_LENGTH[name]}
                aria-required={required || undefined}
                value={values[name]}
                onChange={(event) => onChange(name, event.target.value)}
                {...aria}
              />
            )}
          </Field>
        ))}

        <Field id="guest-message" label={r.message} note={r.optional} error={errors.message} className={styles.wide}>
          {(aria) => (
            <textarea
              id="guest-message"
              name="message"
              rows={4}
              maxLength={GUEST_MAX_LENGTH.message}
              value={values.message}
              onChange={(event) => onChange('message', event.target.value)}
              {...aria}
            />
          )}
        </Field>
      </div>

      <div>
        <div className={styles.consent}>
          <input
            id="guest-consent"
            name="consent"
            type="checkbox"
            aria-required
            checked={values.consent}
            onChange={(event) => onChange('consent', event.target.checked)}
            aria-invalid={errors.consent ? true : undefined}
            aria-describedby={errors.consent ? 'guest-consent-error' : undefined}
          />
          {/* The links open in a new tab, so the guest does not lose what they typed. */}
          <label htmlFor="guest-consent">
            {r.consent.before}
            <a href={localizedPath(locale, '/privacy')} target="_blank" rel="noopener">
              {r.consent.privacy}
            </a>
            {r.consent.between}
            <a href={localizedPath(locale, '/terms')} target="_blank" rel="noopener">
              {r.consent.terms}
            </a>
            {r.consent.after}
          </label>
        </div>
        {errors.consent && (
          <p id="guest-consent-error" className={fieldStyles.error}>
            {errors.consent}
          </p>
        )}
      </div>
    </>
  )
}
