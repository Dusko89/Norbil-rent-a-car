// Structured data (schema.org, JSON-LD): the facts of the page in a form that search engines and
// AI tools read. Guests do not see it, so it may only repeat what the site says elsewhere.

import { company, contact, reviewProfiles } from '@/data/company'
import { pickUpPoints } from '@/data/locations'
import { getDictionary } from '@/i18n'
import { localizedPath, type Locale } from '@/i18n/locales'
import { todayInMontenegro } from './dates'
import { lowestPricePerDay } from './quote'

const SCHEMA = 'https://schema.org'

// The address on norbil.me, also on a test copy: these data always describe the real site.
function absoluteUrl(path: string): string {
  return path === '/' ? `${company.url}/` : `${company.url}${path}`
}

// The company, on every page. The same @id everywhere tells Google it is one company.
// No rating here: Google does not show ratings that a company publishes about itself.
export function companyData(locale: Locale) {
  const t = getDictionary(locale)
  return {
    '@context': SCHEMA,
    '@type': 'AutoRental',
    '@id': `${company.url}/#organization`,
    name: company.legalName,
    alternateName: company.brandName,
    url: absoluteUrl('/'),
    description: t.meta.siteDescription,
    slogan: company.signature,
    logo: absoluteUrl('/brand/norbil-dark.svg'),
    image: absoluteUrl('/images/hero-img.jpg'),
    email: contact.email,
    telephone: contact.phone.e164,
    vatID: company.taxId,
    foundingDate: company.foundingDate,
    address: {
      '@type': 'PostalAddress',
      streetAddress: company.address.street,
      addressLocality: company.address.locality,
      addressCountry: company.address.countryCode,
    },
    contactPoint: [
      contactPoint(contact.phone.e164, ['en', 'sr']),
      contactPoint(contact.phoneNorwegian.e164, ['no']),
    ],
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: '00:00',
      closes: '23:59',
    },
    areaServed: [
      { '@type': 'Country', name: t.footer.country },
      ...pickUpPoints.map((point) => ({
        '@type': point.kind === 'airport' ? 'Airport' : 'City',
        name: t.pickUpPoints[point.id],
        ...(point.iataCode ? { iataCode: point.iataCode } : {}),
      })),
    ],
    currenciesAccepted: 'EUR',
    priceRange: `From €${lowestPricePerDay(todayInMontenegro())} per day`,
    sameAs: [reviewProfiles.google],
  }
}

function contactPoint(telephone: string, availableLanguage: readonly string[]) {
  return { '@type': 'ContactPoint', contactType: 'reservations', telephone, availableLanguage }
}

// path is the English path of the page; the address is written in the page's language.
export function breadcrumbData(locale: Locale, path: string, name: string) {
  const step = (position: number, stepName: string, stepPath: string) => ({
    '@type': 'ListItem',
    position,
    name: stepName,
    item: absoluteUrl(localizedPath(locale, stepPath)),
  })
  return {
    '@context': SCHEMA,
    '@type': 'BreadcrumbList',
    itemListElement: [step(1, 'NORBIL', '/'), step(2, name, path)],
  }
}

export function faqData(items: readonly { readonly q: string; readonly a: string }[]) {
  return {
    '@context': SCHEMA,
    '@type': 'FAQPage',
    mainEntity: items.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  }
}

// "<" is escaped, so no text can end the <script> it is written in.
export function toJsonLd(data: object): string {
  return JSON.stringify(data).replaceAll('<', '\\u003c')
}
