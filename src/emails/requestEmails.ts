// The two emails sent for a rental request: one to NORBIL with everything, one to the guest
// that confirms we received it (never that the car is booked). Both take a request the server
// has already checked and the price it calculated itself.

import { getCarById } from '@/data/cars'
import { contact } from '@/data/company'
import { DEPOSIT } from '@/data/pricing'
import { getDictionary } from '@/i18n'
import { formatCarName, formatDate, formatDateRange, formatEuro } from '@/i18n/format'
import { localeConfig, type Locale } from '@/i18n/locales'
import type { Quote } from '@/lib/quote'
import type { RentalRequest } from '@/lib/request'
import { renderEmail, type Email, type EmailRow } from './layout'
import { guestEmailTexts } from './texts'

type CheckedRequest = { readonly request: RentalRequest; readonly quote: Quote }

export function guestEmail({ request, quote }: CheckedRequest): Email {
  const { locale } = request
  const e = guestEmailTexts[locale]
  const car = carName(request, locale)

  return renderEmail({
    lang: localeConfig[locale].htmlLang,
    subject: e.subject(car, formatDateRange(locale, request.from, request.to)),
    before: [e.greeting(greetingName(request.name)), e.received],
    important: e.notConfirmed,
    table: {
      title: e.summary,
      rows: [[e.car, car], ...tripRows(request, locale), ...priceRows(quote, locale)],
    },
    after: [e.estimate, e.questions(contact.phone.display), e.notYou],
    signature: contact.person,
  })
}

// Internal, so always in English, with the guest's language named for the reply.
export function ownerEmail({ request, quote }: CheckedRequest): Email {
  const locale: Locale = 'en'
  const model = getCarById(request.carId)?.model ?? request.carId

  return renderEmail({
    lang: localeConfig[locale].htmlLang,
    subject: `New request: ${model}, ${formatDateRange(locale, request.from, request.to)}, ${request.name}`,
    before: ['A new rental request from the website. Reply to this email to answer the guest.'],
    table: {
      title: 'Request',
      rows: [
        ['Name', request.name],
        ['Email', request.email],
        ['Phone', request.phone],
        ['Language', localeConfig[request.locale].nativeName],
        ['Car', model],
        ...tripRows(request, locale),
        ['Flight', request.flight ?? '–'],
        ...priceRows(quote, locale),
        ['Message', request.message ?? '–'],
      ],
    },
    after: ['The guest received an automatic email that says the reservation is not confirmed yet.'],
  })
}

function carName(request: RentalRequest, locale: Locale): string {
  const car = getCarById(request.carId)
  return car ? formatCarName(locale, car) : request.carId
}

function tripRows(request: RentalRequest, locale: Locale): EmailRow[] {
  const e = guestEmailTexts[locale]
  const place = getDictionary(locale).pickUpPoints[request.loc]
  return [
    [e.pickUp, `${formatDate(locale, request.from)}, ${request.fromTime}\n${place}`],
    [e.dropOff, `${formatDate(locale, request.to)}, ${request.toTime}`],
  ]
}

// The same prices as the summary on the car page. Deposit and excess come after the total, because
// the guest pays neither of them.
function priceRows(quote: Quote, locale: Locale): EmailRow[] {
  const t = getDictionary(locale)
  const euro = (amount: number) => formatEuro(locale, amount)
  return [
    [t.pricePanel.rental(quote.days), euro(quote.rentalTotal)],
    ...(quote.coverageTotal > 0 ? [[t.carPage.fullCoverage, euro(quote.coverageTotal)] as const] : []),
    ...quote.extras.map((extra) => [t.extras[extra.id], euro(extra.total)] as const),
    [t.pricePanel.total, euro(quote.total)],
    [t.carPage.deposit, euro(DEPOSIT)],
    [guestEmailTexts[locale].excess, euro(quote.excess)],
  ]
}

// Anyone can type another person's address into the form. The guest's email therefore repeats
// nothing they typed except a name made only of letters: no dots, digits or slashes, so no links.
function greetingName(name: string): string | undefined {
  return name.length <= 60 && /^[\p{L}\p{M}' ’-]+$/u.test(name) ? name : undefined
}
