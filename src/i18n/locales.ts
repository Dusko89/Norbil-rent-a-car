// The languages of the site. English lives at the root (/), the others under their own prefix.
// Montenegrin and Russian come later: add them here and TypeScript shows every place that needs text.

export const LOCALES = ['en', 'no', 'pl'] as const

export type Locale = (typeof LOCALES)[number]

export const DEFAULT_LOCALE: Locale = 'en'

type LocaleConfig = {
  // The value of <html lang>. Norwegian is written in Bokmål, so the language tag is "nb".
  readonly htmlLang: string
  // The URL prefix. English has none.
  readonly prefix: '' | `/${string}`
  // The name of the language in that language, for the language switcher.
  readonly nativeName: string
  // Short label shown in the header.
  readonly shortName: string
}

export const localeConfig: Record<Locale, LocaleConfig> = {
  en: { htmlLang: 'en', prefix: '', nativeName: 'English', shortName: 'EN' },
  no: { htmlLang: 'nb', prefix: '/no', nativeName: 'Norsk', shortName: 'NO' },
  pl: { htmlLang: 'pl', prefix: '/pl', nativeName: 'Polski', shortName: 'PL' },
}

// Translated first path segments. The code always works with the English path ('/cars/<id>');
// only the URL is translated. Each folder under src/app/(no)/no and (pl)/pl must use these names.
// Public URLs: never change a value here after launch without a permanent redirect.
const SEGMENTS = {
  cars: { en: 'cars', no: 'leiebil', pl: 'samochody' },
  terms: { en: 'terms', no: 'vilkar', pl: 'regulamin' },
  privacy: { en: 'privacy', no: 'personvern', pl: 'prywatnosc' },
  'car-rental-podgorica-airport': {
    en: 'car-rental-podgorica-airport',
    no: 'leiebil-podgorica-flyplass',
    pl: 'wynajem-auta-podgorica-lotnisko',
  },
  'car-rental-tivat-airport': {
    en: 'car-rental-tivat-airport',
    no: 'leiebil-tivat-flyplass',
    pl: 'wynajem-auta-tivat-lotnisko',
  },
} as const satisfies Record<string, Record<Locale, string>>

type SegmentKey = keyof typeof SEGMENTS

function isSegmentKey(value: string): value is SegmentKey {
  return Object.hasOwn(SEGMENTS, value)
}

// Builds the URL of a page in a given language from its English path:
//   localizedPath('no', '/cars/renault-clio')  ->  '/no/leiebil/renault-clio'
//   localizedPath('en', '/')                   ->  '/'
export function localizedPath(locale: Locale, path: string): string {
  const prefix = localeConfig[locale].prefix
  if (path === '/') return prefix || '/'
  const [, first = '', ...rest] = path.split('/')
  const segment = isSegmentKey(first) ? SEGMENTS[first][locale] : first
  return `${prefix}/${[segment, ...rest].join('/')}`
}

// The opposite: which language a URL belongs to, and its English path.
//   splitLocale('/no/leiebil/renault-clio')  ->  { locale: 'no', path: '/cars/renault-clio' }
export function splitLocale(pathname: string): { locale: Locale; path: string } {
  for (const locale of LOCALES) {
    const prefix = localeConfig[locale].prefix
    if (prefix && (pathname === prefix || pathname.startsWith(`${prefix}/`))) {
      return { locale, path: toEnglishPath(locale, pathname.slice(prefix.length) || '/') }
    }
  }
  return { locale: DEFAULT_LOCALE, path: pathname }
}

function toEnglishPath(locale: Locale, path: string): string {
  const [, first = '', ...rest] = path.split('/')
  const key = (Object.keys(SEGMENTS) as SegmentKey[]).find((k) => SEGMENTS[k][locale] === first)
  return key ? `/${[key, ...rest].join('/')}` : path
}
