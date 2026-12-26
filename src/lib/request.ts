// Checks a rental request on the server. Everything the browser sends is untrusted: each field is
// checked and limited in length, unknown fields are dropped, and the price is calculated again
// from the data. A checked request is still only a request, never a booking.
//
// Errors are codes, not text. The form shows them in the guest's language, and they are safe to
// log because they never contain what the guest typed.

import { z } from 'zod'

import { getCarById, isCarId, type CarId } from '@/data/cars'
import { extras, isExtraId, type ExtraId } from '@/data/extras'
import { isPickUpPointId, type PickUpPointId } from '@/data/locations'
import type { ClockTime, IsoDate, LocalDateTime } from '@/data/pricing'
import { LOCALES } from '@/i18n/locales'
import { GUEST_MAX_LENGTH, ONE_LINE, isPhone, type GuestErrorCode } from './guest'
import { quote, type Quote } from './quote'
import { DATE_ERROR_FIELD, isTooSoon, validateRentalDates, type DateField, type RentalDatesError } from './rental'

const text = (max: number) => z.string({ error: 'required' }).trim().max(max, { error: 'too-long' })
const requiredText = (max: number) => text(max).min(1, { error: 'required' })
const emptyToUndefined = (value: string | undefined) => value || undefined

const fields = z.object({
  locale: z.enum(LOCALES, { error: 'invalid' }),
  carId: z.custom<CarId>((value) => typeof value === 'string' && isCarId(value), { error: 'invalid' }),
  loc: z
    .string({ error: 'required' })
    .min(1, { error: 'required' })
    .pipe(z.custom<PickUpPointId>((value) => isPickUpPointId(String(value)), { error: 'invalid' })),
  extraIds: z
    .array(
      z.custom<ExtraId>((value) => typeof value === 'string' && isExtraId(value), { error: 'invalid' }),
      { error: 'invalid' },
    )
    .max(extras.length, { error: 'invalid' }),
  fullCoverage: z.boolean({ error: 'invalid' }),
  name: requiredText(GUEST_MAX_LENGTH.name).regex(ONE_LINE, { error: 'invalid' }),
  email: requiredText(GUEST_MAX_LENGTH.email).pipe(z.email({ error: 'invalid' })),
  phone: requiredText(GUEST_MAX_LENGTH.phone).refine(isPhone, { error: 'invalid' }),
  flight: text(GUEST_MAX_LENGTH.flight).regex(ONE_LINE, { error: 'invalid' }).optional().transform(emptyToUndefined),
  message: text(GUEST_MAX_LENGTH.message).optional().transform(emptyToUndefined),
  consent: z.literal(true, { error: 'required' }),
})

export type RequestField = keyof z.infer<typeof fields> | DateField
export type RequestErrorCode = GuestErrorCode | RentalDatesError | 'too-soon'
export type RequestErrors = Partial<Record<RequestField, RequestErrorCode>>

export type RentalRequest = z.infer<typeof fields> & {
  readonly from: IsoDate
  readonly to: IsoDate
  readonly fromTime: ClockTime
  readonly toTime: ClockTime
  readonly days: number
}

export type RentalRequestResult =
  | { readonly ok: true; readonly request: RentalRequest; readonly quote: Quote }
  | { readonly ok: false; readonly errors: RequestErrors }

export function parseRentalRequest(body: unknown, now: LocalDateTime): RentalRequestResult {
  // A body that is not an object is treated as an empty one, so every required field is reported.
  const input = typeof body === 'object' && body !== null ? (body as Record<string, unknown>) : {}

  const parsed = fields.safeParse(input)
  // The two-hour rule needs both times, so a missing time is checked as an empty one: an error.
  const dates = validateRentalDates({
    from: input.from,
    to: input.to,
    fromTime: input.fromTime ?? '',
    toTime: input.toTime ?? '',
    today: now.slice(0, 10) as IsoDate,
  })

  const errors: RequestErrors = {}
  for (const issue of parsed.error?.issues ?? []) {
    const field = issue.path[0] as RequestField
    // The first problem of a field is the most useful one ("required" before "invalid").
    errors[field] ??= issue.message as RequestErrorCode
  }
  if (!dates.ok) errors[DATE_ERROR_FIELD[dates.error]] = dates.error
  const tooSoon = dates.ok && dates.fromTime !== undefined && isTooSoon(dates.from, dates.fromTime, now)
  if (tooSoon) errors.fromTime = 'too-soon'

  const car = parsed.success ? getCarById(parsed.data.carId) : undefined
  if (!parsed.success || !dates.ok || !dates.fromTime || !dates.toTime || tooSoon || !car) return { ok: false, errors }

  const { from, to, fromTime, toTime, days } = dates
  const { extraIds, fullCoverage } = parsed.data
  return {
    ok: true,
    request: { ...parsed.data, from, to, fromTime, toTime, days },
    quote: quote({ car, from, to, fromTime, toTime, extraIds, fullCoverage }),
  }
}
