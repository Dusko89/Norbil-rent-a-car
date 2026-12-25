// Interface text for the shared parts of the site (header, footer, car page skeleton, 404).
// Phase 2 moves all page text into full dictionaries; this file only covers step 1.4.
//
// UiText lists every key. Each language must provide all of them, so a missing
// translation fails the type check instead of showing an empty label.

import type { Fuel, Transmission } from '@/data/cars'

import type { Locale } from './locales'

type UiText = {
  readonly siteDescription: string
  readonly skipToContent: string
  readonly mainNav: string
  readonly navCars: string
  readonly navContact: string
  readonly language: string
  readonly whatsapp: string
  readonly homeLabel: string
  readonly footerContact: string
  readonly footerCompany: string
  readonly phoneNorwegian: string
  readonly taxId: string
  readonly registrationNumber: string
  readonly country: string
  readonly orSimilar: string
  readonly fromPerDay: (price: string) => string
  readonly priceIsEstimate: string
  readonly seats: string
  readonly bags: string
  readonly transmission: string
  readonly fuel: string
  readonly carsHeading: string
  readonly notFoundTitle: string
  readonly notFoundText: string
  readonly backHome: string
}

export const ui: Record<Locale, UiText> = {
  en: {
    siteDescription:
      'Family-run car rental in Montenegro with pick-up at Podgorica and Tivat airports.',
    skipToContent: 'Skip to content',
    mainNav: 'Main',
    navCars: 'Cars',
    navContact: 'Contact',
    language: 'Language',
    whatsapp: 'WhatsApp',
    homeLabel: 'NORBIL home page',
    footerContact: 'Contact',
    footerCompany: 'Company',
    phoneNorwegian: 'In Norwegian',
    taxId: 'Tax ID (PIB)',
    registrationNumber: 'Registration no.',
    country: 'Montenegro',
    orSimilar: 'or similar',
    fromPerDay: (price) => `From ${price} per day`,
    priceIsEstimate: 'Estimated price. We send you the full price before you book.',
    seats: 'Seats',
    bags: 'Bags',
    transmission: 'Transmission',
    fuel: 'Fuel',
    carsHeading: 'Cars',
    notFoundTitle: 'Page not found',
    notFoundText: 'This page does not exist or has moved.',
    backHome: 'Back to the home page',
  },
  no: {
    siteDescription:
      'Familiedrevet bilutleie i Montenegro med henting på flyplassene i Podgorica og Tivat.',
    skipToContent: 'Hopp til innholdet',
    mainNav: 'Hovedmeny',
    navCars: 'Biler',
    navContact: 'Kontakt',
    language: 'Språk',
    whatsapp: 'WhatsApp',
    homeLabel: 'NORBIL forside',
    footerContact: 'Kontakt',
    footerCompany: 'Selskap',
    phoneNorwegian: 'På norsk',
    taxId: 'Skattenummer (PIB)',
    registrationNumber: 'Registreringsnr.',
    country: 'Montenegro',
    orSimilar: 'eller lignende',
    fromPerDay: (price) => `Fra ${price} per dag`,
    priceIsEstimate: 'Anslått pris. Vi sender deg full pris før du bestiller.',
    seats: 'Seter',
    bags: 'Kofferter',
    transmission: 'Girkasse',
    fuel: 'Drivstoff',
    carsHeading: 'Biler',
    notFoundTitle: 'Fant ikke siden',
    notFoundText: 'Denne siden finnes ikke eller er flyttet.',
    backHome: 'Til forsiden',
  },
  pl: {
    siteDescription:
      'Rodzinna wypożyczalnia samochodów w Czarnogórze z odbiorem na lotniskach w Podgoricy i Tivacie.',
    skipToContent: 'Przejdź do treści',
    mainNav: 'Menu główne',
    navCars: 'Samochody',
    navContact: 'Kontakt',
    language: 'Język',
    whatsapp: 'WhatsApp',
    homeLabel: 'Strona główna NORBIL',
    footerContact: 'Kontakt',
    footerCompany: 'Firma',
    phoneNorwegian: 'Po norwesku',
    taxId: 'Numer podatkowy (PIB)',
    registrationNumber: 'Nr rejestrowy',
    country: 'Czarnogóra',
    orSimilar: 'lub podobny',
    fromPerDay: (price) => `Od ${price} za dzień`,
    priceIsEstimate: 'Cena szacunkowa. Pełną cenę wyślemy przed rezerwacją.',
    seats: 'Miejsca',
    bags: 'Bagaże',
    transmission: 'Skrzynia biegów',
    fuel: 'Paliwo',
    carsHeading: 'Samochody',
    notFoundTitle: 'Nie znaleziono strony',
    notFoundText: 'Ta strona nie istnieje lub została przeniesiona.',
    backHome: 'Wróć na stronę główną',
  },
}

// Formats a price in euro the way each language writes it: "€35" in English, "35 €" in the others.
export function formatEuro(locale: Locale, amount: number): string {
  const intlLocale = locale === 'no' ? 'nb-NO' : locale === 'pl' ? 'pl-PL' : 'en-IE'
  return new Intl.NumberFormat(intlLocale, {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
  }).format(amount)
}

// Names for the car data values, per language. Record<Transmission, string> makes the type
// check fail if a new value (for example a new fuel) is added without a name.
export const transmissionNames: Record<Locale, Record<Transmission, string>> = {
  en: { manual: 'Manual', automatic: 'Automatic' },
  no: { manual: 'Manuell', automatic: 'Automat' },
  pl: { manual: 'Manualna', automatic: 'Automatyczna' },
}

export const fuelNames: Record<Locale, Record<Fuel, string>> = {
  en: { petrol: 'Petrol', diesel: 'Diesel' },
  no: { petrol: 'Bensin', diesel: 'Diesel' },
  pl: { petrol: 'Benzyna', diesel: 'Diesel' },
}
