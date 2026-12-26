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
import type { ClockTime, IsoDate } from '@/data/pricing'
import { LOCALES } from '@/i18n/locales'
import { quote, type Quote } from './quote'
import { validateRentalDates, type RentalDatesError } from './rental'

const MAX_LENGTH = { name: 100, email: 254, phone: 30, flight: 20, message: 2000 } as const

// Line breaks and other control characters in a one-line field could forge email headers.
const ONE_LINE = /^[^\p{Cc}\u2028\u2029]*$/u
// People write phone numbers in many ways; only the characters and the digit count are checked.
const PHONE = /^\+?[\d\s().\/-]+$/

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
  name: requiredText(MAX_LENGTH.name).regex(ONE_LINE, { error: 'invalid' }),
  email: requiredText(MAX_LENGTH.email).pipe(z.email({ error: 'invalid' })),
  phone: requiredText(MAX_LENGTH.phone)
    .regex(PHONE, { error: 'invalid' })
    .refine((value) => isPhoneLength(value.replace(/\D/g, '').length), { error: 'invalid' }),
  flight: text(MAX_LENGTH.flight).regex(ONE_LINE, { error: 'invalid' }).optional().transform(emptyToUndefined),
  message: text(MAX_LENGTH.message).optional().transform(emptyToUndefined),
  consent: z.literal(true, { error: 'required' }),
})

// International numbers have at most 15 digits.
function isPhoneLength(digits: number): boolean {
  return digits >= 6 && digits <= 15
}

type DateField = 'from' | 'to' | 'fromTime' | 'toTime'
export type RequestField = keyof z.infer<typeof fields> | DateField
export type RequestErrorCode = 'required' | 'invalid' | 'too-long' | RentalDatesError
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

const DATE_ERROR_FIELD: Record<RentalDatesError, DateField> = {
  'invalid-from': 'from',
  'from-in-past': 'from',
  'invalid-to': 'to',
  'return-before-pickup': 'to',
  'too-short': 'to',
  'too-long': 'to',
  'invalid-from-time': 'fromTime',
  'invalid-to-time': 'toTime',
}

export function parseRentalRequest(body: unknown, today: IsoDate): RentalRequestResult {
  // A body that is not an object is treated as an empty one, so every required field is reported.
  const input = typeof body === 'object' && body !== null ? (body as Record<string, unknown>) : {}

  const parsed = fields.safeParse(input)
  // The two-hour rule needs both times, so a missing time is checked as an empty one: an error.
  const dates = validateRentalDates({
    from: input.from,
    to: input.to,
    fromTime: input.fromTime ?? '',
    toTime: input.toTime ?? '',
    today,
  })

  const errors: RequestErrors = {}
  for (const issue of parsed.error?.issues ?? []) {
    const field = issue.path[0] as RequestField
    // The first problem of a field is the most useful one ("required" before "invalid").
    errors[field] ??= issue.message as RequestErrorCode
  }
  if (!dates.ok) errors[DATE_ERROR_FIELD[dates.error]] = dates.error

  const car = parsed.success ? getCarById(parsed.data.carId) : undefined
  if (!parsed.success || !dates.ok || !dates.fromTime || !dates.toTime || !car) return { ok: false, errors }

  const { from, to, fromTime, toTime, days } = dates
  const { extraIds, fullCoverage } = parsed.data
  return {
    ok: true,
    request: { ...parsed.data, from, to, fromTime, toTime, days },
    quote: quote({ car, from, to, fromTime, toTime, extraIds, fullCoverage }),
  }
}
